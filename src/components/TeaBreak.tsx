import React, { useEffect, useRef, useState } from 'react';
import { soundEngine } from '../engine/audio';
import { loadSaid, say } from '../engine/week';
import { TEAS } from '../story/teas';
import { Portrait } from './Portrait';
import { useCardDialog } from './useCardDialog';

const SIPS = 2;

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
      <div className="aftermath-dialog__body">
        <header className="tea-break__head">
          <span className="oval">
            <Portrait look={by.look} />
          </span>
          <div>
            <h2 id="tea-title">Tea with {firstName}</h2>
            <p>{where}</p>
          </div>
        </header>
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
