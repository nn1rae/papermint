import React, { useEffect, useRef, useState } from 'react';
import { ARCHIVE_INDEX } from '../../case/archiveIndex';
import { soundEngine, type ScheduledCue } from '../engine/audio';
import { SELWYN } from '../engine/career';
import type { CaseSummary } from '../engine/caseSummary';
import { prefersReducedMotion } from '../engine/motion';
import { caseSlot } from '../engine/storage';
import { drawAisle, drawDoor, drawKey, KEY_VIEW, LEAF_VIEW, ROOM_VIEW } from './archiveArt';
import { ArchiveIndex, BoxMarks, matchesBox, type ArchiveFilter } from './ArchiveIndex';
import { FreshVersionButton, type CaseTile } from './CaseSelect';
import { CoverPicture } from './CoverPicture';
import { Engraving } from './Engraving';
import { PressableSeal } from './Hologram';
import { OutCard } from './OutCard';
import { Portrait } from './Portrait';

interface ArchiveProps {
  /** The player has the key. Without it, only cases from a link are here. */
  open: boolean;
  /** They have the first key, the one that was lost. */
  foundKey: boolean;
  /** The player has just used the key, so the door swings open. */
  entering: boolean;
  mainLeft: number;
  tiles: CaseTile[];
  filter: ArchiveFilter;
  onFilter: (filter: ArchiveFilter) => void;
  onChooseCase: (caseDef: CaseSummary, outCard?: HTMLElement) => void;
  onUnlock: () => void;
}

const MOTES = Array.from({ length: 26 }, (_, i) => ({
  left: `${28 + ((i * 37) % 46)}%`,
  top: `${18 + ((i * 53) % 66)}%`,
  '--size': `${1 + (i % 3)}px`,
  '--drift': `${9 + ((i * 7) % 11)}s`,
  '--start': `-${(i * 13) % 17}s`,
}));

