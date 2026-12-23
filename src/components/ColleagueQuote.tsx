import React from 'react';
import type { ColleagueNote } from '../engine/career';

export const ColleagueQuote: React.FC<{ note: ColleagueNote }> = ({ note }) => (
  <figure className="colleague-quote">
    <blockquote>{note.text}</blockquote>
    <figcaption>
      <span className="signature">{note.from.name}</span>
      <span className="mono-timestamp">{note.from.role}</span>
    </figcaption>
  </figure>
);
