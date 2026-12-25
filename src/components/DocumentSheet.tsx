import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import type {
  BriefDocument,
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
import { prefersReducedMotion } from '../engine/motion';
import { countPinned } from '../engine/pinRegistry';
import { CertificateSealSvg } from './Artwork';
import { Glossed } from './Glossary';
import { Pinnable, pinProps } from './Pinnable';

interface DocumentSheetProps {
  document: EvidenceDocument;
  pinnedIds: Set<string>;
  highlightPinId?: string | null;
  /** Other opened files to read beside this one. Missing until the player earns the tool. */
  compareWith?: readonly EvidenceDocument[];
  /** The next file on the desk that nobody has opened yet. */
  nextUnread?: EvidenceDocument;
  onOpenNext?: (doc: EvidenceDocument) => void;
  onTogglePin: (pinId: string) => void;
  onClose: () => void;
  onOpenBoard: () => void;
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
  document,
  pinnedIds,
  highlightPinId,
  compareWith = [],
  nextUnread,
  onOpenNext,
  onTogglePin,
  onClose,
  onOpenBoard,
}) => {
  const backdropRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  // Read while rendering, because the page behind loses its focus as soon as the sheet is there.
  const [opener] = useState(() => window.document.activeElement);
  const [besideId, setBesideId] = useState('');
  const beside = compareWith.find((d) => d.id === besideId);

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
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    },
    [opener]
  );

  // Focus on the part that scrolls, so that the arrow keys move the document.
  useEffect(() => {
    backdropRef.current?.scrollTo({ top: 0, behavior: 'instant' });
    backdropRef.current?.focus({ preventScroll: true });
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
      <div key={document.id} className={`white-sheet sheet--${document.kind}`} ref={sheetRef}>
        <div className="white-sheet__toolbar">
          <div className="sheet-bar__what">
            <strong>
              {document.code}
              <span> · {countPinned(document, pinnedIds)} pinned</span>
            </strong>
            <p>
              <span className="key-hint">Select</span>
              <span className="touch-hint">Tap</span> a line to pin it
            </p>
          </div>
          {compareWith.length > 0 && (
            <select
              aria-label="Open another file beside this one"
              className="sheet-beside-select"
              value={besideId}
              onChange={(e) => setBesideId(e.target.value)}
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
          <button type="button" className="btn-mint" onClick={onClose}>
            Close<span className="key-hint"> [Esc]</span>
          </button>
        </div>

        <div className="white-sheet__body">
          <PinContext value={{ pinnedIds, highlightPinId, onTogglePin, titleId: 'sheet-doc-title' }}>
            <DocumentBody doc={document} />
          </PinContext>
        </div>
        <div className="sheet-end">
          {nextUnread && onOpenNext && (
            <button type="button" className="btn-mint" onClick={() => onOpenNext(nextUnread)}>
              Next unread file: {nextUnread.code}
            </button>
          )}
          <button type="button" className="btn-slate" onClick={onClose}>
            Back to work
          </button>
        </div>
      </div>
      {beside && (
        <div
          key={beside.id}
          className={`white-sheet sheet--${beside.kind}`}
          data-testid="sheet-beside"
        >
          <div className="white-sheet__toolbar">
            <div className="sheet-bar__what">
              <strong>{beside.code}</strong>
            </div>
            <button type="button" className="btn-slate" onClick={() => setBesideId('')}>
              Put back
            </button>
          </div>
          <div className="white-sheet__body">
            <PinContext value={{ pinnedIds, onTogglePin }}>
              <DocumentBody doc={beside} />
            </PinContext>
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
  kicker: React.ReactNode;
  title: string;
  subtitle?: string;
  meta?: React.ReactNode;
  children?: React.ReactNode;
}> = ({ kicker, title, subtitle, meta, children }) => (
  <header className="sheet-head">
    <div>
      <p className="mono-kicker">{kicker}</p>
      <h2 id={useContext(PinContext).titleId}>{title}</h2>
      {subtitle && <p className="sheet-head__subtitle">{subtitle}</p>}
    </div>
    {meta && <p className="mono-timestamp">{meta}</p>}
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
      kicker={doc.categoryLabel}
      title={doc.title}
      meta={
        <>
          {doc.date}
          <br />
          Ref {doc.code}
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
      kicker={`Self-assessment · ${doc.respondentOrg}`}
      title={doc.title}
      meta={
        <>
          Sent {doc.date}
          <br />
          By {doc.author}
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
    <Head kicker={`Policy · ${doc.code}`} title={doc.title} subtitle={doc.subtitle} />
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
      kicker={`${doc.messages.length} message${doc.messages.length === 1 ? '' : 's'}`}
      title={doc.title}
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
    <Head kicker={`Printout · ${doc.systemName}`} title={doc.title}>
      <Line pin={doc.queryWindowPin} />
    </Head>
    <div className="log-table-wrap">
      <div className="log-row log-row--header">
        <div className="log-row__primary">
          <span>Time (UTC)</span>
          <span>Actor</span>
          <span>Source IP</span>
          <span>Action</span>
          <span>Target and outcome</span>
        </div>
      </div>
      {doc.entries.map((entry) => (
        <Line key={entry.pinId} pin={entry} className="log-row">
          <div className="log-row__primary">
            <span data-label="Time">{entry.timestamp}</span>
            <span data-label="Actor">{entry.actor}</span>
            <span data-label="Source IP">{entry.sourceIp}</span>
            <span data-label="Action">{entry.action}</span>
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
  const tick = (pinId: string) => (pinnedIds.has(pinId) ? ' ✓' : '');

  return (
    <>
      <Head
        kicker={doc.isSitePlan ? 'Site plan' : 'Network drawing'}
        title={doc.title}
        meta={
          <>
            {doc.date}
            <br />
            Drawn by {doc.author}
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
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#14261f" />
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
                {tick(zone.pinId)}
              </text>
              <text
                x={zone.x + 14}
                y={zone.y + 34}
                fontSize={fitType(zone.sublabel, zone.width - 26, 11.5)}
              >
                {zone.sublabel}
              </text>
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
            const width = Math.max(edge.label.length * 5.8, edge.protocol.length * 5.2) + 18;
            return (
              <g key={edge.id} {...shape(edge.pinId, `Flow ${edge.label} (${edge.protocol})`)}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} markerEnd="url(#arch-arrow)" />
                <rect x={midX - width / 2} y={midY - 18} width={width} height="33" rx="3" />
                <text x={midX} y={midY - 4} textAnchor="middle" fontSize="11" fontWeight="700">
                  {edge.label}
                </text>
                <text x={midX} y={midY + 9} textAnchor="middle" fontSize="10">
                  {edge.protocol}
                </text>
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
              <text x={node.x + 11} y={node.y + 14} fontSize="11" fontWeight="700">
                {doc.isSitePlan
                  ? ''
                  : node.nodeType[0].toUpperCase() + node.nodeType.slice(1)}
                {tick(node.pinId)}
              </text>
              <text
                x={node.x + 12}
                y={node.y + 41}
                fontSize={fitType(node.label, node.width - 22, 15)}
                fontWeight="700"
              >
                {node.label}
              </text>
              <text
                x={node.x + 12}
                y={node.y + 59}
                fontSize={fitType(node.sublabel, node.width - 22, 12)}
              >
                {node.sublabel}
              </text>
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
  <div className="certificate-frame">
    <CertificateSealSvg />
    <Head kicker={doc.issuerName} title={doc.standardTitle} subtitle={doc.subtitle} />
    <Facts
      rows={[
        { label: 'Certificate number', pin: doc.certificateNumberPin },
        { label: 'Registered company', pin: doc.registeredEntityPin },
        { label: 'What it covers', pin: doc.scopeStatementPin },
        { label: 'Sites', pin: doc.coveredLocationsPin },
        { label: 'Valid', pin: doc.validityDatesPin },
        { label: 'Accreditation', pin: doc.accreditationNotePin },
      ]}
    />
    <p className="certificate-frame__signed">
      <span className="signature">{doc.signatory}</span>
      <span className="mono-timestamp">Signed {doc.date}</span>
    </p>
  </div>
);

const OrgChart: React.FC<{ doc: OrgChartDocument }> = ({ doc }) => {
  const tiers = Array.from(new Set(doc.nodes.map((n) => n.tier))).sort((a, b) => a - b);
  return (
    <>
      <Head kicker="Who reports to whom" title={doc.title} meta={doc.date}>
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
    <Head kicker={`Minutes · ${doc.meetingLocation}`} title={doc.title} meta={doc.date}>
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
      <Head kicker={`Register · ${doc.code}`} title={doc.title} meta={doc.date}>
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
