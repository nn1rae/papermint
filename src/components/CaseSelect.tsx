import React, { useMemo, useState } from 'react';
import { deliverOutstandingMail, markAftermathRead, readInbox } from '../engine/aftermath';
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
import { readableTime } from '../engine/workday';
import { AboutDialog } from './AboutDialog';
import { AftermathEmail, EmailDialog } from './AftermathEmail';
import { ColleagueQuote } from './ColleagueQuote';
import { ConfidenceTallyTags } from './ConfidenceTallyTags';
import { CoverPicture } from './CoverPicture';
import { PressableSeal } from './Hologram';
import { GoldName, Masthead } from './Masthead';
import { MintLogo } from './MintIcons';
import { reviewStatus } from './Remediation';
import { InkSeal } from './InkSeal';
import { Ladybird, OfficeCat, SecretShelf } from './Secrets';
import { ShareCase } from './ShareCase';
import { Souvenirs } from './Souvenirs';
import { Welcome, WelcomeLetter } from './Welcome';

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
  const [showAbout, setShowAbout] = useState(false);
  const [intakeBest] = useState(loadIntakeBest);
  const [inbox, setInbox] = useState(() => readInbox(cases));
  const [readingId, setReadingId] = useState<string | null>(null);
  // Decided once per visit, so the list does not move when its last unread email is opened.
  const [hasNews, setHasNews] = useState(() => inbox.some((email) => !email.read));
  React.useEffect(() => {
    if (deliverOutstandingMail(cases)) {
      setInbox(readInbox(cases));
      setHasNews(true);
    }
  }, [cases]);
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

  const onDesk = tiles.filter((t) => t.inProgress);
  const isNew = !record && onDesk.length === 0;
  const firstCase = cases.find((c) => c.isShort) ?? cases[0];
  // Beside an open case there is room for them anyway.
  const inboxFirst = hasNews || onDesk.length > 0;
  // Finished folders go to the back of the drawer.
  const drawer = tiles.filter((t) => !t.inProgress).sort((a, b) => Number(a.done) - Number(b.done));

  const inboxSection = inbox.length > 0 && (
    <section aria-labelledby="inbox-heading">
      <h2 id="inbox-heading" className="section-title">
        Emails from past clients
      </h2>
      <p className="section-subtitle">How your verdicts turned out.</p>
      <ul className="inbox-list paper-surface kind--email">
        {inbox.map(({ caseDef, news, read }) => (
          <li key={caseDef.id}>
            <button
              type="button"
              onClick={() => {
                setReadingId(caseDef.id);
                markAftermathRead(caseDef.id);
                setInbox(readInbox(cases));
              }}
            >
              <span className={read ? 'inbox-list__state' : 'inbox-list__state inbox-list__state--new'}>
                {read ? 'Opened' : 'Unread'}
              </span>
              <strong>
                {news.subject}
                {news.review && (
                  <span className="inbox-list__review">{reviewStatus(news.review.progress, news.review.actions)}</span>
                )}
              </strong>
              <span>{caseDef.managerName}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );

  const pickOne = (
    <div className="home__actions">
      <button
        type="button"
        className="btn-slate"
        onClick={() => onChooseCase(pickRandomCase(cases, { completedIds }))}
      >
        Pick one for me
      </button>
    </div>
  );

  return (
    <main className="home" aria-labelledby="case-select-title">
      {badLink && (
        <p role="alert" className="saved-note">
          That link does not match any case. Choose a case below, or ask for a new link.
        </p>
      )}

      <Masthead className={isNew ? 'home__head--new' : ''}>
        <div className="masthead__top">
          <span className="logo-perch">
            <MintLogo size={40} />
            <Ladybird />
          </span>
          <p className="masthead__trade">Third-party risk investigations</p>
          <div className="home__actions">
            <button type="button" className="btn-slate" onClick={() => setShowAbout(true)}>
              About me
            </button>
            <button type="button" className="btn-slate" onClick={onShowSettings}>
              Settings
            </button>
          </div>
        </div>
        <h1 id="case-select-title" className="gold-title masthead__name">
          <GoldName />
        </h1>
        {isNew ? (
          <Welcome firstTitle={firstCase.title} onStart={() => onChooseCase(firstCase)}>
            {pickOne}
          </Welcome>
        ) : (
          <>
            <p className="masthead__motto">
              Fully compliant. On paper. <em>Prove it.</em>
            </p>
            {pickOne}
          </>
        )}
        <PressableSeal shape="seal" word="CERTIFIED" className="masthead__seal" />
      </Masthead>

      {isNew && <WelcomeLetter />}

      {(onDesk.length > 0 || (inboxFirst && inboxSection)) && (
        <div className="home__pair">
          {onDesk.length > 0 && (
            <section aria-labelledby="on-desk-heading">
              <h2 id="on-desk-heading" className="section-title">
                On your desk
              </h2>
              <p className="section-subtitle">Carry on where you stopped.</p>
              <ul className="case-drawer case-drawer--desk">
                {onDesk.map((tile) => (
                  <li key={tile.caseDef.id} data-lean="13">
                    <CaseFolder tile={tile} onChooseCase={onChooseCase} />
                  </li>
                ))}
              </ul>
            </section>
          )}
          {inboxFirst && inboxSection}
        </div>
      )}

      {record && (
        <section aria-labelledby="track-record-heading" className="career">
          <div className="pass paper-surface">
            <InkSeal />
            <h2 id="track-record-heading" className="pass__title">
              Your track record
            </h2>
            <p className="pass__job">{career.title}</p>
            <p>
              Salary {formatPounds(career.salary)}.
              {career.next && (
                <>
                  {' '}
                  {career.next.casesLeft} more case{career.next.casesLeft === 1 ? '' : 's'} to{' '}
                  {career.next.title}
                  {career.next.tool && `, with a new desk tool: ${DESK_TOOLS[career.next.tool].name.toLowerCase()}`}
                  .
                </>
              )}
            </p>
            <dl className="pass__figures">
              <div>
                <dt>Average score</dt>
                <dd>{record.average}</dd>
              </div>
              <div>
                <dt>Problems caught</dt>
                <dd>
                  {record.caught} of {record.totalFindings}
                </dd>
              </div>
              <div>
                <dt>False accusations</dt>
                <dd>{record.wronglyAccused}</dd>
              </div>
            </dl>
            <ConfidenceTallyTags tally={record.confidence} />
            <p className="pass__small">Only your first run of each case counts.</p>
          </div>
          <div className="career__notes">
            {note && <ColleagueQuote note={note} />}
            {record.weakSpots.length > 0 && (
              <div data-testid="weak-spots" className="weak-spots paper-surface">
                <h3>What to work on</h3>
                <ul>
                  {record.weakSpots.map((spot) => (
                    <li key={spot}>{spot}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {!inboxFirst && inboxSection}

      {showAbout && <AboutDialog onClose={() => setShowAbout(false)} />}

      {reading && (
        <EmailDialog
          labelledBy="aftermath-subject"
          note="A copy is kept with its debrief."
          onClose={() => {
            soundEngine.playSheetClose();
            setReadingId(null);
            setInbox(readInbox(cases));
          }}
        >
          <AftermathEmail caseDef={reading.caseDef} verdict={reading.verdict} news={reading.news} />
        </EmailDialog>
      )}

      <CaseDrawer
        id="quick"
        heading="Five-minute cases"
        about="One day, two slots, a few files. Something is missing from every one of them."
        tiles={drawer.filter((t) => t.caseDef.isShort)}
        onChooseCase={onChooseCase}
      />
      <section className="intake-door paper-surface" aria-labelledby="intake-door-title">
        <div>
          <h2 id="intake-door-title" className="section-title">
            The intake tray
          </h2>
          <p>
            A pile of one-page forms that never ends. Pass the good ones, catch the bad ones, and
            watch the house rules grow.
            {intakeBest > 0 && <strong> Your best: {intakeBest}.</strong>}
          </p>
        </div>
        <button type="button" className="btn-mint" onClick={onOpenIntake}>
          Start a shift
        </button>
      </section>
      <CaseDrawer
        id="case"
        heading="Full cases"
        about="A working week each, with people to meet and files to ask for."
        tiles={drawer.filter((t) => !t.caseDef.isShort)}
        onChooseCase={onChooseCase}
      />
      {record && <Souvenirs caseIds={completedIds} />}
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
  /** Where the player left it */
  progress?: string;
  result?: CaseResult;
  folder: FolderColour;
}

const count = (n: number, thing: string) => `${n} ${thing}${n === 1 ? '' : 's'}`;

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
  const inProgress = Boolean(started && !saved.submission);
  // Only the caption needs these, and an old or damaged save can lack them.
  const when = saved?.timelineLog?.at(-1)?.timestampLabel;
  return {
    caseDef,
    number: caseNumber(cases, caseDef) + 1,
    done: completedIds.includes(caseDef.id),
    inProgress,
    progress:
      saved && inProgress && when
        ? `${readableTime(when)}. ${count(saved.pins.length, 'pin')}, ${count(saved.findings?.length ?? 0, 'finding')}.`
        : undefined,
    result: results[caseDef.id],
    folder: folderColour(cases, caseDef),
  };
}

const CaseDrawer: React.FC<{
  id: string;
  heading: string;
  about: string;
  tiles: CaseTile[];
  onChooseCase: (caseDef: CaseSummary) => void;
}> = ({ id, heading, about, tiles, onChooseCase }) => {
  const headingId = `drawer-${id}`;
  if (tiles.length === 0) return null;
  return (
    <section aria-labelledby={headingId}>
      <h2 id={headingId} className="section-title">
        {heading}
      </h2>
      <p className="section-subtitle">
        {about} {id === 'quick' && <a href="#drawer-case">Go to the full cases</a>}
      </p>
      <ul className="case-drawer">
        {tiles.map((tile) => (
          <li key={tile.caseDef.id} data-lean="13">
            <CaseFolder tile={tile} onChooseCase={onChooseCase} />
          </li>
        ))}
      </ul>
    </section>
  );
};

/** The player's own mark on a case that is done: the score of the first run in a ring, or a tick on old saves without one */
const PenMark: React.FC<{ score?: number }> = ({ score }) => (
  <span className={score === undefined ? 'pen-mark pen-mark--tick' : 'pen-mark'}>
    <span className="visually-hidden">{score === undefined ? 'Completed' : 'First run: '}</span>
    {score}
  </span>
);

/** A case is a large stamp, engraved in the ink of its paper. A piece is missing until it is solved. */
export const CaseFolder: React.FC<{
  tile: CaseTile;
  onChooseCase: (caseDef: CaseSummary) => void;
}> = ({ tile: { caseDef, number, done, inProgress, progress, result, folder }, onChooseCase }) => (
  <button
    type="button"
    className="case-folder"
    data-case-id={caseDef.id}
    onClick={() => onChooseCase(caseDef)}
  >
    <span className={`case-folder__body color-tile--${folder}`}>
      <span className="case-folder__value">
        <span>
          {caseDef.isShort ? 'Quick' : 'Case'} {String(number).padStart(2, '0')}
        </span>
        {done ? <PenMark score={result?.score} /> : <span>{caseDef.isShort ? '5 min' : '5 days'}</span>}
      </span>
      <CoverPicture caseId={caseDef.id} solved={done} />
      <span className="case-folder__words">
        <span className="case-folder__title">{caseDef.title}</span>
        <span className="case-folder__client">{caseDef.clientOrganisation}</span>
        {inProgress && <span className="ink">In progress</span>}
        {progress && <span className="case-folder__progress">{progress}</span>}
      </span>
    </span>
  </button>
);
