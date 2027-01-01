import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { TrayPlace } from '../engine/places';
import type { BoardPin, CaseDefinition } from '../engine/types';
import { buildPinRegistry, pinPlace } from '../engine/pinRegistry';
import { soundEngine } from '../engine/audio';
import { stationery } from '../engine/stationery';
import { canAsk, inPieces, nearWords, searchDrawer } from '../engine/drawerWords';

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

/** The player's own proof, in full. They underline a word in it, or take a whole cutting, to ask the drawer for it. */
const ProofWords: React.FC<{
  proof: readonly Strip[];
  word?: string;
  onWord: (word?: string) => void;
  line?: string;
  onLine: (id?: string) => void;
}> = ({ proof, word, onWord, line, onLine }) => (
  <div className="reference reference--words">
    <div role="region" aria-label="Your proof. Underline a word" tabIndex={0}>
      {proof.map((pin) => {
        const pieces = inPieces(pin.text);
        const isWord = (i: number) => i % 2 === 1 && canAsk(pieces[i]);
        const chosen = pieces.findIndex((piece, i) => isWord(i) && piece === word);
        // One stop for the Tab key in each cutting. The arrow keys go on from there.
        const stop = chosen < 0 ? pieces.findIndex((_, i) => isWord(i)) : chosen;
        return (
          <blockquote
            key={pin.id}
            className={`clipping ${pin.paper}${pin.id === line ? ' is-asked' : ''}`}
            onKeyDown={(e) => {
              const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
              if (!step) return;
              const words = [...e.currentTarget.querySelectorAll<HTMLButtonElement>('.word')];
              if (!words.includes(e.target as HTMLButtonElement)) return;
              e.preventDefault();
              words[words.indexOf(e.target as HTMLButtonElement) + step]?.focus();
            }}
          >
            <span className="whole-line">
              <span className="strip__source">{pin.source}</span>
              <button
                type="button"
                aria-pressed={pin.id === line}
                aria-label={`Ask with the whole line: ${pin.source}`}
                onClick={() => onLine(pin.id === line ? undefined : pin.id)}
              >
                Ask with the whole line
              </button>
            </span>
            {pieces.map((piece, i) =>
              isWord(i) ? (
                <button
                  key={i}
                  type="button"
                  className="word"
                  tabIndex={i === stop ? 0 : -1}
                  aria-pressed={piece === word}
                  onClick={() => onWord(piece === word ? undefined : piece)}
                >
                  {piece}
                </button>
              ) : (
                piece
              )
            )}
          </blockquote>
        );
      })}
    </div>
  </div>
);

const stripText = (text: string, matchedWords?: ReadonlySet<string>) =>
  matchedWords
    ? inPieces(text).map((piece, i) => matchedWords.has(piece) ? <mark key={i}>{piece}</mark> : piece)
    : text;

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
  /** Given while the drawer is shut. It then gives only the strips with a word from this proof, or a word that is typed. */
  proof?: readonly Strip[];
  /** Opens a shut drawer, with everything in it */
  onTurnOut?: () => void;
}> = ({ title, strips, chosen, usedIn, onChoose, place, children, faceDown = [], onTurn, proof, onTurnOut }) => {
  const [filter, setFilter] = useState(place?.filter ?? '');
  const list = useRef<HTMLUListElement>(null);
  const input = useRef<HTMLInputElement>(null);
  useLayoutEffect(() => {
    const el = list.current!;
    el.scrollTop = place?.top ?? 0;
  }, [place]);
  const [newestFirst, setNewestFirst] = useState(place?.newestFirst ?? false);
  const [inPile, setInPile] = useState(place?.inPile ?? false);
  const pileRef = useRef<HTMLButtonElement>(null);
  const isDown = (id: string) => faceDown.includes(id) && !chosen?.includes(id);
  const pile = strips.filter((strip) => isDown(strip.id)).length;
  const [underlined, setUnderlined] = useState(place?.word);
  // Another page has other proof, and a word is only good while it stands there.
  const word = proof?.some((pin) => inPieces(pin.text).includes(underlined ?? '')) ? underlined : undefined;
  const [lineId, setLineId] = useState(place?.line);
  const line = filter.trim() ? undefined : proof?.find((pin) => pin.id === lineId);
  const asked = filter.trim() || line?.text || word;
  const found = proof
    ? asked ? searchDrawer(strips, asked, Boolean(line)) : []
    : strips.filter((strip) => hasWords(strip, filter));
  const shown: (Strip & { matchedWords?: ReadonlySet<string> })[] = [
    ...found.filter((strip) => !isDown(strip.id)),
    ...(asked ? found : inPile ? strips : []).filter((strip) => isDown(strip.id)),
  ];
  if (newestFirst) shown.sort((a, b) => (b.order ?? 0) - (a.order ?? 0));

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

  const search = (words: string) => {
    if (place) {
      place.filter = words;
      place.top = 0;
    }
    list.current!.scrollTop = 0;
    setFilter(words);
  };
  /** A word or a whole line, never both. Neither clears them. */
  const ask = (next: Pick<TrayPlace, 'word' | 'line'>) => {
    soundEngine.playPencil(1);
    if (place) Object.assign(place, { word: undefined, line: undefined }, next);
    setUnderlined(next.word);
    setLineId(next.line);
    search('');
  };
  const isDead = Boolean(proof && asked && !line && found.length === 0);
  const near = isDead ? nearWords(strips.map((strip) => strip.text), asked!) : [];
  const ownLine = isDead && !filter.trim() ? proof!.find((pin) => inPieces(pin.text).includes(word!)) : undefined;
  const nothing = !asked
    ? proof
      ? proof.length > 0
        ? 'Underline a word in your proof, and every strip that has it, or a word like it, comes out. You can also ask with a whole line, or type a word.'
        : 'Clip your proof first, and you can underline a word in it. Or type a word.'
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
        {proof && proof.length > 0 && (
          <ProofWords
            proof={proof}
            word={filter.trim() || line ? undefined : word}
            onWord={(next) => ask({ word: next })}
            line={line?.id}
            onLine={(next) => ask({ line: next })}
          />
        )}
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
                <span className="strip__text">{stripText(strip.text, strip.matchedWords)}</span>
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
                  soundEngine.playPencil(1);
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
                  ask({ line: ownLine.id });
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
        {proof && (
          <button
            type="button"
            className="tray__all"
            onClick={() => {
              soundEngine.playCardSlide(true);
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
