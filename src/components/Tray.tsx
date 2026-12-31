import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { BoardPin, CaseDefinition } from '../engine/types';
import { buildPinRegistry, pinPlace } from '../engine/pinRegistry';
import { soundEngine } from '../engine/audio';
import { stationery } from '../engine/stationery';

/** Up and down walk the strips. Escape goes back to the search without losing the filter. */
const walkButtons = (e: React.KeyboardEvent<HTMLElement>) => {
  const step = { ArrowDown: 1, ArrowUp: -1 }[e.key] ?? 0;
  if (!step && e.key !== 'Escape') return;
  const buttons = [...e.currentTarget.querySelectorAll<HTMLButtonElement>('.strip')];
  const current = buttons.findIndex((strip) => strip.parentElement!.contains(e.target as Node));
  if (current < 0) return;
  const next = e.key === 'Escape' || (current === 0 && step === -1)
    ? e.currentTarget.parentElement?.querySelector<HTMLInputElement>('input[type="search"]')
    : buttons[current + step];
  if (!next) return;
  e.preventDefault();
  next.focus();
};

export interface Strip {
  id: string;
  text: string;
  /** Where a pin comes from. */
  source?: string;
  file?: string;
  /** The classes for the paper of the file that a pin was cut from */
  paper?: string;
  /** When it was pinned, counted from the first pin. */
  order?: number;
}

/** Every word has to be somewhere in the strip, its source or its file. */
export const hasWords = (strip: Strip, filter: string, more = ''): boolean => {
  const text = `${strip.file ?? ''} ${strip.source ?? ''} ${strip.text} ${more}`.toLowerCase();
  return filter.toLowerCase().split(/\s+/).every((word) => text.includes(word));
};

/** Only the files represented in this list, in the same order as the cuttings. */
export const SourceJump: React.FC<{
  strips: Strip[];
  onJump: (index: number) => void;
}> = ({ strips, onJump }) => {
  const files = strips.flatMap(({ file }, i) =>
    file && file !== strips[i - 1]?.file ? [{ file, i }] : []
  );
  if (files.length < 2) return null;
  return (
    <select
      className="dd-select source-jump"
      aria-label="Jump to a source"
      value=""
      onChange={(e) => {
        if (e.target.value) onJump(Number(e.target.value));
      }}
    >
      <option value="">Jump to a source…</option>
      {files.map(({ file, i }) => <option key={i} value={i}>{file}</option>)}
    </select>
  );
};

export interface TrayPlace {
  filter?: string;
  top?: number;
  newestFirst?: boolean;
}

