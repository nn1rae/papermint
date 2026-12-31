import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { loadCase } from '../activeCase';
import { soundEngine, type ScheduledCue } from '../engine/audio';
import { readAftermath, type AftermathNews } from '../engine/aftermath';
import { buildHistoryComparison } from '../engine/caseHistory';
import { loadCaseResults } from '../engine/caseSelector';
import { summariseCase, type CaseSummary } from '../engine/caseSummary';
import {
  EMAIL_DROP_CONTACT_MS,
  ENVELOPE_TEAR_CONTACT_MS,
  prefersReducedMotion,
} from '../engine/motion';
import type { CaseDefinition, VerdictChoice } from '../engine/types';
import { Remediation } from './Remediation';
import { captureOpener, restoreOpener } from './useCardDialog';

// Once a letter has fetched the papers, the same folder can be opened offline.
// A missing room must never stop the player reading the letter itself.
function loadLetterCase(caseId: string) {
  void import('../CaseRoom').catch(() => undefined);
  return loadCase(caseId);
}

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
  /** Offers an optional comparison of first-run advice, evidence and eventual outcome in case history. */
  showComparison?: boolean;
  /** Clarifies when the player is viewing a replay that this comparison belongs to the first report. */
  isReplay?: boolean;
  /** Optional already-loaded full case definition (avoids a network/chunk fetch when opened). */
  fullCase?: CaseDefinition;
}

const FINDING_STATUS_LABEL = {
  caught: 'Held up',
  misjudged: 'Partly right',
  wrong: 'False alarm',
  raised: 'Raised',
} as const;

const ALIGNMENT_LABEL = {
  recommended: 'Matched committee verdict',
  arguable: 'Arguable alternative',
  misaligned: 'Did not match committee verdict',
} as const;

