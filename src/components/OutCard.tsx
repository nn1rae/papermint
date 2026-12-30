import React from 'react';
import { stableHash } from '../engine/caseSelector';
import type { CaseSummary } from '../engine/caseSummary';

const SIGNATURE =
  'M8 30C14 6 22 4 20 18S10 36 16 32 32 12 34 20s-6 14 2 10 8-12 12-10-4 12 3 10 9-13 13-9-3 11 4 9 10-20 14-24-6 28-1 24 8-10 13-9 4 8 12 5 14-6 26-10';

/** What an archive keeps in the place of a box that somebody has taken. The dates are the ones on Noor's loan slip. */
export const OutCard: React.FC<{ caseDef: CaseSummary }> = ({ caseDef }) => (
  <span className="out-card">
    <span className="out-card__tab">Out</span>
    <span className="out-card__title">{caseDef.title}</span>
    <span>Out to</span>
    <span>
      <span className="visually-hidden">you</span>
      {/* The same hand every time, but never the same slope. */}
      <svg viewBox="0 0 150 42" aria-hidden="true" style={{ rotate: `${(stableHash(caseDef.id) % 9) - 5}deg` }}>
        <path pathLength="1" d={SIGNATURE} />
      </svg>
    </span>
    <span>Due back</span>
    <span className="out-card__date">{caseDef.isShort ? 'Five o’clock' : 'Friday'}</span>
  </span>
);
