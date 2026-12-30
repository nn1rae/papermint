import { NOOR, SELWYN, WILBUR } from './career';
import { loadCaseResults, loadCompletedCaseIds, type CaseResult } from './caseSelector';
import type { CaseSummary } from './caseSummary';

export const TEAS_KEY = 'papermint:teas:v1';
export const SAID_KEY = 'papermint:said:v1';

/** The whole career is one working week: three finished cases to a day, whichever cases they were. */
export const WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday'] as const;
export const CASES_A_DAY = 3;

/** Who makes the tea after each finished case, from the first. They take turns. */
export const teaWith = (n: number) => [WILBUR, NOOR, SELWYN][(n - 1) % 3];

/** The finished cases of the main game, in the order of finishing. A tea belongs to each place in it. */
export function finishedMain(
  cases: readonly CaseSummary[],
  results: Record<string, CaseResult>,
  completedIds: readonly string[]
): CaseSummary[] {
  const main = new Map(cases.filter((c) => !c.archived).map((c) => [c.id, c]));
  // Some very old saves list a finished case without its result.
  return [...new Set([...completedIds, ...Object.keys(results)])].flatMap((id) => main.get(id) ?? []);
}

/** The tea that a first report on this case earns. Nothing in the archive earns one, nor does a second report. */
export function nextTea(cases: readonly CaseSummary[], caseId: string): number {
  const finished = finishedMain(cases, loadCaseResults(), loadCompletedCaseIds());
  const isMain = cases.some((c) => c.id === caseId && !c.archived);
  return isMain && !finished.some((c) => c.id === caseId) ? finished.length + 1 : 0;
}

export function loadTeas(): number[] {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(TEAS_KEY) ?? '[]');
    return Array.isArray(saved) ? saved.filter(Number.isInteger) : [];
  } catch {
    return [];
  }
}

export function haveTea(n: number): void {
  try {
    window.localStorage.setItem(TEAS_KEY, JSON.stringify([...new Set([...loadTeas(), n])]));
  } catch {
    // Ignore storage errors. The tea can be had again.
  }
}

/** What the player has told a colleague over tea, by subject. */
export type Said = Partial<Record<'mishap' | 'sugar' | 'retold', string>>;

export function loadSaid(): Said {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(SAID_KEY) ?? '{}');
    return typeof saved === 'object' && saved ? saved : {};
  } catch {
    return {};
  }
}

export function say(words: Said): void {
  try {
    window.localStorage.setItem(SAID_KEY, JSON.stringify({ ...loadSaid(), ...words }));
  } catch {
    // Ignore storage errors. Nobody will bring it up.
  }
}

/** What the last case asks about: the player's own first word on a client from long ago. */
export function firstWord(cases: readonly CaseSummary[], results: Record<string, CaseResult>) {
  const [first] = cases;
  const old = results[first.id]?.verdict ? first : cases.find((c) => results[c.id]?.verdict);
  return old && { caseDef: old, isFirst: old === first, verdict: results[old.id].verdict! };
}
