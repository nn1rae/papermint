import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import type {
  CaseDefinition,
  DocumentRequestOption,
  EvidenceDocument,
  GameState,
} from '../engine/types';
import { PLAYABLE_CASES } from '../activeCase';
import { soundEngine } from '../engine/audio';
import { NOOR, type DeskTool } from '../engine/career';
import { pressFor } from '../engine/inkPad';
import { hasCatSlept, pushedAside } from '../engine/catNight';
import { hasArrived, objectOnDesk } from '../engine/deskObject';
import { isRequestListed } from '../engine/midweek';
import { loadCompletedCaseIds, stableHash } from '../engine/caseSelector';
import { filesInHand } from '../engine/filesInHand';
import { prefersReducedMotion } from '../engine/motion';
import type { Places } from '../engine/places';
import { inOrder } from '../engine/playerOrder';
import { pinnedPlaces, readingMinutes } from '../engine/pinRegistry';
import { getTotalSlots } from '../engine/storage';
import { lieOf, stationery, stickerPlace } from '../engine/stationery';
import { kindLabel, Sketch, Sticker } from './Artwork';
import { ObjectSpot } from './DeskObject';
import { DeskTools } from './DeskTools';
import { Planner } from './Planner';
import { ColleagueStamp } from './ColleagueStamp';
import { MistLight } from './WindowLight';

interface InvestigationDeskProps {
  caseDef: CaseDefinition;
  state: GameState;
  tools: readonly DeskTool[];
  fileSearch?: Places['fileSearch'];
  /** How far the drawing on the misted window has got. Undefined when the glass is clear. */
  mistMarks?: number;
  /** The mug is in the player's hand. A file that they click gets it. */
  mugInHand: boolean;
  onStandMug: (docId: string) => void;
  onLiftMug: () => void;
  onPutMugBack: () => void;
  onOpenDocument: (doc: EvidenceDocument, targetPinId?: string | null) => void;
  /** The player laid the files in this order. */
  onOrderFiles: (docIds: string[]) => void;
  onPickUpObject: () => void;
  onRequestDocument: (requestId: string) => void;
  onReadEmail: () => void;
}

const FILE_ARRIVE_DURATION_MS = 560;
const FILE_ARRIVE_CONTACT_OFFSET = 0.76;
const FILE_ARRIVE_CONTACT_MS = Math.round(FILE_ARRIVE_DURATION_MS * FILE_ARRIVE_CONTACT_OFFSET);

