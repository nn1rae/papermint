import React, { useMemo, useState } from 'react';
import { markAftermathRead, readInbox } from '../engine/aftermath';
import { soundEngine } from '../engine/audio';
import { DESK_TOOLS, formatPounds, latestNote, readCareer } from '../engine/career';
import {
  caseNumber,
  folderColour,
  loadCaseResults,
  loadCompletedCaseIds,
  pickRandomCase,
  type CaseResult,
  type FolderColour,
} from '../engine/caseSelector';
import type { ConfidenceTally } from '../engine/evaluator';
import { loadIntakeBest } from '../engine/intake';
import { loadSavedGame } from '../engine/storage';
import type { CaseSummary } from '../engine/caseSummary';
import { listWeakSpots } from '../engine/weakSpots';
import { AftermathEmail, EmailDialog } from './AftermathEmail';
import { ColleagueQuote } from './ColleagueQuote';
import { ConfidenceTallyTags } from './ConfidenceTallyTags';
import { PixelMintLogo } from './PixelMintIcons';
import { Ladybird, OfficeCat, SecretShelf } from './Secrets';
import { ShareCase } from './ShareCase';
import { Souvenirs } from './Souvenirs';
import { Welcome } from './Welcome';

interface CaseSelectProps {
  cases: readonly CaseSummary[];
  /** The player followed a link to a case that does not exist. */
  badLink: boolean;
  onShowSettings: () => void;
  onChooseCase: (caseDef: CaseSummary) => void;
  onOpenIntake: () => void;
}

