import React, { useEffect, useRef, useState } from 'react';
import { soundEngine } from '../engine/audio';
import type { Caller, CallerAnswer } from '../story/callers';
import { Hologram } from './Hologram';
import { Portrait } from './Portrait';
import { useCardDialog } from './useCardDialog';

const COLUMNS = ['Day', 'Name and firm', 'Here about', 'In', 'Out'];

/** The book in the hall, and whoever has just written in it. Closing it without an answer leaves them waiting. */
export const VisitorsBook: React.FC<{
  caller: Caller;
  /** The working week of the case, in capitals. */
  days: readonly string[];
  onAnswer: (answer: CallerAnswer) => void;
  onClose: () => void;
}> = ({ caller, days, onAnswer, onClose }) => {
  const ref = useCardDialog({
    open: () => soundEngine.playBookOpen(),
    close: () => soundEngine.playBookClose(),
  });
  const [answer, setAnswer] = useState<CallerAnswer>();
  const done = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    // The focus goes to the first button, which is below the book on a small phone.
    ref.current!.scrollTop = 0;
  }, [ref]);
  useEffect(() => {
    // The button that was clicked has gone, and would take the focus with it.
    if (answer) done.current?.focus();
  }, [answer]);
  const reply = (choice: CallerAnswer) => {
    if (choice === 'away') soundEngine.playBookStrikeThrough();
    else soundEngine.playPenSignature('short');
    setAnswer(choice);
    onAnswer(choice);
  };
  return (
    <dialog
      ref={ref}
      className="aftermath-dialog guestbook paper-surface"
      aria-labelledby="guestbook-title"
      onClose={onClose}
      onKeyDown={(e) => e.stopPropagation()}
    >
      <div className="guestbook__page">
        <h2 id="guestbook-title">Visitors</h2>
        <p className="guestbook__rule">Please write clearly. N.H.</p>
        {/* The roles stay, because a phone shows each row as a small grid. */}
        <table role="table" aria-labelledby="guestbook-title">
          <thead role="rowgroup">
            <tr role="row">
              {COLUMNS.map((name) => (
                <th key={name} role="columnheader" scope="col">{name}</th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {caller.rows.map((row, i) => {
              const isCaller = i === caller.rows.length - 1;
              return (
                <tr
                  key={i}
                  role="row"
                  className={`guestbook__row guestbook__row--${row.ink}${isCaller && answer === 'away' ? ' guestbook__row--struck' : ''}`}
                >
                  <td role="cell">{days[i].charAt(0) + days[i].slice(1, 3).toLowerCase()}</td>
                  <td role="cell">
                    {row.name}
                    {row.firm && <span className="guestbook__firm">{row.firm}</span>}
                  </td>
                  <td role="cell">{row.about}</td>
                  <td role="cell">{row.in}</td>
                  <td role="cell">
                    {row.out}
                    {isCaller && answer === 'up' && <span className="guestbook__mine">up, by me</span>}
                    {isCaller && answer === 'away' && <span className="visually-hidden">Crossed out by you</span>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="guestbook__caller">
        <span className="guestbook__photo">
          <Portrait look={caller.look} />
          {caller.hasBadge && <Hologram shape="round" word="PASS" />}
        </span>
        <div>
          <p className="guestbook__says">{caller.says}</p>
          <p>{caller.who}.</p>
          <div className="guestbook__answers">
            {answer ? (
              <button ref={done} type="button" className="btn-mint" onClick={() => ref.current?.close()}>
                Back to work
              </button>
            ) : (
              <>
                <button type="button" className="btn-slate" onClick={() => reply('up')}>Let them up</button>
                <button type="button" className="btn-slate" onClick={() => reply('away')}>Send them away</button>
              </>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
};
