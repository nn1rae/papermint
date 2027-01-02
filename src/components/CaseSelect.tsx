import React, { useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { pressFor } from '../engine/inkPad';
import { REPLAY_LOADERS } from '../../case/index';
import { FRIDAY_CASE } from '../activeCase';
import { deliverOutstandingMail, readInbox } from '../engine/aftermath';
import { soundEngine } from '../engine/audio';
import { DESK_TOOLS, dealtCases, latestNote, readCareer, SELWYN } from '../engine/career';
import {
  caseNumber,
  folderColour,
  loadCaseResults,
  loadCompletedCaseIds,
  pickRandomCase,
  stableHash,
  type CaseResult,
  type FolderColour,
} from '../engine/caseSelector';
import type { ConfidenceTally } from '../engine/evaluator';
import { loadIntakeBest, loadIntakeShift } from '../engine/intake';
import { hasOtherKey, keepOtherKey } from '../engine/secrets';
import { inOrder, loadPileOrder, savePileOrder } from '../engine/playerOrder';
import { caseSlot, loadSavedGame } from '../engine/storage';
import type { CaseSummary } from '../engine/caseSummary';
import { loadOwnStamp } from '../engine/ownStamp';
import { listWeakSpots } from '../engine/weakSpots';
import { finishedMain } from '../engine/week';
import { prefersReducedMotion } from '../engine/motion';
import { readableTime } from '../engine/workday';
import { AboutDialog } from './AboutDialog';
import { Archive } from './Archive';
import type { ArchiveFilter } from './ArchiveIndex';
import { CaseHand } from './CaseHand';
import { ClientRegister } from './ClientRegister';
import { ColleagueQuote } from './ColleagueQuote';
import { ConfidenceTallyTags } from './ConfidenceTallyTags';
import { CoverPicture } from './CoverPicture';
import { FridayFolder } from './FridayFolder';
import { PressableSeal } from './Hologram';
import { GoldName, Masthead } from './Masthead';
import { MintLogo } from './MintIcons';
import { Pencil, STUB } from './Pencil';
import { ColleagueStamp } from './ColleagueStamp';
import { OfficeDesk, type DeskThing } from './OfficeDesk';
import { OfficeWeek } from './OfficeWeek';
import { NoorLeft, StampButton } from './OwnStamp';
import { Ladybird, OfficeCat, SecretShelf } from './Secrets';
import { ShareCase } from './ShareCase';
import { SouvenirDisplay } from './SouvenirDisplay';
import { Welcome, WelcomeLetter } from './Welcome';

interface CaseSelectProps {
  cases: readonly CaseSummary[];
  /** The player followed a link to a case that does not exist. */
  badLink: boolean;
  /** The case last opened during this session, so “Pick one for me” avoids handing it straight back. */
  lastCaseId?: string | null;
  /** The player comes in through the archive door, with the new key. */
  enteringArchive: boolean;
  archiveFilter: ArchiveFilter;
  onFilterArchive: (filter: ArchiveFilter) => void;
  onShowSettings: () => void;
  onChooseCase: (caseDef: CaseSummary) => void;
  onOpenIntake: () => void;
}

export const CaseSelect: React.FC<CaseSelectProps> = ({
  cases,
  badLink,
  lastCaseId,
  enteringArchive,
  archiveFilter,
  onFilterArchive,
  onShowSettings,
  onChooseCase,
  onOpenIntake,
}) => {
  const [showAbout, setShowAbout] = useState(false);
  const [intakeBest] = useState(loadIntakeBest);
  const [intakeShift] = useState(loadIntakeShift);
  const [hasKey, setHasKey] = useState(hasOtherKey);
  const [stamp, setStamp] = useState(loadOwnStamp);
  const [inbox, setInbox] = useState(() => readInbox(cases));
  // Whoever comes through the archive door, or back from one of its boxes, is still standing in there.
  const [inHand, setInHand] = useState<DeskThing | null>(() =>
    enteringArchive || cases.some((c) => c.archived && c.id === lastCaseId) ? 'archive' : null
  );
  const [isEntering, setIsEntering] = useState(enteringArchive);
  const [pileOrder, setPileOrder] = useState(loadPileOrder);
  const [hasProofs, setHasProofs] = useState(false);
  const table = useRef<HTMLDivElement>(null);
  // After the desk has settled, so that the first look at it stays quick.
  React.useEffect(() => {
    const timer = window.setTimeout(() => setHasProofs(true), 700);
    return () => window.clearTimeout(timer);
  }, []);
  React.useEffect(() => {
    if (deliverOutstandingMail(cases)) setInbox(readInbox(cases));
  }, [cases]);

  const { tiles, friday, finished, completedIds, lastScore, record, career, note } = useMemo(() => {
    const completed = loadCompletedCaseIds();
    const results = loadCaseResults();
    const caseTiles = cases.map((caseDef) => ({
      ...readTile(cases, caseDef, completed, results),
      fresh: readFreshTile(cases, caseDef, completed, results),
    }));
    const latestCompletedId = completed.at(-1) ?? Object.keys(results).at(-1);
    const latestScore = latestCompletedId ? results[latestCompletedId]?.score : undefined;

    const played = caseTiles.flatMap((t) => (t.result ? [t.result] : []));
    const sum = (pick: (r: (typeof played)[number]) => number) =>
      played.reduce((total, r) => total + pick(r), 0);
    const level = (key: keyof ConfidenceTally) => ({
      heldUp: sum((r) => r.confidence[key].heldUp),
      total: sum((r) => r.confidence[key].total),
    });
    return {
      tiles: caseTiles,
      friday: readTile(cases, FRIDAY_CASE, completed, results),
      finished: finishedMain(cases, results, completed),
      completedIds: completed,
      lastScore: latestScore,
      career: readCareer(cases, results, completed),
      note: latestNote(cases, results, completed),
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

  // Both boards can be in progress. Only published folders count towards a career or a draw.
  const onDesk = tiles.flatMap((tile) => {
    const open: CaseTile[] = tile.inProgress ? [tile] : [];
    if (tile.fresh?.inProgress) open.push(tile.fresh);
    return open;
  });
  if (friday.inProgress) onDesk.push(friday);
  const isNew = !record && completedIds.length === 0 && onDesk.length === 0;
  const firstCase = cases.find((c) => c.isShort) ?? cases[0];
  // Finished boxes go to the back of the shelf.
  const filed = [...tiles].sort((a, b) => Number(a.done) - Number(b.done));
  const fridayDue = career.mainLeft === 0 && !friday.done && !friday.inProgress;
  // What is filed leaves the desk, and stays under its day in the week.
  const main = tiles.filter((t) => !t.caseDef.archived);
  const unread = inOrder(
    main.filter((t) => !t.inProgress && !finished.includes(t.caseDef)),
    pileOrder,
    (t) => t.caseDef.id
  );
  // Noor lays the next folder out. In the archive the player takes the boxes down themselves.
  const next = onDesk.length === 0 ? unread[0] : undefined;
  const pile = unread.filter((t) => t !== next);
  // What lies under the case on the desk. With the pile in the hand, that is only the desk.
  const under = inHand === 'folders' ? [] : pile;
  // A link lends one case from the archive, and that one stays with the player.
  const archiveOpen = career.archiveOpen || hasKey;
  // A box on the desk leaves a card in its place.
  const boxes = filed.filter((t) => t.caseDef.archived && (archiveOpen || t.done));

  const archive = (
    <Archive
      open={archiveOpen}
      foundKey={hasKey}
      entering={isEntering}
      mainLeft={career.mainLeft}
      tiles={boxes}
      filter={archiveFilter}
      onFilter={onFilterArchive}
      onChooseCase={onChooseCase}
      onUnlock={() => {
        keepOtherKey(prefersReducedMotion() ? 0 : 2700);
        setHasKey(true);
      }}
    />
  );

  const pickOne = (
    <div className="home__actions">
      <button
        type="button"
        className="btn-slate"
        onClick={() => {
          const picked = pickRandomCase(dealtCases(cases, career), {
            completedIds,
            excludeCaseId: lastCaseId,
            lastScore,
            inProgressIds: tiles.filter((t) => t.inProgress).map((t) => t.caseDef.id),
          });
          onChooseCase(picked);
        }}
      >
        Pick one for me
      </button>
      {!isNew && pile.length > 0 && (
        <button
          type="button"
          id="desk-folders"
          className="btn-slate"
          aria-expanded={inHand === 'folders'}
          onClick={() => pickUp('folders')}
        >
          Go through the pile ({pile.length})
        </button>
      )}
      {!isNew && pile.length === 0 && <OfficeCat />}
    </div>
  );

  const trackRecord = record && (
    <section aria-labelledby="track-record-heading" className="career">
      <div className="pass paper-surface">
        <ColleagueStamp by={SELWYN} on={`pass ${completedIds.length}`} />
        <h2 id="track-record-heading" tabIndex={-1} className="pass__title">
          Your track record
        </h2>
        <p className="pass__job">{career.title}</p>
        {career.next && (
          <p>
            {career.next.casesLeft} more case{career.next.casesLeft === 1 ? '' : 's'} to{' '}
            {career.next.title}
            {career.next.tool && `, with a new desk tool: ${DESK_TOOLS[career.next.tool].name.toLowerCase()}`}
            {career.next.opensArchive && (hasKey ? ', with the right to use your key' : ', with the key to the Company Archive')}
            .
          </p>
        )}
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
        <div className="pass__foot">
          <div>
            <p className="pass__small">Only your first run of each case counts.</p>
            {stamp && <StampButton cases={cases} stamp={stamp} />}
          </div>
          <div className="pencils">
            {friday.done && <Pencil sharpened={0} label="A new pencil, for whoever starts on Monday" />}
            <Pencil sharpened={friday.done ? STUB : career.sharpened} blunt={career.blunt} />
          </div>
        </div>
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
  );

  const putBack = (silent = false) => {
    if (!silent) {
      if (inHand === 'archive') soundEngine.playControlTap();
      else soundEngine.playSheetClose();
    }
    document.getElementById(`desk-${inHand}`)?.focus();
    setInHand(null);
    setIsEntering(false);
  };

  const pickUp = (thing: DeskThing) => {
    if (thing === inHand) {
      if (thing === 'archive') soundEngine.playSignRattle();
      return putBack(thing === 'archive');
    }
    if (thing === 'archive') soundEngine.playSignRattle();
    else if (thing === 'pass') soundEngine.playVisitorSelect();
    else if (thing !== 'folders') soundEngine.playPageTurn();
    setIsEntering(false);
    // It lies below the desk, so the page follows it there.
    flushSync(() => setInHand(thing));
    // The pile is held in front of the desk.
    if (thing === 'folders') return document.getElementById('pile-heading')?.focus({ preventScroll: true });
    table.current?.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
    table.current?.scrollIntoView({ block: 'start', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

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
            {!isNew && <ShareCase cases={cases} />}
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
          <p className="masthead__motto">
            Fully compliant. On paper. <em>Prove it.</em>
          </p>
        )}
        <PressableSeal shape="seal" word="CERTIFIED" className="masthead__seal" />
      </Masthead>

      {isNew && <WelcomeLetter />}

      {!isNew && (
        <OfficeDesk
          cases={cases}
          career={career}
          inbox={inbox}
          // Some very old saves have a result without the finished case.
          filed={record ? Math.max(completedIds.length, 1) : 0}
          finishedMain={finished.length}
          fridayDone={friday.done}
          archive={archiveOpen ? 'open' : cases.some((c) => c.archived) ? 'locked' : undefined}
          intakeBest={intakeBest}
          shiftInProgress={Boolean(intakeShift)}
          inHand={inHand}
          onPickUp={pickUp}
          onOpenIntake={onOpenIntake}
          covered={onDesk.length > 0}
        >
          {onDesk.length > 0 && (
            <DeskCases heading="On your desk" about="Carry on where you stopped." under={onDesk.at(-1)!.fresh ? 0 : pile.length}>
              {onDesk.map((tile, i) => (
                <li key={caseSlot(tile.caseDef.id, tile.caseDef.replayVersion)} data-lean="13">
                  <div className="desk-case__top" data-loose="case">
                    <CaseFolder tile={tile} onChooseCase={onChooseCase} />
                  </div>
                  {i === onDesk.length - 1 && !tile.fresh && <Underneath pile={under} />}
                  {tile.fresh && !tile.fresh.inProgress && <FreshVersionButton tile={tile.fresh} onChooseCase={onChooseCase} />}
                </li>
              ))}
            </DeskCases>
          )}
          {next && (
            <DeskCases heading="Next on your desk" under={pile.length}>
              <li data-lean="13">
                <div className="desk-case__top" data-loose="case">
                  <CaseFolder tile={next} onChooseCase={onChooseCase} />
                </div>
                <Underneath pile={under} />
              </li>
            </DeskCases>
          )}
          {fridayDue && <FridayFolder tile={friday} onChooseCase={onChooseCase} />}
          {onDesk.length === 0 && !next && !fridayDue && (
            <section aria-labelledby="clear-desk-heading">
              <h2 id="clear-desk-heading" className="section-title">Your desk is clear</h2>
              <p className="section-subtitle">Everything on it has been read to the end.</p>
            </section>
          )}
          {pickOne}
        </OfficeDesk>
      )}

      {!isNew && inHand === 'folders' && (
        <CaseHand
          behind={<OfficeCat />}
          onOrder={(ids) => {
            // The one on top of the pile stays there.
            const order = next ? [next.caseDef.id, ...ids] : ids;
            savePileOrder(order);
            setPileOrder(order);
          }}
          onPutBack={(how) => {
            if (how === 'asked') document.getElementById('desk-folders')?.focus({ preventScroll: true });
            setInHand(null);
          }}
        >
          {pile.map((tile) => (
            <li key={tile.caseDef.id} data-lean="13">
              <CaseFolder tile={tile} onChooseCase={onChooseCase} />
            </li>
          ))}
        </CaseHand>
      )}

      {!isNew && hasProofs && (
        <div className="pile-proofs" aria-hidden="true">
          {pile.map(({ caseDef, folder }) => (
            <span key={caseDef.id} className={`color-tile--${folder}`}>
              <CoverPicture caseId={caseDef.id} solved={false} />
            </span>
          ))}
        </div>
      )}

      {!isNew && inHand && inHand !== 'folders' && (
        <div className="in-hand" ref={table}>
          <button type="button" className="btn-slate in-hand__back" onClick={() => putBack()}>
            Put it back
          </button>
          {inHand === 'post' && <ClientRegister cases={cases} inbox={inbox} setInbox={setInbox} />}
          {inHand === 'pass' && trackRecord}
          {inHand === 'pass' && <SecretShelf />}
          {inHand === 'week' && (
            <OfficeWeek
              filed={finished.flatMap((c) => tiles.find((t) => t.caseDef === c) ?? [])}
              friday={friday}
              mainLeft={career.mainLeft}
              onChooseCase={onChooseCase}
            />
          )}
          {inHand === 'archive' && archive}
        </div>
      )}

      {record && <SouvenirDisplay caseIds={completedIds} />}

      {/* She does not interrupt an open case. */}
      {onDesk.length === 0 && <NoorLeft cases={cases} stamp={stamp} onChange={() => setStamp(loadOwnStamp())} />}

      {showAbout && <AboutDialog onClose={() => setShowAbout(false)} />}

      {/* A new player has no desk yet, only the drawers. */}
      {isNew && (
        <>
          <CaseDrawer
            id="quick"
            heading="Five-minute cases"
            about="One day, two slots, a few files. See whether the paperwork holds up."
            tiles={main.filter((t) => t.caseDef.isShort)}
            onChooseCase={onChooseCase}
          />
          <section className="intake-door paper-surface" aria-labelledby="intake-door-title">
            <div>
              <h2 id="intake-door-title" className="section-title">
                The intake tray
              </h2>
              <p>
                {intakeShift
                  ? 'You have an unfinished shift.'
                  : 'A pile of one-page forms that never ends. Pass the good ones, catch the bad ones, and watch the house rules grow.'}
                {intakeBest > 0 && <strong> Your best: {intakeBest}.</strong>}
              </p>
            </div>
            <button type="button" className="btn-mint" onClick={onOpenIntake}>
              {intakeShift ? 'Open the tray' : 'Start a shift'}
            </button>
          </section>
          <CaseDrawer
            id="case"
            heading="Full cases"
            about="A working week each, with people to meet and files to ask for."
            tiles={main.filter((t) => !t.caseDef.isShort)}
            onChooseCase={onChooseCase}
          />
          <ShareCase cases={cases} />
        </>
      )}
      {/* Later it lies behind the pass, which comes with the first report. */}
      {!record && <SecretShelf />}
      {isNew && <OfficeCat />}
    </main>
  );
};

export interface CaseTile {
  caseDef: CaseSummary;
  /** Its place in its drawer, from 1. The last case is in no drawer, and has 0. */
  number: number;
  done: boolean;
  inProgress: boolean;
  /** Where the player left it */
  progress?: string;
  result?: CaseResult;
  folder: FolderColour;
  fresh?: CaseTile;
}

const count = (n: number, thing: string) => `${n} ${thing}${n === 1 ? '' : 's'}`;

export function readFreshTile(
  cases: readonly CaseSummary[],
  original: CaseSummary,
  completedIds: readonly string[],
  results: Record<string, CaseResult>
): CaseTile | undefined {
  if (!completedIds.includes(original.id) && !results[original.id]) return;
  const replay = REPLAY_LOADERS.find((r) => r.caseId === original.id);
  if (replay) return readTile(cases, { ...original, replayVersion: replay.version }, completedIds, results);
}

export function readTile(
  cases: readonly CaseSummary[],
  caseDef: CaseSummary,
  completedIds: readonly string[],
  results: Record<string, CaseResult>
): CaseTile {
  const saved = loadSavedGame(caseDef.id, caseDef.replayVersion);
  const started =
    saved &&
    (saved.hasCompletedIntro || saved.openedDocumentIds?.length > 0 || saved.slotsSpent > 0);
  const inProgress = Boolean(started && !saved.submission);
  // Only the caption needs these, and an old or damaged save can lack them.
  const when = saved?.timelineLog?.at(-1)?.timestampLabel;
  return {
    caseDef,
    number: caseNumber(cases, caseDef) + 1,
    done: caseDef.replayVersion ? Boolean(saved?.submission) : completedIds.includes(caseDef.id),
    inProgress,
    progress:
      saved && inProgress && when
        ? `${readableTime(when)}. ${count(saved.pins.length, 'pin')}, ${count(saved.findings?.length ?? 0, 'finding')}.`
        : undefined,
    result: caseDef.replayVersion ? undefined : results[caseDef.id],
    folder: folderColour(cases, caseDef),
  };
}

export const FreshVersionButton: React.FC<{
  tile: CaseTile;
  onChooseCase: (caseDef: CaseSummary) => void;
}> = ({ tile, onChooseCase }) => (
  <button type="button" className="btn-slate fresh-version" onClick={() => onChooseCase(tile.caseDef)}>
    {tile.done ? 'Fresh version debrief' : tile.inProgress ? 'Continue fresh version' : 'Try a fresh version'}
    <span className="visually-hidden"> of {tile.caseDef.title}</span>
  </button>
);

const DeskCases: React.FC<{
  heading: string;
  about?: string;
  /** How many folders lie under the last one */
  under: number;
  children: React.ReactNode;
}> = ({ heading, about, under, children }) => (
  <section aria-labelledby="on-desk-heading">
    <h2 id="on-desk-heading" className="section-title">
      {heading}
    </h2>
    {about && <p className="section-subtitle">{about}</p>}
    <ul className="case-drawer case-drawer--desk" style={{ '--deep': Math.min(under, MOST_EDGES) } as React.CSSProperties}>{children}</ul>
  </section>
);

/** More perforated edges than this, one under the other, look like lace. */
const MOST_EDGES = 3;

/** The real next case and the edges of the folders that wait below the one on top */
const Underneath: React.FC<{ pile: CaseTile[] }> = ({ pile }) => (
  <span className="folder-pile" aria-hidden="true">
    {pile.slice(0, MOST_EDGES).map((tile, i) => {
      const hash = stableHash(tile.caseDef.id);
      const tilt = (i % 2 ? -1 : 1) * (0.9 + ((hash >> 4) % 5) / 10);
      const slip = (i % 2 ? -1 : 1) * (3 + (hash % 4));
      return (
        <i
          key={tile.caseDef.id}
          className={`${i === 0 ? 'folder-pile__next ' : ''}color-tile--${tile.folder}`}
          data-pile-case={i === 0 ? tile.caseDef.id : undefined}
          style={{ '--down': i + 1, '--slip': `${slip}px`, rotate: `${tilt}deg` } as React.CSSProperties}
        >
          {i === 0 && <StampFace tile={tile} />}
        </i>
      );
    })}
  </span>
);

const Folders: React.FC<{ tiles: CaseTile[]; onChooseCase: (caseDef: CaseSummary) => void }> = ({ tiles, onChooseCase }) => (
  <ul className="case-drawer">
    {tiles.map((tile) => (
      <li key={tile.caseDef.id} data-lean="13">
        <CaseFolder tile={tile} onChooseCase={onChooseCase} />
      </li>
    ))}
  </ul>
);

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
      <h2 id={headingId} tabIndex={-1} className="section-title">
        {heading}
      </h2>
      <p className="section-subtitle">
        {about} {id === 'quick' && <a href="#drawer-case">Go to the full cases</a>}
      </p>
      <Folders tiles={tiles} onChooseCase={onChooseCase} />
    </section>
  );
};

/** The player's own mark on a case that is done: the score of the first run in a ring, or a tick on old saves without one */
export const PenMark: React.FC<{ score?: number }> = ({ score }) => (
  <span className={score === undefined ? 'pen-mark pen-mark--tick' : 'pen-mark'}>
    <span className="visually-hidden">{score === undefined ? 'Completed' : 'First run: '}</span>
    {score}
  </span>
);

/** The printed face of a stamp, shared between the top card and the real card waiting underneath it. */
const StampFace: React.FC<{ tile: CaseTile }> = ({
  tile: { caseDef, number, done, inProgress, progress, result, folder, fresh },
}) => (
  <span className={`case-folder__body color-tile--${folder}`}>
    <span className="case-folder__value">
      <span>
        {number ? `${caseDef.isShort ? 'Quick' : 'Case'} ${String(number).padStart(2, '0')}` : 'Friday'}
      </span>
      {done ? <PenMark score={result?.score} /> : <span>{caseDef.isShort ? '5 min' : '5 days'}</span>}
    </span>
    <CoverPicture caseId={caseDef.id} solved={done} />
    <span className="case-folder__words">
      <span className="case-folder__title">{caseDef.title}</span>
      <span className="case-folder__client">{caseDef.clientOrganisation}</span>
      {caseDef.replayVersion && <span className={`ink ${pressFor(caseDef.id)}`}>Fresh version</span>}
      {fresh && <span className="case-folder__progress">Original version</span>}
      {inProgress && <span className={`ink ${pressFor(caseDef.id)}`}>In progress</span>}
      {progress && <span className="case-folder__progress">{progress}</span>}
    </span>
  </span>
);

/** A case is a large stamp, engraved in the ink of its paper. A piece is missing until it is solved. */
export const CaseFolder: React.FC<{
  tile: CaseTile;
  onChooseCase: (caseDef: CaseSummary) => void;
}> = ({ tile, onChooseCase }) => (
  <button
    type="button"
    className="case-folder"
    data-case-id={caseSlot(tile.caseDef.id, tile.caseDef.replayVersion)}
    onClick={() => onChooseCase(tile.caseDef)}
  >
    <StampFace tile={tile} />
  </button>
);
