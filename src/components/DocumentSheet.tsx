import React, { useEffect, useRef, useState } from 'react';
import type {
  BriefDocument,
  CertificateDocument,
  DiagramDocument,
  EmailDocument,
  EvidenceDocument,
  LogDocument,
  MeetingNotesDocument,
  OrgChartDocument,
  PolicyDocument,
  QuestionnaireDocument,
  RegisterDocument,
} from '../engine/types';
import { prefersReducedMotion } from '../engine/motion';
import { countPinned } from '../engine/pinRegistry';
import { CertificateSealSvg } from './Artwork';
import { Glossed } from './Glossary';
import { Pinnable } from './Pinnable';

interface DocumentSheetProps {
  document: EvidenceDocument;
  pinnedIds: Set<string>;
  highlightPinId?: string | null;
  /** Other opened files to read beside this one. Missing until the player earns the tool. */
  compareWith?: readonly EvidenceDocument[];
  onTogglePin: (pinId: string) => void;
  onClose: () => void;
  onOpenBoard: () => void;
}

export const DocumentSheet: React.FC<DocumentSheetProps> = ({
  document,
  pinnedIds,
  highlightPinId,
  compareWith = [],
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

  // Focus on the part that scrolls, so that the arrow keys move the document.
  useEffect(() => {
    backdropRef.current?.focus({ preventScroll: true });
    return () => {
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, [opener]);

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

  const docPinCount = countPinned(document, pinnedIds);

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
      <div className="white-sheet" ref={sheetRef}>
        <div className="white-sheet__toolbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <span
              className="pill-tag pill-tag--mint"
              style={{ border: '1px solid #0e6f54' }}
            >
              {document.code}
            </span>
            <span className="mono-kicker" style={{ color: 'var(--sheet-ink)' }}>
              {document.categoryLabel}
            </span>
            <span className="mono-timestamp" style={{ color: 'var(--sheet-ink-secondary)' }}>
              · {docPinCount} PINNED IN FILE
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <span
              className="mono-timestamp"
              style={{ color: 'var(--sheet-ink-secondary)', marginRight: '4px' }}
            >
              <span className="key-hint">SELECT</span>
              <span className="touch-hint">TAP</span> A LINE TO PIN IT
            </span>
            {compareWith.length > 0 && (
              <select
                aria-label="Open another file beside this one"
                className="sheet-beside-select"
                value={besideId}
                onChange={(e) => setBesideId(e.target.value)}
              >
                <option value="">SIDE BY SIDE...</option>
                {compareWith.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.code} · {d.title}
                  </option>
                ))}
              </select>
            )}
            <button type="button" className="btn-slate" onClick={onOpenBoard}>
              BOARD
            </button>
            <button type="button" className="btn-mint" onClick={onClose}>
              CLOSE<span className="key-hint"> [ESC]</span>
            </button>
          </div>
        </div>

        <div className="white-sheet__body">
          <DocumentBody
            document={document}
            pinnedIds={pinnedIds}
            highlightPinId={highlightPinId}
            onTogglePin={onTogglePin}
          />
        </div>
      </div>
      {beside && (
        <div key={beside.id} className="white-sheet" data-testid="sheet-beside">
          <div className="white-sheet__toolbar">
            <span className="mono-kicker">
              {beside.code} · {beside.categoryLabel}
            </span>
            <button type="button" className="btn-slate" onClick={() => setBesideId('')}>
              PUT BACK
            </button>
          </div>
          <div className="white-sheet__body">
            <DocumentBody document={beside} pinnedIds={pinnedIds} onTogglePin={onTogglePin} />
          </div>
        </div>
      )}
    </div>
  );
};

const DocumentBody: React.FC<
  Pick<DocumentSheetProps, 'document' | 'pinnedIds' | 'highlightPinId' | 'onTogglePin'>
> = ({ document, pinnedIds, highlightPinId, onTogglePin }) => (
  <>
    {document.kind === 'brief' && (
      <BriefRenderer
        doc={document}
        pinnedIds={pinnedIds}
        highlightPinId={highlightPinId}
        onTogglePin={onTogglePin}
      />
    )}
    {document.kind === 'questionnaire' && (
      <QuestionnaireRenderer
        doc={document}
        pinnedIds={pinnedIds}
        highlightPinId={highlightPinId}
        onTogglePin={onTogglePin}
      />
    )}
    {document.kind === 'policy' && (
      <PolicyRenderer
        doc={document}
        pinnedIds={pinnedIds}
        highlightPinId={highlightPinId}
        onTogglePin={onTogglePin}
      />
    )}
    {document.kind === 'email' && (
      <EmailRenderer
        doc={document}
        pinnedIds={pinnedIds}
        highlightPinId={highlightPinId}
        onTogglePin={onTogglePin}
      />
    )}
    {document.kind === 'log' && (
      <LogRenderer
        doc={document}
        pinnedIds={pinnedIds}
        highlightPinId={highlightPinId}
        onTogglePin={onTogglePin}
      />
    )}
    {document.kind === 'diagram' && (
      <DiagramRenderer
        doc={document}
        pinnedIds={pinnedIds}
        highlightPinId={highlightPinId}
        onTogglePin={onTogglePin}
      />
    )}
    {document.kind === 'certificate' && (
      <CertificateRenderer
        doc={document}
        pinnedIds={pinnedIds}
        highlightPinId={highlightPinId}
        onTogglePin={onTogglePin}
      />
    )}
    {document.kind === 'orgchart' && (
      <OrgChartRenderer
        doc={document}
        pinnedIds={pinnedIds}
        highlightPinId={highlightPinId}
        onTogglePin={onTogglePin}
      />
    )}
    {document.kind === 'notes' && (
      <NotesRenderer
        doc={document}
        pinnedIds={pinnedIds}
        highlightPinId={highlightPinId}
        onTogglePin={onTogglePin}
      />
    )}
    {document.kind === 'register' && (
      <RegisterRenderer
        doc={document}
        pinnedIds={pinnedIds}
        highlightPinId={highlightPinId}
        onTogglePin={onTogglePin}
      />
    )}
  </>
);

