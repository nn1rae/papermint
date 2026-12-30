import type { CaseResult } from './caseSelector';
import type { CaseSummary } from './caseSummary';
import { selectMemoryNote, type ColleagueNoteOptions, type HabitId } from './colleagueMemory';
import type { Look } from './types';
import { listWeakSpotTopics } from './weakSpots';

export type DeskTool = 'search' | 'compare' | 'timeline';

/** Tools only sort what the player has already opened, so they save effort and never give hints. */
export const DESK_TOOLS: Record<DeskTool, { name: string; text: string }> = {
  search: { name: 'File search', text: 'Search the text of every file you have opened.' },
  // Full cases lend it from the start, so the promotion brings it to the short ones.
  compare: {
    name: 'Side by side in five-minute cases',
    text: 'Read two opened files next to each other there too, as you can in full cases.',
  },
  timeline: { name: 'Timeline', text: 'See every date in your opened files, in order.' },
};

/**
 * `cases` counts finished cases of the main game. `before` counts the cases of an older save, when every case
 * was in one drawer. Players already hold these jobs, so add new ones at the end and never raise `before`.
 */
const JOBS: readonly { cases?: number | 'all'; before: number; title: string; raise: number; tool?: DeskTool }[] = [
  { cases: 0, before: 0, title: 'Trainee Analyst', raise: 0 },
  { cases: 2, before: 2, title: 'Junior Analyst', raise: 2_000, tool: 'search' },
  { cases: 4, before: 5, title: 'Risk Analyst', raise: 2_500, tool: 'compare' },
  { cases: 6, before: 10, title: 'Senior Analyst', raise: 3_000, tool: 'timeline' },
  { cases: 8, before: 16, title: 'Principal Analyst', raise: 4_000 },
  { cases: 10, before: 24, title: 'Partner', raise: 5_000 },
  // Nobody new stops here, so the last promotion brings two raises.
  { before: 26, title: 'Senior Partner', raise: 6_500 },
  { cases: 'all', before: 29, title: 'Managing Partner', raise: 8_000 },
];

const STARTING_SALARY = 26_000;
const BEST_RAISE = { short: 500, full: 1_500 };
/** Less than a finding earns, so writing it down always pays better than only noticing it. */
export const STRING_PAY = 50;

/** The raise for one case, from its first score and the strings on its board. */
export function raiseFor(caseDef: CaseSummary, result: CaseResult): number {
  const best = caseDef.isShort ? BEST_RAISE.short : BEST_RAISE.full;
  return Math.round((best * result.score) / 100 / 50) * 50 + STRING_PAY * (result.strings ?? 0);
}

export interface Career {
  title: string;
  salary: number;
  solved: number;
  tools: DeskTool[];
  /** Each promotion sharpens the pencil once. */
  sharpened: number;
  /** A case since the last promotion has worn down the point. */
  blunt: boolean;
  /** How many cases of the main game are left. */
  mainLeft: number;
  /** The player has the key to the archive. */
  archiveOpen: boolean;
  next?: { title: string; casesLeft: number; tool?: DeskTool; opensArchive: boolean };
}

type Results = Record<string, CaseResult>;

/** Some very old saves list a finished case without its result. */
function countMain(cases: readonly CaseSummary[], results: Results, completedIds: readonly string[]) {
  const main = cases.filter((c) => !c.archived);
  return { total: main.length, done: main.filter((c) => results[c.id] || completedIds.includes(c.id)).length };
}

/** The player's place in JOBS: the best that the main game, an older save or an earlier report gives. */
export function readRank(
  cases: readonly CaseSummary[],
  results: Results,
  completedIds: readonly string[] = []
): number {
  const { total, done } = countMain(cases, results, completedIds);
  const before = cases.filter((c) => results[c.id] && results[c.id].rank === undefined).length;
  const kept = Math.max(0, ...Object.values(results).map((r) => r.rank ?? 0));
  // The last job comes after the one before it, however few cases there are.
  const needed = (job: (typeof JOBS)[number]) => (job.cases === 'all' ? Math.max(total, 11) : job.cases ?? Infinity);
  return JOBS.reduce(
    (rank, job, i) => (i <= kept || before >= job.before || done >= needed(job) ? i : rank),
    0
  );
}

