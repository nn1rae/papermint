import { loadCaseResults, loadCompletedCaseIds, stableHash } from './caseSelector';
import type { CaseSummary } from './caseSummary';

export const OWN_STAMP_KEY = 'papermint:stamp:v1';

/** Reports in the book before Noor writes that it was lent. It comes back with a piece out of the ring. */
export const LENT_AFTER = 3;
/** The report that comes back twice, by its number in the book. */
export const TWICE = 5;
/** Reports in the book when the slip has been round the office. By then, everybody's stamp has been seen many times. */
export const SLIP_AFTER = 8;

export interface OwnStamp {
  /** Two capitals, without the dots. */
  letters: string;
  /** How many cases were finished before the player had it. Those reports are not in its book. */
  after: number;
  /** The last case was finished before the player had it, too. */
  late?: true;
  /** The player has said which of the two reports is ours. */
  answered?: true;
  /** The player has said how many people read the slip. */
  counted?: true;
}

/** The people whose initials are in the house already. Nobody says who the last one is. */
const TAKEN = ['SM', 'NH', 'WR', 'HL'];

/** The letters that can be cut, or what Noor says about them. */
export function readLetters(typed: string): { letters: string } | { refusal: string } {
  const letters = typed.toUpperCase().replace(/[^\p{L}]/gu, '');
  if ([...letters].length !== 2) return { refusal: 'Two letters. One is a smudge.' };
  return TAKEN.includes(letters) ? { refusal: 'That one is taken.' } : { letters };
}

export const withDots = (letters: string) => [...letters].map((letter) => `${letter}.`).join('');

export const isOwnStamp = (value: unknown): value is OwnStamp => {
  const { letters, after, late, answered, counted } = (value ?? {}) as Partial<OwnStamp>;
  return (
    typeof letters === 'string' &&
    /^\p{L}{2}$/u.test(letters) &&
    Number.isInteger(after) &&
    after! >= 0 &&
    (late === undefined || late === true) &&
    (answered === undefined || answered === true) &&
    (counted === undefined || counted === true)
  );
};

export function loadOwnStamp(): OwnStamp | undefined {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(OWN_STAMP_KEY) ?? 'null');
    return isOwnStamp(saved) ? saved : undefined;
  } catch {
    return undefined;
  }
}

export function saveOwnStamp(stamp: OwnStamp): void {
  try {
    window.localStorage.setItem(OWN_STAMP_KEY, JSON.stringify(stamp));
  } catch {
    // Ignore storage errors. Noor will offer it again.
  }
}

/** First runs in the order of filing. The last case is not in `cases`, so it never counts. */
export function filedReports(cases: readonly CaseSummary[]): CaseSummary[] {
  const known = new Map(cases.map((c) => [c.id, c]));
  // Some very old saves list a finished case without its result.
  return [...new Set([...loadCompletedCaseIds(), ...Object.keys(loadCaseResults())])].flatMap((id) => known.get(id) ?? []);
}

/** The reports in the book. The first one is number 1. */
export const stampedReports = (cases: readonly CaseSummary[], stamp: OwnStamp) => filedReports(cases).slice(stamp.after);

/** How many numbered reports come before the last case in the book. It has a line there, and no number. */
export function lastReportPlace(cases: readonly CaseSummary[], last: CaseSummary, stamp: OwnStamp): number | undefined {
  const before = filedReports([...cases, last]).findIndex((c) => c.id === last.id);
  return stamp.late || before < stamp.after ? undefined : before - stamp.after;
}

/** Whether the ring has its gap by the time of this number in the book. */
export const hasGap = (n: number) => n > LENT_AFTER;

/** What Noor has for the player now. One thing at a time, and the envelope comes before the slip. */
export function whatNoorLeft(cases: readonly CaseSummary[], stamp?: OwnStamp): 'stamp' | 'envelope' | 'slip' | undefined {
  if (!stamp) return filedReports(cases).length > 0 ? 'stamp' : undefined;
  const count = stampedReports(cases, stamp).length;
  if (!stamp.answered) return count >= TWICE ? 'envelope' : undefined;
  return !stamp.counted && count >= SLIP_AFTER ? 'slip' : undefined;
}

/** Which of the two reports lies on the left. It goes by the letters, so it stays the same after a reload. */
export const swapsReports = (stamp: OwnStamp) => (stableHash(`twice ${stamp.letters}`) >>> 8) % 2 === 1;
