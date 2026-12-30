import React, { useEffect, useMemo, useRef, useState } from 'react';
import { pressFor } from '../engine/inkPad';
import { soundEngine, type ScheduledCue } from '../engine/audio';
import { decodeCaseSolution } from '../engine/codec';
import { evaluateCaseSubmission, MAX_FINDING_POINTS } from '../engine/evaluator';
import { prefersReducedMotion, SCORE_STAMP_CONTACT_MS } from '../engine/motion';
import { tipLight } from '../engine/shine';
import type { CaseDefinition, GameState, PlayerSubmission } from '../engine/types';
import { Claim } from './Claim';
import { Filling, GAPS } from './FindingPage';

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
  onDone: () => void;
}

/** The committee goes through the player's findings one at a time, before the score is shown. */
export const CommitteeReview: React.FC<CommitteeReviewProps> = ({
  caseDef,
  state,
  submission,
  onDone,
}) => {
  const [idx, setIdx] = useState(0);
  const [stamped, setStamped] = useState(prefersReducedMotion);

  // The report is sealed by now, so the solution may be decoded.
  const outcomes = useMemo(() => {
    const ev = evaluateCaseSubmission(
      caseDef,
      decodeCaseSolution(caseDef.encodedSolution),
      state.findings,
      submission
    );
    return new Map<string, { kind: keyof typeof OUTCOMES; points: number; notes: readonly string[] }>([
      ...ev.caught.map((f) => [f.playerFinding.id, { kind: 'caught', points: f.pointsAwarded, notes: f.notes }] as const),
      ...ev.misjudged.map((f) => [f.playerFinding.id, { kind: 'misjudged', points: f.pointsAwarded, notes: f.issues }] as const),
      ...ev.wronglyAccused.map((f) => [f.playerFinding.id, { kind: 'accused', points: -f.penaltyPoints, notes: [f.reason] }] as const),
      ...ev.duplicates.map((f) => [f.playerFinding.id, { kind: 'duplicate', points: 0, notes: [] }] as const),
    ]);
  }, [caseDef, state.findings, submission]);

  const finding = state.findings[idx];
  const { kind, points, notes } = outcomes.get(finding.id)!;
  const isLast = idx === state.findings.length - 1;
  const isVoid = stamped && kind === 'caught';

  const stampHandleRef = useRef<ScheduledCue | null>(null);
  const playOutcomeStamp = (outcome: keyof typeof OUTCOMES, reduced: boolean) => {
    if (outcome === 'accused') soundEngine.playFindingRejected();
    else if (outcome === 'duplicate') soundEngine.playFindingRepeated();
    else if (outcome === 'caught') soundEngine.playClaimVoided(reduced);
    else soundEngine.playCommitteeStamp();
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    if (stamped) return;
    const timer = window.setTimeout(() => setStamped(true), PAUSE_MS);
    return () => window.clearTimeout(timer);
  }, [idx, stamped]);

  useEffect(() => {
    if (!stamped) return;
    if (prefersReducedMotion()) {
      playOutcomeStamp(kind, true);
    }
    if (kind === 'caught') {
      tipLight(2);
    }
    return () => {
      stampHandleRef.current?.cancel();
      stampHandleRef.current = null;
    };
  }, [idx, stamped, kind]);

  const next = () => {
    if (!stamped) return setStamped(true);
    if (isLast) return onDone();
    setIdx(idx + 1);
    setStamped(prefersReducedMotion());
  };

  return (
    <main className="review" aria-labelledby="review-title">
      <header className="review__top">
        <h1 id="review-title" className="section-title">
          The committee reads your report
        </h1>
        <button type="button" className="btn-slate" onClick={onDone}>
          Skip to the score
        </button>
      </header>

      <article key={finding.id} className="review__sheet paper-surface">
        <h2>
          Finding {idx + 1} of {state.findings.length}
        </h2>
        {GAPS.map((gap) => {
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
            <span>{SURE[finding.confidence]}</span>
          </p>
        )}
        <div className="review__verdict" role="status">
          {stamped && (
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
                {OUTCOMES[kind].text}{' '}
                <strong>
                  {points < 0 ? `−${-points}` : `+${points}`} point{Math.abs(points) === 1 ? '' : 's'}
                  {(kind === 'caught' || kind === 'misjudged') && ` of ${MAX_FINDING_POINTS}`}
                </strong>
              </p>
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

      <button type="button" className="btn-mint review__next" onClick={next}>
        {!stamped ? 'Stamp it' : isLast ? 'See your score' : 'Next finding'}
      </button>
    </main>
  );
};
