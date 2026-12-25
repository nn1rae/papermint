import React, { useEffect, useRef } from 'react';
import { soundEngine } from '../engine/audio';
import type { AftermathNews } from '../engine/aftermath';
import type { CaseSummary } from '../engine/caseSummary';
import type { VerdictChoice } from '../engine/types';

const VERDICT_TEXT: Record<VerdictChoice, (supplier: string) => string> = {
  approve: (supplier) => `You approved ${supplier}.`,
  approve_with_conditions: (supplier) => `You approved ${supplier} with conditions.`,
  reject: (supplier) => `You rejected ${supplier}.`,
};

const CONFIDENCE_TEXT = { hunch: 'a hunch', likely: 'likely', certain: 'certain' };

interface AftermathEmailProps {
  caseDef: CaseSummary;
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

interface EmailDialogProps {
  labelledBy: string;
  note: string;
  onClose: () => void;
  children: React.ReactNode;
}

export const EmailDialog: React.FC<EmailDialogProps> = ({
  labelledBy,
  note,
  onClose,
  children,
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
      aria-labelledby={labelledBy}
      onClose={onClose}
    >
      {children}
      <div className="envelope" aria-hidden="true">
        {/* The strip starts to tear off about a third of the way through its animation. */}
        <span className="envelope__strip" onAnimationStart={() => soundEngine.playEnvelopeOpen(0.16)} />
        <span className="envelope__body" />
      </div>
      <div className="aftermath-dialog__footer">
        <span>{note}</span>
        <button type="button" className="btn-mint" onClick={() => ref.current?.close()}>
          BACK TO WORK
        </button>
      </div>
    </dialog>
  );
};

interface EmailBarProps {
  inert: boolean;
  kicker: string;
  subject: string;
  accent: 'coral' | 'amber';
  onRead: () => void;
  onDismiss: () => void;
}

export const EmailBar: React.FC<EmailBarProps> = ({
  inert,
  kicker,
  subject,
  accent,
  onRead,
  onDismiss,
}) => (
  <div className={`aftermath-bar color-tile--${accent}`} role="status" inert={inert}>
    <span>
      <span className="mono-timestamp">{kicker}</span>
      <strong className="aftermath-bar__subject">{subject}</strong>
    </span>
    <span className="aftermath-bar__actions">
      <button type="button" className="btn-slate" onClick={onRead}>
        READ EMAIL
      </button>
      <button type="button" className="btn-slate" onClick={onDismiss}>
        LATER
      </button>
    </span>
  </div>
);
