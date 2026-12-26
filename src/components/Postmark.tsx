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
        <text key={words} className="postmark__words">
          <textPath href={`#${id}${'ab'[i]}`} startOffset="50%" textAnchor="middle">
            {words}
          </textPath>
        </text>
      ))}
      {children}
    </>
  );
};

/** The player's own mark on a case that is done, with the score of the first run */
export const Postmark: React.FC<{ score?: number }> = ({ score }) => (
  <>
    <svg className="postmark" viewBox="0 0 190 100" aria-hidden="true">
      <Ring top={score === undefined ? 'FINISHED' : 'FIRST RUN'} bottom="PAPERMINT">
        {score === undefined ? (
          <path d="M37 51l9 10 18-23" fill="none" stroke="currentColor" strokeWidth="6" />
        ) : (
          <text className="postmark__score" x="50" y="59.5" textAnchor="middle">
            {score}
          </text>
        )}
      </Ring>
      <path
        d="M96 26q12-9 24 0t24 0t24 0t24 0M98 42q12-9 24 0t24 0t24 0t24 0M98 58q12-9 24 0t24 0t24 0t24 0M96 74q12-9 24 0t24 0t24 0t24 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
      />
    </svg>
    <span className="visually-hidden">{score === undefined ? 'Completed' : `First run: ${score}`}</span>
  </>
);

/** Our own papers get plain violet ink. We have no hologram machine. */
export const InkSeal: React.FC = () => (
  <svg className="ink-seal" viewBox="0 0 100 100" aria-hidden="true">
    <Ring top="PAPERMINT" bottom="OUR OWN FILE">
      <path d="M36 50l10 11 18-23" fill="none" stroke="currentColor" strokeWidth="6" />
    </Ring>
  </svg>
);
