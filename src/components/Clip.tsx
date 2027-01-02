import React, { useState } from 'react';
import { soundEngine } from '../engine/audio';
import { cuttingOf, underlineFrom, wordsIn } from '../engine/underline';
import type { Confidence, Underline, Underlining } from '../engine/types';
import { canAsk, inPieces } from '../engine/drawerWords';
import { PinPreview } from './PinPreview';
import type { ProofPick, Strip } from './Tray';

const PRESS: readonly Confidence[] = ['hunch', 'likely', 'certain'];

const walkWords = (e: React.KeyboardEvent<HTMLElement>) => {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (!step) return;
  e.preventDefault();
  const all = [...e.currentTarget.querySelectorAll('button')];
  all[all.indexOf(e.target as HTMLButtonElement) + step]?.focus();
};

/** Keep the quoted passage intact, even when punctuation splits a word into several buttons. */
const ProofWords: React.FC<{
  pin: Strip;
  word?: string;
  onAsk: (pick: ProofPick) => void;
  quote?: [before: string, marked: string, after: string];
  pen: string;
}> = ({ pin, word, onAsk, quote, pen }) => {
  const sections = (quote ?? [pin.text]).map(inPieces);
  const eligible = (part: string, i: number) => i % 2 === 1 && canAsk(part);
  const choices = sections.flatMap((parts) => parts.filter(eligible));
  // One Tab stop per card, at the first occurrence of the chosen word.
  let stop = word && choices.includes(word) ? word : choices[0];
  const render = (part: string, i: number) => {
    if (!eligible(part, i)) return part;
    const here = part === stop;
    if (here) stop = '';
    return (
      <button
        key={i}
        type="button"
        className="word"
        tabIndex={here ? 0 : -1}
        aria-pressed={word === part}
        onClick={() => onAsk({ word: word === part ? undefined : part })}
      >
        {part}
      </button>
    );
  };
  return (
    <span className="clip__search" role="group" aria-label={`Ask with a word from ${pin.source}`} onKeyDown={walkWords}>
      {sections[0].map(render)}
      {quote && (
        <>
          {quote[0] && ' '}
          <u className={pen}>{sections[1].map(render)}</u>
          {quote[2] && ' '}
          {sections[2].map(render)}
        </>
      )}
    </span>
  );
};

/** A pin on a finding. It shows the words that the player underlined, and the whole line when asked. */
export const Clip: React.FC<{
  pin: Strip;
  finding: Underlining & { confidence?: Confidence };
  /** Missing where the line can only be read */
  onUnderline?: (pinId: string, line?: Underline) => void;
  /** Searching with the proof leaves the player's own underline alone. */
  pick?: ProofPick;
  onAsk?: (pick: ProofPick) => void;
  children?: React.ReactNode;
}> = ({ pin, finding: { underlined, askedWord, confidence = 'likely' }, onUnderline, pick, onAsk, children }) => {
  const [editing, setEditing] = useState(false);
  /** The first word of a line that has no end yet */
  const [start, setStart] = useState<number>();
  const line = underlined?.[pin.id];
  const words = wordsIn(pin.text);
  const cutting = cuttingOf(pin.text, line, askedWord);
  const [first, last] = cutting?.shown ?? [0, words.length - 1];
  const isPenned = (i: number) => cutting !== undefined && i >= cutting.pen[0] && i <= cutting.pen[1];
  const pen = `pen pen--${confidence}`;
  const isCut = first > 0 || last < words.length - 1;
  const canEdit = onUnderline && (words.length > 3 || line || isCut);

  const mark = (i: number) => {
    if (start === undefined) soundEngine.playUnderlineStart();
    else soundEngine.playUnderlineStroke(PRESS.indexOf(confidence) + 1);
    setStart(start === undefined ? i : undefined);
    onUnderline!(pin.id, underlineFrom(pin.text, start ?? i, i));
  };

  const run = (from: number, to: number) => words.slice(from, to + 1).join(' ');
  const asking = onAsk && !editing;
  const whole = asking && pick?.line === pin.id;
  const penned = (from: number, to: number) => cutting ? (
    <>
      {from > 0 && '… '}
      {from < cutting.pen[0] && `${run(from, cutting.pen[0] - 1)} `}
      <u className={pen}>{run(...cutting.pen)}</u>
      {to > cutting.pen[1] && ` ${run(cutting.pen[1] + 1, to)}`}
      {to < words.length - 1 && ' …'}
    </>
  ) : pin.text;

  return (
    <div className={`clip clipping ${pin.paper}${editing ? ' clip--open' : ''}${whole ? ' is-asked' : ''}`} data-clip={pin.id}>
      {editing ? (
        <>
          <span className="strip__source">{pin.source}</span>
          <span
            className="clip__words"
            role="group"
            aria-label={`Underline in ${pin.source}`}
            onKeyDown={walkWords}
          >
            {words.map((word, i) => (
              <React.Fragment key={i}>
                <button
                  type="button"
                  className={`clip__word${isPenned(i) ? ` ${pen}` : ''}`}
                  // One stop for the Tab key. The arrow keys go on from there.
                  tabIndex={i === (cutting?.pen[0] ?? 0) ? 0 : -1}
                  aria-pressed={isPenned(i)}
                  onClick={() => mark(i)}
                >
                  {word}
                  {/* The pen does not lift between two words. */}
                  {isPenned(i) && isPenned(i + 1) && ' '}
                </button>
                {isPenned(i) && isPenned(i + 1) ? <wbr /> : ' '}
              </React.Fragment>
            ))}
          </span>
          <small className="clip__how" role="status">
            {start === undefined ? 'Pick the first word, then the last.' : 'Now pick the last word.'}
          </small>
        </>
      ) : (
        <PinPreview source={pin.source} excerpt={!asking && isCut ? penned(first, last) : undefined}>
          {asking ? (
            <ProofWords
              pin={pin}
              word={pick?.word}
              onAsk={onAsk}
              quote={cutting && [run(0, cutting.pen[0] - 1), run(...cutting.pen), run(cutting.pen[1] + 1, words.length - 1)]}
              pen={pen}
            />
          ) : (
            <span className="clip__text">{penned(0, words.length - 1)}</span>
          )}
        </PinPreview>
      )}
      {(canEdit || asking) && (
        <span className="clip__tools">
          {canEdit && (
            <button
              type="button"
              aria-expanded={editing}
              onClick={() => {
                soundEngine.playCardSlide(!editing);
                setStart(undefined);
                setEditing(!editing);
              }}
            >
              {editing ? 'Done' : line ? 'Edit quote' : 'Underline'}
              <span className="visually-hidden">: {pin.source}</span>
            </button>
          )}
          {asking && (
            <button
              type="button"
              aria-label={`Ask with the whole line: ${pin.source}`}
              aria-pressed={whole}
              onClick={() => onAsk({ line: whole ? undefined : pin.id })}
            >
              Whole line
            </button>
          )}
          {editing && onUnderline && line && (
            <button
              type="button"
              onClick={(e) => {
                soundEngine.playEraserRub();
                // This button goes away.
                e.currentTarget.parentElement!.querySelector('button')!.focus({ preventScroll: true });
                setStart(undefined);
                onUnderline(pin.id);
              }}
            >
              Rub it out
            </button>
          )}
        </span>
      )}
      {children}
    </div>
  );
};
