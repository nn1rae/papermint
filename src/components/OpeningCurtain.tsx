import React from 'react';
import type { FolderColour } from '../engine/caseSelector';
import type { CaseDefinition } from '../engine/types';
import { getTotalSlots } from '../engine/storage';
import { PixelMintLogo } from './PixelMintIcons';
import { HiddenButton } from './Secrets';
import { useCardDialog } from './useCardDialog';

interface OpeningCurtainProps {
  caseDef: CaseDefinition;
  folder: FolderColour;
  onShowSettings: () => void;
  onShowCases: () => void;
  onStartInvestigation: () => void;
}

/** The manager's words and the facts of the deal. */
const BriefDetails: React.FC<{ caseDef: CaseDefinition }> = ({ caseDef }) => (
  <>
    <p className="brief__from">
      From <strong>{caseDef.managerName}</strong>, {caseDef.managerRole}
    </p>
    <blockquote className="brief__words">“{caseDef.briefLeadText}”</blockquote>
    <dl className="brief__facts">
      <div>
        <dt>Your client</dt>
        <dd>
          {caseDef.clientOrganisation} ({caseDef.clientSector})
        </dd>
      </div>
      <div>
        <dt>Supplier and service</dt>
        <dd>
          {caseDef.supplierName}: {caseDef.proposedService}
        </dd>
      </div>
      <div>
        <dt>Data they would hold</dt>
        <dd>{caseDef.dataHeldSummary}</dd>
      </div>
      <div>
        <dt>Decision due</dt>
        <dd>
          {caseDef.decisionDeadlineSummary}, {caseDef.contractValueSummary}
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
      className="aftermath-dialog paper-surface"
      aria-label="Your brief"
      onClose={onClose}
      onKeyDown={(e) => e.stopPropagation()}
    >
      <div className="aftermath-dialog__body">
        <BriefDetails caseDef={caseDef} />
      </div>
      <div className="aftermath-dialog__footer">
        <button type="button" className="btn-mint" onClick={() => ref.current?.close()}>
          Back to the case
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
          All cases
        </button>
      </div>
    </dialog>
  );
};

export const OpeningCurtain: React.FC<OpeningCurtainProps> = ({
  caseDef,
  folder,
  onShowSettings,
  onShowCases,
  onStartInvestigation,
}) => {
  const totalSlots = getTotalSlots(caseDef.schedule);
  const topFiles = caseDef.initialDocumentIds
    .slice(0, 3)
    .flatMap((id) => caseDef.documents.find((doc) => doc.id === id) ?? []);
  const filesBeneath = caseDef.initialDocumentIds.length - topFiles.length;

  const { days } = caseDef.schedule;

  return (
    <main className="home brief" aria-labelledby="opening-hero-title">
      <header className="home__head home__head--small">
        <div className="home__sign">
          <PixelMintLogo size={34} />
          <span className="home__name">PaperMint</span>
        </div>
        <div className="home__actions">
          <button type="button" className="btn-slate" onClick={onShowCases}>
            All cases
          </button>
          <button type="button" className="btn-slate" onClick={onShowSettings}>
            Settings
          </button>
        </div>
      </header>

      <div className={`dossier color-tile--${folder}`}>
        <section className="dossier__letter paper-surface" aria-label="The brief">
          <h1 id="opening-hero-title">{caseDef.title}</h1>
          <BriefDetails caseDef={caseDef} />
          <div className="dossier__start">
            <button type="button" className="btn-mint" onClick={onStartInvestigation}>
              Start work
            </button>
            <span>
              {days.length === 1 ? 'One day' : `${days.length} working days`}, {totalSlots} slots.
              Reading is free.
            </span>
          </div>
        </section>

        <aside className="dossier__files" aria-label="Files and places">
          <h2>{caseDef.initialDocumentIds.length} files are on your desk</h2>
          <ul className="file-stack">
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
            <p className="file-stack__more">
              And {filesBeneath} more <HiddenButton secret="crossword">underneath</HiddenButton>.
            </p>
          )}
          <ul className="dossier__places">
            {caseDef.places.map((place) => (
              <li key={place.id}>
                <strong>{place.name}</strong>
                <span className="mono-timestamp">{place.kindLabel}</span>
                <span>{place.summary}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </main>
  );
};
