import React from 'react';
import type { CaseDefinition } from '../engine/types';
import { getTotalSlots } from '../engine/storage';
import {
  PixelMintLeaf,
  PixelMintLogo,
  PixelMintSparkle,
  PixelMintTea,
} from './PixelMintIcons';
import { HiddenButton } from './Secrets';
import { useCardDialog } from './useCardDialog';

interface OpeningCurtainProps {
  caseDef: CaseDefinition;
  onShowSettings: () => void;
  onShowCases: () => void;
  onStartInvestigation: () => void;
}

/** The manager's words and the facts of the deal. */
const BriefDetails: React.FC<{ caseDef: CaseDefinition }> = ({ caseDef }) => (
  <>
    <div className="mono-kicker" style={{ color: 'var(--accent-mint)' }}>
      ASSIGNMENT FROM {caseDef.managerName.toUpperCase()} ({caseDef.managerRole.toUpperCase()})
    </div>
    <blockquote className="opening-quote">“{caseDef.briefLeadText}”</blockquote>

    <dl className="opening-meta-list">
      <div className="opening-meta-item">
        <dt className="mono-timestamp" style={{ color: 'var(--text-secondary)' }}>
          YOUR CLIENT
        </dt>
        <dd style={{ margin: '4px 0 0', fontWeight: 500 }}>
          {caseDef.clientOrganisation} ({caseDef.clientSector})
        </dd>
      </div>
      <div className="opening-meta-item">
        <dt className="mono-timestamp" style={{ color: 'var(--text-secondary)' }}>
          PROPOSED SUPPLIER &amp; SERVICE
        </dt>
        <dd style={{ margin: '4px 0 0', fontWeight: 500 }}>
          {caseDef.supplierName} — {caseDef.proposedService}
        </dd>
      </div>
      <div className="opening-meta-item">
        <dt className="mono-timestamp" style={{ color: 'var(--text-secondary)' }}>
          DATA THEY WOULD HOLD
        </dt>
        <dd style={{ margin: '4px 0 0', fontWeight: 500 }}>{caseDef.dataHeldSummary}</dd>
      </div>
      <div className="opening-meta-item">
        <dt className="mono-timestamp" style={{ color: 'var(--text-secondary)' }}>
          DECISION DEADLINE
        </dt>
        <dd style={{ margin: '4px 0 0', fontWeight: 500 }}>
          {caseDef.decisionDeadlineSummary} · {caseDef.contractValueSummary}
        </dd>
      </div>
    </dl>
  </>
);

/** The brief again, over the case in progress. */
export const BriefDialog: React.FC<{
  caseDef: CaseDefinition;
  onShowCases: () => void;
  onClose: () => void;
}> = ({ caseDef, onShowCases, onClose }) => {
  const ref = useCardDialog();
  return (
    <dialog
      ref={ref}
      className="aftermath-dialog"
      aria-label="Your brief"
      onClose={onClose}
      onKeyDown={(e) => e.stopPropagation()}
    >
      <div className="brief-dialog__body">
        <BriefDetails caseDef={caseDef} />
      </div>
      <div className="aftermath-dialog__footer">
        <button type="button" className="btn-mint" onClick={() => ref.current?.close()}>
          BACK TO THE CASE
        </button>
        <button
          type="button"
          className="btn-slate"
          onClick={() => {
            ref.current?.close();
            onClose();
            onShowCases();
          }}
        >
          ← ALL CASES
        </button>
      </div>
    </dialog>
  );
};

export const OpeningCurtain: React.FC<OpeningCurtainProps> = ({
  caseDef,
  onShowSettings,
  onShowCases,
  onStartInvestigation,
}) => {
  const totalSlots = getTotalSlots(caseDef.schedule);
  const topFiles = caseDef.initialDocumentIds
    .slice(0, 3)
    .flatMap((id) => caseDef.documents.find((doc) => doc.id === id) ?? []);
  const filesBeneath = caseDef.initialDocumentIds.length - topFiles.length;

  return (
    <main className="opening-curtain" aria-labelledby="opening-hero-title">
      <header className="opening-masthead">
        <div className="opening-topbar">
          <p className="whisper-eyebrow">
            Third-Party Risk Investigation · {caseDef.clientOrganisation}
          </p>
          <div className="opening-topbar__actions">
            <button type="button" className="btn-outline-mint" onClick={onShowCases}>
              ← ALL CASES
            </button>
            <button type="button" className="btn-slate" onClick={onShowSettings}>
              SETTINGS
            </button>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap' }}>
          <PixelMintLogo size={68} />
          <h1 id="opening-hero-title" className="display-hero">
            PAPERMINT
          </h1>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            flexWrap: 'wrap',
            marginTop: '4px',
          }}
        >
          <span className="pill-tag pill-tag--mint">
            <PixelMintLeaf size={13} /> NEW SUPPLIER DOSSIER
          </span>
          <span className="pill-tag pill-tag--outline">
            <PixelMintSparkle size={12} /> {caseDef.schedule.days.length} WORKING DAY
            {caseDef.schedule.days.length === 1 ? '' : 'S'} ·{' '}
            {totalSlots} SLOTS
          </span>
          <span className="pill-tag pill-tag--outline">
            <PixelMintTea size={15} /> READING IS FREE
          </span>
        </div>
      </header>

      <div className="opening-grid">
        <section className="opening-brief-card" aria-label="Manager assignment brief">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <BriefDetails caseDef={caseDef} />
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              flexWrap: 'wrap',
              paddingTop: '16px',
              borderTop: '1px solid var(--border-quiet)',
            }}
          >
            <span className="mono-timestamp" style={{ color: 'var(--text-secondary)' }}>
              {caseDef.initialDocumentIds.length} INITIAL FILES WAITING ON YOUR DESK
            </span>
            <button type="button" className="btn-mint" onClick={onStartInvestigation}>
              ENTER INVESTIGATION DESK →
            </button>
          </div>
        </section>

        <aside
          style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
          aria-label="Case sites and visual overview"
        >
          <div>
            <div
              className="mono-kicker"
              style={{ marginBottom: '8px', color: 'var(--accent-mint)' }}
            >
              CASE BRIEFING · {caseDef.supplierName}
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '1.65rem',
                fontWeight: 700,
                lineHeight: 1.08,
                margin: '0 0 14px',
              }}
            >
              {caseDef.title}
            </h2>
            <ul className="file-stack" aria-label="Files waiting on your desk">
              {topFiles.map((doc) => (
                <li key={doc.id} className="file-stack__sheet">
                  <div className="mono-timestamp file-stack__meta">
                    <span>{doc.code}</span>
                    <span>{doc.date}</span>
                  </div>
                  <div className="file-stack__title">{doc.title}</div>
                </li>
              ))}
            </ul>
            {filesBeneath > 0 && (
              <p className="mono-timestamp file-stack__more">
                + {filesBeneath} MORE <HiddenButton secret="crossword">UNDERNEATH</HiddenButton>
              </p>
            )}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '14px',
            }}
          >
            {caseDef.places.map((place) => (
              <div key={place.id} className="color-tile color-tile--slate">
                <div className="mono-timestamp" style={{ color: 'var(--text-on-slate-secondary)' }}>
                  {place.kindLabel}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '1.2rem',
                    fontWeight: 700,
                    lineHeight: 1.1,
                    margin: '6px 0',
                  }}
                >
                  {place.name}
                </div>
                <div style={{ fontSize: '0.86rem', lineHeight: 1.38 }}>{place.summary}</div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </main>
  );
};
