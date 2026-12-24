import React from 'react';
import type { ColleagueNote } from '../engine/career';
import { HiddenButton } from './Secrets';

export const ColleagueQuote: React.FC<{ note: ColleagueNote }> = ({ note }) => (
  <figure className="colleague-quote">
    <blockquote>{note.text}</blockquote>
    <figcaption>
      <span className="signature">
        <HiddenButton secret="signature" clicks={3}>
          {note.from.name}
        </HiddenButton>
      </span>
      <span className="mono-timestamp">{note.from.role}</span>
    </figcaption>
  </figure>
);