export const CaseSelect: React.FC<CaseSelectProps> = ({
  cases,
  badLink,
  onShowSettings,
  onChooseCase,
  onOpenIntake,
}) => {
  const [intakeBest] = useState(loadIntakeBest);
  const [inbox, setInbox] = useState(() => readInbox(cases));
  const [readingId, setReadingId] = useState<string | null>(null);
  // Decided once per visit, so the list does not move when its last unread email is opened.
  const [inboxFirst] = useState(() => inbox.some((email) => !email.read));
  const reading = inbox.find((email) => email.caseDef.id === readingId);

  const { tiles, completedIds, record, career, note } = useMemo(() => {
    const completed = loadCompletedCaseIds();
    const results = loadCaseResults();
    const caseTiles = cases.map((caseDef) => readTile(cases, caseDef, completed, results));

    const played = caseTiles.flatMap((t) => (t.result ? [t.result] : []));
    const sum = (pick: (r: (typeof played)[number]) => number) =>
      played.reduce((total, r) => total + pick(r), 0);
    const level = (key: keyof ConfidenceTally) => ({
      heldUp: sum((r) => r.confidence[key].heldUp),
      total: sum((r) => r.confidence[key].total),
    });
    return {
      tiles: caseTiles,
      completedIds: completed,
      career: readCareer(cases, results),
      note: latestNote(cases, results),
      record:
        played.length > 0
          ? {
              average: Math.round(sum((r) => r.score) / played.length),
              caught: sum((r) => r.caught),
              totalFindings: sum((r) => r.totalFindings),
              wronglyAccused: sum((r) => r.wronglyAccused),
              confidence: {
                hunch: level('hunch'),
                likely: level('likely'),
                certain: level('certain'),
              },
              weakSpots: listWeakSpots(played.flatMap((r) => r.judgements ?? [])),
            }
          : null,
    };
  }, [cases]);

  const inboxSection = inbox.length > 0 && (
    <section
      aria-labelledby="inbox-heading"
      style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
    >
      <div>
        <h2 id="inbox-heading" className="section-title">
          Emails From Past Clients
        </h2>
        <p className="section-subtitle">How your verdicts turned out.</p>
      </div>
      <ul className="inbox-list">
        {inbox.map(({ caseDef, news, read }) => (
          <li key={caseDef.id}>
            <button
              type="button"
              onClick={() => {
                soundEngine.playSheetOpen();
                setReadingId(caseDef.id);
                markAftermathRead(caseDef.id);
                setInbox(readInbox(cases));
              }}
            >
              <span className={`status-dot status-dot--${read ? 'opened' : 'unread'}`}>
                {read ? 'Opened' : 'Unread'}
              </span>
              <strong>{news.subject}</strong>
              <span>{caseDef.managerName}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );

  return (
    <main
      className="opening-curtain"
      style={{ width: '100%' }}
      aria-labelledby="case-select-title"
    >
      <header className="opening-masthead">
        <div className="opening-topbar">
          <p className="whisper-eyebrow">Third-Party Risk Investigations</p>
          <div className="opening-topbar__actions">
            <button
              type="button"
              className="btn-outline-mint"
              onClick={() => onChooseCase(pickRandomCase(cases, { completedIds }))}
            >
              PICK ONE FOR ME
            </button>
            <button type="button" className="btn-slate" onClick={onShowSettings}>
              SETTINGS
            </button>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap' }}>
          <span className="logo-perch">
            <PixelMintLogo size={68} />
            <Ladybird />
          </span>
          <h1 id="case-select-title" className="display-hero">
            PAPERMINT
          </h1>
        </div>
      </header>

      {badLink && (
        <p role="alert" className="saved-note">
          That link does not match any case. Choose a case below, or ask for a new link.
        </p>
      )}

      {!record && <Welcome />}

      {inboxFirst && inboxSection}

      {record && (
        <section
          aria-labelledby="track-record-heading"
          style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
        >
          <div>
            <h2 id="track-record-heading" className="section-title">
              Your Track Record
            </h2>
            <p className="section-subtitle">Only your first run of each case counts.</p>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <span className="pill-tag pill-tag--white">JOB: {career.title}</span>
            <span className="pill-tag pill-tag--white">SALARY: {formatPounds(career.salary)}</span>
            {career.next && (
              <span className="pill-tag pill-tag--outline">
                {career.next.casesLeft} MORE CASE{career.next.casesLeft === 1 ? '' : 'S'} TO{' '}
                {career.next.title}
                {career.next.tool && ` AND ${DESK_TOOLS[career.next.tool].name}`}
              </span>
            )}
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <span className="pill-tag pill-tag--mint">AVERAGE SCORE: {record.average} / 100</span>
            <span className="pill-tag pill-tag--uv">
              PROBLEMS CAUGHT: {record.caught} OF {record.totalFindings}
            </span>
            <span className="pill-tag pill-tag--coral">
              FALSE ACCUSATIONS: {record.wronglyAccused}
            </span>
          </div>
          <ConfidenceTallyTags tally={record.confidence} />
          {record.weakSpots.length > 0 && (
            <div data-testid="weak-spots">
              <h3 className="mono-kicker" style={{ margin: '6px 0 8px', color: 'var(--accent-amber)' }}>
                WHAT TO WORK ON
              </h3>
              <ul style={{ margin: 0, paddingLeft: '18px', lineHeight: 1.6 }}>
                {record.weakSpots.map((spot) => (
                  <li key={spot}>{spot}</li>
                ))}
              </ul>
            </div>
          )}
          {note && <ColleagueQuote note={note} />}
          <Souvenirs caseIds={completedIds} />
        </section>
      )}

      {!inboxFirst && inboxSection}

      {reading && (
        <EmailDialog
          labelledBy="aftermath-subject"
          note="A copy is kept with its debrief."
          onClose={() => {
            soundEngine.playSheetClose();
            setReadingId(null);
          }}
        >
          <AftermathEmail caseDef={reading.caseDef} verdict={reading.verdict} news={reading.news} />
        </EmailDialog>
      )}

      <CaseDrawer
        id="quick"
        heading="Five-Minute Cases"
        tiles={tiles.filter((t) => t.caseDef.isShort)}
        onChooseCase={onChooseCase}
      />
      <section className="intake-door color-tile color-tile--slate" aria-labelledby="intake-door-title">
        <div>
          <h2 id="intake-door-title" className="section-title">
            The Intake Tray
          </h2>
          <p>
            A pile of one-page forms that never ends. Pass the good ones, catch the bad ones, and
            watch the house rules grow.
          </p>
        </div>
        <div className="intake-door__go">
          {intakeBest > 0 && <span className="pill-tag pill-tag--mint">YOUR BEST: {intakeBest}</span>}
          <button type="button" className="btn-mint" onClick={onOpenIntake}>
            START A SHIFT
          </button>
        </div>
      </section>
      <CaseDrawer
        id="case"
        heading="Full Cases"
        tiles={tiles.filter((t) => !t.caseDef.isShort)}
        onChooseCase={onChooseCase}
      />
      <ShareCase cases={cases} />
      <SecretShelf />
      <OfficeCat />
    </main>
  );
};

interface CaseTile {
  caseDef: CaseSummary;
  /** Its place in its drawer, from 1. */
  number: number;
  done: boolean;
  inProgress: boolean;
  result?: CaseResult;
  folder: FolderColour;
}

export function readTile(
  cases: readonly CaseSummary[],
  caseDef: CaseSummary,
  completedIds: readonly string[],
  results: Record<string, CaseResult>
): CaseTile {
  const saved = loadSavedGame(caseDef.id);
  const started =
    saved &&
    (saved.hasCompletedIntro || saved.openedDocumentIds.length > 0 || saved.slotsSpent > 0);
  return {
    caseDef,
    number: caseNumber(cases, caseDef) + 1,
    done: completedIds.includes(caseDef.id),
    inProgress: Boolean(started && !saved.submission),
    result: results[caseDef.id],
    folder: folderColour(cases, caseDef),
  };
}

const CaseDrawer: React.FC<{
  id: string;
  heading: string;
  tiles: CaseTile[];
  onChooseCase: (caseDef: CaseSummary) => void;
}> = ({ id, heading, tiles, onChooseCase }) => {
  const headingId = `drawer-${id}`;
  return (
    <section
      aria-labelledby={headingId}
      style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap' }}>
        <h2 id={headingId} className="section-title">
          {heading}
        </h2>
        {id === 'quick' && (
          <a href="#drawer-case" className="btn-slate" style={{ textDecoration: 'none' }}>
            FULL CASES ↓
          </a>
        )}
      </div>
      <ul className="case-drawer">
        {tiles.map((tile) => (
          <li key={tile.caseDef.id}>
            <CaseFolder tile={tile} onChooseCase={onChooseCase} />
          </li>
        ))}
      </ul>
    </section>
  );
};

export const CaseFolder: React.FC<{
  tile: CaseTile;
  onChooseCase: (caseDef: CaseSummary) => void;
}> = ({ tile: { caseDef, number, done, inProgress, result, folder }, onChooseCase }) => {
  const colour = `color-tile--${folder}`;
  return (
    <button
      type="button"
      className="case-folder"
      data-case-id={caseDef.id}
      onClick={() => onChooseCase(caseDef)}
    >
      <span
        className={`case-folder__tab mono-timestamp ${colour}`}
        style={{ '--tab-step': (number - 1) % 4 } as React.CSSProperties}
      >
        {caseDef.isShort ? 'QUICK' : 'CASE'} {String(number).padStart(2, '0')}
      </span>
      <span className={`case-folder__body ${colour}`}>
        <span className="case-folder__label">
          <span className="case-folder__title">{caseDef.title}</span>
          <span className="case-folder__client">
            {caseDef.clientOrganisation}. {caseDef.clientSector}.
          </span>
          <span className="case-folder__topic">
            <strong>To check:</strong> {caseDef.proposedService}
          </span>
        </span>
        <span className="case-folder__stamps">
          {caseDef.isFunny && (
            <span className="case-folder__funny">
              <small>CLASSIFIED</small> FUNNY
            </span>
          )}
          {done && (
            <span className="case-folder__stamp">
              {result ? `FIRST RUN: ${result.score}` : 'COMPLETED'}
            </span>
          )}
          {inProgress && <span className="case-folder__stamp">IN PROGRESS</span>}
          {!done && !inProgress && <span className="case-folder__stamp">NEW</span>}
        </span>
      </span>
    </button>
  );
};
