import React, { useMemo, useState } from 'react';
import type { BoardPin, CaseDefinition } from '../engine/types';
import { buildPinRegistry, pinPlace } from '../engine/pinRegistry';

/** Up and down walk through a list of buttons. */
const walkButtons = (e: React.KeyboardEvent<HTMLElement>) => {
  const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
  if (!step) return;
  const buttons = [...e.currentTarget.querySelectorAll('button')];
  const next = buttons[buttons.indexOf(e.target as HTMLButtonElement) + step];
  if (!next) return;
  e.preventDefault();
  next.focus();
};

export interface Strip {
  id: string;
  text: string;
  /** Where a pin comes from. */
  source?: string;
  /** The kind of file that a pin was cut from. It decides the paper. */
  kind?: string;
}

/** Every strip in view at once. A word narrows them down. */
export const Tray: React.FC<{
  title: string;
  strips: Strip[];
  /** Missing where a click acts at once and nothing stays chosen. */
  chosen?: readonly string[];
  /** What the player has already done with a strip, such as “In finding 1”. */
  usedIn: (id: string) => string | false | undefined;
  onChoose: (id: string, strip: HTMLElement) => void;
}> = ({ title, strips, chosen, usedIn, onChoose }) => {
  const [filter, setFilter] = useState('');
  const words = filter.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = strips.filter((strip) => {
    const text = `${strip.source ?? ''} ${strip.text}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });

  return (
    <div className="tray" role="group" aria-label={title}>
      <div className="tray__box">
        <div className="tray__head">
          <strong>{title}</strong>
          <input
            type="search"
            className="dd-input"
            aria-label={`Filter by word: ${title}`}
            placeholder="Find a word"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            // Enter would save the whole finding.
            onKeyDown={(e) => e.key === 'Enter' && e.preventDefault()}
          />
        </div>
        <ul className="tray__strips" onKeyDown={walkButtons}>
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
        {shown.length === 0 && <p className="tray__none">Nothing here has that word.</p>}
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
        source: `${pin.sourceCode} ${pinPlace(pin)}`,
        kind: kinds.get(pin.sourceId) ?? 'interview',
      }));
  }, [caseDef, pins]);
