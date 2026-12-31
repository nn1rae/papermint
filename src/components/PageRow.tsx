import React, { useLayoutEffect, useRef } from 'react';
import { hasLoosePages, inHand, isBlank, openPages, pageKey, pageWords } from '../engine/loosePages';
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
}> = ({ caseDef, state, label, isOn, withBlank = false, isIdle = false, onPick, onNew }) => {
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
      {onNew && (
        <button
          type="button"
          className="page-row__new"
          // Not `disabled`, which would drop the focus of the player who just took one.
          aria-disabled={blank}
          onClick={() => !blank && onNew()}
        >
          New page
        </button>
      )}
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
            <span>{page.brief && 'In brief: '}{words}</span>
          </button>
        );
      })}
    </div>
  );
};

/** Puts the line that was just pinned on a page of the report. Its place is always there, so the paper never jumps. */
export const PinToPage: React.FC<{
  caseDef: CaseDefinition;
  state: GameState;
  /** The line that was pinned last, while the player is still where they pinned it */
  pinId?: string;
  onClip: (key: string | undefined, isOn: boolean) => void;
}> = ({ caseDef, state, pinId, onClip }) => {
  if (!hasLoosePages(caseDef) || state.submission) return null;
  const isPinned = state.pins.some((pin) => pin.pinId === pinId);
  const isOn = (key: string) =>
    openPages(state).some((page) => pageKey(page) === key && page.pinIds?.includes(pinId!));
  return (
    <div className="pin-to-page">
      {isPinned ? (
        <>
          <span className="pin-to-page__word">Put it on</span>
          <PageRow
            caseDef={caseDef}
            state={state}
            label="Put the last pin on a page of your report"
            isOn={isOn}
            onPick={(key) => onClip(key, !isOn(key))}
            onNew={() => onClip(undefined, true)}
          />
        </>
      ) : (
        <span>Pin a line to put it on a page of your report.</span>
      )}
    </div>
  );
};
