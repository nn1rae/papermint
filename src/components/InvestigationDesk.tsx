import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import type {
  CaseDefinition,
  DocumentRequestOption,
  EvidenceDocument,
  GameState,
} from '../engine/types';
import { PLAYABLE_CASES } from '../activeCase';
import { soundEngine } from '../engine/audio';
import type { DeskTool } from '../engine/career';
import { isRequestListed } from '../engine/midweek';
import { loadCompletedCaseIds } from '../engine/caseSelector';
import { prefersReducedMotion } from '../engine/motion';
import { countPinned } from '../engine/pinRegistry';
import { formatSlotTimestamp, getDayIndex, getTotalSlots } from '../engine/storage';
import { DeskTools } from './DeskTools';
import { InteractiveEvidenceCard } from './InteractiveEvidenceCard';
import { HiddenButton } from './Secrets';

interface InvestigationDeskProps {
  caseDef: CaseDefinition;
  state: GameState;
  tools: readonly DeskTool[];
  onOpenDocument: (doc: EvidenceDocument, targetPinId?: string | null) => void;
  onRequestDocument: (requestId: string) => void;
  onReadEmail: () => void;
}

export const InvestigationDesk: React.FC<InvestigationDeskProps> = ({
  caseDef,
  state,
  tools,
  onOpenDocument,
  onRequestDocument,
  onReadEmail,
}) => {
  const [logExpanded, setLogExpanded] = useState<boolean>(false);
  const [isFirstCase] = useState(() => loadCompletedCaseIds().length === 0);
  const [isFirstFullCase] = useState(() => {
    const done = loadCompletedCaseIds();
    return !caseDef.isShort && !PLAYABLE_CASES.some((c) => !c.isShort && done.includes(c.id));
  });

  const totalSlots = getTotalSlots(caseDef.schedule);
  const remainingSlots = Math.max(0, totalSlots - state.slotsSpent);
  const unlockedSet = new Set(state.unlockedDocumentIds);
  const openedSet = new Set(state.openedDocumentIds);
  const completedReqSet = new Set(state.completedRequestIds);
  const pinnedIds = new Set(state.pins.map((p) => p.pinId));

  // Preserve case definition order strictly so document order never hints at importance
  const unlockedDocs = caseDef.documents.filter((d) => unlockedSet.has(d.id));
  const pendingRequests = caseDef.documentRequests.filter(
    (r) => !completedReqSet.has(r.id) && isRequestListed(caseDef, state, r.id)
  );
  const dataRoomRequests = pendingRequests.filter((r) => !r.isPublicSearch);
  const searches = pendingRequests.filter((r) => r.isPublicSearch);

  const openedDocs = useMemo(
    () => caseDef.documents.filter((d) => state.openedDocumentIds.includes(d.id)),
    [caseDef, state.openedDocumentIds]
  );
  const openedCount = unlockedDocs.filter((d) => openedSet.has(d.id)).length;
  const currentDayIdx = getDayIndex(caseDef.schedule, state.slotsSpent);

  // A requested file flies from its request card to its place on the desk.
  const requested = useRef<{ documentId: string; from: DOMRect } | null>(null);
  useLayoutEffect(() => {
    const request = requested.current;
    requested.current = null;
    if (!request) return;
    const card = document
      .querySelector(`[data-doc-id="${request.documentId}"]`)
      ?.closest<HTMLElement>('.tilt-stage');
    if (!card) return;
    // On a phone the desk is far above the request, so bring the new file into view first.
    card.scrollIntoView({ block: 'nearest' });
    // The request button is gone, and the focus with it.
    card.querySelector<HTMLElement>('[data-doc-id]')?.focus({ preventScroll: true });
    if (prefersReducedMotion()) return;
    const to = card.getBoundingClientRect();
    const x = request.from.left - to.left;
    const y = request.from.top - to.top;
    card.style.zIndex = '20';
    const flight = card.animate?.(
      [
        { transform: `translate(${x}px, ${y}px) rotate(-5deg)`, easing: 'cubic-bezier(0.5, 0, 0.3, 1)' },
        { transform: 'translateY(8px) scale(1.05, 0.93) rotate(1deg)', offset: 0.72 },
        { transform: 'translateY(-5px) rotate(-0.5deg)', offset: 0.86 },
        { transform: 'none' },
      ],
      460
    );
    const land = () => {
      card.style.zIndex = '';
    };
    if (!flight) return land();
    const landing = window.setTimeout(() => soundEngine.playCardDrop(), 330);
    flight.onfinish = land;
    return () => {
      window.clearTimeout(landing);
      flight.cancel();
      land();
    };
  }, [state.unlockedDocumentIds]);

  const visibleLog = logExpanded
    ? [...state.timelineLog].reverse()
    : [...state.timelineLog].reverse().slice(0, 5);

  const renderRequest = (req: DocumentRequestOption) => {
    const canAfford = remainingSlots >= req.slotCost && !state.submission;
    return (
      <InteractiveEvidenceCard key={req.id} variant="request">
        <div className="request-tile">
          <div className="tilt-depth-pop">
            <div className="doc-tile__meta-row">
              <span className="mono-timestamp" style={{ color: 'var(--text-secondary)' }}>
                {req.providerName}
              </span>
              <span className="slot-cost-tag">
                {req.slotCost} slot{req.slotCost === 1 ? '' : 's'}
              </span>
            </div>
            <h3 className="request-tile__title">{req.title}</h3>
            <p className="doc-tile__subtitle">{req.description}</p>
          </div>

          <button
            type="button"
            className="btn-outline-mint tilt-depth-pop"
            disabled={!canAfford}
            onClick={(e) => {
              const tile = e.currentTarget.closest('.tilt-stage');
              if (tile) {
                requested.current = {
                  documentId: req.documentId,
                  from: tile.getBoundingClientRect(),
                };
              }
              onRequestDocument(req.id);
            }}
            style={{ width: '100%' }}
          >
            {canAfford
              ? `${req.isPublicSearch ? 'SEARCH' : 'REQUEST FILE'} (-${req.slotCost} SLOT${req.slotCost === 1 ? '' : 'S'})`
              : 'INSUFFICIENT SLOTS'}
          </button>
        </div>
      </InteractiveEvidenceCard>
    );
  };

  return (
    <div className="desk-grid">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '52px' }}>
        {tools.length > 0 && (
          <DeskTools
            tools={tools}
            docs={openedDocs}
            onOpenLine={(line) => {
              const doc = openedDocs.find((d) => d.id === line.sourceId);
              if (doc) onOpenDocument(doc, line.pinId);
            }}
          />
        )}

        {isFirstCase && state.findings.length === 0 && (
          <section className="first-steps" aria-labelledby="first-steps-heading">
            <h2 id="first-steps-heading" className="mono-kicker">
              YOUR FIRST CASE, IN THREE STEPS
            </h2>
            <ol>
              <li>
                <strong>Read and pin.</strong> Open the files below and look for places where they
                disagree. Select a line to pin it to your board.
              </li>
              <li>
                <strong>Spend your slots.</strong> Extra files and interviews cost time slots, and
                you cannot afford them all. You do not have to use every slot.
              </li>
              <li>
                <strong>Write your report.</strong> Under Findings &amp; Verdict, join two or more
                pins from different sources into a finding. Then choose a verdict. You file once.
              </li>
            </ol>
          </section>
        )}

        {/* Evidence Files on Desk */}
        <section aria-labelledby="desk-files-heading">
          <div className="section-header-row">
            <div>
              <h2 id="desk-files-heading" className="section-title">
                Evidence on Your Desk
              </h2>
              <p className="section-subtitle">
                Reading is free. Open any file, and select a line to pin it.
                {isFirstFullCase &&
                  ' This is a full case, so there is a lot of paper. You do not have to read it all before you start.'}
              </p>
            </div>
            <span className="quiet-meta-pill">
              {openedCount} / {unlockedDocs.length} opened
            </span>
          </div>

          <div className="evidence-cards-grid">
            {unlockedDocs.map((doc) => {
              const isOpened = openedSet.has(doc.id);
              const pinCountInDoc = countPinned(doc, pinnedIds);

              return (
                <InteractiveEvidenceCard key={doc.id} variant="folder">
                  <button
                    type="button"
                    className="doc-tile"
                    data-doc-id={doc.id}
                    onClick={() => onOpenDocument(doc)}
                  >
                    <div className="tilt-depth-pop" style={{ width: '100%' }}>
                      <div className="doc-tile__meta-row">
                        <span className="mono-timestamp" style={{ color: 'var(--text-secondary)' }}>
                          {doc.code} · {doc.categoryLabel}
                        </span>
                        <span
                          className={
                            isOpened ? 'status-dot status-dot--opened' : 'status-dot status-dot--unread'
                          }
                        >
                          {isOpened ? 'Opened' : 'Unread'}
                        </span>
                      </div>
                      <div style={{ marginTop: '10px' }}>
                        <span className="doc-tile__title">{doc.title}</span>
                      </div>
                      <p className="doc-tile__subtitle">{doc.subtitle}</p>
                    </div>

                    <div className="tilt-depth-pop doc-tile__footer">
                      <span className="mono-timestamp" style={{ color: 'var(--text-secondary)' }}>
                        {doc.date}
                      </span>
                      {pinCountInDoc > 0 && (
                        <span className="mono-timestamp" style={{ color: 'var(--accent-mint)' }}>
                          {pinCountInDoc} pinned
                        </span>
                      )}
                    </div>
                  </button>
                </InteractiveEvidenceCard>
              );
            })}
          </div>
        </section>

        {/* Data Room Document Requests (Costs Slots) */}
        <section aria-labelledby="data-room-heading" className="desk-section-divider">
          <div className="section-header-row">
            <div>
              <h2 id="data-room-heading" className="section-title">
                Data Room Requests
              </h2>
              <p className="section-subtitle">
                Request deeper records from the supplier or internal teams. Each pull costs working slots.
              </p>
            </div>
            <span className="quiet-meta-pill">
              {remainingSlots} slot{remainingSlots === 1 ? '' : 's'} remaining
            </span>
          </div>

          {dataRoomRequests.length === 0 ? (
            <div className="empty-calm-box">
              All available document requests in this engagement have been fulfilled.
            </div>
          ) : (
            <div className="evidence-cards-grid">
              {dataRoomRequests.map(renderRequest)}
            </div>
          )}
        </section>

        {searches.length > 0 && (
          <section aria-labelledby="public-search-heading" className="desk-section-divider">
            <div className="section-header-row">
              <div>
                <h2 id="public-search-heading" className="section-title">
                  Public Search
                </h2>
                <p className="section-subtitle">
                  Look up the supplier’s name in public sources. You get every result, just as it was
                  published.
                </p>
              </div>
            </div>
            <div className="evidence-cards-grid">{searches.map(renderRequest)}</div>
          </section>
        )}
      </div>

      {/* Right Rail: Calm, Borderless Five-Day Investigation Log */}
      <aside className="timeline-rail-panel" aria-labelledby="timeline-log-heading">
        <div className="mono-timestamp" style={{ color: 'var(--accent-mint)' }}>
          INVESTIGATION LOG
        </div>
        <h2 id="timeline-log-heading" style={{ margin: '4px 0 14px', fontSize: '1.18rem', fontWeight: 700 }}>
          {formatSlotTimestamp(caseDef.schedule, state.slotsSpent)}
        </h2>

        {/* Compact progress strip, one cell per day */}
        <div className="day-strip" role="group" aria-label="Working days progress">
          {caseDef.schedule.days.map((day, idx) => {
            const isCurrent = idx === currentDayIdx && state.slotsSpent < totalSlots;
            const isPast = idx < currentDayIdx || state.slotsSpent >= totalSlots;
            return (
              <div
                key={day}
                className={[
                  'day-strip__cell',
                  isCurrent ? 'day-strip__cell--current' : '',
                  isPast && !isCurrent ? 'day-strip__cell--past' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                {idx === caseDef.schedule.days.length - 1 ? (
                  <HiddenButton secret="deadline" clicks={3}>
                    {day.slice(0, 3)}
                  </HiddenButton>
                ) : (
                  day.slice(0, 3)
                )}
              </div>
            );
          })}
        </div>

        <ol className="storystream-list">
          {visibleLog.map((entry) => (
            <li key={entry.id} className="storystream-item">
              <div className="mono-timestamp" style={{ color: 'var(--text-secondary)', fontSize: '0.64rem' }}>
                {entry.timestampLabel}
              </div>
              <div className="storystream-entry-body">
                <div style={{ fontWeight: 600, fontSize: '0.9rem', lineHeight: 1.3 }}>
                  {entry.headline}
                </div>
                {entry.detail && (
                  <p
                    style={{
                      margin: '3px 0 0',
                      fontSize: '0.8rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.4,
                    }}
                  >
                    {entry.detail}
                  </p>
                )}
                {entry.id.startsWith('log-midweek-') && (
                  <button type="button" className="quiet-text-btn" onClick={onReadEmail}>
                    Read email
                  </button>
                )}
              </div>
            </li>
          ))}
        </ol>

        {state.timelineLog.length > 5 && (
          <button
            type="button"
            className="quiet-text-btn"
            style={{ marginTop: '14px' }}
            onClick={() => setLogExpanded((v) => !v)}
          >
            {logExpanded
              ? 'Show recent only'
              : `Show all ${state.timelineLog.length} log entries`}
          </button>
        )}
      </aside>
    </div>
  );
};
