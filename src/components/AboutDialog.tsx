import React from 'react';
import { useCardDialog } from './useCardDialog';

export const AboutDialog: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const ref = useCardDialog();
  return (
    <dialog
      ref={ref}
      className="aftermath-dialog paper-surface"
      aria-labelledby="about-title"
      onClose={onClose}
    >
      <div className="aftermath-dialog__body">
        <h2 id="about-title" className="section-title">
          About me
        </h2>
        <p>Hi, I’m a cyber security student, and I made PaperMint.</p>
        <p>
          <a href="https://github.com/nn1rae" target="_blank" rel="noreferrer">
            github.com/nn1rae
          </a>
        </p>
      </div>
      <div className="aftermath-dialog__footer">
        <button type="button" className="btn-mint" onClick={() => ref.current?.close()}>
          Close
        </button>
      </div>
    </dialog>
  );
};
