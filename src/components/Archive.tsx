import React, { useEffect, useRef, useState } from 'react';
import { soundEngine } from '../engine/audio';
import { SELWYN } from '../engine/career';
import type { CaseSummary } from '../engine/caseSummary';
import { prefersReducedMotion } from '../engine/motion';
import { caseSlot } from '../engine/storage';
import { drawAisle, drawDoor, drawKey, KEY_VIEW, LEAF_VIEW, ROOM_VIEW } from './archiveArt';
import { allBoxes, ArchiveIndex, BoxMarks, matchesBox } from './ArchiveIndex';
import { FreshVersionButton, type CaseTile } from './CaseSelect';
import { CoverPicture } from './CoverPicture';
import { Engraving } from './Engraving';
import { PressableSeal } from './Hologram';
import { Portrait } from './Portrait';

interface ArchiveProps {
  /** The player has the key. Without it, only cases from a link are here. */
  open: boolean;
  /** The player has just used the key, so the door swings open. */
  entering: boolean;
  mainLeft: number;
  tiles: CaseTile[];
  onChooseCase: (caseDef: CaseSummary) => void;
}

const MOTES = Array.from({ length: 26 }, (_, i) => ({
  left: `${28 + ((i * 37) % 46)}%`,
  top: `${18 + ((i * 53) % 66)}%`,
  '--size': `${1 + (i % 3)}px`,
  '--drift': `${9 + ((i * 7) % 11)}s`,
  '--start': `-${(i * 13) % 17}s`,
}));

/** The strongroom on the case list: a locked door, and later the deed boxes behind it. */
export const Archive: React.FC<ArchiveProps> = ({ open, entering, mainLeft, tiles, onChooseCase }) => {
  const heading = useRef<HTMLHeadingElement>(null);
  const [swinging, setSwinging] = useState(() => entering && !prefersReducedMotion());
  const [filter, setFilter] = useState(allBoxes);
  const shelf = open ? tiles.filter(tile => matchesBox(tile, filter)) : tiles;

  useEffect(() => {
    if (!entering) return;
    heading.current?.focus({ preventScroll: true });
    soundEngine.playKnock(0.8);
    // The post arrives in this same moment, above the archive, and would push it down the page.
    const frame = requestAnimationFrame(() => heading.current?.closest('section')?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [entering]);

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
          <div className="archive__leaf" onAnimationEnd={() => setSwinging(false)}>
            <Engraving art={drawDoor} viewBox={LEAF_VIEW} foil turn={8} />
          </div>
        )}
      </div>
      <div className="archive__words">
        <h2 id="drawer-archive" ref={heading} tabIndex={-1}>
          Company Archive
        </h2>
        <p>
          {open
            ? 'Clients from before your time, in tin. Open whichever box you like the look of. Nobody is counting.'
            : `Locked. Noor keeps the key until you have finished ${mainLeft} more case${mainLeft === 1 ? '' : 's'}.`}
        </p>
      </div>
      {open && tiles.length > 0 && (
        <ArchiveIndex tiles={tiles} count={shelf.length} filter={filter} onChange={setFilter} />
      )}
      {shelf.length > 0 && (
        <>
          {!open && <p className="archive__loan">On loan to you, from a link:</p>}
          <ul className="deed-shelf">
            {shelf.map((tile) => (
              <li key={tile.caseDef.id}>
                <DeedBox tile={tile} indexed={open} onChooseCase={onChooseCase} />
                {tile.fresh && <FreshVersionButton tile={tile.fresh} onChooseCase={onChooseCase} />}
              </li>
            ))}
          </ul>
        </>
      )}
      {open && tiles.length === 0 && <p className="archive__loan">Everything from here is out on your desk.</p>}
    </section>
  );
};

/** A client's papers in a black tin box, with the name in gold and the case pasted on. Its dust goes when it is solved. */
const DeedBox: React.FC<{ tile: CaseTile; indexed: boolean; onChooseCase: (caseDef: CaseSummary) => void }> = ({
  tile: { caseDef, number, done, result, folder },
  indexed,
  onChooseCase,
}) => (
  <button
    type="button"
    className={done ? 'deed-box deed-box--done' : 'deed-box'}
    data-case-id={caseSlot(caseDef.id, caseDef.replayVersion)}
    onClick={() => onChooseCase(caseDef)}
  >
    <span className="deed-box__lid" />
    <span className="deed-box__front">
      <span className="deed-box__client">{caseDef.clientOrganisation}</span>
      <span className={`deed-box__label color-tile--${folder}`}>
        <span className="deed-box__value">
          <span>
            {caseDef.isShort ? 'Quick' : 'Case'} {String(number).padStart(2, '0')}
          </span>
          {done ? (
            <span className="deed-box__score">{result ? `First run: ${result.score}` : 'Completed'}</span>
          ) : (
            <span>{caseDef.isShort ? '5 min' : '5 days'}</span>
          )}
        </span>
        <span className="deed-box__picture">
          <CoverPicture caseId={caseDef.id} solved={done} />
        </span>
        <span className="deed-box__title">{caseDef.title}</span>
        {indexed && <BoxMarks id={caseDef.id} />}
      </span>
      <span className="deed-box__handle" />
      <span className="deed-box__dust" />
    </span>
  </button>
);

/** The last promotion comes as a deed, with the key to the archive. The children are the rest of the payslip. */
export const KeyDeed: React.FC<{ title: string; onOpenArchive: () => void; children: React.ReactNode }> = ({
  title,
  onOpenArchive,
  children,
}) => (
  <div className="key-deed paper-surface">
    <p className="key-deed__opening">Know all persons by these presents</p>
    <h2 id="career-heading">Promoted to {title}</h2>
    <div className="key-deed__key" aria-hidden="true">
      <Engraving art={drawKey} viewBox={KEY_VIEW} turn={-28} />
    </div>
    <p className="key-deed__grant">
      The holder may enter the Company Archive at any hour, open any box, and leave any box shut. There is
      no requirement to finish. Nobody ever has.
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
