import React, { useEffect } from 'react';
import { sealedBy } from '../engine/inkPad';
import type { FolderColour } from '../engine/caseSelector';
import type { CaseDefinition } from '../engine/types';
import { stationery } from '../engine/stationery';
import { getTotalSlots } from '../engine/storage';
import { CoverPicture } from './CoverPicture';
import { MintLogo } from './MintIcons';
import { InkSeal } from './InkSeal';
import { HiddenButton } from './Secrets';
import { useCardDialog } from './useCardDialog';

interface OpeningCurtainProps {
  caseDef: CaseDefinition;
  folder: FolderColour;
  onShowSettings: () => void;
  onShowCases: () => void;
  onStartInvestigation: () => void;
}

/** The stamp from the case list, mounted with two glassine hinges. The piece is out again on every run. */
const CaseStamp: React.FC<{ caseId: string; folder: FolderColour }> = ({ caseId, folder }) => (
  <figure className="brief__stamp">
    <span className="brief__hinge brief__hinge--tl" aria-hidden="true" />
    <span className="brief__hinge brief__hinge--tr" aria-hidden="true" />
    <span className="case-folder" aria-hidden="true">
      <span className={`case-folder__body color-tile--${folder}`}>
        <CoverPicture caseId={caseId} solved={false} />
      </span>
    </span>
    <figcaption>
      One piece is missing. <br />
      See what holds up.
    </figcaption>
  </figure>
);

/** The manager's words and the facts of the deal. */
const BriefDetails: React.FC<React.PropsWithChildren<{ caseDef: CaseDefinition }>> = ({ caseDef, children }) => (
  <>
    <p className="brief__from">
      From <strong>{caseDef.managerName}</strong>, {caseDef.managerRole}
    </p>
    {caseDef.replayVersion && (
      <p><span className="ink">Fresh version</span> These papers are saved separately. Your first report still counts towards your career.</p>
    )}
    <blockquote className="brief__words">“{caseDef.briefLeadText}”</blockquote>
    {children}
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
      <div className="brief__data">
        <dt>Data they would hold</dt>
        <dd>{caseDef.dataHeldSummary}</dd>
      </div>
      <div>
        <dt>Contract value</dt>
        <dd>{caseDef.contractValueSummary}</dd>
      </div>
      <div>
        <dt>Decision due</dt>
        <dd>{caseDef.decisionDeadlineSummary}</dd>
      </div>
    </dl>
  </>
);

/** The brief again, over the case in progress. */
export const BriefDialog: React.FC<{
  caseDef: CaseDefinition;
  folder: FolderColour;
  onShowCases: () => void;
  onClose: () => void;
}> = ({ caseDef, folder, onShowCases, onClose }) => {
  const ref = useCardDialog();
  // Opening moves the focus to the button, which scrolls the brief to its end on phones.
  useEffect(() => {
    ref.current?.scrollTo(0, 0);
  }, [ref]);
  return (
    <dialog
      ref={ref}
      className="aftermath-dialog brief-dialog paper-surface"
      aria-label="Your brief"
      onClose={onClose}
      onKeyDown={(e) => e.stopPropagation()}
    >
      <div className="aftermath-dialog__body">
        <CaseStamp caseId={caseDef.id} folder={folder} />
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
          <MintLogo size={34} />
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

      <div className="dossier">
        <section className="dossier__letter paper-surface" aria-label="The brief">
          <CaseStamp caseId={caseDef.id} folder={folder} />
          <h1 id="opening-hero-title">{caseDef.title}</h1>
          <BriefDetails caseDef={caseDef}>
            <div className="dossier__start">
              <button type="button" className="btn-mint" onClick={onStartInvestigation}>
                Start work
              </button>
              <span>
                {days.length === 1 ? 'One day' : `${days.length} working days`}, {totalSlots}&nbsp;slots.
                Reading is free.
              </span>
              <InkSeal by={sealedBy(caseDef)} />
            </div>
          </BriefDetails>
        </section>

        <aside className="dossier__files" aria-label="Files and places">
          <h2>{caseDef.initialDocumentIds.length} files are on your desk</h2>
          <ul className="file-stack">
            {topFiles.map((doc) => (
              <li key={doc.id} className={`file-stack__sheet clipping ${stationery(caseDef, doc.id)}`}>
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
