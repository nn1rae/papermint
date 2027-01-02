import React, { useEffect, useMemo, useRef, useState } from 'react';
import { pressFor } from '../engine/inkPad';
import { soundEngine, type ScheduledCue } from '../engine/audio';
import { decodeCaseSolution } from '../engine/codec';
import { evaluateCaseSubmission, findQuestion, MAX_FINDING_POINTS } from '../engine/evaluator';
import { prefersReducedMotion, SCORE_STAMP_CONTACT_MS } from '../engine/motion';
import { tipLight } from '../engine/shine';
import type { CaseDefinition, CommitteeAnswer, GameState, PlayerSubmission } from '../engine/types';
import { Claim } from './Claim';
import { Filling, GAPS } from './FindingPage';
import { ratingChange, RatingReview, type RatingChange } from './RatingReview';
import { SaidWord } from './SaidWord';
import { Tray, usePinStrips } from './Tray';

const PAUSE_MS = 1200;

const OUTCOMES = {
  caught: { stamp: 'Held up', text: 'The committee agrees.' },
  misjudged: { stamp: 'Not quite', text: 'There is a real problem here, but part of your finding is wrong.' },
  accused: { stamp: 'False alarm', text: 'Your evidence does not show a real problem.' },
  duplicate: { stamp: 'Said already', text: 'Another of your findings covers this.' },
};

const SURE = { hunch: 'going on a hunch', likely: 'fairly sure', certain: 'certain' };

interface CommitteeReviewProps {
  caseDef: CaseDefinition;
  state: GameState;
  submission: PlayerSubmission;
  /** Noor stamped the pages already, so none of them waits. */
  byNoor?: boolean;
  onAnswer: (answer: CommitteeAnswer) => void;
  onDone: () => void;
}