/** Every strip in view at once. A word narrows them down. */
export const Tray: React.FC<{
  title: string;
  place?: TrayPlace;
  children?: React.ReactNode;
  strips: Strip[];
  /** Missing where a click acts at once and nothing stays chosen. */
  chosen?: readonly string[];
  /** What the player has already done with a strip, such as “In finding 1”. */
  usedIn: (id: string) => string | false | undefined;
  onChoose: (id: string, strip: HTMLElement) => void;
  /** The strips that the player ruled out, and what turns one over or back */
  faceDown?: readonly string[];
  onTurn?: (id: string) => void;
}> = ({ title, strips, chosen, usedIn, onChoose, place, children, faceDown = [], onTurn }) => {
  const [filter, setFilter] = useState(place?.filter ?? '');
  const list = useRef<HTMLUListElement>(null);
  useLayoutEffect(() => {
    const el = list.current!;
    el.scrollTop = place?.top ?? 0;
    return () => {
      if (place) place.top = el.scrollTop;
    };
  }, [place]);
  const [newestFirst, setNewestFirst] = useState(place?.newestFirst ?? false);
  const [inPile, setInPile] = useState(false);
  const pileRef = useRef<HTMLButtonElement>(null);
  const isDown = (id: string) => faceDown.includes(id) && !chosen?.includes(id);
  const pile = strips.filter((strip) => isDown(strip.id)).length;
  const found = strips.filter((strip) => hasWords(strip, filter));
  const shown = [
    ...found.filter((strip) => !isDown(strip.id)),
    ...(inPile || filter.trim() ? found.filter((strip) => isDown(strip.id)) : []),
  ];
  if (newestFirst) shown.sort((a, b) => (b.order ?? 0) - (a.order ?? 0));

  /** The strip leaves its place, so the focus goes on to the next one, or else to the pile. */
  const turn = (id: string, button: HTMLElement) => {
    soundEngine.playNoteFlip();
    const row = button.closest('li')!;
    const next = row.nextElementSibling ?? row.previousElementSibling;
    const stays = Boolean(inPile || filter.trim());
    onTurn!(id);
    if (stays) return;
    const target = next?.querySelector<HTMLElement>('.strip__turn');
    requestAnimationFrame(() => (target?.isConnected ? target : pileRef.current)?.focus({ preventScroll: true }));
  };

  return (
    <div className="tray" role="group" aria-label={title}>
      <div className="tray__box">
        {children}
        <div className="tray__head">
          <strong>{title}</strong>
          <input
            type="search"
            className="dd-input"
            aria-label={`Filter by word: ${title}`}
            placeholder="Find a word"
            value={filter}
            onChange={(e) => {
              if (place) place.filter = e.target.value;
              list.current!.scrollTop = 0;
              setFilter(e.target.value);
            }}
            // Enter would save the whole finding.
            onKeyDown={(e) => {
              if (e.key === 'Enter') e.preventDefault();
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                list.current?.querySelector('button')?.focus();
              }
            }}
          />
        </div>
        {place && (
          <div className="tray__sort">
            {strips.length > 1 && strips[0].order !== undefined && (
              <button
                type="button"
                className="tray__order"
                aria-pressed={newestFirst}
                onClick={() => {
                  soundEngine.playPencil(1);
                  place.newestFirst = !newestFirst;
                  list.current!.scrollTop = 0;
                  setNewestFirst(!newestFirst);
                }}
              >
                Newest first
              </button>
            )}
            {!newestFirst && (
              <SourceJump
                strips={shown}
                onJump={(i) => {
                  // Scroll the cuttings inside the drawer. Moving the whole page to the
                  // first cutting would hide the search and the source picker on phones.
                  const drawer = list.current!;
                  const first = drawer.querySelectorAll<HTMLElement>('.strip')[i];
                  drawer.scrollTop += first.getBoundingClientRect().top - drawer.getBoundingClientRect().top - 3;
                  first.focus({ preventScroll: true });
                  drawer.parentElement?.scrollIntoView({ block: 'nearest' });
                }}
              />
            )}
          </div>
        )}
        <ul className="tray__strips" ref={list} onKeyDown={walkButtons}>
          {shown.map((strip) => (
            <li key={strip.id} className={isDown(strip.id) ? 'is-face-down' : undefined}>
              <button
                type="button"
                className={strip.paper ? `strip clipping ${strip.paper}` : 'strip'}
                aria-pressed={chosen?.includes(strip.id)}
                draggable
                onDragStart={(e) => e.dataTransfer.setData('text/plain', strip.id)}
                onClick={(e) => onChoose(strip.id, e.currentTarget)}
              >
                {strip.source && <span className="strip__source">{strip.source}</span>}
                <span className="strip__text">{strip.text}</span>
                {usedIn(strip.id) && <span className="strip__used">{usedIn(strip.id)}</span>}
              </button>
              {onTurn && !chosen?.includes(strip.id) && (
                <button
                  type="button"
                  className="strip__turn"
                  aria-label={`${isDown(strip.id) ? 'Turn it back' : 'Turn face down'}: ${strip.text}`}
                  // The next strip takes this place, so a double click must not turn that one too.
                  onClick={(e) => e.detail < 2 && turn(strip.id, e.currentTarget)}
                >
                  {isDown(strip.id) ? 'Turn it back' : 'Face down'}
                </button>
              )}
            </li>
          ))}
        </ul>
        {shown.length === 0 && <p role="status" className="tray__none">{filter.trim() ? 'Nothing here has that word.' : 'Every strip here is face down.'}</p>}
        {pile > 0 && (
          <button
            ref={pileRef}
            type="button"
            className="tray__pile"
            aria-expanded={inPile}
            onClick={() => {
              soundEngine.playCardSlide(!inPile);
              setInPile(!inPile);
            }}
          >
            {pile} face down. {inPile ? 'Put the pile away' : 'Look through the pile'}
          </button>
        )}
      </div>
    </div>
  );
};

export const usePinStrips = (caseDef: CaseDefinition, pins: BoardPin[]): Strip[] =>
  useMemo(() => {
    // The registry goes file by file and line by line, so pins from one source stay together.
    const place = new Map([...buildPinRegistry(caseDef).keys()].map((id, i) => [id, i]));
    const placeOf = (pin: BoardPin) => place.get(pin.pinId) ?? place.size;
    const order = new Map(pins.map((pin, i) => [pin.pinId, i]));
    return [...pins]
      .sort((a, b) => placeOf(a) - placeOf(b))
      .map((pin) => ({
        id: pin.pinId,
        text: pin.text,
        file: `${pin.sourceCode} · ${pin.sourceTitle}`,
        source: `${pin.sourceCode} ${pinPlace(pin)}`,
        paper: stationery(caseDef, pin.sourceId),
        order: order.get(pin.pinId),
      }));
  }, [caseDef, pins]);
