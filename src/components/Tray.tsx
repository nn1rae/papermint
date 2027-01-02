import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { TrayPlace } from '../engine/places';
import type { BoardPin, CaseDefinition } from '../engine/types';
import { buildPinRegistry, pinPlace } from '../engine/pinRegistry';
import { soundEngine } from '../engine/audio';
import { stationery } from '../engine/stationery';
import { inPieces, nearWords, searchDrawer, statementDifferences } from '../engine/drawerWords';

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
  const seen = new Set<string>();
  const files = strips.flatMap(({ file }, i) => {
    if (!file || seen.has(file)) return [];
    seen.add(file);
    return [{ file, i }];
  });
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

export type ProofPick = Pick<TrayPlace, 'word' | 'line'>;

/** The proof cards and the evidence drawer share one search. Other drawers keep their own. */
export function useTraySearch(place?: TrayPlace) {
  const list = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState(() => ({
    filter: place?.filter ?? '', word: place?.word, line: place?.line,
  }));
  const change = (next: typeof query) => {
    if (place) Object.assign(place, next, { top: 0 });
    if (list.current) list.current.scrollTop = 0;
    setQuery(next);
  };
  const search = (filter: string) => change({ ...query, filter });
  const ask = ({ word, line }: ProofPick, hasMatches = true) => {
    soundEngine.playDrawerAsk(hasMatches);
    change({ word, line, filter: '' });
  };
  return { ...query, list, search, ask };
}