interface SubRendererProps<T> {
  doc: T;
  pinnedIds: Set<string>;
  highlightPinId?: string | null;
  onTogglePin: (pinId: string) => void;
}

const BriefRenderer: React.FC<SubRendererProps<BriefDocument>> = ({
  doc,
  pinnedIds,
  highlightPinId,
  onTogglePin,
}) => (
  <div>
    <header className="memo-letterhead">
      <div>
        <div
          className="mono-kicker"
          style={{ color: 'var(--sheet-ink-secondary)', marginBottom: '6px' }}
        >
          {doc.categoryLabel}
        </div>
        <h2
          id="sheet-doc-title"
          style={{ margin: 0, fontSize: '1.85rem', fontFamily: 'var(--font-sans)' }}
        >
          {doc.title}
        </h2>
      </div>
      <div
        className="mono-timestamp"
        style={{ color: 'var(--sheet-ink-secondary)', textAlign: 'right' }}
      >
        DATE: {doc.date}
        <br />
        REF: {doc.code}
      </div>
    </header>

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '12px',
        padding: '14px 16px',
        backgroundColor: 'var(--sheet-paper-alt)',
        border: '1px solid var(--sheet-rule)',
        marginBottom: '24px',
        fontSize: '0.9rem',
      }}
    >
      <div>
        <strong>FROM:</strong> {doc.fromRole}
      </div>
      <div>
        <strong>TO:</strong> {doc.toRole}
      </div>
    </div>

    <table className="memo-grid">
      <tbody>
        {doc.metadataRows.map((row) => (
          <tr key={row.valuePin.pinId}>
            <th>{row.label}</th>
            <td>
              <Pinnable
                pinId={row.valuePin.pinId}
                isPinned={pinnedIds.has(row.valuePin.pinId)}
                isJumpTarget={highlightPinId === row.valuePin.pinId}
                onTogglePin={onTogglePin}
              >
                <Glossed text={row.valuePin.text} />
              </Pinnable>
            </td>
          </tr>
        ))}
      </tbody>
    </table>

    <div className="doc-serif-prose" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {doc.paragraphs.map((p) => (
        <Pinnable
          key={p.pinId}
          pinId={p.pinId}
          isPinned={pinnedIds.has(p.pinId)}
          isJumpTarget={highlightPinId === p.pinId}
          onTogglePin={onTogglePin}
        >
          <Glossed text={p.text} />
        </Pinnable>
      ))}
    </div>
  </div>
);

