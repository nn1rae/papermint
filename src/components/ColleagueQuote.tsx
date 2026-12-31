import React from 'react';
import { NOOR, type ColleagueNote } from '../engine/career';
import { ColleagueStamp } from './ColleagueStamp';
import { Portrait } from './Portrait';
import { HiddenButton } from './Secrets';

const BOXES = ['Telephoned', 'Will ring again', 'No need to reply'];

/** Noor writes everything on the telephone pad. When nobody has rung, she crosses out what does not apply. */
const hasRung = (text: string) => /\brang\b/.test(text);

/** Each of them writes on what they have to hand: a page of a notebook, the telephone pad, or an old typewriter. */
export const ColleagueQuote: React.FC<{ note: ColleagueNote; firstReport?: boolean }> = ({ note, firstReport }) => {
  const isPad = note.from.name === NOOR.name;
  const rang = hasRung(note.text);
  return (
    <figure className={`colleague-quote paper-surface colleague-quote--${note.from.look.colleague}`}>
      {/* What is printed on the pad adds nothing to the message. */}
      {isPad && (
        <div className="phone-pad" aria-hidden="true">
          <b>{rang ? 'Telephone' : <s>Telephone</s>} message</b>
          <span>For <i>you</i></span>
          <span>From <i>{rang ? 'the client' : 'me'}</i></span>
        </div>
      )}
      <div className="colleague-quote__face">
        <span className="oval">
          <Portrait look={note.from.look} />
        </span>
      </div>
      <div className="colleague-quote__words">
        {firstReport && <strong>On your first report</strong>}
        <blockquote>{note.text}</blockquote>
        <figcaption>
          <HiddenButton secret="signature" clicks={3} className="signature">
            {note.from.name}
          </HiddenButton>
          , {note.from.role.charAt(0).toLowerCase() + note.from.role.slice(1)}
        </figcaption>
      </div>
      <ColleagueStamp by={note.from} on={note.text} />
      {isPad && (
        <ul className="phone-pad__boxes" aria-hidden="true">
          {BOXES.map((box, i) => (
            <li key={box} className={i === (rang ? 0 : 2) ? 'is-ticked' : undefined}>{box}</li>
          ))}
        </ul>
      )}
    </figure>
  );
};