/** The player's job after the first runs in `results`. Replays never change it. */
export function readCareer(
  cases: readonly CaseSummary[],
  results: Results,
  completedIds: readonly string[] = []
): Career {
  const solved = cases.filter((c) => results[c.id]);
  const { total, done } = countMain(cases, results, completedIds);
  const level = readRank(cases, results, completedIds);
  const next = JOBS.find((job, i) => i > level && job.cases !== undefined);
  const hasArchive = cases.some((c) => c.archived);
  return {
    title: JOBS[level].title,
    salary:
      STARTING_SALARY +
      JOBS.slice(0, level + 1).reduce((total, job) => total + job.raise, 0) +
      solved.reduce((total, c) => total + raiseFor(c, results[c.id]), 0),
    solved: solved.length,
    tools: JOBS.slice(0, level + 1).flatMap((job) => job.tool ?? []),
    sharpened: level,
    blunt: typeof JOBS[level].cases === 'number' && done > JOBS[level].cases,
    mainLeft: total - done,
    archiveOpen: hasArchive && level === JOBS.length - 1,
    next: next && {
      title: next.title,
      casesLeft: (next.cases === 'all' ? total : next.cases!) - done,
      tool: next.tool,
      opensArchive: hasArchive && next.cases === 'all',
    },
  };
}

/** The cases that “Pick one for me” and “Next case” deal from. The main game comes first in `cases`. */
export const dealtCases = (cases: readonly CaseSummary[], { archiveOpen }: Career) =>
  archiveOpen ? cases : cases.filter((c) => !c.archived);

/** What one finished case did for the player's job, or null when it has no first result. */
export function readCareerStep(
  cases: readonly CaseSummary[],
  results: Results,
  caseId: string,
  completedIds: readonly string[] = []
): {
  raise: number;
  promotedTo?: string;
  newTool?: DeskTool;
  opensArchive: boolean;
  career: Career;
  note: ColleagueNote;
} | null {
  // Results are stored in the order in which the cases were finished.
  const entries = Object.entries(results);
  const idx = entries.findIndex(([id]) => id === caseId);
  if (idx < 0) return null;
  const unscored = completedIds.filter((id) => !results[id]);
  const before = readCareer(cases, Object.fromEntries(entries.slice(0, idx)), unscored);
  const career = readCareer(cases, Object.fromEntries(entries.slice(0, idx + 1)), unscored);
  return {
    raise: career.salary - before.salary,
    promotedTo: career.title === before.title ? undefined : career.title,
    newTool: career.tools[before.tools.length],
    opensArchive: career.archiveOpen && !before.archiveOpen,
    career,
    note: noteAbout(entries.slice(0, idx + 1).map(([, result]) => result)),
  };
}

export const formatPounds = (amount: number) => `£${amount.toLocaleString('en-GB')}`;

export interface Colleague {
  name: string;
  role: string;
  look: Look;
}

export const SELWYN: Colleague = {
  name: 'Selwyn Mint',
  role: 'Founder',
  look: { skin: 1, hair: 'fringe', tone: 'white', top: 'waistcoat', colour: 'green', specs: 'half', bowTie: true, lines: true },
};
export const NOOR: Colleague = {
  name: 'Noor Haddad',
  role: 'Office manager',
  look: { skin: 3, hair: 'waves', tone: 'black', top: 'cardigan', colour: 'mustard', extra: 'earrings' },
};
export const WILBUR: Colleague = {
  name: 'Wilbur Rook',
  role: 'Analyst, at the next desk',
  look: { skin: 5, hair: 'short', tone: 'black', top: 'shirt', colour: 'blue', specs: 'round', extra: 'pencil' },
};

export interface ColleagueNote {
  from: Colleague;
  text: string;
  kind?: 'improvement' | 'habit' | 'disagreement' | 'note';
  topic?: HabitId;
}