const QuestionnaireRenderer: React.FC<SubRendererProps<QuestionnaireDocument>> = ({
  doc,
  pinnedIds,
  highlightPinId,
  onTogglePin,
}) => (
  <div>
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: '16px',
        flexWrap: 'wrap',
        borderBottom: '2px solid var(--sheet-ink)',
        paddingBottom: '16px',
        marginBottom: '20px',
      }}
    >
      <div>
        <div className="mono-kicker" style={{ color: 'var(--sheet-ink-secondary)' }}>
          THIRD-PARTY SECURITY SELF-ASSESSMENT · {doc.respondentOrg}
        </div>
        <h2 id="sheet-doc-title" style={{ margin: '4px 0 0', fontSize: '1.7rem' }}>
          {doc.title}
        </h2>
      </div>
      <div className="mono-timestamp" style={{ color: 'var(--sheet-ink-secondary)' }}>
        SUBMITTED: {doc.date}
        <br />
        AUTHOR: {doc.author}
      </div>
    </div>

    <div
      style={{
        backgroundColor: 'var(--sheet-paper-alt)',
        border: '1px solid var(--sheet-ink)',
        padding: '14px 18px',
        marginBottom: '22px',
        fontSize: '0.92rem',
      }}
    >
      <Pinnable
        pinId={doc.attestationPin.pinId}
        isPinned={pinnedIds.has(doc.attestationPin.pinId)}
        isJumpTarget={highlightPinId === doc.attestationPin.pinId}
        onTogglePin={onTogglePin}
      >
        <strong>Respondent Attestation: </strong>
        <Glossed text={doc.attestationPin.text} />
      </Pinnable>
    </div>

    <div className="saq-table-wrap">
      <table className="saq-table">
        <thead>
          <tr>
            <th style={{ width: '90px' }}>REF</th>
            <th style={{ width: '34%' }}>CONTROL QUESTION</th>
            <th>RESPONSE</th>
            <th>SUPPLIER COMMENTARY &amp; EVIDENCE</th>
          </tr>
        </thead>
        <tbody>
          {doc.rows.map((row) => (
            <tr key={row.rowId}>
              <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 700 }}>
                <div>{row.refCode}</div>
                <div
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 400,
                    color: 'var(--sheet-ink-muted)',
                    marginTop: '4px',
                  }}
                >
                  {row.domain}
                </div>
              </td>
              <td data-label="Control question">
                <Pinnable
                  pinId={row.questionPin.pinId}
                  isPinned={pinnedIds.has(row.questionPin.pinId)}
                  isJumpTarget={highlightPinId === row.questionPin.pinId}
                  onTogglePin={onTogglePin}
                >
                  <Glossed text={row.questionPin.text} />
                </Pinnable>
              </td>
              <td data-label="Response" style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                <Pinnable
                  pinId={row.answerPin.pinId}
                  isPinned={pinnedIds.has(row.answerPin.pinId)}
                  isJumpTarget={highlightPinId === row.answerPin.pinId}
                  onTogglePin={onTogglePin}
                >
                  <Glossed text={row.answerPin.text} />
                </Pinnable>
              </td>
              <td data-label="Supplier commentary">
                <Pinnable
                  pinId={row.commentaryPin.pinId}
                  isPinned={pinnedIds.has(row.commentaryPin.pinId)}
                  isJumpTarget={highlightPinId === row.commentaryPin.pinId}
                  onTogglePin={onTogglePin}
                >
                  <Glossed text={row.commentaryPin.text} />
                </Pinnable>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const PolicyRenderer: React.FC<SubRendererProps<PolicyDocument>> = ({
  doc,
  pinnedIds,
  highlightPinId,
  onTogglePin,
}) => (
  <div>
    <div style={{ borderBottom: '2px solid var(--sheet-ink)', paddingBottom: '14px', marginBottom: '20px' }}>
      <div className="mono-kicker" style={{ color: 'var(--sheet-ink-secondary)' }}>
        CONTROLLED GOVERNANCE POLICY · {doc.code}
      </div>
      <h2 id="sheet-doc-title" style={{ margin: '6px 0 4px', fontSize: '1.8rem' }}>
        {doc.title}
      </h2>
      <div style={{ color: 'var(--sheet-ink-secondary)', fontSize: '0.95rem' }}>{doc.subtitle}</div>
    </div>

    <table className="memo-grid">
      <tbody>
        <tr>
          <th>Version &amp; Date</th>
          <td>
            <Pinnable
              pinId={doc.docControl.versionPin.pinId}
              isPinned={pinnedIds.has(doc.docControl.versionPin.pinId)}
              isJumpTarget={highlightPinId === doc.docControl.versionPin.pinId}
              onTogglePin={onTogglePin}
            >
              <Glossed text={doc.docControl.versionPin.text} />
            </Pinnable>
          </td>
          <th>Policy Owner</th>
          <td>
            <Pinnable
              pinId={doc.docControl.ownerPin.pinId}
              isPinned={pinnedIds.has(doc.docControl.ownerPin.pinId)}
              isJumpTarget={highlightPinId === doc.docControl.ownerPin.pinId}
              onTogglePin={onTogglePin}
            >
              <Glossed text={doc.docControl.ownerPin.text} />
            </Pinnable>
          </td>
        </tr>
        <tr>
          <th>Review Cycle</th>
          <td>
            <Pinnable
              pinId={doc.docControl.reviewCyclePin.pinId}
              isPinned={pinnedIds.has(doc.docControl.reviewCyclePin.pinId)}
              isJumpTarget={highlightPinId === doc.docControl.reviewCyclePin.pinId}
              onTogglePin={onTogglePin}
            >
              <Glossed text={doc.docControl.reviewCyclePin.text} />
            </Pinnable>
          </td>
          <th>Classification</th>
          <td>
            <Pinnable
              pinId={doc.docControl.classificationPin.pinId}
              isPinned={pinnedIds.has(doc.docControl.classificationPin.pinId)}
              isJumpTarget={highlightPinId === doc.docControl.classificationPin.pinId}
              onTogglePin={onTogglePin}
            >
              <Glossed text={doc.docControl.classificationPin.text} />
            </Pinnable>
          </td>
        </tr>
      </tbody>
    </table>

    <div className="doc-serif-prose">
      {doc.sections.map((sec) => (
        <section key={sec.number} style={{ marginBottom: '24px' }}>
          <h3
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '1.15rem',
              borderBottom: '1px solid var(--sheet-rule)',
              paddingBottom: '6px',
              marginBottom: '12px',
            }}
          >
            {sec.number} {sec.heading}
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {sec.clauses.map((clause) => (
              <Pinnable
                key={clause.pinId}
                pinId={clause.pinId}
                isPinned={pinnedIds.has(clause.pinId)}
                isJumpTarget={highlightPinId === clause.pinId}
                onTogglePin={onTogglePin}
              >
                <Glossed text={clause.text} />
              </Pinnable>
            ))}
          </div>
        </section>
      ))}
    </div>

    {doc.revisionNotes && doc.revisionNotes.length > 0 && (
      <div
        style={{
          marginTop: '24px',
          paddingTop: '14px',
          borderTop: '1px solid var(--sheet-ink)',
          fontSize: '0.88rem',
          color: 'var(--sheet-ink-secondary)',
        }}
      >
        <div className="mono-kicker" style={{ marginBottom: '8px' }}>
          DOCUMENT REVISION HISTORY
        </div>
        {doc.revisionNotes.map((rn) => (
          <Pinnable
            key={rn.pinId}
            pinId={rn.pinId}
            isPinned={pinnedIds.has(rn.pinId)}
            isJumpTarget={highlightPinId === rn.pinId}
            onTogglePin={onTogglePin}
          >
            <Glossed text={rn.text} />
          </Pinnable>
        ))}
      </div>
    )}
  </div>
);