/** The committee goes through the player's findings one at a time, before the score is shown. */
export const CommitteeReview: React.FC<CommitteeReviewProps> = ({
  caseDef,
  state,
  submission,
  byNoor = false,
  onAnswer,
  onDone,
}) => {
  const isStill = () => byNoor || prefersReducedMotion();
  const [idx, setIdx] = useState(0);
  const [stamped, setStamped] = useState(isStill);

  // The report is sealed by now, so the solution may be decoded.
  const { outcomes, question, changedId } = useMemo(() => {
    const ev = evaluateCaseSubmission(
      caseDef,
      decodeCaseSolution(caseDef.encodedSolution),
      state.findings,
      submission
    );
    const outcomes = new Map<string, {
      kind: keyof typeof OUTCOMES;
      points: number;
      notes: readonly string[];
      rating?: RatingChange;
    }>([
      ...ev.caught.map((f) => [f.playerFinding.id, { kind: 'caught', points: f.pointsAwarded, notes: f.notes, rating: ratingChange(f) }] as const),
      ...ev.misjudged.map((f) => [f.playerFinding.id, { kind: 'misjudged', points: f.pointsAwarded, notes: f.issues, rating: ratingChange(f) }] as const),
      ...ev.wronglyAccused.map((f) => [f.playerFinding.id, { kind: 'accused', points: -f.penaltyPoints, notes: [f.reason] }] as const),
      ...ev.duplicates.map((f) => [f.playerFinding.id, { kind: 'duplicate', points: 0, notes: [] }] as const),
    ]);
    // The report keeps the word as it was filed, so the one that counts comes from the marking.
    const changedId = ev.caught.find(({ playerFinding: { id, confidence } }) =>
      state.findings.some((f) => f.id === id && f.confidence !== confidence)
    )?.playerFinding.id;
    return { outcomes, changedId, question: findQuestion(caseDef, ev, submission, state.pins) };
  }, [caseDef, state.findings, state.pins, submission]);

  const finding = state.findings[idx];
  const { kind, points, notes, rating } = outcomes.get(finding.id)!;
  const pointLabel = (
    <strong>
      {points < 0 ? `−${-points}` : `+${points}`} point{Math.abs(points) === 1 ? '' : 's'}
      {(kind === 'caught' || kind === 'misjudged') && ` of ${MAX_FINDING_POINTS}`}
    </strong>
  );
  const isLast = idx === state.findings.length - 1;
  const asked = question?.findingId === finding.id ? question : undefined;
  const isAsking = asked !== undefined;
  const otherPins = usePinStrips(caseDef, state.pins).filter((pin) => asked?.pinIds.includes(pin.id));
  const nextRef = useRef<HTMLButtonElement>(null);
  const questionRef = useRef<HTMLHeadingElement>(null);
  const verdictRef = useRef<HTMLDivElement>(null);
  const isStamped = stamped && !isAsking;
  const isVoid = isStamped && kind === 'caught';

  const stampHandleRef = useRef<ScheduledCue | null>(null);
  const playOutcomeStamp = (outcome: keyof typeof OUTCOMES, reduced: boolean) => {
    if (outcome === 'accused') soundEngine.playFindingRejected();
    else if (outcome === 'duplicate') soundEngine.playFindingRepeated();
    else if (outcome === 'caught') soundEngine.playClaimVoided(reduced);
    else soundEngine.playCommitteeStamp();
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    if (stamped || isAsking) return;
    const timer = window.setTimeout(() => setStamped(true), PAUSE_MS);
    return () => window.clearTimeout(timer);
  }, [idx, stamped, isAsking]);

  // Keep the newly stamped reasons clear of the fixed Next button.
  useEffect(() => {
    if (isStamped && rating) verdictRef.current?.scrollIntoView?.({ block: 'nearest' });
  }, [isStamped, rating]);

  // The question takes the place of the button, and the button comes back after the answer.
  useEffect(() => {
    if (!isAsking) return;
    const next = nextRef.current;
    questionRef.current?.focus({ preventScroll: true });
    questionRef.current?.scrollIntoView({ block: 'center' });
    return () => next?.focus({ preventScroll: true });
  }, [isAsking]);

  useEffect(() => {
    if (!isStamped) return;
    if (!byNoor && prefersReducedMotion()) {
      playOutcomeStamp(kind, true);
    }
    if (kind === 'caught') {
      tipLight(2);
    }
    return () => {
      stampHandleRef.current?.cancel();
      stampHandleRef.current = null;
    };
  }, [idx, isStamped, kind, byNoor]);

  const answer = ({ pinId, word }: Omit<CommitteeAnswer, 'findingId'> = {}) => {
    if (pinId) soundEngine.playPin(true);
    else if (word === 'likely') soundEngine.playPencil(2);
    else soundEngine.playControlTap();
    onAnswer({ findingId: finding.id, ...(pinId && { pinId }), ...(word && { word }) });
  };

  const next = () => {
    if (!stamped) return setStamped(true);
    if (isLast) return onDone();
    soundEngine.playPageTurn();
    setIdx(idx + 1);
    setStamped(isStill());
  };

  // An answer can only raise the score, so a skip stops once at the question.
  const skip = () => {
    if (!question || isAsking) return onDone();
    soundEngine.playPageTurn();
    setIdx(state.findings.findIndex((f) => f.id === question.findingId));
    setStamped(isStill());
  };

  return (
    <main className={`review${byNoor ? ' review--by-noor' : ''}`} aria-labelledby="review-title">
      <header className="review__top">
        <h1 id="review-title" className="section-title">
          The committee reads your report
        </h1>
        <button type="button" className="btn-slate" onClick={skip}>
          Skip to the score
        </button>
      </header>

      <article key={finding.id} className="review__sheet paper-surface">
        <h2>
          Finding {idx + 1} of {state.findings.length}
          {finding.brief && ', in brief'}
        </h2>
        {GAPS.filter((gap) => finding[gap.key]).map((gap) => {
          const text = caseDef.statementParts[gap.list].find((p) => p.id === finding[gap.key])?.text;
          return (
            <p key={gap.id} className={`gap-row gap-row--${gap.id}`}>
              <span className="gap-row__lead">{gap.lead}</span>
              {gap.id === 'gap-claim' ? (
                <span className="review__claim">
                  {/* The void one slides over the gold one, so a screen reader needs only the last. */}
                  <span aria-hidden={isVoid}>
                    <Filling gap={gap}>{text}</Filling>
                  </span>
                  {isVoid && (
                    <span className="review__void">
                      <Claim isVoid>
                        <span className="strip">{text}</span>
                      </Claim>
                    </span>
                  )}
                </span>
              ) : (
                <Filling gap={gap}>{text}</Filling>
              )}
            </p>
          );
        })}
        {finding.confidence && (
          <p className="gap-row review__bet">
            <span className="gap-row__lead">You were</span>
            <SaidWord was={changedId === finding.id ? SURE[finding.confidence] : undefined}>
              {SURE[changedId === finding.id ? 'likely' : finding.confidence]}
            </SaidWord>
          </p>
        )}
        {asked && (
          <section className="review__ask" aria-labelledby="review-question">
            <h3 id="review-question" ref={questionRef} tabIndex={-1} className="in-pencil">
              {asked.part === 'word'
                ? 'You wrote certain. Which line says so?'
                : `You have the ${asked.part} at ${asked.yours}. We had ${asked.ours}. What else did you see?`}
            </h3>
            {asked.part === 'word' ? (
              <>
                <p>
                  Your pins all point the same way. If one of them says it outright, leave the word in. If not,
                  {otherPins.length > 0 && ' show us one that does, or'} change the word.
                </p>
                <div className="review__answers">
                  <button type="button" className="btn-slate" onClick={() => answer({ word: 'likely' })}>
                    Make it likely
                  </button>
                  <button type="button" className="btn-slate" onClick={() => answer({ word: 'certain' })}>
                    It is in the finding
                  </button>
                </div>
              </>
            ) : (
              <>
                <p>We have read the pins in this finding. Show us one of your others, if it is the reason.</p>
                <button type="button" className="btn-slate" onClick={() => answer()}>
                  {asked.ours[0].toUpperCase() + asked.ours.slice(1)} is fair
                </button>
              </>
            )}
            {otherPins.length > 0 && (
              <Tray
                title="Your other pins"
                strips={otherPins}
                usedIn={() => false}
                onChoose={(pinId) => answer({ pinId, ...(asked.part === 'word' && { word: 'certain' }) })}
              />
            )}
          </section>
        )}
        <div ref={verdictRef} className="review__verdict" role="status" hidden={isAsking}>
          {isStamped && (
            <>
              <span
                className={`ink${kind === 'duplicate' ? ' ink--dull' : ''} review__stamp review__stamp--${kind} ${pressFor(finding.id)}`}
                onAnimationStart={(e) => {
                  if (e.animationName !== 'score-stamp' || prefersReducedMotion()) return;
                  stampHandleRef.current?.cancel();
                  stampHandleRef.current = soundEngine.scheduleFromAnimationEvent(
                    e,
                    SCORE_STAMP_CONTACT_MS,
                    () => playOutcomeStamp(kind, false),
                    `CommitteeReview:${kind}`
                  );
                }}
              >
                {OUTCOMES[kind].stamp}
              </span>
              <p>
                {rating && kind === 'caught' ? 'The finding stands. We differ on the ratings.' : OUTCOMES[kind].text}{' '}
                {!rating && pointLabel}
              </p>
              {rating && <RatingReview change={rating} points={pointLabel} />}
              {notes.length > 0 && (
                <ul className="review__notes">
                  {notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              )}
            </>
          )}
        </div>
      </article>

      {/* Hidden while the committee asks: a quick second click on “Next finding” must not be an answer. */}
      <button ref={nextRef} type="button" className="btn-mint review__next" hidden={isAsking} onClick={next}>
        {!stamped ? 'Stamp it' : isLast ? 'See your score' : 'Next finding'}
      </button>
    </main>
  );
};
