import React, { useEffect, useRef, useState } from 'react';
import { soundEngine } from '../engine/audio';
import { TEAS } from '../story/teas';
import { Portrait } from './Portrait';
import { useCardDialog } from './useCardDialog';

const SIPS = 2;

/** Five minutes with a colleague. It costs nothing, and says nothing about a case. */
export const TeaBreak: React.FC<{ n: number; onClose: () => void }> = ({ n, onClose }) => {
  const ref = useCardDialog();
  const { by, where, opening, asks, closing } = TEAS[n - 1];
  const [asked, setAsked] = useState<number[]>([]);
  const isDone = asked.length === SIPS;
  const lastAnswer = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    // The question that was clicked has gone, and would take the focus with it.
    if (asked.length > 0) lastAnswer.current?.focus();
  }, [asked]);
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
            <h2 id="tea-title">Tea with {by.name.split(' ')[0]}</h2>
            <p>{where}</p>
          </div>
        </header>
        <p className="tea-break__said">{opening}</p>
        {asked.map((i, turn) => (
          <React.Fragment key={i}>
            <p className="tea-break__asked">{asks[i][0]}</p>
            <p ref={turn === asked.length - 1 ? lastAnswer : undefined} tabIndex={-1} className="tea-break__said">
              {asks[i][1]}
            </p>
          </React.Fragment>
        ))}
        {isDone ? (
          <p className="tea-break__said">{closing}</p>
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
        <button type="button" className="btn-mint" onClick={() => ref.current?.close()}>
          Back to work
        </button>
        <span>{isDone ? 'The tea is gone.' : `There is tea for ${asked.length ? 'one more question' : 'two questions'}.`}</span>
      </div>
    </dialog>
  );
};
