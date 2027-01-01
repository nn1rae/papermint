import type { BriefFinding, CaseDefinition, Confidence, FindingDraft, FullFinding, GameState, PlayerFinding, Underline } from './types';

/** The page in hand is `draftFinding`. The other open pages lie beside it. */
export type OpenPages = Pick<GameState, 'draftFinding' | 'loosePages'> & Partial<Pick<GameState, 'findings'>>;

/** The committee reads this many findings in full, in every full case, so the number is no hint. */
export const FULL_PAGES = 3;

/** A quick case has one problem at most, so its report keeps to one page at a time. */
export const hasLoosePages = (caseDef: Pick<CaseDefinition, 'isShort'>): boolean => !caseDef.isShort;

/** These do not fill a page. An underline belongs to a pin, and says nothing once the pin is off. */
const NOT_WORDS = ['page', 'brief', 'underlined', 'askedWord'];

/** A change to a finding always counts as something, even when nothing on it is left. */
export const isBlank = (page: FindingDraft = {}): boolean =>
  !page.id &&
  Object.entries(page).every(([key, value]) => NOT_WORDS.includes(key) || !value || (Array.isArray(value) && !value.length));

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
  if (page.name?.trim()) return page.name.trim();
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

/** The letter that the next new page gets from `clipTo`. */
export const nextLetter = (state: OpenPages): string =>
  isBlank(state.draftFinding) ? pageKey(inHand(state)) : freeLetter(openPages(state));

const changeOpen = (state: OpenPages, key: string, patch: FindingDraft): OpenPages => {
  const change = (page: FindingDraft) => (pageKey(page) === key ? { ...page, ...patch } : page);
  return {
    draftFinding: state.draftFinding && change(state.draftFinding),
    ...(state.loosePages && { loosePages: state.loosePages.map(change) }),
  };
};

/** Pencils a name on an open page. */
export const namePage = (state: OpenPages, key: string, name: string): OpenPages => changeOpen(state, key, { name });

type Report = OpenPages & Pick<GameState, 'findings'>;

/** A finding in brief. What it said on a full page stays with it, out of the committee's sight. */
export function inBrief(page: FindingDraft & Pick<BriefFinding, 'id' | 'pinIds' | 'evidencePartId' | 'confidence'>): BriefFinding {
  const { id, pinIds, evidencePartId, confidence, name, underlined, askedWord } = page;
  const { claimPartId, impactPartId, likelihood, impact, csfFunction, treatment, owner, due, residual } = page;
  const kept = Object.fromEntries(
    Object.entries({ claimPartId, impactPartId, likelihood, impact, csfFunction, treatment, owner, due, residual }).filter(
      ([, value]) => value
    )
  );
  return {
    id,
    brief: true,
    ...(name && { name }),
    pinIds,
    evidencePartId,
    confidence,
    ...(underlined && { underlined }),
    ...(askedWord && { askedWord }),
    ...(Object.keys(kept).length > 0 && { kept }),
  };
}

/** The page of a finding, to change it. One in brief brings along what it said before. */
export function copyOf(finding: PlayerFinding): FindingDraft {
  if (!finding.brief) return { ...finding };
  const { kept, ...rest } = finding;
  return { ...rest, ...kept } as FindingDraft;
}

/** Puts the page in hand into the report. If it takes the full page of another finding, that one goes in brief. */
export function saveToReport(state: Report, finding: PlayerFinding): Report {
  const other = finding.brief ? undefined : state.draftFinding?.insteadOf;
  const makeRoom = (f: PlayerFinding): PlayerFinding =>
    f.id === other && !f.brief && f.confidence ? inBrief({ ...f, confidence: f.confidence }) : f;
  const isKnown = state.findings.some((f) => f.id === finding.id);
  const findings = isKnown
    ? state.findings.map((f) => (f.id === finding.id ? finding : makeRoom(f)))
    : [...state.findings.map(makeRoom), finding];
  const open = { draftFinding: undefined, loosePages: state.loosePages };
  return { findings, ...(other ? changeOpen(open, other, { brief: true }) : open) };
}

/** The findings that can give up their full page. One that is already giving it up cannot do so twice. */
export const canGiveWay = (state: Report): FullFinding[] => {
  const promised = new Set(openPages(state).map((page) => page.insteadOf));
  return state.findings.filter((f): f is FullFinding => !f.brief && Boolean(f.confidence) && !promised.has(f.id));
};

/**
 * Gives a finding in brief the full page of another. When it has been on a full page before, they change places at
 * once. Otherwise its page opens first, and nothing in the report changes until that page is complete.
 */
export function swapPages(state: Report, id: string, insteadOf?: string): Report {
  const finding = state.findings.find((f) => f.id === id);
  if (!finding?.brief) return state;
  const isOpen = openPages(state).some((page) => page.id === id);
  const page: FindingDraft = { ...(openPages(state).find((p) => p.id === id) ?? copyOf(finding)), brief: undefined, insteadOf };
  const { claimPartId, impactPartId, likelihood, impact, csfFunction } = page;
  if (!isOpen && claimPartId && impactPartId && likelihood && impact && csfFunction) {
    const full = { ...page };
    delete full.insteadOf;
    delete full.brief;
    const swapped = saveToReport({ ...state, draftFinding: page }, full as FullFinding);
    // The page in hand was not the one that was saved.
    const hand = state.draftFinding?.id === insteadOf && insteadOf ? { ...state.draftFinding, brief: true } : state.draftFinding;
    return { ...swapped, draftFinding: hand };
  }
  const { draftFinding, loosePages } = takePage(state, page);
  return { findings: state.findings, draftFinding: { ...draftFinding, ...page }, loosePages };
}

/** Changes only how sure the player is, also on a page where the finding is being changed. */
export const saySure = (state: Report, id: string, confidence: Confidence): Report => ({
  findings: state.findings.map((f) => (f.id === id ? { ...f, confidence } : f)),
  ...changeOpen(state, id, { confidence }),
});

/** Draws the player's line under some words of a pin, or rubs it out. */
export const underlinePin = <T extends FindingDraft | PlayerFinding>(page: T, pinId: string, line?: Underline): T => {
  const underlined = { ...page.underlined };
  delete underlined[pinId];
  if (line) underlined[pinId] = line;
  return { ...page, underlined: Object.keys(underlined).length ? underlined : undefined };
};

/** The same in a finding that is in the report, and on a page where that finding is being changed. */
export const underlineInReport = (state: Report, id: string, pinId: string, line?: Underline): Report => {
  const mark = <T extends FindingDraft | PlayerFinding>(page: T): T => (page.id === id ? underlinePin(page, pinId, line) : page);
  return {
    findings: state.findings.map(mark),
    draftFinding: state.draftFinding && mark(state.draftFinding),
    ...(state.loosePages && { loosePages: state.loosePages.map(mark) }),
  };
};