function HistoryComparisonFold({
  caseId,
  news,
  isReplay,
  initialCase,
}: {
  caseId: string;
  news: AftermathNews;
  isReplay?: boolean;
  initialCase?: CaseDefinition;
}) {
  const [opened, setOpened] = useState(false);
  const [loadedCase, setLoadedCase] = useState<CaseDefinition | null | undefined>(initialCase);

  useEffect(() => {
    setLoadedCase(initialCase);
  }, [caseId, initialCase]);

  const loadFullCase = useCallback(() => {
    setLoadedCase(undefined);
    loadLetterCase(caseId).then(
      (source) => setLoadedCase(source),
      () => setLoadedCase(null)
    );
  }, [caseId]);

  const result = loadCaseResults()[caseId];
  if (!result?.aftermathTold || !result.verdict) return null;

  const comparison =
    opened && loadedCase ? buildHistoryComparison(loadedCase, result, news) : null;

  return (
    <details
      className="aftermath-compare"
      data-testid="aftermath-comparison"
      onToggle={(event) => {
        const isOpen = event.currentTarget.open;
        soundEngine.playCardSlide(isOpen);
        setOpened(isOpen);
        if (isOpen && !loadedCase) loadFullCase();
      }}
    >
      <summary>Compare original advice, evidence and outcome</summary>
      {opened && !loadedCase && (
        <p role="status" className="aftermath-compare__status">
          {loadedCase === null ? (
            <>
              Couldn’t load the case file for comparison.{' '}
              <button type="button" className="btn-slate" onClick={loadFullCase}>
                Try again
              </button>
            </>
          ) : (
            'Loading your first report…'
          )}
        </p>
      )}
      {comparison && (
        <div className="aftermath-compare__body">
          {isReplay && (
            <p className="aftermath-compare__replay" data-testid="aftermath-comparison-replay">
              This comparison uses your first filed report, not this replay.
            </p>
          )}
          <section className="aftermath-compare__section">
            <h4>Original advice (first report)</h4>
            <p>
              <strong>{comparison.originalAdvice.verdictLabel}</strong> · First-run mark:{' '}
              <strong>{comparison.originalAdvice.score} of 100</strong> (
              {ALIGNMENT_LABEL[comparison.originalAdvice.alignment]}; committee preferred{' '}
              {comparison.originalAdvice.committeeVerdictLabel}).
            </p>
            {comparison.originalAdvice.clauses.length > 0 && (
              <ul>
                {comparison.originalAdvice.clauses.map((clause) => (
                  <li key={clause}>{clause}</li>
                ))}
              </ul>
            )}
            {comparison.originalAdvice.conditionNote && (
              <p>
                <strong>Your note:</strong> {comparison.originalAdvice.conditionNote}
              </p>
            )}
            {comparison.originalAdvice.rationale && (
              <p>
                <strong>Your written reasons:</strong> {comparison.originalAdvice.rationale}
              </p>
            )}
          </section>

          <section className="aftermath-compare__section">
            <h4>Original evidence &amp; what was knowable then</h4>
            <p>{comparison.originalEvidence.summaryLine}</p>
            {comparison.originalEvidence.findings.length > 0 && (
              <ul>
                {comparison.originalEvidence.findings.map((item, idx) => (
                  <li key={`${item.title}-${idx}`}>
                    <strong>{item.title}</strong> ({FINDING_STATUS_LABEL[item.status]}
                    {item.confidence ? `, ${item.confidence}` : ''})
                    {item.sources.length > 0 && ` — pinned ${item.sources.join('; ')}`}
                  </li>
                ))}
              </ul>
            )}
            <p>
              <strong>Knowable at the time:</strong> {comparison.knowableAtTheTime.inTheFiles}{' '}
              {comparison.knowableAtTheTime.sources.length > 0 && (
                <>Sources in the folder: {comparison.knowableAtTheTime.sources.join('; ')}. </>
              )}
              {comparison.knowableAtTheTime.yourCoverage}
            </p>
            <p>
              <strong>Not knowable then:</strong> {comparison.knowableAtTheTime.notKnowableThen}
            </p>
          </section>

          <section className="aftermath-compare__section">
            <h4>Eventual outcome (client post received)</h4>
            <p>
              <strong>Client letter:</strong> “{comparison.eventualOutcome.firstLetterSubject}”
            </p>
            {comparison.eventualOutcome.reviewSummary && (
              <p>{comparison.eventualOutcome.reviewSummary}</p>
            )}
            {comparison.eventualOutcome.laterLetterSubject && (
              <p>
                <strong>Later update:</strong> “{comparison.eventualOutcome.laterLetterSubject}”
              </p>
            )}
            <p className="aftermath-compare__hindsight">{comparison.hindsightNote}</p>
          </section>
        </div>
      )}
    </details>
  );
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
      soundEngine.playCardSlide(event.currentTarget.open);
      if (!event.currentTarget.open || !ids?.length || loaded) return;
      loadLetterCase(caseDef.id).then(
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

export const AftermathEmail: React.FC<AftermathEmailProps> = ({
  caseDef,
  verdict,
  news: letter,
  showComparison = false,
  isReplay = false,
  fullCase,
}) => {
  const caseId = caseDef.id;
  const waiting = letter.review?.request === '' || letter.later?.body.length === 0;
  const [full, setFull] = useState<AftermathNews | null>();
  const [loadedCase, setLoadedCase] = useState<CaseDefinition | undefined>(fullCase);
  const load = useCallback(() => {
    loadLetterCase(caseId).then(
      (source) => {
        setLoadedCase(source);
        setFull(readAftermath(summariseCase(source), loadCaseResults()[caseId]));
      },
      () => setFull(null),
    );
  }, [caseId]);
  useEffect(() => {
    setLoadedCase(fullCase);
  }, [caseId, fullCase]);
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
      {showComparison && (
        <HistoryComparisonFold
          key={caseDef.id}
          caseId={caseDef.id}
          news={news}
          isReplay={isReplay}
          initialCase={loadedCase}
        />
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
  const openerRef = useRef<HTMLElement | null>(null);
  if (openerRef.current === null) openerRef.current = captureOpener();
  const openHandleRef = useRef<ScheduledCue | null>(null);
  useEffect(() => {
    const dialog = ref.current;
    const opener = openerRef.current;
    dialog?.showModal();
    // Place initial focus on the subject heading at the top, so long emails never start with focus off-screen.
    dialog?.scrollTo(0, 0);
    const heading = dialog?.querySelector<HTMLElement>(`#${CSS.escape(labelledBy)}`);
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
    if (prefersReducedMotion()) soundEngine.playSheetOpen('thin');
    return () => {
      openHandleRef.current?.cancel();
      openHandleRef.current = null;
      queueMicrotask(() => restoreOpener(opener));
    };
  }, [labelledBy]);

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
  /** Waits on the desk, unseen, while the player works on another page. */
  away: boolean;
  /** Only keeps the place free for somebody who comes in a moment. */
  isExpected?: boolean;
  kicker: string;
  subject: string;
  onRead: () => void;
  onDismiss: () => void;
  readLabel?: string;
  dismissLabel?: string;
  /** The sound of its arrival. */
  onArrive?: () => void;
}

/** On the Desk tab, while something waits on the desk and the player is on another page. */
export const DeskPost: React.FC = () => (
  <span className="desk-post">
    <svg viewBox="0 0 30 21" aria-hidden="true">
      <path className="desk-post__paper" d="M1 1h28v19H1z" />
      <path className="desk-post__flap" d="M1.5 2 15 12 28.5 2" />
    </svg>
    <span className="visually-hidden" role="status">
      Something is waiting on your desk
    </span>
  </span>
);

const arrivesByPost = () => soundEngine.playEmailArrive();

export const EmailBar: React.FC<EmailBarProps> = ({
  inert,
  away,
  isExpected = false,
  kicker,
  subject,
  onRead,
  onDismiss,
  readLabel = 'Read email',
  dismissLabel = 'Later',
  onArrive = arrivesByPost,
}) => {
  const arriveRef = useRef<ScheduledCue | null>(null);
  useEffect(() => {
    if (!isExpected && prefersReducedMotion()) onArrive();
    return () => {
      arriveRef.current?.cancel();
      arriveRef.current = null;
    };
  }, [onArrive, isExpected]);

  // It takes room above the desk. If that is off the screen, the page holds still.
  const barRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const bar = barRef.current!;
    if (away) return;
    const room = bar.offsetHeight + parseFloat(getComputedStyle(bar).marginTop);
    if (window.scrollY > room) window.scrollBy({ top: room, behavior: 'instant' });
    // Only when it arrives. A change of page scrolls by itself.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={barRef}
      // Hidden and not removed, so that it does not drop in again on every visit to the desk.
      className={`aftermath-bar paper-surface kind--email${away ? ' aftermath-bar--away' : isExpected ? ' aftermath-bar--expected' : ''}`}
      role="status"
      inert={inert || away || isExpected}
      onAnimationStart={(e) => {
        if (e.animationName !== 'email-drop' || prefersReducedMotion()) return;
        arriveRef.current?.cancel();
        arriveRef.current = soundEngine.scheduleFromAnimationEvent(
          e,
          EMAIL_DROP_CONTACT_MS,
          onArrive,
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
          {readLabel}
        </button>
        <button type="button" className="btn-slate" onClick={onDismiss}>
          {dismissLabel}
        </button>
      </span>
    </div>
  );
};
