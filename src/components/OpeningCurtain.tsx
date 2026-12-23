import React from 'react';
import type { CaseDefinition } from '../engine/types';
import { getTotalSlots } from '../engine/storage';
import { EditorialDossierArt } from './Artwork';
import {
  PixelMintLeaf,
  PixelMintLogo,
  PixelMintSparkle,
  PixelMintTea,
} from './PixelMintIcons';

interface OpeningCurtainProps {
  caseDef: CaseDefinition;
  casePoolSize: number;
  soundOn: boolean;
  onToggleSound: () => void;
  onShuffleCase: () => void;
  onStartInvestigation: () => void;
}

export const OpeningCurtain: React.FC<OpeningCurtainProps> = ({
  caseDef,
  casePoolSize,
  soundOn,
  onToggleSound,
  onShuffleCase,
  onStartInvestigation,
}) => {
  const totalSlots = getTotalSlots(caseDef.schedule);

  return (
    <main className="opening-curtain" aria-labelledby="opening-hero-title">
      <header className="opening-masthead">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >
          <p className="whisper-eyebrow">
            Third-Party Risk Investigation · {caseDef.clientOrganisation}
          </p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {casePoolSize > 1 && (
              <button type="button" className="btn-outline-mint" onClick={onShuffleCase}>
                SHUFFLE RANDOM CASE ({casePoolSize} LEVELS)
              </button>
            )}
            <button
              type="button"
              className="btn-slate"
              aria-pressed={soundOn}
              onClick={onToggleSound}
            >
              SOUND: {soundOn ? 'ON' : 'OFF'}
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
            <PixelMintSparkle size={12} /> {caseDef.schedule.days.length} WORKING DAYS ·{' '}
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
            <div className="mono-kicker" style={{ color: 'var(--accent-mint)' }}>
              ASSIGNMENT FROM {caseDef.managerName.toUpperCase()} ({caseDef.managerRole.toUpperCase()})
            </div>
            <blockquote className="opening-quote">“{caseDef.briefLeadText}”</blockquote>

            <dl className="opening-meta-list">
              <div className="opening-meta-item">
                <dt className="mono-timestamp" style={{ color: 'var(--text-secondary)' }}>
                  WHO WE ARE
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
          <div className="color-tile color-tile--ultraviolet">
            <div className="mono-kicker" style={{ marginBottom: '8px' }}>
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
            <EditorialDossierArt />
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '14px',
            }}
          >
            {caseDef.places.map((place) => (
              <div key={place.id} className={`color-tile color-tile--${place.tileAccent}`}>
                <div className="mono-timestamp">{place.kindLabel}</div>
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
