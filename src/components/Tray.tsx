import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { BoardPin, CaseDefinition } from '../engine/types';
import { buildPinRegistry, pinPlace } from '../engine/pinRegistry';

/** Up and down walk the strips. Escape goes back to the search without losing the filter. */
const walkButtons = (e: React.KeyboardEvent<HTMLElement>) => {
  const step = { ArrowDown: 1, ArrowUp: -1 }[e.key] ?? 0;
  if (!step && e.key !== 'Escape') return;
  const buttons = [...e.currentTarget.querySelectorAll('button')];
  const current = buttons.indexOf(e.target as HTMLButtonElement);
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
  /** The kind of file that a pin was cut from. It decides the paper. */
  kind?: string;
}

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
}> = ({ title, strips, chosen, usedIn, onChoose, place, children }) => {
  const [filter, setFilter] = useState(place?.filter ?? '');
  const list = useRef<HTMLUListElement>(null);
  useLayoutEffect(() => {
    const el = list.current!;
    el.scrollTop = place?.top ?? 0;
    return () => {
      if (place) place.top = el.scrollTop;
    };
  }, [place]);
  const words = filter.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = strips.filter((strip) => {
    const text = `${strip.file ?? ''} ${strip.source ?? ''} ${strip.text}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });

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
          <SourceJump
            strips={shown}
            onJump={(i) => {
              // Scroll the cuttings inside the drawer. Moving the whole page to the
              // first cutting would hide the search and the source picker on phones.
              const drawer = list.current!;
              const first = drawer.querySelectorAll('button')[i];
              drawer.scrollTop += first.getBoundingClientRect().top - drawer.getBoundingClientRect().top - 3;
              first.focus({ preventScroll: true });
              drawer.parentElement?.scrollIntoView({ block: 'nearest' });
            }}
          />
        )}
        <ul className="tray__strips" ref={list} onKeyDown={walkButtons}>
          {shown.map((strip) => (
            <li key={strip.id}>
              <button
                type="button"
                className={strip.kind ? `strip clipping kind--${strip.kind}` : 'strip'}
                aria-pressed={chosen?.includes(strip.id)}
                draggable
                onDragStart={(e) => e.dataTransfer.setData('text/plain', strip.id)}
                onClick={(e) => onChoose(strip.id, e.currentTarget)}
              >
                {strip.source && <span className="strip__source">{strip.source}</span>}
                <span className="strip__text">{strip.text}</span>
                {usedIn(strip.id) && <span className="strip__used">{usedIn(strip.id)}</span>}
              </button>
            </li>
          ))}
        </ul>
        {shown.length === 0 && <p role="status" className="tray__none">Nothing here has that word.</p>}
      </div>
    </div>
  );
};

export const usePinStrips = (caseDef: CaseDefinition, pins: BoardPin[]): Strip[] =>
  useMemo(() => {
    // The registry goes file by file and line by line, so pins from one source stay together.
    const place = new Map([...buildPinRegistry(caseDef).keys()].map((id, i) => [id, i]));
    const kinds = new Map(caseDef.documents.map((doc) => [doc.id, doc.kind]));
    const placeOf = (pin: BoardPin) => place.get(pin.pinId) ?? place.size;
    return [...pins]
      .sort((a, b) => placeOf(a) - placeOf(b))
      .map((pin) => ({
        id: pin.pinId,
        text: pin.text,
        file: `${pin.sourceCode} · ${pin.sourceTitle}`,
        source: `${pin.sourceCode} ${pinPlace(pin)}`,
        kind: kinds.get(pin.sourceId) ?? 'interview',
      }));
  }, [caseDef, pins]);
