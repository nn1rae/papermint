import React, { useEffect, useRef, useState } from 'react';
import { soundEngine } from '../engine/audio';
import { loadSaid, say } from '../engine/week';
import { TEAS } from '../story/teas';
import { Portrait } from './Portrait';
import { useCardDialog } from './useCardDialog';

const SIPS = 2;

/** It empties with each question. The line below the conversation says the same in words. */
const Cup: React.FC<{ left: number }> = ({ left }) => (
  <svg className="tea-cup" viewBox="0 0 72 62" aria-hidden="true">
    {left > 0 && <path className="tea-cup__steam" d="M24 10q-5-5 0-10M36 10q-5-5 0-10" />}
    <clipPath id="tea-cup">
      <path d="M9 14H53C53 34 46 48 40 52H22C16 48 9 34 9 14z" />
    </clipPath>
    <g clipPath="url(#tea-cup)">
      <g className="tea-cup__level" style={{ transform: `translateY(${[40, 17, 0][left]}px)` }}>
        <path d="M0 19H72V62H0z" />
        <path d="M0 20H72M0 23H72M0 26H72M0 29H72M0 32H72M0 35H72M0 38H72M0 41H72M0 44H72M0 47H72M0 50H72" />
      </g>
    </g>
    <path d="M52 20C67 16 68 40 47 39M9 14H53C53 34 46 48 40 52H22C16 48 9 34 9 14zM7 58H55" />
  </svg>
);

/** Five minutes with a colleague. It costs nothing, and says nothing about a case. */
export const TeaBreak: React.FC<{ n: number; onClose: () => void }> = ({ n, onClose }) => {
  const ref = useCardDialog();
  const { by, where, opening, asks, closing, asksYou, remembers, isAfterthought, table } = TEAS[n - 1];
  const firstName = by.name.split(' ')[0];
  const [asked, setAsked] = useState<number[]>([]);
  const isDone = asked.length === SIPS;
  const [said, setSaid] = useState(loadSaid);
  const [hasReplied, setHasReplied] = useState(false);
  const theirs = isDone ? asksYou?.(said, asked) : undefined;
  const yours = theirs?.answers.find(([key]) => key === said[theirs.about]);
  const isWaiting = Boolean(theirs && !yours);
  const memory = isDone ? remembers?.(said) : undefined;
  const setting = table?.(said);
  const lastAnswer = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const answer = lastAnswer.current;
    if (!answer) return;
    // The question that was clicked has gone, and would take the focus with it.
    answer.focus({ preventScroll: true });
    // On a phone, whatever they ask in return would start below the card.
    answer.previousElementSibling!.scrollIntoView();
  }, [asked, hasReplied]);
  const goodbye = <p className="tea-break__said">{closing}</p>;
  return (
    <dialog
      ref={ref}
      className="aftermath-dialog tea-break paper-surface"
      aria-labelledby="tea-title"
      onClose={onClose}
      onKeyDown={(e) => e.stopPropagation()}
    >
      <header className="tea-break__head">
        <span className="tea-break__face">
          <Portrait look={by.look} foil />
        </span>
        <div>
          <h2 id="tea-title">Tea with {firstName}</h2>
          <p>{where}</p>
        </div>
        <Cup left={SIPS - asked.length} />
      </header>
      <div className="aftermath-dialog__body">
        {setting && <p className="tea-break__table">{setting}</p>}
        <p className="tea-break__said">{opening}</p>
        {asked.map((i, turn) => (
          <React.Fragment key={i}>
            <p className="tea-break__asked">{asks[i][0]}</p>
            <p ref={!hasReplied && turn === asked.length - 1 ? lastAnswer : undefined} tabIndex={-1} className="tea-break__said">
              {asks[i][1]}
            </p>
          </React.Fragment>
        ))}
        {isDone ? (
          <>
            {isAfterthought && goodbye}
            {memory && <p className="tea-break__said">{memory}</p>}
            {theirs && <p className="tea-break__said">{theirs.says}</p>}
            {theirs && !yours && (
              <ul className="tea-break__asks" aria-label="Answer">
                {theirs.answers.map(([key, answer]) => (
                  <li key={key}>
                    <button
                      type="button"
                      className="btn-slate"
                      onClick={() => {
                        soundEngine.playTeaBreakReply();
                        const words = { [theirs.about]: key };
                        say(words);
                        setSaid({ ...said, ...words });
                        setHasReplied(true);
                      }}
                    >
                      {answer}
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {yours && (
              <>
                <p className="tea-break__asked">{yours[1]}</p>
                <p ref={hasReplied ? lastAnswer : undefined} tabIndex={-1} className="tea-break__said">{yours[2]}</p>
              </>
            )}
            {!isAfterthought && !isWaiting && goodbye}
          </>
        ) : (
          <ul className="tea-break__asks" aria-label="Ask">
            {asks.map(([question], i) => !asked.includes(i) && (
              <li key={question}>
                <button
                  type="button"
                  className="btn-slate"
                  onClick={() => {
                    soundEngine.playTeaBreakSip();
                    setAsked([...asked, i]);
                  }}
                >
                  {question}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="aftermath-dialog__footer">
        <button type="button" className={isDone && !isWaiting ? 'btn-mint' : 'btn-slate'} onClick={() => ref.current?.close()}>
          Back to work
        </button>
        <span>
          {isWaiting
            ? `${firstName} is waiting for your answer.`
            : isDone
              ? 'The tea is gone.'
              : `There is tea for ${asked.length ? 'one more question' : 'two questions'}.`}
        </span>
      </div>
    </dialog>
  );
};
