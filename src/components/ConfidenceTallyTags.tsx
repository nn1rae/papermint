import React from 'react';
import type { ConfidenceTally } from '../engine/evaluator';

/** Shows how often the player was right at each confidence level they used. */
export const ConfidenceTallyTags: React.FC<{ tally: ConfidenceTally }> = ({ tally }) => {
  const used = (['certain', 'likely', 'hunch'] as const).filter((level) => tally[level].total > 0);
  if (used.length === 0) return null;
  return (
    <p className="tally">
      Findings caught cleanly when you said{' '}
      {used.map((level, i) => (
        <React.Fragment key={level}>
          {i > 0 && '; '}
          <strong>{level}</strong>: {tally[level].heldUp} of {tally[level].total}
        </React.Fragment>
      ))}
      .
    </p>
  );
};
