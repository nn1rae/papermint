import React, { useEffect, useRef } from 'react';
import { soundEngine, type ScheduledCue } from '../engine/audio';
import type { AftermathNews } from '../engine/aftermath';
import type { CaseSummary } from '../engine/caseSummary';
import {
  EMAIL_DROP_CONTACT_MS,
  ENVELOPE_TEAR_CONTACT_MS,
  prefersReducedMotion,
} from '../engine/motion';
import type { VerdictChoice } from '../engine/types';
import { Remediation } from './Remediation';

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
  <article className="aftermath-email paper-surface kind--email">
    <p className="mono-timestamp">
      From {caseDef.managerName}, {caseDef.clientOrganisation}
    </p>
    <h2 id="aftermath-subject" className="aftermath-email__subject">
      {news.subject}
    </h2>
    {news.body.map((paragraph) => (
      <p key={paragraph}>{paragraph}</p>
    ))}
    <p>{caseDef.managerName}</p>
    <div className="aftermath-email__record">
      <strong>Your report:</strong> {VERDICT_TEXT[verdict](caseDef.supplierName)}{' '}
      {news.raised !== undefined && (news.raised
        ? `You raised this problem${
            news.confidence ? ` and called it ${CONFIDENCE_TEXT[news.confidence]}` : ''
          }.`
        : 'You did not raise this problem.')}
      {news.covered !== undefined &&
        (news.covered ? ' Your conditions covered it.' : ' Your conditions did not cover it.')}
      {(news.review?.conditions?.length || news.review?.conditionNote) ? (
        <details>
          <summary>{news.review.conditions?.length ? 'Your original conditions' : 'Your original note'}</summary>
          {news.review.conditions?.map((text) => <p key={text}>{text}</p>)}
          {news.review.conditionNote && <p>Your note · {news.review.conditionNote}</p>}
        </details>
      ) : null}
    </div>
    {news.review && (
      <Remediation caseDef={caseDef} review={news.review} />
    )}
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
  const openHandleRef = useRef<ScheduledCue | null>(null);
  useEffect(() => {
    ref.current?.showModal();
    // Opening moves focus to the button, which scrolls a long email to its end on phones.
    ref.current?.scrollTo(0, 0);
    if (prefersReducedMotion()) soundEngine.playSheetOpen('thin');
    return () => {
      openHandleRef.current?.cancel();
      openHandleRef.current = null;
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="aftermath-dialog aftermath-dialog--email paper-surface kind--email"
      aria-labelledby={labelledBy}
      onClose={() => {
        openHandleRef.current?.cancel();
        openHandleRef.current = null;
        onClose();
      }}
    >
      {children}
      <div className="envelope" aria-hidden="true">
        {/* The strip starts to tear off at 35% (168 ms) of envelope-tear. */}
        <span
          className="envelope__strip"
          onAnimationStart={(e) => {
            if (e.animationName !== 'envelope-tear' || prefersReducedMotion()) return;
            openHandleRef.current?.cancel();
            openHandleRef.current = soundEngine.scheduleFromAnimationEvent(
              e,
              ENVELOPE_TEAR_CONTACT_MS,
              () => soundEngine.playEnvelopeOpen(0),
              'EmailDialog:envelope-tear'
            );
          }}
        />
        <span className="envelope__body" />
      </div>
      <div className="aftermath-dialog__footer">
        <span>{note}</span>
        <button type="button" className="btn-mint" onClick={() => ref.current?.close()}>
          Back to work
        </button>
      </div>
    </dialog>
  );
};

interface EmailBarProps {
  inert: boolean;
  kicker: string;
  subject: string;
  onRead: () => void;
  onDismiss: () => void;
}

export const EmailBar: React.FC<EmailBarProps> = ({
  inert,
  kicker,
  subject,
  onRead,
  onDismiss,
}) => {
  const arriveRef = useRef<ScheduledCue | null>(null);
  useEffect(() => {
    if (prefersReducedMotion()) soundEngine.playEmailArrive();
    return () => {
      arriveRef.current?.cancel();
      arriveRef.current = null;
    };
  }, []);

  return (
    <div
      className="aftermath-bar paper-surface kind--email"
      role="status"
      inert={inert}
      onAnimationStart={(e) => {
        if (e.animationName !== 'email-drop' || prefersReducedMotion()) return;
        arriveRef.current?.cancel();
        arriveRef.current = soundEngine.scheduleFromAnimationEvent(
          e,
          EMAIL_DROP_CONTACT_MS,
          () => soundEngine.playEmailArrive(),
          'EmailBar:email-drop'
        );
      }}
    >
      <span>
        <span className="mono-timestamp">{kicker}</span>
        <strong className="aftermath-bar__subject">{subject}</strong>
      </span>
      <span className="aftermath-bar__actions">
        <button type="button" className="btn-mint" onClick={onRead}>
          Read email
        </button>
        <button type="button" className="btn-slate" onClick={onDismiss}>
          Later
        </button>
      </span>
    </div>
  );
};
