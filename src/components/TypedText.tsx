import React from 'react';

/** Shows the words one after another. All the text is in the page from the start. */
export const TypedText: React.FC<{ text: string; typed: boolean }> = ({ text, typed }) => {
  if (!typed) return <>{text}</>;
  const words = text.split(/(?<=\s)/);
  return (
    <>
      {words.map((word, i) => (
        <span
          key={i}
          className="typed-word"
          style={{ animationDelay: `${Math.round((i / words.length) * 450)}ms` }}
        >
          {word}
        </span>
      ))}
    </>
  );
};