const EmailRenderer: React.FC<SubRendererProps<EmailDocument>> = ({
  doc,
  pinnedIds,
  highlightPinId,
  onTogglePin,
}) => (
  <div>
    <div style={{ borderBottom: '2px solid var(--sheet-ink)', paddingBottom: '12px', marginBottom: '20px' }}>
      <div className="mono-kicker" style={{ color: 'var(--sheet-ink-secondary)' }}>
        EXPORTED MAIL ARCHIVE · {doc.messages.length} MESSAGE(S)
      </div>
      <h2 id="sheet-doc-title" style={{ margin: '4px 0 0', fontSize: '1.65rem' }}>
        {doc.title}
      </h2>
    </div>

    {doc.messages.map((msg) => (
      <article key={msg.messageId} className="email-card">
        <div className="email-card__header">
          <Pinnable
            pinId={msg.headerPin.pinId}
            isPinned={pinnedIds.has(msg.headerPin.pinId)}
            isJumpTarget={highlightPinId === msg.headerPin.pinId}
            onTogglePin={onTogglePin}
          >
            <div>
              <strong>From:</strong> {msg.from}
            </div>
            <div>
              <strong>To:</strong> {msg.to}
            </div>
            {msg.cc && (
              <div>
                <strong>Cc:</strong> {msg.cc}
              </div>
            )}
            <div>
              <strong>Sent:</strong> {msg.sentAt}
            </div>
            <div>
              <strong>Subject:</strong> {msg.subject}
            </div>
          </Pinnable>
        </div>
        <div className="email-card__body">
          {msg.bodyParagraphs.map((p) => (
            <Pinnable
              key={p.pinId}
              pinId={p.pinId}
              isPinned={pinnedIds.has(p.pinId)}
              isJumpTarget={highlightPinId === p.pinId}
              onTogglePin={onTogglePin}
            >
              <Glossed text={p.text} />
            </Pinnable>
          ))}
          {msg.signature && (
            <div
              style={{
                marginTop: '8px',
                paddingTop: '10px',
                borderTop: '1px dashed var(--sheet-rule)',
                color: 'var(--sheet-ink-muted)',
                fontSize: '0.86rem',
              }}
            >
              -- {msg.signature}
            </div>
          )}
        </div>
      </article>
    ))}
  </div>
);

const LogRenderer: React.FC<SubRendererProps<LogDocument>> = ({
  doc,
  pinnedIds,
  highlightPinId,
  onTogglePin,
}) => (
  <div>
    <div style={{ marginBottom: '16px' }}>
      <div className="mono-kicker" style={{ color: 'var(--sheet-ink-secondary)' }}>
        SYSTEM TELEMETRY EXPORT · {doc.systemName}
      </div>
      <h2 id="sheet-doc-title" style={{ margin: '4px 0 8px', fontSize: '1.6rem' }}>
        {doc.title}
      </h2>
      <div
        style={{
          backgroundColor: 'var(--sheet-paper-alt)',
          border: '1px solid var(--sheet-ink)',
          padding: '10px 14px',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.78rem',
        }}
      >
        <Pinnable
          pinId={doc.queryWindowPin.pinId}
          isPinned={pinnedIds.has(doc.queryWindowPin.pinId)}
          isJumpTarget={highlightPinId === doc.queryWindowPin.pinId}
          onTogglePin={onTogglePin}
        >
          <Glossed text={doc.queryWindowPin.text} />
        </Pinnable>
      </div>
    </div>

    <div className="log-table-wrap">
      <div className="log-row log-row--header">
        <div className="log-row__primary">
          <span>TIMESTAMP (UTC)</span>
          <span>ACTOR</span>
          <span>SOURCE IP</span>
          <span>ACTION</span>
          <span>TARGET / OUTCOME</span>
        </div>
      </div>
      {doc.entries.map((entry) => (
        <Pinnable
          key={entry.pinId}
          pinId={entry.pinId}
          isPinned={pinnedIds.has(entry.pinId)}
          isJumpTarget={highlightPinId === entry.pinId}
          onTogglePin={onTogglePin}
          className="log-row"
        >
          <div className="log-row__primary">
            <span data-label="Time">{entry.timestamp}</span>
            <span data-label="Actor" style={{ wordBreak: 'break-all' }}>{entry.actor}</span>
            <span data-label="Source IP">{entry.sourceIp}</span>
            <span data-label="Action">{entry.action}</span>
            <span data-label="Target">
              {entry.target} · <strong>[{entry.outcome}]</strong>
            </span>
          </div>
          <div className="log-row__detail">{entry.detail}</div>
        </Pinnable>
      ))}
    </div>
  </div>
);

