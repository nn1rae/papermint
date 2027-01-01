import React from 'react';

/** How sure the player was. A word that they took back stays readable under the line, with the new one by hand. */
export const SaidWord: React.FC<{ was?: string; children: React.ReactNode }> = ({ was, children }) =>
  was ? (
    <span>
      <del>{was}</del> <span className="visually-hidden">changed to </span>
      <ins className="in-pencil">{children}</ins>
    </span>
  ) : (
    <span>{children}</span>
  );