function stripText(text: string, matchedWords?: ReadonlySet<string>, changes?: ReadonlySet<number>) {
  if (!matchedWords && !changes?.size) return text;
  return inPieces(text).map((piece, i) => {
    if (i % 2 === 0) return piece;
    const word = changes?.has((i - 1) / 2) ? <b key={i}>{piece}</b> : piece;
    return matchedWords?.has(piece) ? <mark key={i}>{word}</mark> : word;
  });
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
  /** Pins already cited in other findings. Can be tucked into a pile below unused pins. */
  inFindings?: readonly string[];
  /** Given while the drawer is shut. It then gives only the strips with a word from this proof, or a word that is typed. */
  proof?: readonly Strip[];
  evidenceSearch?: ReturnType<typeof useTraySearch>;
  /** Opens a shut drawer, with everything in it */
  onTurnOut?: () => void;
}> = ({ title, strips, chosen, usedIn, onChoose, place, children, faceDown = [], onTurn, inFindings = [], proof, evidenceSearch, onTurnOut }) => {
  const localSearch = useTraySearch(place);
  const { filter, word: underlined, line: lineId, list, search, ask } = evidenceSearch ?? localSearch;
  const input = useRef<HTMLInputElement>(null);
  useLayoutEffect(() => {
    const el = list.current!;
    el.scrollTop = place?.top ?? 0;
  }, [place, list]);
  const [newestFirst, setNewestFirst] = useState(place?.newestFirst ?? false);
  const [hideUsed, setHideUsed] = useState(place?.hideUsed ?? false);
  const [inPile, setInPile] = useState(place?.inPile ?? false);
  const pileRef = useRef<HTMLButtonElement>(null);
  const isDown = (id: string) => faceDown.includes(id) && !chosen?.includes(id);
  const isFiled = (id: string) => inFindings.includes(id) && !chosen?.includes(id);
  const pile = strips.filter((strip) => isDown(strip.id)).length;
  const filedCount = strips.filter((strip) => isFiled(strip.id)).length;
  const hidesFiled = hideUsed && filedCount > 0;
  // Another page has other proof, and a word is only good while it stands there.
  const word = proof?.some((pin) => inPieces(pin.text).includes(underlined ?? '')) ? underlined : undefined;
  const line = filter.trim() ? undefined : proof?.find((pin) => pin.id === lineId);
  const asked = filter.trim() || line?.text || word;
  const found = proof
    ? asked ? searchDrawer(strips, asked, Boolean(line)) : []
    : strips.filter((strip) => hasWords(strip, filter));
  const faceUp = found.filter((strip) => !isDown(strip.id));
  // Only statement drawers have a face-down pile. Compare the choices still in play.
  const differences = onTurn ? statementDifferences(faceUp) : [];
  const byOrder = (items: (Strip & { matchedWords?: ReadonlySet<string> })[]) =>
    newestFirst ? [...items].sort((a, b) => (b.order ?? 0) - (a.order ?? 0)) : items;
  const shown: (Strip & { matchedWords?: ReadonlySet<string> })[] = hidesFiled
    ? [
        ...byOrder(found.filter((strip) => !isFiled(strip.id))),
        ...byOrder((asked ? found : inPile ? strips : []).filter((strip) => isFiled(strip.id))),
      ]
    : byOrder([
        ...faceUp,
        ...(asked ? found : inPile ? strips : []).filter((strip) => isDown(strip.id)),
      ]);

  /** The strip leaves its place, so the focus goes on to the next one, or else to the pile. */
  const turn = (id: string, button: HTMLElement) => {
    soundEngine.playNoteFlip();
    const row = button.closest('li')!;
    const next = row.nextElementSibling ?? row.previousElementSibling;
    const stays = Boolean(inPile || asked);
    onTurn!(id);
    if (stays) return;
    const target = next?.querySelector<HTMLElement>('.strip__turn');
    requestAnimationFrame(() => (target?.isConnected ? target : pileRef.current)?.focus({ preventScroll: true }));
  };

  const isDead = Boolean(proof && asked && !line && found.length === 0);
  const near = isDead ? nearWords(strips.map((strip) => strip.text), asked!) : [];
  const ownLine = isDead && !filter.trim() ? proof!.find((pin) => inPieces(pin.text).includes(word!)) : undefined;
  const nothing = !asked
    ? proof
      ? proof.length > 0
        ? 'Pick a word in your proof to find strips with that word or one like it. You can also ask with a whole line.'
        : 'Clip a pin to search with its words, or type a word.'
      : hidesFiled
        ? 'Every pin is already in a finding.'
        : 'Every strip here is face down.'
    : line
      ? 'Nothing here has a word from that line.'
      : proof
        ? 'Nothing here has that word, or one like it.'
        : 'Nothing here has that word.';

  return (
    <div className="tray" role="group" aria-label={title}>
      <div className="tray__box">
        {children}
        <div className="tray__head">
          <strong>{title}</strong>
          <input
            ref={input}
            type="search"
            className="dd-input"
            aria-label={`Filter by word: ${title}`}
            placeholder={proof?.length ? 'Or type a word' : 'Find a word'}
            value={filter}
            onChange={(e) => search(e.target.value)}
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
                  place.top = 0;
                  list.current!.scrollTop = 0;
                  setNewestFirst(!newestFirst);
                }}
              >
                Newest first
              </button>
            )}
            {filedCount > 0 && (
              <button
                type="button"
                className="tray__order"
                aria-pressed={hideUsed}
                onClick={() => {
                  soundEngine.playCardSlide(!hideUsed);
                  place.hideUsed = !hideUsed;
                  place.top = 0;
                  list.current!.scrollTop = 0;
                  setHideUsed(!hideUsed);
                }}
              >
                Not in findings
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
        <ul
          className="tray__strips"
          ref={list}
          onKeyDown={walkButtons}
          onScroll={(e) => { if (place) place.top = e.currentTarget.scrollTop; }}
        >
          {shown.map((strip, i) => (
            <li
              key={strip.id}
              className={
                isDown(strip.id) ? 'is-face-down' : hidesFiled && isFiled(strip.id) ? 'is-in-pile' : undefined
              }
            >
              <button
                type="button"
                className={strip.paper ? `strip clipping ${strip.paper}` : 'strip'}
                aria-pressed={chosen?.includes(strip.id)}
                draggable
                onDragStart={(e) => e.dataTransfer.setData('text/plain', strip.id)}
                onClick={(e) => onChoose(strip.id, e.currentTarget)}
              >
                {strip.source && <span className="strip__source">{strip.source}</span>}
                <span className="strip__text">{stripText(strip.text, strip.matchedWords, differences[i])}</span>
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
        {shown.length === 0 && <p role="status" className="tray__none">{nothing}</p>}
        {(near.length > 0 || ownLine) && (
          <div className="tray__offers">
            {near.length > 0 && <span>Words near it:</span>}
            {near.map((next) => (
              <button
                key={next}
                type="button"
                onClick={() => {
                  soundEngine.playDrawerAsk(true);
                  search(next);
                  input.current!.focus({ preventScroll: true });
                }}
              >
                {next}
              </button>
            ))}
            {ownLine && (
              <button
                type="button"
                onClick={() => {
                  ask({ line: ownLine.id }, searchDrawer(strips, ownLine.text, true).length > 0);
                  input.current!.focus({ preventScroll: true });
                }}
              >
                Ask with its whole line
              </button>
            )}
          </div>
        )}
        {proof && asked && shown.length > 0 && (
          <p role="status" className="visually-hidden">
            {shown.length} {shown.length === 1 ? 'strip has' : 'strips have'} {line ? 'a word from that line' : 'that word, or one like it'}.
          </p>
        )}
        {pile > 0 && (
          <button
            ref={pileRef}
            type="button"
            className="tray__pile"
            aria-expanded={inPile}
            onClick={() => {
              soundEngine.playCardSlide(!inPile);
              if (place) place.inPile = !inPile;
              setInPile(!inPile);
            }}
          >
            {pile} face down. {inPile ? 'Put the pile away' : 'Look through the pile'}
          </button>
        )}
        {hidesFiled && !asked && (
          <button
            ref={pileRef}
            type="button"
            className="tray__pile"
            aria-expanded={inPile}
            onClick={() => {
              soundEngine.playCardSlide(!inPile);
              if (place) place.inPile = !inPile;
              setInPile(!inPile);
            }}
          >
            {filedCount} in findings. {inPile ? 'Put the pile away' : 'Look through the pile'}
          </button>
        )}
        {proof && (
          <button
            type="button"
            className="tray__all"
            onClick={() => {
              soundEngine.playDrawerTurnOut();
              search('');
              // This button goes away, and the search stays.
              list.current!.parentElement!.querySelector('input')!.focus({ preventScroll: true });
              onTurnOut!();
            }}
          >
            Turn out the whole drawer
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
