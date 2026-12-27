import React from 'react';
import { useCardDialog } from './useCardDialog';

export interface ConfirmRequest {
  title: string;
  detail: string;
  cancel?: string;
  alternative?: { action: string; onConfirm: () => void };
  action: string;
  onConfirm: () => void;
}

interface ConfirmDialogProps {
  request: ConfirmRequest;
  onClose: () => void;
}

/** Asks before the player's own work is lost. The safe choice comes first, so it has the focus. */
export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({ request, onClose }) => {
  const ref = useCardDialog();

  return (
    <dialog
      ref={ref}
      className="aftermath-dialog paper-surface"
      aria-labelledby="confirm-title"
      aria-describedby="confirm-detail"
      onClose={onClose}
      // An open document also closes on Escape, and it must stay open behind this question.
      onKeyDown={(e) => e.stopPropagation()}
    >
      <div className="aftermath-dialog__body">
        <h2 id="confirm-title" className="section-title">
          {request.title}
        </h2>
        <p id="confirm-detail">
          {request.detail}
        </p>
      </div>
      <div className="aftermath-dialog__footer">
        <button type="button" className="btn-mint" onClick={() => ref.current?.close()}>
          {request.cancel ?? 'Keep it'}
        </button>
        {[request, ...(request.alternative ? [request.alternative] : [])].map((choice) => (
          <button
            key={choice.action}
            type="button"
            className="btn-slate"
            onClick={(e) => {
              // The second half of a double click on the button that asked.
              if (e.detail > 1) return;
              ref.current?.close();
              onClose();
              choice.onConfirm();
            }}
          >
            {choice.action}
          </button>
        ))}
      </div>
    </dialog>
  );
};
