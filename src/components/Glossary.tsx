import React, { createContext, useContext, useEffect, useState } from 'react';
import { GLOSSARY, type GlossaryEntry } from '../glossary';
import { useCardDialog } from './useCardDialog';

/** Set by `<Pinnable>` so `<Term>` avoids placing a focusable descendant inside `role="button"`. */
export const InsidePinnableContext = createContext(false);

const ENTRIES = new Map(GLOSSARY.map((entry) => [entry.term, entry]));
const TERM_BY_SPELLING = new Map(
  GLOSSARY.flatMap(({ term, also = [] }) =>
    [term, ...also].map((spelling) => [spelling.toLowerCase(), term] as const)
  )
);

// Longest first, so "special category data" wins over "special category".
const SPELLINGS = GLOSSARY.filter((entry) => !entry.labelOnly)
  .flatMap(({ term, also = [] }) => [term, ...also])
  .sort((a, b) => b.length - a.length)
  .map((spelling) => {
    const [first] = spelling;
    const rest = spelling.slice(1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return `[${first.toUpperCase()}${first.toLowerCase()}]${rest}`;
  });

// Reference codes such as DPIA-04 are names of files, so they are left alone.
const TERM_PATTERN = new RegExp(`(?<![\\w-])(${SPELLINGS.join('|')})s?(?!\\w|-\\d)`, 'g');

export interface TextPiece {
  text: string;
  term?: string;
}

/** Cuts a text at the glossary terms in it. Only the first use of each term is marked. */
export function splitTerms(text: string): TextPiece[] {
  const seen = new Set<string>();
  const pieces: TextPiece[] = [];
  let end = 0;
  for (const match of text.matchAll(TERM_PATTERN)) {
    const term = TERM_BY_SPELLING.get(match[1].toLowerCase());
    if (!term || seen.has(term)) continue;
    seen.add(term);
    if (match.index > end) pieces.push({ text: text.slice(end, match.index) });
    pieces.push({ text: match[0], term });
    end = match.index + match[0].length;
  }
  if (end < text.length) pieces.push({ text: text.slice(end) });
  return pieces;
}

/** Marks one word or label with the definition of `name`. */
export const Term: React.FC<{ name: string; children: React.ReactNode }> = ({ name, children }) => {
  const insidePinnable = useContext(InsidePinnableContext);
  return (
    <span className="glossary-term" data-term={name} tabIndex={insidePinnable ? undefined : 0}>
      {children}
    </span>
  );
};

/** Shows a text with its glossary terms marked. */
export const Glossed: React.FC<{ text: string }> = ({ text }) => (
  <>
    {splitTerms(text).map((piece, i) =>
      piece.term ? (
        <Term key={i} name={piece.term}>
          {piece.text}
        </Term>
      ) : (
        piece.text
      )
    )}
  </>
);

const TIP_WIDTH = 300;
const TIP_ROOM = 190;

/** The small card beside a marked term. One is enough for the whole page. */
export const GlossaryTip: React.FC = () => {
  const [tip, setTip] = useState<{ entry: GlossaryEntry; el: Element; box: DOMRect } | null>(null);

  useEffect(() => {
    let lastPointerType = 'mouse';
    let lastInputWasKeyboard = false;
    const showFor = (el: Element | null) => {
      const entry = ENTRIES.get(el?.getAttribute('data-term') ?? '');
      setTip(el && entry ? { entry, el, box: el.getBoundingClientRect() } : null);
    };
    const onPointerDown = (e: PointerEvent) => {
      lastPointerType = e.pointerType || 'mouse';
      lastInputWasKeyboard = false;
    };
    const onKeyDown = () => {
      lastInputWasKeyboard = true;
      setTip(null);
    };
    const onOver = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const el = e.target instanceof Element ? e.target.closest('[data-term]') : null;
      showFor(el);
    };
    const onFocusIn = (e: FocusEvent) => {
      if (!(e.target instanceof Element)) return;
      const direct = e.target.closest('[data-term]');
      if (direct) {
        // A tap also fires click below. Opening on touch focus would toggle it straight back off.
        if (lastPointerType !== 'touch' || lastInputWasKeyboard) showFor(direct);
        return;
      }
      // Keyboard focus on a pinnable line surfaces its first marked term without nesting a button.
      if (
        e.target.matches('[data-pin-id]') &&
        (lastInputWasKeyboard || e.target.matches(':focus-visible'))
      ) {
        showFor(e.target.querySelector('[data-term]'));
      }
    };
    const onFocusOut = () => setTip(null);
    const onClickCapture = (e: MouseEvent) => {
      const el = e.target instanceof Element ? e.target.closest('[data-term]') : null;
      if (!el) {
        setTip(null);
        return;
      }
      const inPinnable = Boolean(el.closest('[data-pin-id]'));
      if (inPinnable && lastPointerType !== 'touch') return;
      if (inPinnable && lastPointerType === 'touch') {
        e.stopPropagation();
        e.preventDefault();
      }
      const entry = ENTRIES.get(el.getAttribute('data-term') ?? '');
      if (!entry) return;
      setTip((now) => (now?.el === el ? null : { entry, el, box: el.getBoundingClientRect() }));
    };
    // The event of a finished scroll can come after the hover, so only a word that moved loses its card.
    // Keyboard focus scrolls its own line into view, so there the card follows the word.
    const onScroll = () =>
      setTip((now) => {
        const box = now?.el.getBoundingClientRect();
        if (!now || !box || (box.top === now.box.top && box.left === now.box.left)) return now;
        return now.el.closest(':focus-visible') ? { ...now, box } : null;
      });
    document.addEventListener('pointerdown', onPointerDown, { capture: true, passive: true });
    document.addEventListener('pointerover', onOver);
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    document.addEventListener('click', onClickCapture, true);
    document.addEventListener('keydown', onKeyDown, true);
    document.addEventListener('scroll', onScroll, true);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
      document.removeEventListener('click', onClickCapture, true);
      document.removeEventListener('keydown', onKeyDown, true);
      document.removeEventListener('scroll', onScroll, true);
    };
  }, []);

  if (!tip) return null;
  const { entry, box } = tip;
  const above = box.bottom + TIP_ROOM > window.innerHeight;
  return (
    <div
      role="tooltip"
      className="glossary-tip paper-surface"
      style={{
        width: TIP_WIDTH,
        left: Math.max(8, Math.min(box.left, window.innerWidth - TIP_WIDTH - 8)),
        ...(above ? { bottom: window.innerHeight - box.top + 8 } : { top: box.bottom + 8 }),
      }}
    >
      <strong>{entry.term}</strong>
      {entry.meaning}
    </div>
  );
};

/** Every definition in one list, for players who use a keyboard, a phone or a screen reader. */
export const GlossaryDialog: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const ref = useCardDialog();

  return (
    <dialog
      ref={ref}
      className="aftermath-dialog paper-surface"
      aria-labelledby="glossary-title"
      onClose={onClose}
      onKeyDown={(e) => e.stopPropagation()}
    >
      <div className="aftermath-dialog__body">
        <h2 id="glossary-title" className="section-title">
          Terms
        </h2>
        {/* Focusable, so that arrow keys scroll it. */}
        <dl className="glossary-list" tabIndex={0} aria-labelledby="glossary-title">
          {[...GLOSSARY]
            .sort((a, b) => a.term.localeCompare(b.term, 'en'))
            .map(({ term, meaning }) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{meaning}</dd>
              </div>
            ))}
        </dl>
      </div>
      <div className="aftermath-dialog__footer">
        <button type="button" className="btn-mint" onClick={() => ref.current?.close()}>
          Close
        </button>
      </div>
    </dialog>
  );
};
