import React from 'react';
import type { ConfidenceTally } from '../engine/evaluator';

/** Shows how often the player was right at each confidence level they used. */
export const ConfidenceTallyTags: React.FC<{ tally: ConfidenceTally }> = ({ tally }) => {
  const used = (['certain', 'likely', 'hunch'] as const).filter((level) => tally[level].total > 0);
  if (used.length === 0) return null;
  return (
    <div
      role="group"
      aria-label="How often your findings held up"
      style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}
    >
      <span className="mono-timestamp" style={{ color: 'var(--text-secondary)' }}>
        FINDINGS CAUGHT CLEANLY WHEN YOU SAID
      </span>
      {used.map((level) => (
        <span key={level} className="pill-tag pill-tag--outline">
          {level.toUpperCase()}: {tally[level].heldUp} OF {tally[level].total}
        </span>
      ))}
    </div>
  );
};