const NOTES: Record<'accused' | 'missed' | 'excellent' | 'solid' | 'gaps', ColleagueNote[]> = {
  accused: [
    {
      from: WILBUR,
      text: 'I once accused a man of deleting a log that had never existed. Now I write down what would prove me wrong, and I go and look for that first.',
    },
    {
      from: SELWYN,
      text: 'One of your findings was not a problem at all. The supplier will remember that one longest. Look for the innocent reason before you write.',
    },
    {
      from: NOOR,
      text: 'Once an unfounded accusation leaves the building, the client spends a week apologising instead of fixing the real risks. Keep the ink for what holds up.',
    },
  ],
  missed: [
    {
      from: WILBUR,
      text: 'Something got past you. When you read the debrief, go back to the page it was on. I learn more from the page than from the answer.',
    },
    {
      from: NOOR,
      text: 'Selwyn has read your report and gone for a walk. He does that. There is tea, and there are eleven sorts of biscuit.',
    },
    {
      from: SELWYN,
      text: 'The file had more to say than reached your pages. Go back to the supplier’s neatest reassurance and see which record quietly undid it.',
    },
  ],
  excellent: [
    { from: SELWYN, text: 'I read your report twice, looking for something to add. I corrected a comma and put it back.' },
    { from: WILBUR, text: 'I had a pound on you missing one. It is on your desk, under the cup.' },
    { from: NOOR, text: 'Clean, clear and something the client can actually act on before lunch. I have put the good biscuits back in the tin.' },
  ],
  solid: [
    { from: WILBUR, text: 'Good report. I would argue with one page of it, and Noor says that from me this is praise.' },
    { from: NOOR, text: 'The client rang to ask how you spell your name. That is usually a good sign. I spelled it slowly.' },
    { from: SELWYN, text: 'A dependable piece of work. Ask yourself which single paragraph you would sharpen if the client’s board had only three minutes to read it.' },
  ],
  gaps: [
    { from: SELWYN, text: 'You were looking in the right place. Before the next folder, read where the points went. It is a short list, and I kept my first one.' },
    { from: NOOR, text: 'Selwyn made the face, but not the bad face. Your folder is back in the cabinet, and nobody has cried on it.' },
    { from: WILBUR, text: 'My third report looked a lot like this. The findings were halfway there; the paperwork just needed one more check before the seal went on.' },
  ],
};

function noteKind(result: CaseResult): keyof typeof NOTES {
  const found = result.raised?.length ?? result.caught;
  return result.wronglyAccused > 0
    ? 'accused'
    : found < result.totalFindings / 2
      ? 'missed'
      : result.score >= 90
        ? 'excellent'
        : result.score >= 70
          ? 'solid'
          : 'gaps';
}

const CAST = { selwyn: SELWYN, noor: NOOR, wilbur: WILBUR };

/**
 * A colleague's word on the last case in `finished`, which is in the order of finishing.
 * Verified habits, improvements and arguable calls speak first; base notes take turns so
 * each is used before any comes back.
 */
export function noteAbout(
  finished: readonly CaseResult[],
  options?: ColleagueNoteOptions
): ColleagueNote {
  const memory = selectMemoryNote(finished, CAST, options);
  if (memory) return memory;
  const kind = noteKind(finished[finished.length - 1]);
  const turn = finished.filter((r) => noteKind(r) === kind).length - 1;
  return { ...NOTES[kind][turn % NOTES[kind].length], kind: 'note' };
}

/** The latest word from a colleague, or null before the first report. */
export function latestNote(
  cases: readonly CaseSummary[],
  results: Results,
  completedIds: readonly string[] = []
): ColleagueNote | null {
  const finished = Object.values(results);
  if (finished.length === 0) return null;
  if (cases.every((c) => results[c.id])) {
    return { from: NOOR, text: 'That was the last folder in the cabinet. I have checked behind it.', kind: 'note' };
  }
  const lastId = Object.keys(results).at(-1);
  if (readCareer(cases, results, completedIds).archiveOpen && !cases.find((c) => c.id === lastId)?.archived) {
    return {
      from: SELWYN,
      text: 'The key sticks, so lift the door as you turn it. Bring the lamp back, and do not feel that you have to read everything. I never have.',
      kind: 'note',
    };
  }
  const played = cases.flatMap((c) => (results[c.id] ? [results[c.id]] : []));
  const weakTopics = listWeakSpotTopics(played.flatMap((r) => r.judgements ?? []));
  return noteAbout(finished, { excludeHabitTopics: weakTopics });
}
