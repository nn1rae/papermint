import React, { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type {
  BriefDocument,
  CaseDefinition,
  CertificateDocument,
  DiagramDocument,
  EmailDocument,
  EvidenceDocument,
  LogDocument,
  MeetingNotesDocument,
  OrgChartDocument,
  PinnableTextUnit,
  PolicyDocument,
  QuestionnaireDocument,
  RegisterDocument,
} from '../engine/types';
import { soundEngine } from '../engine/audio';
import { prefersReducedMotion } from '../engine/motion';
import { countPinned } from '../engine/pinRegistry';
import { findLine, goToSpot, type Places } from '../engine/places';
import { stationery, stickerPlace } from '../engine/stationery';
import { Autograph, Crest, kindLabel, Sticker } from './Artwork';
import { Glossed } from './Glossary';
import { LineCard } from './LineCard';
import { Pinnable, pinProps } from './Pinnable';
import { captureOpener, restoreOpener } from './useCardDialog';

interface DocumentSheetProps {
  caseDef: Pick<CaseDefinition, 'id' | 'documents'>;
  document: EvidenceDocument;
  pinnedIds: Set<string>;
  highlightPinId?: string | null;
  /** Keep the highlight on resume without repeating the jump. */
  markedLine?: string;
  comparison?: Places['comparison'];
  /** Where the player was in this file */
  place?: Places['sources'][string];
  /** Other opened files to read beside this one. Missing in a five-minute case until the player earns the tool. */
  compareWith?: readonly EvidenceDocument[];
  /** The next file on the desk that nobody has opened yet. */
  nextUnread?: EvidenceDocument;
  onOpenNext?: (doc: EvidenceDocument) => void;
  onTogglePin: (pinId: string) => void;
  /** The pages of the report that the last pin can go on, under the buttons */
  pinToPage?: React.ReactNode;
  onClose: () => void;
  onOpenBoard: () => void;
  /** Written under the last line of a file. It is not evidence, so it cannot be pinned. */
  underneath?: (docId: string) => React.ReactNode;
}

interface Pins {
  pinnedIds: Set<string>;
  highlightPinId?: string | null;
  onTogglePin: (pinId: string) => void;
  /** The heading that names the dialog. A file beside the open one has none. */
  titleId?: string;
}

const PinContext = createContext<Pins>({ pinnedIds: new Set(), onTogglePin: () => {} });

export const DocumentSheet: React.FC<DocumentSheetProps> = ({
  caseDef,
  document,
  pinnedIds,
  highlightPinId,
  markedLine,
  comparison,
  place,
  compareWith = [],
  nextUnread,
  onOpenNext,
  onTogglePin,
  onClose,
  onOpenBoard,
  underneath,
  pinToPage,
}) => {
  const backdropRef = useRef<HTMLDivElement>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  // Read while rendering, because the page behind loses its focus as soon as the sheet is there.
  const [opener] = useState(() => captureOpener());
  const nextOpenedDocId = useRef<string | null>(null);
  const compareRef = useRef<HTMLSelectElement>(null);
  const readingLine = useRef<Element | null>(null);
  const otherSheet = useRef<HTMLDivElement>(null);
  const [besideId, setBesideId] = useState(() => compareWith.find((doc) => doc.id === comparison?.id)?.id ?? '');
  const beside = compareWith.find((d) => d.id === besideId);
  const besideRef = useRef(beside);
  besideRef.current = beside;

  useLayoutEffect(() => {
    const other = otherSheet.current;
    if (!other || !comparison) return;
    goToSpot(comparison.spot, other, other);
    backdropRef.current!.scrollTop = comparison.top ?? 0;
  }, [comparison]);

  // When the paper changes width, a line is a better bookmark than a pixel offset.
  const compare = (next: string) => {
    const sheet = sheetRef.current!;
    if (Boolean(next) !== Boolean(beside) && (beside ? sheet : backdropRef.current!).scrollTop > 0) {
      const paper = sheet.getBoundingClientRect();
      const top = beside ? paper.top : toolbarRef.current!.getBoundingClientRect().bottom;
      const bottom = beside ? paper.bottom : window.innerHeight;
      for (const line of sheet.querySelectorAll('[data-pin-id]')) {
        const rect = line.getBoundingClientRect();
        if (rect.bottom > top && rect.top < bottom) {
          readingLine.current = line;
          break;
        }
      }
    }
    soundEngine.playCompareSlide(Boolean(next));
    if (comparison) {
      comparison.id = next || undefined;
      delete comparison.spot;
      delete comparison.top;
    }
    setBesideId(next);
    compareRef.current?.focus({ preventScroll: true });
  };

  useLayoutEffect(() => {
    const line = readingLine.current;
    readingLine.current = null;
    if (!line) return;
    line.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, [besideId]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(
    () => () => {
      const nextId = nextOpenedDocId.current;
      const target =
        (nextId && window.document.querySelector<HTMLElement>(`[data-doc-id="${CSS.escape(nextId)}"]`)) ||
        opener;
      queueMicrotask(() => {
        restoreOpener(target);
        if (nextId && target && window.document.activeElement === target) {
          target.scrollIntoView({ block: 'nearest', behavior: 'instant' });
        }
      });
    },
    [opener]
  );

  // Focus on the part that scrolls, so that the arrow keys move the document.
  const placeRef = useRef(place);
  placeRef.current = place;
  useLayoutEffect(() => {
    const sheet = sheetRef.current;
    goToSpot(placeRef.current?.spot, besideRef.current ? sheet : backdropRef.current, sheet);
    // With the keyboard, the player goes on from the line itself.
    const line = window.document.documentElement.dataset.input !== 'pointer' && findLine(sheet, placeRef.current?.touched);
    (line || backdropRef.current)?.focus({ preventScroll: true });
  }, [document.id]);

  useEffect(() => {
    if (highlightPinId && sheetRef.current) {
      const target = sheetRef.current.querySelector(
        `[data-pin-id="${CSS.escape(highlightPinId)}"]`
      ) as HTMLElement | null;
      if (target) {
        target.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'center',
        });
        target.focus({ preventScroll: true });
      }
    }
  }, [highlightPinId, document.id]);

  return (
    <div
      ref={backdropRef}
      tabIndex={-1}
      className={beside ? 'sheet-backdrop sheet-backdrop--pair' : 'sheet-backdrop'}
      role="dialog"
      aria-modal="true"
      aria-labelledby="sheet-doc-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div ref={toolbarRef} className="white-sheet__toolbar">
        <div className="sheet-bar__what">
          <p>
            <strong>{document.code}</strong> <span>{kindLabel(document)}</span>
          </p>
          <p>
            {countPinned(document, pinnedIds)} pinned · <span className="key-hint">Select</span>
            <span className="touch-hint">Tap</span> a line to pin it
          </p>
        </div>
        {compareWith.length > 0 && (
          <select
            ref={compareRef}
            aria-label="Open another file beside this one"
            className="sheet-beside-select"
            value={besideId}
            onChange={(e) => compare(e.target.value)}
          >
            <option value="">Side by side…</option>
            {compareWith.map((d) => (
              <option key={d.id} value={d.id}>
                {d.code} · {d.title}
              </option>
            ))}
          </select>
        )}
        <button type="button" className="btn-slate" onClick={onOpenBoard}>
          Board
        </button>
        <button type="button" className="btn-slate" onClick={onClose}>
          Close<span className="key-hint"> [Esc]</span>
        </button>
        {pinToPage}
      </div>

      <div
        key={document.id}
        className={`white-sheet sheet--${document.kind} ${stationery(caseDef, document.id)}`}
        style={stickerPlace(caseDef.id, document.id)}
        ref={sheetRef}
      >
        <div className="white-sheet__body">
          <PinContext value={{ pinnedIds, highlightPinId: highlightPinId ?? markedLine, onTogglePin, titleId: 'sheet-doc-title' }}>
            <DocumentBody doc={document} />
          </PinContext>
          {underneath?.(document.id)}
        </div>
        <LineCard pinId={highlightPinId || markedLine ? undefined : place?.touched} page={sheetRef} />
      </div>
      <div className="sheet-end">
        {nextUnread && onOpenNext && (
          <button
            type="button"
            className="btn-mint"
            onClick={() => {
              nextOpenedDocId.current = nextUnread.id;
              onOpenNext(nextUnread);
            }}
          >
            Next unread file: {nextUnread.code}
          </button>
        )}
        <button type="button" className="btn-slate" onClick={onClose}>
          Back to work
        </button>
      </div>

      {beside && (
        <div key={beside.id} className="sheet-beside" data-testid="sheet-beside">
          <div className="white-sheet__toolbar">
            <div className="sheet-bar__what">
              <p>
                <strong>{beside.code}</strong> <span>{kindLabel(beside)}</span>
              </p>
            </div>
            <button
              type="button"
              className="btn-slate"
              onClick={() => compare('')}
            >
              Put back
            </button>
          </div>
          <div
            ref={otherSheet}
            className={`white-sheet sheet--${beside.kind} ${stationery(caseDef, beside.id)}`}
            style={stickerPlace(caseDef.id, beside.id)}
          >
            <div className="white-sheet__body">
              <PinContext value={{ pinnedIds, onTogglePin }}>
                <DocumentBody doc={beside} />
              </PinContext>
              {underneath?.(beside.id)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const DocumentBody: React.FC<{ doc: EvidenceDocument }> = ({ doc }) => {
  switch (doc.kind) {
    case 'brief':
      return <Brief doc={doc} />;
    case 'questionnaire':
      return <Questionnaire doc={doc} />;
    case 'policy':
      return <Policy doc={doc} />;
    case 'email':
      return <Emails doc={doc} />;
    case 'log':
      return <Log doc={doc} />;
    case 'diagram':
      return <Diagram doc={doc} />;
    case 'certificate':
      return <Certificate doc={doc} />;
    case 'orgchart':
      return <OrgChart doc={doc} />;
    case 'notes':
      return <Notes doc={doc} />;
    case 'register':
      return <Register doc={doc} />;
  }
};

/** One pinnable text. The children replace its words, or go before them as a `label`. */
const Line: React.FC<{
  pin: Pick<PinnableTextUnit, 'pinId'> & { text?: string };
  label?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}> = ({ pin, label, className, children }) => {
  const { pinnedIds, highlightPinId, onTogglePin } = useContext(PinContext);
  return (
    <Pinnable
      pinId={pin.pinId}
      isPinned={pinnedIds.has(pin.pinId)}
      isJumpTarget={highlightPinId === pin.pinId}
      onTogglePin={onTogglePin}
      className={className}
    >
      {label}
      {children ?? <Glossed text={pin.text ?? ''} />}
    </Pinnable>
  );
};

const Head: React.FC<{
  doc: EvidenceDocument;
  kicker: React.ReactNode;
  meta?: React.ReactNode;
  children?: React.ReactNode;
}> = ({ doc, kicker, meta, children }) => (
  <header className="sheet-head">
    <div className="sheet-head__text">
      <p className="mono-kicker">{kicker}</p>
      <h2 id={useContext(PinContext).titleId}>{doc.title}</h2>
      {doc.subtitle && <p className="sheet-head__subtitle">{doc.subtitle}</p>}
      {meta && <p className="sheet-head__meta">{meta}</p>}
    </div>
    {doc.kind !== 'policy' && <Sticker doc={doc} pressable />}
    {children && <div className="sheet-head__note">{children}</div>}
  </header>
);

const Facts: React.FC<{ rows: readonly { label: string; pin: PinnableTextUnit }[] }> = ({
  rows,
}) => (
  <dl className="sheet-facts">
    {rows.map(({ label, pin }) => (
      <div key={pin.pinId}>
        <dt>{label}</dt>
        <dd>
          <Line pin={pin} />
        </dd>
      </div>
    ))}
  </dl>
);

const Brief: React.FC<{ doc: BriefDocument }> = ({ doc }) => (
  <>
    <Head
      doc={doc}
      kicker={kindLabel(doc)}
      meta={
        <>
          <span>{doc.date}</span> <span>Ref {doc.code}</span>
        </>
      }
    />
    <p className="sheet-route">
      <span>
        <strong>From</strong> {doc.fromRole}
      </span>
      <span>
        <strong>To</strong> {doc.toRole}
      </span>
    </p>
    <Facts rows={doc.metadataRows.map((row) => ({ label: row.label, pin: row.valuePin }))} />
    <div className="sheet-prose">
      {doc.paragraphs.map((p) => (
        <Line key={p.pinId} pin={p} />
      ))}
    </div>
  </>
);

const Questionnaire: React.FC<{ doc: QuestionnaireDocument }> = ({ doc }) => (
  <>
    <Head
      doc={doc}
      kicker={`Self-assessment · ${doc.respondentOrg}`}
      meta={
        <>
          <span>Sent {doc.date}</span> <span>By {doc.author}</span>
        </>
      }
    >
      <Line pin={doc.attestationPin} label={<strong>Statement: </strong>} />
    </Head>
    <table className="saq-table">
      <thead>
        <tr>
          <th>Ref</th>
          <th>Question</th>
          <th>Answer</th>
          <th>Supplier’s notes</th>
        </tr>
      </thead>
      <tbody>
        {doc.rows.map((row) => (
          <tr key={row.rowId}>
            <td>
              <strong>{row.refCode}</strong>
              <br />
              {row.domain}
            </td>
            <td data-label="Question">
              <Line pin={row.questionPin} />
            </td>
            <td data-label="Answer">
              <Line pin={row.answerPin} />
            </td>
            <td data-label="Supplier’s notes">
              <Line pin={row.commentaryPin} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </>
);

const Policy: React.FC<{ doc: PolicyDocument }> = ({ doc }) => (
  <>
    <Sticker doc={doc} />
    <Head doc={doc} kicker={`Policy · ${doc.code}`} />
    <Facts
      rows={[
        { label: 'Version and date', pin: doc.docControl.versionPin },
        { label: 'Owner', pin: doc.docControl.ownerPin },
        { label: 'Review cycle', pin: doc.docControl.reviewCyclePin },
        { label: 'Classification', pin: doc.docControl.classificationPin },
      ]}
    />
    {doc.sections.map((sec) => (
      <section key={sec.number}>
        <h3>
          {sec.number} {sec.heading}
        </h3>
        <div className="sheet-prose">
          {sec.clauses.map((clause) => (
            <Line key={clause.pinId} pin={clause} />
          ))}
        </div>
      </section>
    ))}
    {doc.revisionNotes && doc.revisionNotes.length > 0 && (
      <div className="sheet-small">
        <h3>Revision history</h3>
        {doc.revisionNotes.map((note) => (
          <Line key={note.pinId} pin={note} />
        ))}
      </div>
    )}
  </>
);

const Emails: React.FC<{ doc: EmailDocument }> = ({ doc }) => (
  <>
    <Head
      doc={doc}
      kicker={`Printout · ${doc.messages.length} message${doc.messages.length === 1 ? '' : 's'}`}
    />
    {doc.messages.map((msg) => (
      <article key={msg.messageId} className="email-card">
        <Line pin={msg.headerPin} className="email-card__header">
          <span>
            <b>From</b> {msg.from}
          </span>
          <span>
            <b>To</b> {msg.to}
          </span>
          {msg.cc && (
            <span>
              <b>Cc</b> {msg.cc}
            </span>
          )}
          <span>
            <b>Sent</b> {msg.sentAt}
          </span>
          <span>
            <b>Subject</b> <strong>{msg.subject}</strong>
          </span>
        </Line>
        <div className="sheet-prose">
          {msg.bodyParagraphs.map((p) => (
            <Line key={p.pinId} pin={p} />
          ))}
          {msg.signature && <p className="email-card__signature">{msg.signature}</p>}
        </div>
      </article>
    ))}
  </>
);

const Log: React.FC<{ doc: LogDocument }> = ({ doc }) => (
  <>
    <Head doc={doc} kicker={`Printout · ${doc.systemName}`}>
      <Line pin={doc.queryWindowPin} />
    </Head>
    <div className="log-table-wrap">
      <div className="log-row log-row--header">
        <div className="log-row__primary">
          {/* Most logs keep UK time. A “Z” on the time marks UTC. */}
          <span>{doc.entries[0].timestamp.endsWith('Z') ? 'Time (UTC)' : 'Time'}</span>
          <span>Actor</span>
          <span>{doc.sourceHeading ?? 'Source IP'}</span>
          <span>Action</span>
          <span>Target and outcome</span>
        </div>
      </div>
      {doc.entries.map((entry) => (
        <Line key={entry.pinId} pin={entry} className="log-row">
          <div className="log-row__primary">
            <span data-label="Time">{entry.timestamp}</span>
            <span data-label="Actor">{entry.actor}</span>
            <span data-label={doc.sourceHeading ?? 'Source IP'}>{entry.sourceIp}</span>
            <span data-label="Action">
              {/* A long code may only break after an underscore. */}
              {entry.action.split('_').map((part, i) => (
                <React.Fragment key={i}>
                  {i > 0 && '_'}
                  {i > 0 && <wbr />}
                  {part}
                </React.Fragment>
              ))}
            </span>
            <span data-label="Target">
              {entry.target} <strong>[{entry.outcome}]</strong>
            </span>
          </div>
          <div className="log-row__detail">{entry.detail}</div>
        </Line>
      ))}
    </div>
  </>
);

/** The largest type, up to `size`, at which a label fits its box. The letters are about half as wide. */
const fitType = (text: string, width: number, size: number) =>
  Math.min(size, width / (text.length * 0.51));

const Diagram: React.FC<{ doc: DiagramDocument }> = ({ doc }) => {
  const { pinnedIds, highlightPinId, onTogglePin } = useContext(PinContext);
  const nodes = new Map(doc.nodes.map((n) => [n.id, n]));
  const shape = (pinId: string, name: string) => ({
    ...pinProps(pinId, pinnedIds.has(pinId), onTogglePin),
    className: highlightPinId === pinId ? 'is-jump-target' : undefined,
    'aria-label': name,
  });
  /** The player's stamp, over the top right corner of a shape */
  const stamp = (pinId: string, right: number, top: number) =>
    pinnedIds.has(pinId) && (
      <g className="plan__stamp" transform={`translate(${right - 58} ${top - 11}) rotate(-5)`}>
        <rect width="54" height="19" rx="2" />
        <text x="27" y="13.5" textAnchor="middle">
          Pinned
        </text>
      </g>
    );

  return (
    <>
      <Head
        doc={doc}
        kicker={doc.isSitePlan ? 'Site plan' : 'Network drawing'}
        meta={
          <>
            <span>{doc.date}</span> <span>Drawn by {doc.author}</span>
          </>
        }
      />
      <div className="plan">
        <svg
          viewBox={`0 0 ${doc.viewBoxWidth} ${doc.viewBoxHeight}`}
          role="group"
          aria-label={doc.title}
        >
          <defs>
            <marker
              id="arch-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" />
            </marker>
          </defs>

          <g className="plan__zones">
          {doc.zones.map((zone) => (
            <g key={zone.id} {...shape(zone.pinId, `${zone.label} (${zone.sublabel})`)}>
              <rect x={zone.x} y={zone.y} width={zone.width} height={zone.height} rx="6" />
              <text
                x={zone.x + 14}
                y={zone.y + 20}
                fontSize={fitType(zone.label, zone.width - 34, 13)}
                fontWeight="700"
              >
                {zone.label}
              </text>
              <text
                x={zone.x + 14}
                y={zone.y + 34}
                fontSize={fitType(zone.sublabel, zone.width - 20, 13.5)}
              >
                {zone.sublabel}
              </text>
              {stamp(zone.pinId, zone.x + zone.width, zone.y)}
            </g>
          ))}
          </g>

          <g className="plan__flows">
          {doc.edges.map((edge) => {
            const from = nodes.get(edge.fromNodeId);
            const to = nodes.get(edge.toNodeId);
            if (!from || !to) return null;
            const x1 = from.x + from.width;
            const y1 = from.y + from.height / 2;
            const x2 = to.x;
            const y2 = to.y + to.height / 2;
            const midX = (x1 + x2) / 2;
            const midY = (y1 + y2) / 2;
            const width = Math.max(edge.label.length * 6.6, edge.protocol.length * 6) + 14;
            return (
              <g key={edge.id} {...shape(edge.pinId, `Flow ${edge.label} (${edge.protocol})`)}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} markerEnd="url(#arch-arrow)" />
                <rect className="plan__hit" x={midX - width / 2} y={midY - 22} width={width} height="44" />
                <rect x={midX - width / 2} y={midY - 18} width={width} height="33" rx="3" />
                <text x={midX} y={midY - 4} textAnchor="middle" fontSize="13" fontWeight="700">
                  {edge.label}
                </text>
                <text x={midX} y={midY + 9} textAnchor="middle" fontSize="12">
                  {edge.protocol}
                </text>
                {stamp(edge.pinId, midX + width / 2 + 8, midY - 25)}
              </g>
            );
          })}
          </g>

          <g className="plan__nodes">
          {doc.nodes.map((node) => (
            <g key={node.id} {...shape(node.pinId, `${node.label}: ${node.sublabel}`)}>
              <rect x={node.x} y={node.y} width={node.width} height={node.height} rx="4" />
              <path
                d={`M${node.x + 4} ${node.y}h${node.width - 8}a4 4 0 0 1 4 4v15h${-node.width}v-15a4 4 0 0 1 4 -4z`}
              />
              <text x={node.x + 11} y={node.y + 14} fontSize="13" fontWeight="700">
                {doc.isSitePlan
                  ? ''
                  : node.nodeType[0].toUpperCase() + node.nodeType.slice(1)}
              </text>
              <text
                x={node.x + 12}
                y={node.y + 41}
                fontSize={fitType(node.label, node.width - 22, 17)}
                fontWeight="700"
              >
                {node.label}
              </text>
              <text
                x={node.x + 12}
                y={node.y + 59}
                fontSize={fitType(node.sublabel, node.width - 18, 14)}
              >
                {node.sublabel}
              </text>
              {stamp(node.pinId, node.x + node.width, node.y)}
            </g>
          ))}
          </g>
        </svg>
      </div>
      <div className="sheet-small">
        <Line pin={doc.revisionPin} label={<strong>Title block: </strong>} />
        {doc.notes.map((note) => (
          <Line key={note.pinId} pin={note} />
        ))}
      </div>
    </>
  );
};

const Certificate: React.FC<{ doc: CertificateDocument }> = ({ doc }) => (
  <>
    <header className="certificate__head">
      <Crest />
      <p className="certificate__issuer">{doc.issuerName}</p>
      <h2 id={useContext(PinContext).titleId}>{doc.title}</h2>
      {doc.standardTitle !== doc.title && (
        <p className="certificate__standard">{doc.standardTitle}</p>
      )}
      <Line
        pin={doc.registeredEntityPin}
        label={<span className="certificate__label">Registered company</span>}
        className="certificate__company"
      />
      <p className="certificate__label">{doc.subtitle}</p>
    </header>
    <p className="certificate__micro" aria-hidden="true">
      {doc.issuerName.replace(/[^a-z]/gi, '').repeat(30)}
    </p>
    <Facts
      rows={[
        { label: 'What it covers', pin: doc.scopeStatementPin },
        { label: 'Sites', pin: doc.coveredLocationsPin },
        { label: 'Valid', pin: doc.validityDatesPin },
        { label: 'Accreditation', pin: doc.accreditationNotePin },
        { label: 'Certificate number', pin: doc.certificateNumberPin },
      ]}
    />
    <footer className="certificate__foot">
      <p className="certificate__signed">
        <Autograph />
        <span>{doc.signatory}</span>
        <span>Signed {doc.date}</span>
      </p>
      <div className="certificate__seal">
        <i />
        <i />
        <Sticker doc={doc} pressable />
      </div>
    </footer>
  </>
);

const OrgChart: React.FC<{ doc: OrgChartDocument }> = ({ doc }) => {
  const tiers = Array.from(new Set(doc.nodes.map((n) => n.tier))).sort((a, b) => a - b);
  return (
    <>
      <Head doc={doc} kicker="Who reports to whom" meta={doc.date}>
        <Line pin={doc.entityHeaderPin} />
      </Head>
      <div className="org">
        {tiers.map((tier) => (
          <div key={tier} className="org__tier" role="group" aria-label={`Level ${tier + 1}`}>
            {doc.nodes
              .filter((n) => n.tier === tier)
              .map((node) => (
                <Line key={node.id} pin={node} className="org__post">
                  <strong>{node.roleTitle}</strong>
                  <span>{node.holderName}</span>
                  <small>{node.department}</small>
                  <small>{node.meta}</small>
                </Line>
              ))}
          </div>
        ))}
      </div>
      {doc.footnotes.length > 0 && (
        <div className="sheet-small">
          {doc.footnotes.map((note) => (
            <Line key={note.pinId} pin={note} />
          ))}
        </div>
      )}
    </>
  );
};

const Notes: React.FC<{ doc: MeetingNotesDocument }> = ({ doc }) => (
  <>
    <Head doc={doc} kicker={`Minutes · ${doc.meetingLocation}`} meta={doc.date}>
      <Line pin={doc.attendeesPin} label={<strong>Present: </strong>} />
    </Head>
    {doc.agendaItems.map((item, i) => (
      <section key={item.heading}>
        <h3>{/^\d+[.)]/.test(item.heading) ? item.heading : `${i + 1}. ${item.heading}`}</h3>
        <div className="sheet-prose">
          {item.entries.map((entry) => (
            <Line key={entry.pinId} pin={entry} />
          ))}
        </div>
      </section>
    ))}
    {doc.actionItems.length > 0 && (
      <section className="notes-actions">
        <h3>To do</h3>
        {doc.actionItems.map((act) => (
          <Line key={act.pinId} pin={act} />
        ))}
      </section>
    )}
  </>
);

const Register: React.FC<{ doc: RegisterDocument }> = ({ doc }) => {
  const { pinnedIds, highlightPinId } = useContext(PinContext);
  return (
    <>
      <Head doc={doc} kicker={`Register · ${doc.code}`} meta={doc.date}>
        <Line pin={doc.headerNotePin} />
      </Head>
      {/* A row is one pin, as in the logs. A pin from an older save can be any cell of its row. */}
      <div
        className="register"
        style={{ '--columns': doc.columns.length } as React.CSSProperties}
      >
        <div className="register__row register__row--header" aria-hidden="true">
          {doc.columns.map((col) => (
            <span key={col}>{col}</span>
          ))}
        </div>
        {doc.rows.map((row) => (
          <Line
            key={row.rowId}
            pin={
              row.cells.find((cell) => cell.pinId === highlightPinId) ??
              row.cells.find((cell) => pinnedIds.has(cell.pinId)) ??
              row.cells[0]
            }
            className="register__row"
          >
            {row.cells.map((cell, idx) => (
              <span key={cell.pinId}>
                <span className="cell-label">{doc.columns[idx]}: </span>
                <Glossed text={cell.text} />
              </span>
            ))}
          </Line>
        ))}
      </div>
    </>
  );
};
