import React, { useCallback, useEffect, useRef, useState } from 'react';
import { loadCase } from '../activeCase';
import { soundEngine, type ScheduledCue } from '../engine/audio';
import { readAftermath, type AftermathNews } from '../engine/aftermath';
import { loadCaseResults } from '../engine/caseSelector';
import { summariseCase, type CaseSummary } from '../engine/caseSummary';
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

function OriginalTerms({ caseDef, news }: Pick<AftermathEmailProps, 'caseDef' | 'news'>) {
  const ids = news.originalTerms?.clauseIds;
  const note = news.review?.conditionNote ?? news.originalTerms?.conditionNote;
  const [loaded, setLoaded] = React.useState<string[] | null>();
  const terms = news.review?.conditions ?? loaded;
  const hasClauses = ids?.length || terms?.length;
  if (!hasClauses && !note) return null;

  return (
    <details onToggle={event => {
      if (!event.currentTarget.open || !ids?.length || loaded) return;
      loadCase(caseDef.id).then(
        source => setLoaded(ids.flatMap(id => source.clauses?.find(c => c.id === id)?.text ?? [])),
        () => setLoaded(null),
      );
    }}>
      <summary>{hasClauses ? 'Your original conditions' : 'Your original note'}</summary>
      {terms?.map(text => <p key={text}>{text}</p>)}
      {ids?.length && !terms ? (
        <p role="status">{loaded === null ? 'Couldn’t load the case. Close and reopen to try again.' : 'Loading conditions…'}</p>
      ) : null}
      {ids && terms && terms.length < ids.length && <p>Some original wording is unavailable.</p>}
      {note && <p>Your note · {note}</p>}
    </details>
  );
}

export const AftermathEmail: React.FC<AftermathEmailProps> = ({ caseDef, verdict, news: letter }) => {
  const caseId = caseDef.id;
  const waiting = letter.review?.request === '' || letter.later?.body.length === 0;
  const [full, setFull] = useState<AftermathNews | null>();
  const load = useCallback(() => {
    loadCase(caseId).then(
      (source) => setFull(readAftermath(summariseCase(source), loadCaseResults()[caseId])),
      () => setFull(null),
    );
  }, [caseId]);
  useEffect(() => {
    if (waiting) load();
  }, [waiting, load]);
  const news = (waiting && full) || letter;
  const loadStatus = waiting && !full ? (
    <p role="status">
      {full === null ? 'Couldn’t load the rest of this letter. ' : 'Loading the rest of this letter…'}
      {full === null && (
        <button type="button" className="btn-slate" onClick={load}>Try again</button>
      )}
    </p>
  ) : null;

  return (
    <article className="aftermath-email paper-surface kind--email">
      {news.later ? (
        <>
          <p className="mono-timestamp">
            From {caseDef.managerName}, {caseDef.clientOrganisation} · Later
          </p>
          <h2 id="aftermath-subject" className="aftermath-email__subject">
            {news.later.subject}
          </h2>
          {news.later.body.length > 0 ? (
            <>
              {news.later.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p>{caseDef.managerName}</p>
            </>
          ) : (
            loadStatus
          )}
          <div className="aftermath-email__earlier">
            <p className="mono-timestamp">Earlier letter</p>
            <h3 className="aftermath-email__earlier-subject">{news.subject}</h3>
            {news.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>{caseDef.managerName}</p>
          </div>
        </>
      ) : (
        <>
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
        </>
      )}
      <div className="aftermath-email__record">
        <strong>Your report:</strong> {VERDICT_TEXT[verdict](caseDef.supplierName)}{' '}
        {news.raised !== undefined && (news.raised
          ? `You raised this problem${
              news.confidence ? ` and called it ${CONFIDENCE_TEXT[news.confidence]}` : ''
            }.`
          : 'You did not raise this problem.')}
        {news.covered !== undefined &&
          (news.covered ? ' Your conditions covered it.' : ' Your conditions did not cover it.')}
        <OriginalTerms key={caseDef.id} news={news} caseDef={caseDef} />
      </div>
      {news.review?.request && (
        <Remediation caseDef={caseDef} review={news.review} />
      )}
      {!news.later && loadStatus}
    </article>
  );
};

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
