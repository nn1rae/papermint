import React, { useState } from 'react';
import { soundEngine } from '../engine/audio';
import { cuttingOf, underlineFrom, wordsIn } from '../engine/underline';
import type { Confidence, Underline, Underlining } from '../engine/types';
import type { Strip } from './Tray';

const PRESS: readonly Confidence[] = ['hunch', 'likely', 'certain'];

/** A pin on a finding. It shows the words that the player underlined, and the whole line when asked. */
export const Clip: React.FC<{
  pin: Strip;
  finding: Underlining & { confidence?: Confidence };
  /** Missing where the line can only be read */
  onUnderline?: (pinId: string, line?: Underline) => void;
  children?: React.ReactNode;
}> = ({ pin, finding: { underlined, askedWord, confidence = 'likely' }, onUnderline, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  /** The first word of a line that has no end yet */
  const [start, setStart] = useState<number>();
  const line = underlined?.[pin.id];
  const words = wordsIn(pin.text);
  const cutting = cuttingOf(pin.text, line, askedWord);
  const [first, last] = cutting?.shown ?? [0, words.length - 1];
  const isPenned = (i: number) => cutting !== undefined && i >= cutting.pen[0] && i <= cutting.pen[1];
  const pen = `pen pen--${confidence}`;
  const isCut = first > 0 || last < words.length - 1;
  // shortcut: a guess at what fits in the four lines of a narrow card, measure it if the cards change size
  const canOpen = isCut || (onUnderline ? words.length > 3 : pin.text.length > 90);

  const mark = (i: number) => {
    soundEngine.playPencil(PRESS.indexOf(confidence) + 1);
    setStart(start === undefined ? i : undefined);
    onUnderline!(pin.id, underlineFrom(pin.text, start ?? i, i));
  };

  const run = (from: number, to: number) => words.slice(from, to + 1).join(' ');
  const before = cutting && run(isOpen ? 0 : first, cutting.pen[0] - 1);
  const after = cutting && run(cutting.pen[1] + 1, isOpen ? words.length - 1 : last);
  const penned = cutting && (
    <>
      {first > 0 && !isOpen && '… '}
      {before && `${before} `}
      <u className={pen}>{run(...cutting.pen)}</u>
      {after && ` ${after}`}
      {last < words.length - 1 && !isOpen && ' …'}
    </>
  );

  return (
    <div className={`clip clipping ${pin.paper}${isOpen ? ' clip--open' : ''}`} data-clip={pin.id}>
      <span className="strip__source">{pin.source}</span>
      {isOpen && onUnderline ? (
        <>
          <span
            className="clip__words"
            role="group"
            aria-label={`Underline in ${pin.source}`}
            onKeyDown={(e) => {
              const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
              if (!step) return;
              e.preventDefault();
              const all = [...e.currentTarget.querySelectorAll('button')];
              all[all.indexOf(e.target as HTMLButtonElement) + step]?.focus();
            }}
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
        <span className={isOpen || isCut ? undefined : 'clip__text'}>{penned ?? pin.text}</span>
      )}
      {canOpen && (
        <span className="clip__tools">
          <button
            type="button"
            aria-expanded={isOpen}
            onClick={() => {
              soundEngine.playCardSlide(!isOpen);
              setStart(undefined);
              setIsOpen(!isOpen);
            }}
          >
            {isOpen ? 'Done' : onUnderline && !line ? 'Underline' : 'The whole line'}
            <span className="visually-hidden">: {pin.source}</span>
          </button>
          {isOpen && onUnderline && line && (
            <button
              type="button"
              onClick={(e) => {
                soundEngine.playPencil(1);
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
