import React from 'react';
import { RubberStamp } from './RubberStamp';

interface NoorSlipProps {
  /** Undefined until the player has seen the offer. */
  stamps?: boolean;
  /** She never stamps the last report. */
  isLast: boolean;
  /** Whether she stamped this folder. */
  hasStamped: boolean;
  /** The player took the stamp back for this one report. */
  byHand: boolean;
  onChange: (stamps: boolean) => void;
  onStampMyself: () => void;
}

/** Noor offers to do the stamping, so that a long career does not have to watch it each time. */
export const NoorSlip: React.FC<NoorSlipProps> = ({ stamps, isLast, hasStamped, byHand, onChange, onStampMyself }) => {
  if (isLast && !stamps) return null;
  const words = isLast
    ? 'Not this one.'
    : stamps === undefined
      ? 'I can stamp these for you from now on. You look as if you have somewhere to be.'
      : !stamps
        ? undefined
        : byHand
          ? 'Yours, then. I’ll have the next one.'
          : hasStamped
            ? 'Stamped.'
            : 'I’ll start with the committee’s pages.';
  return (
    <div className={words ? 'noor-slip paper-surface' : 'noor-slip noor-slip--quiet'}>
      <p role="status">{words && <>{words} <span className="signature">N.H.</span></>}</p>
      {!isLast && (
        // One button for both, so that it keeps the focus.
        <button type="button" className={words ? 'btn-slate' : 'noor-slip__plain'} onClick={() => onChange(!stamps)}>
          {stamps ? 'Take the slip back' : 'Let Noor stamp them'}
        </button>
      )}
      {!isLast && stamps && hasStamped && (
        <button type="button" className="noor-slip__plain" onClick={onStampMyself}>
          <RubberStamp />
          Stamp this one myself
        </button>
      )}
    </div>
  );
};