const DiagramRenderer: React.FC<SubRendererProps<DiagramDocument>> = ({
  doc,
  pinnedIds,
  highlightPinId,
  onTogglePin,
}) => {
  const nodeMap = new Map(doc.nodes.map((n) => [n.id, n]));

  const handleSvgKey = (e: React.KeyboardEvent, pinId: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onTogglePin(pinId);
    }
  };

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '14px',
        }}
      >
        <div>
          <div className="mono-kicker" style={{ color: 'var(--sheet-ink-secondary)' }}>
            {doc.isSitePlan
              ? 'SITE PLAN · SELECT ANY PART TO PIN IT'
              : 'ARCHITECTURE SCHEMATIC · SELECT ANY ZONE, HOST OR FLOW TO PIN IT'}
          </div>
          <h2 id="sheet-doc-title" style={{ margin: '4px 0 0', fontSize: '1.65rem' }}>
            {doc.title}
          </h2>
        </div>
        <div className="mono-timestamp" style={{ color: 'var(--sheet-ink-secondary)' }}>
          DRAWN BY: {doc.author} · {doc.date}
        </div>
      </div>

      <div
        style={{
          border: '2px solid var(--sheet-ink)',
          backgroundColor: '#fbfbf8',
          overflowX: 'auto',
          marginBottom: '16px',
        }}
      >
        <svg
          viewBox={`0 0 ${doc.viewBoxWidth} ${doc.viewBoxHeight}`}
          width="100%"
          style={{ minWidth: '680px', display: 'block' }}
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
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#131313" />
            </marker>
          </defs>

          {/* Zones */}
          {doc.zones.map((zone) => {
            const pinned = pinnedIds.has(zone.pinId);
            return (
              <g
                key={zone.id}
                role="button"
                tabIndex={0}
                aria-pressed={pinned}
                aria-label={`${zone.label} (${zone.sublabel})`}
                data-pin-id={zone.pinId}
                onClick={() => onTogglePin(zone.pinId)}
                onKeyDown={(e) => handleSvgKey(e, zone.pinId)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x={zone.x}
                  y={zone.y}
                  width={zone.width}
                  height={zone.height}
                  rx="8"
                  fill={pinned ? '#e3fff6' : '#f2f2ec'}
                  stroke={pinned ? '#0e6f56' : '#575757'}
                  strokeWidth={pinned ? 2.5 : 1.5}
                  strokeDasharray="6 4"
                />
                <text
                  x={zone.x + 14}
                  y={zone.y + 24}
                  fontFamily="Space Mono, monospace"
                  fontSize="11"
                  fontWeight="700"
                  fill="#131313"
                >
                  {zone.label} {pinned ? '✓' : ''}
                </text>
                <text
                  x={zone.x + 14}
                  y={zone.y + 40}
                  fontFamily="Space Mono, monospace"
                  fontSize="9.5"
                  fill="#424242"
                >
                  {zone.sublabel}
                </text>
              </g>
            );
          })}

          {/* Edges */}
          {doc.edges.map((edge) => {
            const from = nodeMap.get(edge.fromNodeId);
            const to = nodeMap.get(edge.toNodeId);
            if (!from || !to) return null;
            const x1 = from.x + from.width;
            const y1 = from.y + from.height / 2;
            const x2 = to.x;
            const y2 = to.y + to.height / 2;
            const midX = (x1 + x2) / 2;
            const midY = (y1 + y2) / 2;
            const pinned = pinnedIds.has(edge.pinId);

            return (
              <g
                key={edge.id}
                role="button"
                tabIndex={0}
                aria-pressed={pinned}
                aria-label={`Flow ${edge.label} (${edge.protocol})`}
                data-pin-id={edge.pinId}
                onClick={() => onTogglePin(edge.pinId)}
                onKeyDown={(e) => handleSvgKey(e, edge.pinId)}
                style={{ cursor: 'pointer' }}
              >
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={pinned ? '#0e6f56' : '#131313'}
                  strokeWidth={pinned ? 3 : 1.8}
                  markerEnd="url(#arch-arrow)"
                />
                <rect
                  x={midX - 58}
                  y={midY - 18}
                  width="116"
                  height="32"
                  rx="4"
                  fill={pinned ? '#131313' : '#ffffff'}
                  stroke="#131313"
                  strokeWidth="1.2"
                />
                <text
                  x={midX}
                  y={midY - 4}
                  textAnchor="middle"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="10"
                  fontWeight="700"
                  fill={pinned ? '#3cffd0' : '#131313'}
                >
                  {edge.label}
                </text>
                <text
                  x={midX}
                  y={midY + 9}
                  textAnchor="middle"
                  fontFamily="Space Mono, monospace"
                  fontSize="8.5"
                  fill={pinned ? '#ffffff' : '#424242'}
                >
                  {edge.protocol}
                </text>
              </g>
            );
          })}

          {/* Nodes */}
          {doc.nodes.map((node) => {
            const pinned = pinnedIds.has(node.pinId);
            const isTarget = highlightPinId === node.pinId;
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-pressed={pinned}
                aria-label={`${node.label}: ${node.sublabel}`}
                data-pin-id={node.pinId}
                onClick={() => onTogglePin(node.pinId)}
                onKeyDown={(e) => handleSvgKey(e, node.pinId)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.width}
                  height={node.height}
                  rx="6"
                  fill={pinned ? '#e3fff6' : '#ffffff'}
                  stroke={isTarget || pinned ? '#0e6f56' : '#131313'}
                  strokeWidth={pinned || isTarget ? 2.8 : 1.8}
                />
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.width}
                  height="20"
                  rx="5"
                  fill="#131313"
                />
                <text
                  x={node.x + 10}
                  y={node.y + 14}
                  fontFamily="Space Mono, monospace"
                  fontSize="9"
                  fontWeight="700"
                  fill={pinned ? '#3cffd0' : '#ffffff'}
                >
                  {doc.isSitePlan ? '' : node.nodeType.toUpperCase()} {pinned ? '· PINNED' : ''}
                </text>
                <text
                  x={node.x + 12}
                  y={node.y + 42}
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="13"
                  fontWeight="700"
                  fill="#131313"
                >
                  {node.label}
                </text>
                <text
                  x={node.x + 12}
                  y={node.y + 60}
                  fontFamily="Space Mono, monospace"
                  fontSize="10"
                  fill="#424242"
                >
                  {node.sublabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          borderTop: '1px solid var(--sheet-ink)',
          paddingTop: '12px',
          fontSize: '0.88rem',
        }}
      >
        <Pinnable
          pinId={doc.revisionPin.pinId}
          isPinned={pinnedIds.has(doc.revisionPin.pinId)}
          isJumpTarget={highlightPinId === doc.revisionPin.pinId}
          onTogglePin={onTogglePin}
        >
          <strong>Title Block:</strong> <Glossed text={doc.revisionPin.text} />
        </Pinnable>
        {doc.notes.map((n) => (
          <Pinnable
            key={n.pinId}
            pinId={n.pinId}
            isPinned={pinnedIds.has(n.pinId)}
            isJumpTarget={highlightPinId === n.pinId}
            onTogglePin={onTogglePin}
          >
            <Glossed text={n.text} />
          </Pinnable>
        ))}
      </div>
    </div>
  );
};