/** The strongroom on the case list: a locked door, and later the deed boxes behind it. */
export const Archive: React.FC<ArchiveProps> = ({
  open,
  foundKey,
  entering,
  mainLeft,
  tiles,
  filter,
  onFilter,
  onChooseCase,
  onUnlock,
}) => {
  const heading = useRef<HTMLHeadingElement>(null);
  const doorCueRef = useRef<ScheduledCue | null>(null);
  const [entered, setEntered] = useState(entering);
  const [swinging, setSwinging] = useState(() => entering && !prefersReducedMotion());
  const shelf = open ? tiles.filter(tile => matchesBox(tile, filter)) : tiles;
  const hasReplies = open && shelf.some(({ caseDef, inProgress }) => !inProgress && ARCHIVE_INDEX[caseDef.id]?.reply);

  useEffect(() => {
    if (!entered) return;
    heading.current?.focus({ preventScroll: true });
    if (prefersReducedMotion()) soundEngine.playArchiveDoorOpen(true);
    // The post arrives in this same moment, above the archive, and would push it down the page.
    const frame = requestAnimationFrame(() => heading.current?.closest('section')?.scrollIntoView());
    return () => {
      cancelAnimationFrame(frame);
      doorCueRef.current?.cancel();
      doorCueRef.current = null;
    };
  }, [entered]);

  const unlock = () => {
    setSwinging(!prefersReducedMotion());
    setEntered(true);
    onUnlock();
  };

  return (
    <section
      aria-labelledby="drawer-archive"
      className={`archive ${open ? 'archive--open' : 'archive--shut'}${swinging ? ' archive--entering' : ''}`}
    >
      <div className="archive__scene" aria-hidden="true">
        <Engraving art={open ? drawAisle : drawDoor} viewBox={open ? ROOM_VIEW : LEAF_VIEW} foil turn={open ? -14 : 8} />
        {open && (
          <div className="archive__motes">
            {MOTES.map((mote, i) => (
              <span key={i} style={mote as React.CSSProperties} />
            ))}
          </div>
        )}
        {swinging && (
          <div
            className="archive__leaf"
            onAnimationStart={(e) => {
              if (e.animationName !== 'archive-door' || doorCueRef.current) return;
              doorCueRef.current = soundEngine.scheduleFromAnimationEvent(
                e,
                0,
                () => soundEngine.playArchiveDoorOpen(false),
                'Archive:door'
              );
            }}
            onAnimationEnd={() => setSwinging(false)}
          >
            <Engraving art={drawDoor} viewBox={LEAF_VIEW} foil turn={8} />
          </div>
        )}
      </div>
      <LooseSign shut={!open} onUnlock={unlock}>
        {open && (
          <div className="archive-key" aria-hidden="true">
            <div className="archive-key__metal">
              <Engraving art={drawKey} viewBox={KEY_VIEW} turn={-28} />
            </div>
            {foundKey ? (
              <div className="archive-key__tag archive-key__tag--found">{TAG}</div>
            ) : (
              <div className="archive-key__tag"><s>SPARE</s> KEY<i>Only</i></div>
            )}
            <svg viewBox="0 0 132 56" fill="none" strokeLinecap="round" stroke="#b99862" strokeWidth="1.9">
              <path d="M103 48Q128 40 119 31C107 21 96 45 83 38S55 15 35 28Q24 36 20 51C19 57 26 55 28 51Q43 19 68 41T112 44" />
            </svg>
          </div>
        )}
        <h2 id="drawer-archive" ref={heading} tabIndex={-1}>
          Company Archive
        </h2>
        <p>
          {open
            ? 'Client files, in tin. Open whichever box you like the look of. Nobody is counting.'
            : `Locked. Noor keeps the key until you have finished ${mainLeft} more case${mainLeft === 1 ? '' : 's'}.`}
          {hasReplies && ' Tap Noor’s notes to see who’s written back.'}
        </p>
      </LooseSign>
      {open && tiles.length > 0 && (
        <ArchiveIndex tiles={tiles} count={shelf.length} filter={filter} onChange={onFilter} />
      )}
      {shelf.length > 0 && (
        <>
          {!open && <p className="archive__loan">On loan to you, from a link:</p>}
          <ul className="deed-shelf">
            {shelf.map((tile) => (
              <li key={tile.caseDef.id}>
                {tile.inProgress ? (
                  <button
                    type="button"
                    className="out-gap"
                    onClick={(e) => onChooseCase(tile.caseDef, e.currentTarget)}
                  >
                    <OutCard caseDef={tile.caseDef} />
                  </button>
                ) : (
                  <DeedBox tile={tile} indexed={open} onChooseCase={onChooseCase} />
                )}
                {tile.fresh && !tile.inProgress && <FreshVersionButton tile={tile.fresh} onChooseCase={onChooseCase} />}
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
};

const TAG = 'If found, please return to the Company Archive';
const TURN_MS = 1500;

/**
 * The words of the archive. On the locked door they are a brass sign with one screw missing, and the first
 * key hangs behind it. The first touch only rattles.
 */
const LooseSign: React.FC<{ shut: boolean; onUnlock: () => void; children: React.ReactNode }> = ({
  shut,
  onUnlock,
  children,
}) => {
  const front = useRef<HTMLDivElement>(null);
  const key = useRef<HTMLButtonElement>(null);
  const keyCueRef = useRef<ScheduledCue | null>(null);
  const [sign, setSign] = useState<'up' | 'loose' | 'down' | 'turning'>('up');
  const isDown = sign === 'down' || sign === 'turning';
  const unlock = useRef(onUnlock);
  unlock.current = onUnlock;

  useEffect(() => {
    if (sign === 'down') key.current?.focus({ preventScroll: true });
    if (sign !== 'turning') return;
    const timer = window.setTimeout(() => unlock.current(), TURN_MS);
    return () => {
      window.clearTimeout(timer);
      keyCueRef.current?.cancel();
      keyCueRef.current = null;
    };
  }, [sign]);

  if (!shut) return <div className="archive__words">{children}</div>;

  const touchSign = () => {
    // Without motion a rattle would look like nothing at all.
    const falls = sign === 'loose' || prefersReducedMotion();
    if (falls) soundEngine.playSignSwingDown();
    else soundEngine.playSignRattle();
    setSign(falls ? 'down' : 'loose');
  };
  const turnKey = () => {
    if (sign !== 'down') return;
    if (prefersReducedMotion()) {
      soundEngine.playArchiveKeyTurn(true);
      return onUnlock();
    }
    keyCueRef.current?.cancel();
    keyCueRef.current = soundEngine.schedule(0, () => soundEngine.playArchiveKeyTurn(false), {
      label: 'Archive:key-turn',
    });
    // The bow of the key goes to the keyhole, wherever the picture has put it.
    const door = front.current!.getBoundingClientRect();
    const from = key.current!.getBoundingClientRect();
    const scale = door.height / 500;
    key.current!.style.translate = `${door.left + door.width / 2 + 111 * scale - from.left - 28}px ${door.top + 383 * scale - from.top - 20}px`;
    setSign('turning');
  };

  return (
    <div className="archive__front" ref={front}>
      <div className={`archive__hook archive__hook--${sign}`}>
        <button
          type="button"
          ref={key}
          className="hidden-button archive__found"
          aria-label={`A key on a nail. Its tag says: ${TAG}`}
          aria-hidden={!isDown}
          tabIndex={isDown ? undefined : -1}
          onClick={isDown ? turnKey : touchSign}
        >
          <span className="archive-key__metal">
            <Engraving art={drawKey} viewBox={KEY_VIEW} turn={-28} />
          </span>
          <span className="archive__found-tag">{TAG}</span>
        </button>
        <div className="archive__words">
          {children}
          {!isDown && (
            <button
              type="button"
              className="hidden-button archive__sign"
              aria-label={sign === 'up' ? 'The sign, loose on one screw' : 'The sign, with something behind it'}
              onClick={touchSign}
            />
          )}
        </div>
      </div>
    </div>
  );
};

/** The perforated label lifts off the tin. Turning over a note must not open the case. */
const DeedBox: React.FC<{ tile: CaseTile; indexed: boolean; onChooseCase: (caseDef: CaseSummary) => void }> = ({
  tile: { caseDef, number, done, result, folder },
  indexed,
  onChooseCase,
}) => (
  <div className="deed-tin">
    <div className="deed-tin__label">
      <div className={`case-folder__body color-tile--${folder}`}>
        <button
          type="button"
          className="deed-box"
          data-case-id={caseSlot(caseDef.id, caseDef.replayVersion)}
          onClick={() => onChooseCase(caseDef)}
        >
          <span className="case-folder__value deed-box__value">
            <span>{caseDef.isShort ? 'Quick' : 'Case'} {String(number).padStart(2, '0')}</span>
            {done ? (
              <span className="deed-box__score">{result ? `First run: ${result.score}` : 'Completed'}</span>
            ) : (
              <span>{caseDef.isShort ? '5 min' : '5 days'}</span>
            )}
          </span>
          <CoverPicture caseId={caseDef.id} solved={done} />
          <span className="case-folder__words">
            <span className="case-folder__title">{caseDef.title}</span>
            <span className="case-folder__client">{caseDef.clientOrganisation}</span>
          </span>
        </button>
        {indexed && <BoxMarks id={caseDef.id} />}
      </div>
    </div>
  </div>
);

/** The last promotion comes as a deed, with the key to the archive. The children are the rest of the payslip. */
export const KeyDeed: React.FC<{
  title: string;
  /** On a replay, says that the deed belongs to the first report. */
  asOf?: React.ReactNode;
  /** They let themselves in long ago. */
  hadKey: boolean;
  onOpenArchive: () => void;
  children: React.ReactNode;
}> = ({
  title,
  asOf,
  hadKey,
  onOpenArchive,
  children,
}) => (
  <div className="key-deed paper-surface">
    {asOf}
    <p className="key-deed__opening">Know all persons by these presents</p>
    <h2 id="career-heading">Promoted to {title}</h2>
    <div className="key-deed__key" aria-hidden="true">
      <Engraving art={drawKey} viewBox={KEY_VIEW} turn={-28} />
    </div>
    <p className="key-deed__grant">
      The holder may enter the Company Archive at any hour, open any box, and leave any box shut.{' '}
      {hadKey && 'The holder has been doing this for some time. It is now allowed. '}
      There is no requirement to finish. Nobody ever has.
    </p>
    <div className="key-deed__pay">{children}</div>
    <div className="key-deed__signed">
      <span className="oval">
        <Portrait look={SELWYN.look} />
      </span>
      <p>
        “Mind the third shelf. It was like that when I bought the building.”
        <br />
        <span className="signature">{SELWYN.name}</span>, founder
      </p>
      <PressableSeal shape="seal" word="ENTITLED" className="key-deed__seal" />
    </div>
    <button type="button" className="btn-mint" onClick={onOpenArchive}>
      Open the Archive
    </button>
  </div>
);
