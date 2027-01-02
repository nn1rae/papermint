import React from 'react';
import { RATING_STEP_COST, type CaughtFindingResult, type MisjudgedFindingResult } from '../engine/evaluator';
import type { PlayerFinding, SolutionFinding } from '../engine/types';
import { Glossed, Term } from './Glossary';

/** Use the scored distances. A different rating can stand on the player's evidence. */
export function ratingChange(result: CaughtFindingResult | MisjudgedFindingResult) {
  const mark = 'deductions' in result ? result.deductions : result.breakdown;
  const cost = 'ratingPoints' in mark ? mark.ratingPoints : mark.ratingCost;
  // Older reports could lose full credit without a separate points charge.
  const demoted = mark.likelihoodDistance > 1 || mark.impactDistance > 1;
  if (!cost && !demoted) return undefined;
  return {
    finding: result.solutionFinding,
    player: result.playerFinding,
    cost,
    demoted,
    steps: mark.likelihoodDistance + mark.impactDistance,
  };
}

export type RatingChange = NonNullable<ReturnType<typeof ratingChange>>;

export function RatingRows({ finding, player }: { finding: SolutionFinding; player?: PlayerFinding }) {
  return (['likelihood', 'impact'] as const).map((part) => {
    const level = finding[part];
    const reason = finding[`${part}Reason`];
    // Some older cases give the explanation without naming the level first.
    const label = level[0].toUpperCase() + level.slice(1);
    return (
      <div key={part}>
        <dt>
          <Term name={part}>{part === 'likelihood' ? 'Likelihood' : 'Impact'}</Term>
          {player ? <span className="rating-review__choice">You chose {player[part]}</span> : `: ${level}`}
        </dt>
        <dd>
          {player && !reason.startsWith(`${label}:`) && `${label}: `}
          <Glossed text={reason} />
        </dd>
      </div>
    );
  });
}

export function RatingReview({ change, points }: { change: RatingChange; points: React.ReactNode }) {
  const { finding, player, cost, steps, demoted } = change;
  return (
    <div className="rating-review">
      <h4>The committee’s ratings</h4>
      <dl className="debrief-reasons">
        <RatingRows finding={finding} player={player} />
      </dl>
      {demoted && <p>A rating that is two steps off makes a finding only partly right.</p>}
      <div className="rating-review__score">
        {cost > 0 && (
          <p className="marked__note">
            {cost === 1
              ? '−1 point for the ratings.'
              : `−${cost} points for ${steps === 1 ? 'one step' : `${steps} steps at ${RATING_STEP_COST} points each`}.`}
          </p>
        )}
        {points}
      </div>
    </div>
  );
}
