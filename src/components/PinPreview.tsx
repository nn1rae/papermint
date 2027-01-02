import React, { useLayoutEffect, useRef, useState } from 'react';
import { soundEngine } from '../engine/audio';

/** Measure the actual lines, including changes of paper, font and column width. */
export const PinPreview: React.FC<{
  source?: string;
  children: React.ReactNode;
  /** A passage the player has marked, in place of the start of the pin. */
  excerpt?: React.ReactNode;
}> = ({ source, children, excerpt }) => {
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);
  const copy = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    if (expanded || excerpt) return;
    const text = copy.current!;
    const measure = () => setOverflows(text.offsetHeight > text.parentElement!.clientHeight);
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(text);
    return () => observer.disconnect();
  }, [expanded, excerpt]);

  return (
    <>
      <span className="strip__source pin-heading">
        {source}
        {(expanded || excerpt || overflows) && (
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => {
              soundEngine.playCardSlide(!expanded);
              setExpanded(!expanded);
            }}
          >
            {expanded ? 'Show less' : excerpt ? 'The whole line' : 'Read more'}
            <span className="visually-hidden">: {source}</span>
          </button>
        )}
      </span>
      <span
        className={expanded ? 'pin-preview pin-preview--open' : 'pin-preview'}
        onFocus={(e) => {
          // Arrow keys can walk from a visible search word into the rest of the pin.
          const word = e.target;
          if (!expanded && word.getBoundingClientRect().bottom > e.currentTarget.getBoundingClientRect().bottom + 1) {
            setExpanded(true);
            requestAnimationFrame(() => word.scrollIntoView({ block: 'nearest' }));
          }
        }}
      >
        <span ref={copy}>{expanded ? children : excerpt ?? children}</span>
      </span>
    </>
  );
};
