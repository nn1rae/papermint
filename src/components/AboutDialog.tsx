import React, { useEffect, useRef } from 'react';
import { useCardDialog } from './useCardDialog';

export const AboutDialog: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const ref = useCardDialog();
  const titleRef = useRef<HTMLHeadingElement>(null);
  // Start at the title at the top of the card rather than jumping to the link at the end.
  useEffect(() => {
    ref.current?.scrollTo(0, 0);
    titleRef.current?.focus({ preventScroll: true });
  }, [ref]);
  return (
    <dialog
      ref={ref}
      className="aftermath-dialog paper-surface"
      aria-labelledby="about-title"
      onClose={onClose}
    >
      <div className="aftermath-dialog__body">
        <h2 id="about-title" ref={titleRef} tabIndex={-1} className="section-title">
          About me
        </h2>
        <p>
          Hi, I’m Igor, a second-year Cyber Security student at Manchester Metropolitan University.
        </p>
        <p>
          It is hard to get a first job in GRC (governance, risk and compliance) without experience,
          and hard to get experience without a first job. There are not many junior roles for students and new graduates. So I made
          PaperMint, a fun way to practise the work: read what a supplier claims, check the
          evidence, and decide if the risk is worth it.
        </p>
        <p>
          I started on the attacking side, in my own home lab. It taught me that the harder question
          is which risks matter, and who owns them.
        </p>
        <p>
          <strong>
            I’m looking for a 12-month placement in GRC or cyber risk, from summer 2027.
          </strong>{' '}
          I’m also happy to hear about internships and other junior roles. The best way to reach me
          is LinkedIn.
        </p>
        <p>
          <a href="https://www.linkedin.com/in/igor-agibaylov" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          {' · '}
          <a href="https://github.com/nn1rae" target="_blank" rel="noreferrer">
            GitHub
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