const CertificateRenderer: React.FC<SubRendererProps<CertificateDocument>> = ({
  doc,
  pinnedIds,
  highlightPinId,
  onTogglePin,
}) => (
  <div className="certificate-frame">
    <CertificateSealSvg />
    <div className="mono-kicker" style={{ color: 'var(--sheet-ink-secondary)' }}>
      {doc.issuerName}
    </div>
    <h2
      id="sheet-doc-title"
      style={{
        fontFamily: 'var(--font-serif)',
        fontSize: '2rem',
        margin: '10px 0 6px',
      }}
    >
      {doc.standardTitle}
    </h2>
    <div style={{ color: 'var(--sheet-ink-secondary)', marginBottom: '24px' }}>{doc.subtitle}</div>

    <div
      style={{
        maxWidth: '680px',
        margin: '0 auto',
        textAlign: 'left',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
        borderTop: '1px solid var(--sheet-rule)',
        borderBottom: '1px solid var(--sheet-rule)',
        padding: '20px 0',
      }}
    >
      <Pinnable
        pinId={doc.certificateNumberPin.pinId}
        isPinned={pinnedIds.has(doc.certificateNumberPin.pinId)}
        isJumpTarget={highlightPinId === doc.certificateNumberPin.pinId}
        onTogglePin={onTogglePin}
      >
        <strong>Certificate / Registration No.:</strong> <Glossed text={doc.certificateNumberPin.text} />
      </Pinnable>
      <Pinnable
        pinId={doc.registeredEntityPin.pinId}
        isPinned={pinnedIds.has(doc.registeredEntityPin.pinId)}
        isJumpTarget={highlightPinId === doc.registeredEntityPin.pinId}
        onTogglePin={onTogglePin}
      >
        <strong>Registered Legal Entity:</strong> <Glossed text={doc.registeredEntityPin.text} />
      </Pinnable>
      <Pinnable
        pinId={doc.scopeStatementPin.pinId}
        isPinned={pinnedIds.has(doc.scopeStatementPin.pinId)}
        isJumpTarget={highlightPinId === doc.scopeStatementPin.pinId}
        onTogglePin={onTogglePin}
      >
        <strong>Certified Scope:</strong> <Glossed text={doc.scopeStatementPin.text} />
      </Pinnable>
      <Pinnable
        pinId={doc.coveredLocationsPin.pinId}
        isPinned={pinnedIds.has(doc.coveredLocationsPin.pinId)}
        isJumpTarget={highlightPinId === doc.coveredLocationsPin.pinId}
        onTogglePin={onTogglePin}
      >
        <strong>Covered Sites &amp; Locations:</strong> <Glossed text={doc.coveredLocationsPin.text} />
      </Pinnable>
      <Pinnable
        pinId={doc.validityDatesPin.pinId}
        isPinned={pinnedIds.has(doc.validityDatesPin.pinId)}
        isJumpTarget={highlightPinId === doc.validityDatesPin.pinId}
        onTogglePin={onTogglePin}
      >
        <strong>Validity Window:</strong> <Glossed text={doc.validityDatesPin.text} />
      </Pinnable>
      <Pinnable
        pinId={doc.accreditationNotePin.pinId}
        isPinned={pinnedIds.has(doc.accreditationNotePin.pinId)}
        isJumpTarget={highlightPinId === doc.accreditationNotePin.pinId}
        onTogglePin={onTogglePin}
      >
        <strong>Accreditation &amp; Statement of Applicability:</strong>{' '}
        <Glossed text={doc.accreditationNotePin.text} />
      </Pinnable>
    </div>

    <div
      style={{
        marginTop: '20px',
        fontFamily: 'var(--font-serif)',
        fontStyle: 'italic',
        color: 'var(--sheet-ink-secondary)',
      }}
    >
      Authorised Signatory: {doc.signatory} · {doc.date}
    </div>
  </div>
);

