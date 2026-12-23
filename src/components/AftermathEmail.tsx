import React, { useEffect, useRef } from 'react';
import type { AftermathNews } from '../engine/aftermath';
import type { CaseDefinition, VerdictChoice } from '../engine/types';

const VERDICT_TEXT: Record<VerdictChoice, (supplier: string) => string> = {
  approve: (supplier) => `You approved ${supplier}.`,
  approve_with_conditions: (supplier) => `You approved ${supplier} with conditions.`,
  reject: (supplier) => `You rejected ${supplier}.`,
};

const CONFIDENCE_TEXT = { hunch: 'a hunch', likely: 'likely', certain: 'certain' };

interface AftermathEmailProps {
  caseDef: CaseDefinition;
  verdict: VerdictChoice;
  news: AftermathNews;
}

export const AftermathEmail: React.FC<AftermathEmailProps> = ({ caseDef, verdict, news }) => (
  <article className="aftermath-email paper-surface">
    <p className="mono-timestamp" style={{ margin: 0, color: 'var(--sheet-ink-muted)' }}>
      FROM {caseDef.managerName}, {caseDef.clientOrganisation}
    </p>
    <h2 id="aftermath-subject" className="aftermath-email__subject">
      {news.subject}
    </h2>
    {news.body.map((paragraph) => (
      <p key={paragraph}>{paragraph}</p>
    ))}
    <p>{caseDef.managerName}</p>
    <p className="aftermath-email__record">
      <strong>Your report:</strong> {VERDICT_TEXT[verdict](caseDef.supplierName)}{' '}
      {news.raised
        ? `You raised this problem${
            news.confidence ? ` and called it ${CONFIDENCE_TEXT[news.confidence]}` : ''
          }.`
        : 'You did not raise this problem.'}
      {news.covered !== undefined &&
        (news.covered ? ' Your conditions covered it.' : ' Your conditions did not cover it.')}
    </p>
  </article>
);

export const AftermathDialog: React.FC<AftermathEmailProps & { onClose: () => void }> = ({
  onClose,
  ...email
}) => {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
    // Opening moves focus to the button, which scrolls a long email to its end on phones.
    ref.current?.scrollTo(0, 0);
  }, []);

  return (
    <dialog
      ref={ref}
      className="aftermath-dialog"
      aria-labelledby="aftermath-subject"
      onClose={onClose}
    >
      <AftermathEmail {...email} />
      <div className="aftermath-dialog__footer">
        <span>This is about an earlier case. A copy is kept with its debrief.</span>
        <button type="button" className="btn-mint" onClick={() => ref.current?.close()}>
          BACK TO WORK
        </button>
      </div>
    </dialog>
  );
};