export const InvestigationDesk: React.FC<InvestigationDeskProps> = ({
  caseDef,
  state,
  tools,
  fileSearch,
  mistMarks,
  mugInHand,
  onStandMug,
  onLiftMug,
  onPutMugBack,
  onOpenDocument,
  onOrderFiles,
  onPickUpObject,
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

  // The case's own order, or the player's: nothing else, so the order never hints at importance
  const unlockedDocs = inOrder(
    caseDef.documents.filter((d) => unlockedSet.has(d.id)),
    state.deskOrder ?? [],
    (d) => d.id
  );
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
    if (!paper || prefersReducedMotion()) {
      if (prefersReducedMotion()) soundEngine.playFileArrives();
      return;
    }
    const to = paper.getBoundingClientRect();
    const x = request.from.left - to.left;
    const y = request.from.top - to.top;
    paper.style.zIndex = '60';
    // It flies over other slips, and a click there is for the slip.
    paper.style.pointerEvents = 'none';
    const flight = paper.animate?.(
      [
        { transform: `translate(${x}px, ${y}px) rotate(-6deg)`, easing: 'cubic-bezier(0.5, 0, 0.3, 1)' },
        {
          transform: 'translateY(8px) scale(1.04, 0.95) rotate(1deg)',
          offset: FILE_ARRIVE_CONTACT_OFFSET,
        },
        { transform: 'none' },
      ],
      FILE_ARRIVE_DURATION_MS
    );
    const land = () => {
      paper.style.zIndex = '';
      paper.style.pointerEvents = '';
    };
    if (!flight) {
      soundEngine.playFileArrives();
      return land();
    }
    const landing = soundEngine.scheduleOnAnimation(
      flight,
      FILE_ARRIVE_CONTACT_MS,
      () => soundEngine.playFileArrives(),
      'InvestigationDesk:file-arrives'
    );
    flight.onfinish = land;
    return () => {
      landing.cancel();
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
          {delivered && (
            <span className={`ink slip__done ${pressFor(req.id)}`} aria-hidden="true">
              Delivered
            </span>
          )}
        </div>
        <div className="slip__stub">
          <span className="slip__cost">
            <span className="slot-marks" aria-hidden="true">
              {Array.from({ length: req.slotCost }, (_, i) => (
                <i key={i} className={delivered ? 'is-punched' : undefined} />
              ))}
            </span>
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

  // Where the cat has slept, the files around that place are pushed aside until the player picks them up.
  const papers = useRef<HTMLUListElement>(null);
  const orderFiles = useRef(onOrderFiles);
  useEffect(() => {
    orderFiles.current = onOrderFiles;
  });
  useEffect(() => filesInHand(papers.current!, (ids) => flushSync(() => orderFiles.current(ids))), []);
  const [columns, setColumns] = useState(1);
  const catSlept = hasCatSlept(caseDef, state.slotsSpent);
  useLayoutEffect(() => {
    if (!catSlept || !papers.current) return;
    const list = papers.current;
    const count = () => setColumns(getComputedStyle(list).gridTemplateColumns.split(' ').length);
    count();
    window.addEventListener('resize', count);
    return () => window.removeEventListener('resize', count);
  }, [catSlept]);

  // It lies among the first files, in a place that goes by the case only. One that somebody left behind
  // lies after the last file, so that no file moves when it comes.
  const object = caseDef.deskObject;
  const isKept = !objectOnDesk(caseDef, state);
  const withObject = (papers: React.ReactNode[]) => {
    if (!object || !hasArrived(caseDef, state)) return papers;
    const place = object.leftBy ? papers.length : 1 + (stableHash(caseDef.id) % 4);
    const spot = (
      <ObjectSpot key={object.id} object={object} isKept={isKept} left={state.objectLeft} onPickUp={onPickUpObject} />
    );
    return [...papers.slice(0, place), spot, ...papers.slice(place)];
  };

  return (
    <div className="desk">
      <Planner
        caseId={caseDef.id}
        schedule={caseDef.schedule}
        slotsSpent={state.slotsSpent}
        log={state.timelineLog}
        deadline={caseDef.decisionDeadlineSummary}
        onReadEmail={onReadEmail}
      />

      {isFirstCase && state.findings.length === 0 && (
        <section className="first-steps paper-surface" aria-labelledby="first-steps-heading">
          <ColleagueStamp by={NOOR} on="first steps" />
          <h2 id="first-steps-heading">Your first case, in three steps</h2>
          <ol>
            <li>
              <strong>Read and pin.</strong> Open the files below and check whether the claims match
              the records. Select a line to pin it to your board.
            </li>
            <li>
              <strong>Spend your slots.</strong> Extra files and interviews cost time slots, and you
              cannot afford them all. You do not have to use every slot.
            </li>
            <li>
              <strong>Write your report.</strong> Under Report, join two or more pins from different
              sources into a finding if you prove a gap. Then choose a verdict. You file once.
            </li>
          </ol>
          <p className="signature">Noor</p>
        </section>
      )}

      <section className="desk-files" aria-labelledby="desk-files-heading">
        {mistMarks !== undefined && <MistLight marks={mistMarks} />}
        <div className="section-header-row">
          <div>
            <h2 id="desk-files-heading" className="section-title">
              On your desk
            </h2>
            <p className="section-subtitle">
              Every one of these looks official. Reading is free: open a file, and select a line to
              pin it. Drag the files into any order you like.
              {isFirstFullCase &&
                ' This is a full case, so there is a lot of paper. You do not have to read it all before you start.'}{' '}
              <strong>
                {openedCount} of {unlockedDocs.length} opened
              </strong>
            </p>
          </div>
        </div>

        {tools.length > 0 && (
          <DeskTools
            place={fileSearch}
            tools={tools}
            docs={openedDocs}
            onOpenLine={(line) => {
              const doc = openedDocs.find((d) => d.id === line.sourceId);
              if (doc) onOpenDocument(doc, line.pinId);
            }}
          />
        )}

        <ul ref={papers} className={`papers${mugInHand ? ' papers--mug' : ''}`}>
          {withObject(unlockedDocs.map((doc, i) => {
            const isOpened = openedSet.has(doc.id);
            const flags = pinnedPlaces(doc, pinnedIds);
            const pinned = flags.length;
            return (
              // The look goes by the case and the type of the file only, so it says nothing about the contents.
              <li
                key={doc.id}
                className={`paper-spot ${stationery(caseDef, doc.id)}`}
                style={{
                  ...stickerPlace(caseDef.id, doc.id),
                  ...lieOf(caseDef.id, doc.id, isOpened),
                  ...(catSlept && !state.tidied?.includes(doc.id) && pushedAside(i, columns)),
                }}
                data-lean="13"
                onPointerEnter={() => soundEngine.playHoverPaper()}
              >
                <button
                  type="button"
                  className={`paper paper--${doc.kind}${isOpened ? ' paper--opened' : ''}`}
                  data-doc-id={doc.id}
                  aria-keyshortcuts="Shift+ArrowLeft Shift+ArrowRight"
                  onClick={(e) => {
                    if (mugInHand && isOpened) onStandMug(doc.id);
                    else if ((e.target as Element).closest('.mug-mark--mug')) onLiftMug();
                    else onOpenDocument(doc);
                  }}
                >
                  <span className="paper__head">
                    <span className="paper__code">{doc.code}</span>
                    <span className="paper__type">{kindLabel(doc)}</span>
                    {pinned > 0 && <span className={`ink paper__pins ${pressFor(`${doc.id} ${pinned}`)}`}>{pinned} pinned</span>}
                  </span>
                  <span className="paper__title">{doc.title}</span>
                  <span className="visually-hidden">{doc.subtitle}</span>
                  <span className="paper__date">{doc.date}</span>
                  <Sketch kind={doc.kind} />
                  <span className="paper__state">
                    {isOpened ? 'Opened' : `Unread · ${readingMinutes(doc)} min`}
                  </span>
                  <Sticker doc={doc} />
                  {/* The player's own flags, as high on the edge as the line is in the file */}
                  {flags.map((place) => (
                    <i key={place} className="paper__flag" style={{ '--place': place } as React.CSSProperties} />
                  ))}
                  {(state.mugOn === doc.id || state.mugRings?.includes(doc.id)) && (
                    <span className={`mug-mark${state.mugOn === doc.id ? ' mug-mark--mug' : ''}`}>
                      <span className="visually-hidden">
                        {state.mugOn === doc.id ? 'Your cup stands here: you doubt it' : 'A ring from your cup: you doubted it'}
                      </span>
                    </span>
                  )}
                  {mugInHand && isOpened && <span className="visually-hidden">Stand your cup here</span>}
                </button>
              </li>
            );
          }))}
        </ul>
        <div role="status" className="mug-note">
          {mugInHand && (
            <div className="mug-hand paper-surface">
              <p>
                {openedCount > 0
                  ? 'Your cup is in your hand. Stand it on a file that you do not believe yet.'
                  : 'Your cup is in your hand. Read a file first, then stand it on what you do not believe.'}
              </p>
              <button type="button" className="quiet-text-btn" onClick={onPutMugBack}>
                Put it back
              </button>
            </div>
          )}
        </div>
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