const OrgChartRenderer: React.FC<SubRendererProps<OrgChartDocument>> = ({
  doc,
  pinnedIds,
  highlightPinId,
  onTogglePin,
}) => {
  const tiers = Array.from(new Set(doc.nodes.map((n) => n.tier))).sort((a, b) => a - b);
  return (
    <div>
      <div style={{ borderBottom: '2px solid var(--sheet-ink)', paddingBottom: '12px', marginBottom: '18px' }}>
        <div className="mono-kicker" style={{ color: 'var(--sheet-ink-secondary)' }}>
          CORPORATE &amp; GOVERNANCE STRUCTURE · {doc.date}
        </div>
        <h2 id="sheet-doc-title" style={{ margin: '4px 0 8px', fontSize: '1.65rem' }}>
          {doc.title}
        </h2>
        <Pinnable
          pinId={doc.entityHeaderPin.pinId}
          isPinned={pinnedIds.has(doc.entityHeaderPin.pinId)}
          isJumpTarget={highlightPinId === doc.entityHeaderPin.pinId}
          onTogglePin={onTogglePin}
        >
          <Glossed text={doc.entityHeaderPin.text} />
        </Pinnable>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {tiers.map((tier) => (
          <div key={tier}>
            <div
              className="mono-timestamp"
              style={{ color: 'var(--sheet-ink-muted)', marginBottom: '8px' }}
            >
              REPORTING TIER {tier + 1}
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '12px',
              }}
            >
              {doc.nodes
                .filter((n) => n.tier === tier)
                .map((node) => (
                  <div
                    key={node.id}
                    style={{
                      border: '1.5px solid var(--sheet-ink)',
                      borderRadius: '6px',
                      padding: '12px',
                      backgroundColor: 'var(--sheet-paper-alt)',
                    }}
                  >
                    <Pinnable
                      pinId={node.pinId}
                      isPinned={pinnedIds.has(node.pinId)}
                      isJumpTarget={highlightPinId === node.pinId}
                      onTogglePin={onTogglePin}
                    >
                      <div
                        className="mono-timestamp"
                        style={{ color: 'var(--sheet-ink-secondary)' }}
                      >
                        {node.department}
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '1.02rem', marginTop: '2px' }}>
                        {node.roleTitle}
                      </div>
                      <div style={{ fontSize: '0.94rem' }}>{node.holderName}</div>
                      <div
                        style={{
                          fontSize: '0.8rem',
                          color: 'var(--sheet-ink-muted)',
                          marginTop: '4px',
                        }}
                      >
                        {node.meta}
                      </div>
                    </Pinnable>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      {doc.footnotes.length > 0 && (
        <div
          style={{
            marginTop: '24px',
            paddingTop: '14px',
            borderTop: '1px solid var(--sheet-rule)',
            fontSize: '0.88rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          {doc.footnotes.map((fn) => (
            <Pinnable
              key={fn.pinId}
              pinId={fn.pinId}
              isPinned={pinnedIds.has(fn.pinId)}
              isJumpTarget={highlightPinId === fn.pinId}
              onTogglePin={onTogglePin}
            >
              <Glossed text={fn.text} />
            </Pinnable>
          ))}
        </div>
      )}
    </div>
  );
};

const NotesRenderer: React.FC<SubRendererProps<MeetingNotesDocument>> = ({
  doc,
  pinnedIds,
  highlightPinId,
  onTogglePin,
}) => (
  <div>
    <div style={{ borderBottom: '2px solid var(--sheet-ink)', paddingBottom: '12px', marginBottom: '18px' }}>
      <div className="mono-kicker" style={{ color: 'var(--sheet-ink-secondary)' }}>
        MEETING MINUTES · {doc.meetingLocation} · {doc.date}
      </div>
      <h2 id="sheet-doc-title" style={{ margin: '4px 0 6px', fontSize: '1.7rem' }}>
        {doc.title}
      </h2>
      <div
        style={{
          backgroundColor: 'var(--sheet-paper-alt)',
          padding: '10px 14px',
          border: '1px solid var(--sheet-rule)',
          fontSize: '0.9rem',
        }}
      >
        <Pinnable
          pinId={doc.attendeesPin.pinId}
          isPinned={pinnedIds.has(doc.attendeesPin.pinId)}
          isJumpTarget={highlightPinId === doc.attendeesPin.pinId}
          onTogglePin={onTogglePin}
        >
          <strong>Attendees:</strong> <Glossed text={doc.attendeesPin.text} />
        </Pinnable>
      </div>
    </div>

    <div className="doc-serif-prose">
      {doc.agendaItems.map((ag, idx) => (
        <section key={ag.heading} style={{ marginBottom: '20px' }}>
          <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.1rem', marginBottom: '10px' }}>
            {idx + 1}. {ag.heading}
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingLeft: '12px' }}>
            {ag.entries.map((entry) => (
              <Pinnable
                key={entry.pinId}
                pinId={entry.pinId}
                isPinned={pinnedIds.has(entry.pinId)}
                isJumpTarget={highlightPinId === entry.pinId}
                onTogglePin={onTogglePin}
              >
                • <Glossed text={entry.text} />
              </Pinnable>
            ))}
          </div>
        </section>
      ))}
    </div>

    {doc.actionItems.length > 0 && (
      <div
        style={{
          marginTop: '20px',
          backgroundColor: 'var(--sheet-paper-alt)',
          border: '1px solid var(--sheet-ink)',
          padding: '16px',
        }}
      >
        <div className="mono-kicker" style={{ marginBottom: '10px' }}>
          RECORDED ACTIONS
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.92rem' }}>
          {doc.actionItems.map((act) => (
            <Pinnable
              key={act.pinId}
              pinId={act.pinId}
              isPinned={pinnedIds.has(act.pinId)}
              isJumpTarget={highlightPinId === act.pinId}
              onTogglePin={onTogglePin}
            >
              [ACTION] <Glossed text={act.text} />
            </Pinnable>
          ))}
        </div>
      </div>
    )}
  </div>
);

