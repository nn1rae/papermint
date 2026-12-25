import React, { useEffect, useMemo, useState } from 'react';
import { soundEngine } from '../engine/audio';
import { decodeCaseSolution } from '../engine/codec';
import { evaluateCaseSubmission, MAX_FINDING_POINTS } from '../engine/evaluator';
import { prefersReducedMotion } from '../engine/motion';
import type { CaseDefinition, GameState, PlayerSubmission } from '../engine/types';

const PAUSE_MS = 1200;

const OUTCOMES = {
  caught: { stamp: 'HELD UP', text: 'The committee agrees.' },
  misjudged: { stamp: 'NOT QUITE', text: 'There is a real problem here, but part of your finding is wrong.' },
  accused: { stamp: 'FALSE ALARM', text: 'Your evidence does not show a real problem.' },
  duplicate: { stamp: 'SAID ALREADY', text: 'Another of your findings covers this.' },
};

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
  const partText = (parts: { id: string; text: string }[], id: string) =>
    parts.find((p) => p.id === id)?.text;

  useEffect(() => {
    window.scrollTo(0, 0);
    if (stamped) return;
    const timer = window.setTimeout(() => setStamped(true), PAUSE_MS);
    return () => window.clearTimeout(timer);
  }, [idx, stamped]);

  useEffect(() => {
    if (!stamped) return;
    if (kind === 'accused') soundEngine.playFindingRejected();
    else if (kind === 'duplicate') soundEngine.playFindingRepeated();
    else soundEngine.playSealReport();
    if (kind === 'caught') soundEngine.playFindingSaved();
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
          SKIP TO THE SCORE
        </button>
      </header>

      <article key={finding.id} className="review__sheet paper-surface">
        <p className="mono-kicker">
          FINDING {idx + 1} OF {state.findings.length}
        </p>
        <dl>
          <dt>What was claimed</dt>
          <dd>{partText(caseDef.statementParts.claims, finding.claimPartId)}</dd>
          <dt>What you found</dt>
          <dd>{partText(caseDef.statementParts.evidence, finding.evidencePartId)}</dd>
        </dl>
        {finding.confidence && (
          <p className="review__bet">
            You said: <strong>{finding.confidence}</strong>
          </p>
        )}
        <div className="review__verdict" role="status">
          {stamped && (
            <>
              <span className={`review__stamp review__stamp--${kind}`}>{OUTCOMES[kind].stamp}</span>
              <span>
                {OUTCOMES[kind].text}{' '}
                <strong>
                  {points < 0 ? `−${-points}` : `+${points}`} point{Math.abs(points) === 1 ? '' : 's'}
                  {(kind === 'caught' || kind === 'misjudged') && ` of ${MAX_FINDING_POINTS}`}
                </strong>
              </span>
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
        {!stamped ? 'STAMP IT' : isLast ? 'SEE YOUR SCORE →' : 'NEXT FINDING →'}
      </button>
    </main>
  );
};
