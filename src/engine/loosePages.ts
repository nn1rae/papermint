import type { CaseDefinition, FindingDraft, GameState } from './types';

/** The page in hand is `draftFinding`. The other open pages lie beside it. */
export type OpenPages = Pick<GameState, 'draftFinding' | 'loosePages'> & Partial<Pick<GameState, 'findings'>>;

/** The committee reads this many findings in full, in every full case, so the number is no hint. */
export const FULL_PAGES = 3;

/** A quick case has one problem at most, so its report keeps to one page at a time. */
export const hasLoosePages = (caseDef: Pick<CaseDefinition, 'isShort'>): boolean => !caseDef.isShort;

/** A change to a finding always counts as something, even when nothing on it is left. */
export const isBlank = (page: FindingDraft = {}): boolean =>
  !page.id &&
  Object.entries(page).every(([key, value]) => key === 'page' || key === 'brief' || !value || (Array.isArray(value) && !value.length));

/** What a page is known by: the finding that it changes, or its letter. */
export const pageKey = (page: FindingDraft): string => page.id ?? page.page ?? '';

const freeLetter = (taken: readonly FindingDraft[]): string => {
  const used = new Set(taken.map((page) => page.page));
  let i = 0;
  while (used.has(String.fromCharCode(65 + i))) i++;
  return String.fromCharCode(65 + i);
};

/** Gives the page a letter of its own, unless it is a change to a finding, which has a number. */
const lettered = (page: FindingDraft, others: readonly FindingDraft[]): FindingDraft =>
  page.id || (page.page && !others.some((other) => other.page === page.page))
    ? page
    : { ...page, page: freeLetter(others) };

/** How many findings have a full page, in the report or still open. The page in question does not count. */
export const fullPages = (state: OpenPages, except?: FindingDraft): number => {
  const open = [...(isBlank(state.draftFinding) ? [] : [state.draftFinding!]), ...(state.loosePages ?? [])];
  const isOpen = (id: string) => open.some((page) => page.id === id);
  const key = except && pageKey(except);
  return (
    open.filter((page) => !page.brief && (key === undefined || pageKey(page) !== key)).length +
    (state.findings ?? []).filter((f) => !f.brief && !isOpen(f.id) && f.id !== key).length
  );
};

/** A new page. What it asks for is settled here, so it never changes while the player fills it in. */
const born = (page: string | undefined, state: OpenPages): FindingDraft =>
  fullPages(state) >= FULL_PAGES ? { page, brief: true } : { page };

/** The page in hand with its letter, also when nothing is on it yet. */
export const inHand = (state: OpenPages): FindingDraft => {
  const page = lettered(state.draftFinding ?? {}, state.loosePages ?? []);
  return isBlank(page) ? born(page.page, state) : page;
};

/** Every open page that has something on it, by letter. Changes to findings come last. */
export const openPages = (state: OpenPages): FindingDraft[] =>
  [...(isBlank(state.draftFinding) ? [] : [inHand(state)]), ...(state.loosePages ?? [])].sort((a, b) =>
    a.id || b.id ? Number(Boolean(a.id)) - Number(Boolean(b.id)) : pageKey(a).localeCompare(pageKey(b))
  );

/** Puts down the page in hand and takes up another, or a blank one. A blank page is not kept. */
export function takePage(state: OpenPages, next?: string | FindingDraft): OpenPages {
  const pages = openPages(state);
  const key = typeof next === 'object' ? pageKey(next) : next;
  const page = pages.find((p) => pageKey(p) === key) ?? (typeof next === 'object' ? next : undefined);
  return { draftFinding: page, loosePages: pages.filter((p) => p !== page) };
}

/** Clips pins to an open page, whether or not it is in hand. Without a key they start a new one. */
export function clipTo(state: OpenPages, key: string | undefined, pinIds: readonly string[]): OpenPages {
  const add = (page: FindingDraft) => ({ ...page, pinIds: [...new Set([...(page.pinIds ?? []), ...pinIds])] });
  const hand = inHand(state);
  if (key === undefined && isBlank(state.draftFinding)) return { ...state, draftFinding: add(hand) };
  if (key === undefined) {
    const pages = openPages(state);
    return { draftFinding: hand, loosePages: [...(state.loosePages ?? []), add(born(freeLetter(pages), state))] };
  }
  return pageKey(hand) === key
    ? { ...state, draftFinding: add(hand) }
    : { ...state, loosePages: state.loosePages?.map((page) => (pageKey(page) === key ? add(page) : page)) };
}

/** Takes a pin off one page, or off all of them. A page that this leaves blank is gone. */
export function takeOff(state: OpenPages, pinId: string, key?: string): OpenPages {
  const drop = (page: FindingDraft) =>
    page.pinIds?.includes(pinId) && (key === undefined || pageKey(page) === key)
      ? { ...page, pinIds: page.pinIds.filter((id) => id !== pinId) }
      : page;
  const hand = state.draftFinding && drop(key === undefined ? state.draftFinding : inHand(state));
  return {
    draftFinding: hand,
    ...(state.loosePages && { loosePages: state.loosePages.map(drop).filter((page) => !isBlank(page)) }),
  };
}

/** A few words that tell one page from the next: what it says so far, or else its first pin. */
export function pageWords({ statementParts }: CaseDefinition, { pins }: Pick<GameState, 'pins'>, page: FindingDraft): string {
  const said =
    statementParts.evidence.find((part) => part.id === page.evidencePartId) ??
    statementParts.claims.find((part) => part.id === page.claimPartId) ??
    statementParts.impacts.find((part) => part.id === page.impactPartId);
  // The names of columns are alike on every page, so only what stands under them helps.
  const pinned = pins
    .find((pin) => pin.pinId === page.pinIds?.[0])
    ?.text.replace(/^\[[^\]]+\] (?:[A-Z][\w ]*: )?/, '')
    .split(' | ')
    .map((cell, _, cells) => (cells.length > 1 ? cell.replace(/^[^:]+: /, '') : cell))
    .join(', ');
  return said?.text ?? pinned ?? (isBlank(page) ? 'Blank page' : 'No words yet');
}

/** “On page A, C”, for a strip that lies on other open pages. Pages that change a finding have a mark of their own. */
export const onPages = (pages: readonly FindingDraft[], uses: (page: FindingDraft) => boolean): string => {
  const letters = pages.flatMap((page) => (page.page && !page.id && uses(page) ? [page.page] : []));
  return letters.length ? `On page ${letters.join(', ')}` : '';
};

/** A finding was taken out. A change to it that is still open becomes a page of its own. */
export function withoutFinding(state: OpenPages, findingId: string): OpenPages {
  const free = (page: FindingDraft, others: readonly FindingDraft[]) =>
    page.id === findingId ? lettered({ ...page, id: undefined }, others) : page;
  const others = state.loosePages ?? [];
  return {
    draftFinding: state.draftFinding && free(state.draftFinding, others),
    ...(state.loosePages && {
      loosePages: others.map((page) => free(page, [inHand(state), ...others.filter((p) => p !== page)])),
    }),
  };
}
