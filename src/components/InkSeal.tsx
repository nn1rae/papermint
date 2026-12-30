import React, { useId } from 'react';

/** Words around a ring, for a rubber stamp. The top half reads from the left, and so does the lower half. */
const Ring: React.FC<{ top: string; bottom: string; children: React.ReactNode }> = ({ top, bottom, children }) => {
  const id = `ring${useId().replace(/\W/g, '')}`;
  return (
    <>
      <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="2.6" />
      <circle cx="50" cy="50" r="29" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path id={`${id}a`} d="M17 50a33 33 0 1 1 66 0" fill="none" />
      <path id={`${id}b`} d="M9.5 50a40.5 40.5 0 0 0 81 0" fill="none" />
      {[top, bottom].map((words, i) => (
        <text key={words} className="ink-seal__words">
          <textPath href={`#${id}${'ab'[i]}`} startOffset="50%" textAnchor="middle">
            {words}
          </textPath>
        </text>
      ))}
      {children}
    </>
  );
};

/** Our own papers get plain violet ink. We have no hologram machine. Each colleague has their own hand. */
export const InkSeal: React.FC<{ by: string }> = ({ by }) => (
  <svg className={`ink-seal ink-seal--${by.split(' ')[0].toLowerCase()}`} viewBox="0 0 100 100" aria-hidden="true">
    <Ring top="PAPERMINT" bottom="OUR OWN FILE">
      <path d="M36 50l10 11 18-23" fill="none" stroke="currentColor" strokeWidth="6" />
    </Ring>
  </svg>
);
