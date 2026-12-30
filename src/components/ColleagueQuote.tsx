import React from 'react';
import type { ColleagueNote } from '../engine/career';
import { ColleagueStamp } from './ColleagueStamp';
import { Portrait } from './Portrait';
import { HiddenButton } from './Secrets';

export const ColleagueQuote: React.FC<{ note: ColleagueNote; firstReport?: boolean }> = ({ note, firstReport }) => (
  <figure className="colleague-quote paper-surface">
    <div className="colleague-quote__face">
      <span className="oval">
        <Portrait look={note.from.look} />
      </span>
    </div>
    <div>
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
  </figure>
);