const RegisterRenderer: React.FC<SubRendererProps<RegisterDocument>> = ({
  doc,
  pinnedIds,
  highlightPinId,
  onTogglePin,
}) => (
  <div>
    <div style={{ borderBottom: '2px solid var(--sheet-ink)', paddingBottom: '12px', marginBottom: '18px' }}>
      <div className="mono-kicker" style={{ color: 'var(--sheet-ink-secondary)' }}>
        STRUCTURED REGISTER · {doc.code} · {doc.date}
      </div>
      <h2 id="sheet-doc-title" style={{ margin: '4px 0 8px', fontSize: '1.65rem' }}>
        {doc.title}
      </h2>
      <Pinnable
        pinId={doc.headerNotePin.pinId}
        isPinned={pinnedIds.has(doc.headerNotePin.pinId)}
        isJumpTarget={highlightPinId === doc.headerNotePin.pinId}
        onTogglePin={onTogglePin}
      >
        <Glossed text={doc.headerNotePin.text} />
      </Pinnable>
    </div>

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
      {doc.rows.map((row) => {
        const { pinId } =
          row.cells.find((cell) => cell.pinId === highlightPinId) ??
          row.cells.find((cell) => pinnedIds.has(cell.pinId)) ??
          row.cells[0];
        return (
          <Pinnable
            key={row.rowId}
            pinId={pinId}
            isPinned={pinnedIds.has(pinId)}
            isJumpTarget={highlightPinId === pinId}
            onTogglePin={onTogglePin}
            className="register__row"
          >
            {row.cells.map((cell, idx) => (
              <span key={cell.pinId}>
                <span className="cell-label">{doc.columns[idx]}: </span>
                <Glossed text={cell.text} />
              </span>
            ))}
          </Pinnable>
        );
      })}
    </div>
  </div>
);
