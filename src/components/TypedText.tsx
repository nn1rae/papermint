import React from 'react';
import { prefersReducedMotion } from '../engine/motion';
import { Glossed, splitTerms, Term } from './Glossary';

/** Shows the words one after another. All the text is in the page from the start. */
export const TypedText: React.FC<{ text: string; typed: boolean; delayMs?: number }> = ({
  text,
  typed,
  delayMs = 0,
}) => {
  if (!typed || prefersReducedMotion()) return <Glossed text={text} />;
  const words = splitTerms(text).flatMap((piece) =>
    piece.term ? [piece] : piece.text.split(/(?<=\s)/).map((word) => ({ text: word, term: undefined }))
  );
  return (
    <>
      {words.map((word, i) => (
        <span
          key={i}
          className="typed-word"
          style={{ animationDelay: `${delayMs + Math.round((i / words.length) * 450)}ms` }}
        >
          {word.term ? <Term name={word.term}>{word.text}</Term> : word.text}
        </span>
      ))}
    </>
  );
};
