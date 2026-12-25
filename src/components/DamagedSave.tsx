import React from 'react';
import { downloadFile } from '../engine/download';
import type { CaseSummary } from '../engine/caseSummary';
import type { ConfirmRequest } from './ConfirmDialog';

interface DamagedSaveProps {
  caseDef: CaseSummary;
  /** The save exactly as the browser stored it. */
  raw: string;
  onAskFirst: (request: ConfirmRequest) => void;
  onStartAgain: () => void;
  onShowCases: () => void;
}

/** Stands in for a case whose save cannot be read, so that a new game never replaces it unasked. */
export const DamagedSave: React.FC<DamagedSaveProps> = ({
  caseDef,
  raw,
  onAskFirst,
  onStartAgain,
  onShowCases,
}) => (
  <main className="opening-curtain" style={{ width: '100%' }} aria-labelledby="damaged-save-title">
    <p className="whisper-eyebrow">{caseDef.title}</p>
    <h1 id="damaged-save-title" className="section-title">
      This save cannot be read
    </h1>
    <p role="alert" style={{ margin: 0 }}>
      Your progress on this case is damaged. Nothing has been deleted, and your other cases and
      scores are not affected.
    </p>
    <p style={{ margin: 0 }}>
      If you have a backup, go to all cases and restore it in Settings. You can also download the
      damaged save to keep a copy, but the game cannot restore that file.
    </p>
    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
      <button
        type="button"
        className="btn-mint"
        onClick={() =>
          downloadFile(`papermint-damaged-save-${caseDef.id}.json`, raw, 'application/json')
        }
      >
        DOWNLOAD THE DAMAGED SAVE
      </button>
      <button
        type="button"
        className="btn-slate"
        onClick={() =>
          onAskFirst({
            title: 'Start this case again?',
            detail:
              'This deletes the damaged save and opens the case from the beginning. If you want a copy, download it first.',
            action: 'DELETE AND START AGAIN',
            onConfirm: onStartAgain,
          })
        }
      >
        START AGAIN
      </button>
      <button type="button" className="btn-slate" onClick={onShowCases}>
        ← ALL CASES
      </button>
    </div>
  </main>
);
