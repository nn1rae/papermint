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
import { countPinned, readingMinutes } from '../engine/pinRegistry';
import { getTotalSlots } from '../engine/storage';
import { DeskTools } from './DeskTools';
import { Planner } from './Planner';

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
  // A granted request keeps its place, so that the next one does not move under the pointer.
  const listedRequests = caseDef.documentRequests.filter(
    (r) => completedReqSet.has(r.id) || isRequestListed(caseDef, state, r.id)
  );
  const dataRoomRequests = listedRequests.filter((r) => !r.isPublicSearch);
  const searches = listedRequests.filter((r) => r.isPublicSearch);

  const openedDocs = useMemo(
    () => caseDef.documents.filter((d) => state.openedDocumentIds.includes(d.id)),
    [caseDef, state.openedDocumentIds]
  );
  const openedCount = unlockedDocs.filter((d) => openedSet.has(d.id)).length;

  // A requested file flies from its slip to its place on the desk. The page holds still.
  const requested = useRef<{ documentId: string; slip: HTMLElement; from: DOMRect } | null>(null);
  useLayoutEffect(() => {
    const request = requested.current;
    requested.current = null;
    if (!request) return;
    // The new file can add a row above the slip.
    window.scrollBy({ top: request.slip.getBoundingClientRect().top - request.from.top, behavior: 'instant' });
    const paper = document
      .querySelector(`[data-doc-id="${request.documentId}"]`)
      ?.closest<HTMLElement>('.paper-spot');
    if (!paper || prefersReducedMotion()) return;
    const to = paper.getBoundingClientRect();
    const x = request.from.left - to.left;
    const y = request.from.top - to.top;
    paper.style.zIndex = '60';
    const flight = paper.animate?.(
      [
        { transform: `translate(${x}px, ${y}px) rotate(-6deg)`, easing: 'cubic-bezier(0.5, 0, 0.3, 1)' },
        { transform: 'translateY(8px) scale(1.04, 0.95) rotate(1deg)', offset: 0.76 },
        { transform: 'none' },
      ],
      560
    );
    const land = () => {
      paper.style.zIndex = '';
    };
    if (!flight) return land();
    const landing = window.setTimeout(() => soundEngine.playCardDrop(), 420);
    flight.onfinish = land;
    return () => {
      window.clearTimeout(landing);
      flight.cancel();
      land();
    };
  }, [state.unlockedDocumentIds]);

  const renderSlip = (req: DocumentRequestOption) => {
    const delivered = caseDef.documents.find(
      (d) => d.id === req.documentId && completedReqSet.has(req.id)
    );
    const canAfford = remainingSlots >= req.slotCost;
    return (
      <li
        key={req.id}
        className={`slip${req.isPublicSearch ? ' slip--search' : ''}${delivered ? ' slip--delivered' : ''}`}
      >
        <div className="slip__what">
          <h3 id={`slip-${req.id}`} className="slip__title">
            {req.title}
          </h3>
          <p className="slip__detail">{req.description}</p>
          <p className="slip__from">{req.providerName}</p>
        </div>
        <div className="slip__stub">
          <span className="slip__cost">
            {delivered ? 'On your desk' : `${req.slotCost} slot${req.slotCost === 1 ? '' : 's'}`}
          </span>
          <button
            type="button"
            className="btn-slate"
            aria-describedby={`slip-${req.id}`}
            disabled={!delivered && !canAfford}
            onClick={(e) => {
              if (delivered) return onOpenDocument(delivered);
              const slip = e.currentTarget.closest<HTMLElement>('.slip');
              if (slip) {
                requested.current = {
                  documentId: req.documentId,
                  slip,
                  from: slip.getBoundingClientRect(),
                };
              }
              onRequestDocument(req.id);
            }}
          >
            {delivered
              ? 'Open file'
              : !canAfford
                ? 'Not enough slots'
                : req.isPublicSearch
                  ? 'Search'
                  : 'Request file'}
          </button>
        </div>
      </li>
    );
  };

  return (
    <div className="desk">
      <Planner
        schedule={caseDef.schedule}
        slotsSpent={state.slotsSpent}
        log={state.timelineLog}
        deadline={caseDef.decisionDeadlineSummary}
        onReadEmail={onReadEmail}
      />

      {isFirstCase && state.findings.length === 0 && (
        <section className="first-steps paper-surface" aria-labelledby="first-steps-heading">
          <h2 id="first-steps-heading">Your first case, in three steps</h2>
          <ol>
            <li>
              <strong>Read and pin.</strong> Open the files below and look for places where they
              disagree. Select a line to pin it to your board.
            </li>
            <li>
              <strong>Spend your slots.</strong> Extra files and interviews cost time slots, and you
              cannot afford them all. You do not have to use every slot.
            </li>
            <li>
              <strong>Write your report.</strong> Under Report, join two or more pins from different
              sources into a finding. Then choose a verdict. You file once.
            </li>
          </ol>
          <p className="signature">Noor</p>
        </section>
      )}

      <section aria-labelledby="desk-files-heading">
        <div className="section-header-row">
          <div>
            <h2 id="desk-files-heading" className="section-title">
              On your desk
            </h2>
            <p className="section-subtitle">
              Reading is free. Open any file, and select a line to pin it.
              {isFirstFullCase &&
                ' This is a full case, so there is a lot of paper. You do not have to read it all before you start.'}
            </p>
          </div>
          <span className="quiet-meta-pill">
            {openedCount} of {unlockedDocs.length} opened
          </span>
        </div>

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

        <ul className="papers">
          {unlockedDocs.map((doc) => {
            const isOpened = openedSet.has(doc.id);
            const pinned = countPinned(doc, pinnedIds);
            return (
              <li key={doc.id} className="paper-spot">
                {/* The look goes by the type of the file only, so it says nothing about the contents. */}
                <button
                  type="button"
                  className={`paper paper--${doc.kind}${isOpened ? ' paper--opened' : ''}`}
                  data-doc-id={doc.id}
                  onPointerEnter={() => soundEngine.playHoverPaper()}
                  onClick={() => onOpenDocument(doc)}
                >
                  <span className="paper__head">
                    <span>{doc.code}</span>
                    <span className="paper__status">{isOpened ? 'Opened' : 'Unread'}</span>
                  </span>
                  <span className="paper__type">{doc.categoryLabel}</span>
                  <span className="paper__title">{doc.title}</span>
                  <span className="paper__subtitle">{doc.subtitle}</span>
                  <span className="paper__foot">
                    <span>{doc.date}</span>
                    <span>{pinned > 0 ? `${pinned} pinned` : `${readingMinutes(doc)} min`}</span>
                  </span>
                  <span className="paper__art" aria-hidden="true" />
                  <span className="paper__flags" aria-hidden="true">
                    {Array.from({ length: Math.min(pinned, 6) }, (_, i) => (
                      <i key={i} />
                    ))}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="data-room-heading">
        <div className="section-header-row">
          <div>
            <h2 id="data-room-heading" className="section-title">
              Ask for more
            </h2>
            <p className="section-subtitle">
              Deeper records from the supplier and from your client. Each one costs time.
            </p>
          </div>
          <span className="quiet-meta-pill">
            {remainingSlots} slot{remainingSlots === 1 ? '' : 's'} left
          </span>
        </div>
        <ul className="slips">{dataRoomRequests.map(renderSlip)}</ul>
      </section>

      {searches.length > 0 && (
        <section aria-labelledby="public-search-heading">
          <div className="section-header-row">
            <div>
              <h2 id="public-search-heading" className="section-title">
                Public search
              </h2>
              <p className="section-subtitle">
                Look up the supplier’s name in public sources. You get every result, just as it was
                published.
              </p>
            </div>
          </div>
          <ul className="slips">{searches.map(renderSlip)}</ul>
        </section>
      )}
    </div>
  );
};
