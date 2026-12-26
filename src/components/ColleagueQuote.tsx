import React from 'react';
import type { ColleagueNote } from '../engine/career';
import { Portrait } from './Portrait';
import { HiddenButton } from './Secrets';

export const ColleagueQuote: React.FC<{ note: ColleagueNote }> = ({ note }) => (
  <figure className="colleague-quote paper-surface">
    <div className="colleague-quote__face">
      <span className="oval">
        <Portrait look={note.from.look} />
      </span>
    </div>
    <div>
      <blockquote>{note.text}</blockquote>
      <figcaption>
        <HiddenButton secret="signature" clicks={3} className="signature">
          {note.from.name}
        </HiddenButton>
        , {note.from.role.charAt(0).toLowerCase() + note.from.role.slice(1)}
      </figcaption>
    </div>
  </figure>
);
