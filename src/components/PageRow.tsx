import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { hasLoosePages, inHand, isBlank, nextLetter, openPages, pageKey, pageWords } from '../engine/loosePages';
import type { CaseDefinition, GameState } from '../engine/types';

/** The open pages of the report, side by side. A click takes one up, or puts something on it. */
export const PageRow: React.FC<{
  caseDef: CaseDefinition;
  state: GameState;
  label: string;
  isOn: (key: string) => boolean;
  /** Also shows the page in hand while there is nothing on it. */
  withBlank?: boolean;
  /** Nothing can go on a page yet. The row keeps its place all the same. */
  isIdle?: boolean;
  onPick: (key: string) => void;
  onNew?: () => void;
  /** Stands where “New page” was, while the player names the one they just started */
  naming?: React.ReactNode;
}> = ({ caseDef, state, label, isOn, withBlank = false, isIdle = false, onPick, onNew, naming }) => {
  const blank = withBlank && isBlank(state.draftFinding);
  const pages = [...openPages(state), ...(blank ? [inHand(state)] : [])];
  const on = pages.map(pageKey).filter(isOn).at(-1);

  // With many pages, the one just taken or started may lie past the end of the row.
  const rowRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const row = rowRef.current;
    const page = row?.querySelector<HTMLElement>(`[data-page="${on}"]`);
    if (!row || !page) return;
    const { left, right } = row.getBoundingClientRect();
    const at = page.getBoundingClientRect();
    row.scrollLeft += Math.min(0, at.left - left - 8) + Math.max(0, at.right - right + 8);
  }, [on]);
  return (
    <div ref={rowRef} className="page-row" role="group" aria-label={label}>
      {naming ?? (onNew && (
        <button
          type="button"
          className="page-row__new"
          // Not `disabled`, which would drop the focus of the player who just took one.
          aria-disabled={blank}
          onClick={() => !blank && onNew()}
        >
          New page
        </button>
      ))}
      {pages.map((page) => {
        const key = pageKey(page);
        const number = state.findings.findIndex((f) => f.id === page.id) + 1;
        const words = pageWords(caseDef, state, page);
        return (
          <button
            key={key}
            type="button"
            className="page-row__page"
            data-page={key}
            aria-pressed={isOn(key)}
            aria-disabled={isIdle || undefined}
            aria-label={`${number ? `Finding ${number}` : `Page ${page.page}`}${page.brief ? ', in brief' : ''}: ${words}`}
            onClick={() => !isIdle && onPick(key)}
          >
            <b>{number || page.page}</b>
            <span className={page.name ? 'page-row__name' : undefined}>{page.brief && !page.name && 'In brief: '}{words}</span>
          </button>
        );
      })}
    </div>
  );
};

/** The player's own name for a page, in pencil. */
export const PencilName: React.FC<{
  value?: string;
  label: string;
  className?: string;
  onChange: (name: string) => void;
  /** Enter and Escape */
  onDone?: () => void;
  onBlur?: () => void;
  ref?: React.Ref<HTMLInputElement>;
}> = ({ value = '', label, className = '', onChange, onDone, onBlur, ref }) => (
  <input
    ref={ref}
    type="text"
    className={`pencil-name ${className}`}
    aria-label={label}
    placeholder="Pencil in a name"
    maxLength={40}
    autoComplete="off"
    value={value}
    onChange={(e) => onChange(e.target.value.trimStart())}
    onBlur={onBlur}
    onKeyDown={(e) => {
      // Enter would save the finding, and Escape would close the file.
      if (e.key !== 'Enter' && !(e.key === 'Escape' && onDone)) return;
      e.preventDefault();
      e.stopPropagation();
      onDone?.();
    }}
  />
);

/** Puts the line that was just pinned on a page of the report. Its place is always there, so the paper never jumps. */
export const PinToPage: React.FC<{
  caseDef: CaseDefinition;
  state: GameState;
  /** The line that was pinned last, while the player is still where they pinned it */
  pinId?: string;
  onClip: (key: string | undefined, isOn: boolean) => void;
  onName: (key: string, name: string) => void;
}> = ({ caseDef, state, pinId, onClip, onName }) => {
  const box = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  // The page that this pin started. The next pin takes the field away again.
  const [started, setStarted] = useState<{ key: string; pinId: string }>();
  useEffect(() => {
    // On a phone, the keyboard would cover the file.
    if (started && window.matchMedia?.('(hover: hover)').matches) nameRef.current?.focus({ preventScroll: true });
  }, [started]);
  if (!hasLoosePages(caseDef) || state.submission) return null;
  const isPinned = state.pins.some((pin) => pin.pinId === pinId);
  const isOn = (key: string) =>
    openPages(state).some((page) => pageKey(page) === key && page.pinIds?.includes(pinId!));
  const fresh = started?.pinId === pinId ? openPages(state).find((page) => pageKey(page) === started?.key) : undefined;
  return (
    <div ref={box} className="pin-to-page">
      {isPinned ? (
        <>
          <span className="pin-to-page__word">Put it on</span>
          <PageRow
            caseDef={caseDef}
            state={state}
            label="Put the last pin on a page of your report"
            isOn={isOn}
            onPick={(key) => onClip(key, !isOn(key))}
            onNew={() => {
              setStarted({ key: nextLetter(state), pinId: pinId! });
              onClip(undefined, true);
            }}
            naming={
              fresh && (
                <PencilName
                  ref={nameRef}
                  className="page-row__naming"
                  label={`Your name for page ${fresh.page}`}
                  value={fresh.name}
                  onChange={(name) => onName(pageKey(fresh), name)}
                  onDone={() => box.current?.querySelector<HTMLElement>(`[data-page="${pageKey(fresh)}"]`)?.focus()}
                  onBlur={() => setStarted(undefined)}
                />
              )
            }
          />
        </>
      ) : (
        <span>Pin a line to put it on a page of your report.</span>
      )}
    </div>
  );
};
