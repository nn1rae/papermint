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
  look: { colleague: 'selwyn', skin: 1, hair: 'fringe', tone: 'white', top: 'waistcoat', colour: 'black', specs: 'half', lines: true },
};
export const NOOR: Colleague = {
  name: 'Noor Haddad',
  role: 'Office manager',
  look: { colleague: 'noor', skin: 3, hair: 'bun', tone: 'black', top: 'cardigan', colour: 'mustard' },
};
export const WILBUR: Colleague = {
  name: 'Wilbur Rook',
  role: 'Analyst, at the next desk',
  look: { colleague: 'wilbur', skin: 5, hair: 'short', tone: 'black', top: 'jumper', colour: 'blue', specs: 'square' },
};

export interface ColleagueNote {
  from: Colleague;
  text: string;
  kind?: 'improvement' | 'habit' | 'disagreement' | 'note';
  topic?: HabitId;
}

const NOTES: Record<'accused' | 'missed' | 'gaps', ColleagueNote[]> = {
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
  gaps: [
    { from: SELWYN, text: 'You were looking in the right place. Before the next folder, read where the points went. It is a short list, and I kept my first one.' },
    { from: NOOR, text: 'Selwyn made the face, but not the bad face. Your folder is back in the cabinet, and nobody has cried on it.' },
    { from: WILBUR, text: 'My third report looked a lot like this. The findings were halfway there; the paperwork just needed one more check before the seal went on.' },
  ],
};

interface Praise extends ColleagueNote {
  /** Wilbur bets on a missed problem, so he needs other words when there was none to miss, or when he has won. */
  ifClean?: string;
  ifMissed?: string;
}

/**
 * Each colleague has one joke, and it moves on every time. The main game has as many cases as a story has lines,
 * so no line comes twice in it. After that the jokes are down to a few words, which may come back like a stamp.
 */
export const PRAISE: Record<'excellent' | 'solid', { story: Praise[]; after: Praise[] }> = {
  excellent: {
    story: [
      { from: SELWYN, text: 'I read your report twice, looking for something to add. I corrected a comma and put it back.' },
      {
        from: WILBUR,
        text: 'I had a pound on you missing one. It is on your desk, under the cup.',
        ifClean: 'I had a pound on you finding something. There was nothing to find. The pound is on your desk, under the cup.',
        ifMissed: 'I had a pound on you missing one, and I won. I have put it under your cup anyway. It was a good report.',
      },
      { from: NOOR, text: 'Clean, clear and something the client can actually act on before lunch. I have put the good biscuits back in the tin.' },
      { from: SELWYN, text: 'I took another comma out of your report. The page looked at me all through lunch. It is back.' },
      {
        from: WILBUR,
        text: 'I had two pounds on you missing one, to win the first one back. Noor is holding the money. She looked very calm about it.',
        ifClean: 'I had two pounds on you finding something that was not there, to win the first one back. Noor is holding the money. She looked very calm about it.',
        ifMissed: 'I had two pounds on you missing one, and you did. Noor is holding the money. She has read your report, and she says that I may not have it.',
      },
      { from: NOOR, text: 'The client had one question, and it was answered on page two. I had put out the good biscuits for a long call. They are back in the tin.' },
      { from: SELWYN, text: 'I went to take out a comma, and Noor had already put it back. She says that she is saving me the walk.' },
      { from: WILBUR, text: 'I tried to get somebody else to bet against you. There are nineteen people on the first floor, and they all said no.' },
      { from: NOOR, text: 'Nobody has rung about your report. I have stopped getting the good biscuits out in case. Wilbur has noticed.' },
      { from: SELWYN, text: 'Printers have a word for leaving a thing as it was. It is “stet”. I have written it beside your comma, and put the pencil down.' },
      { from: WILBUR, text: 'This time I put my pound on you. Nobody would take the other side. I still have the pound, and I am calling it a win.' },
      { from: NOOR, text: 'I filed your report before I read it. I read it afterwards. I was right.' },
    ],
    after: [
      { from: SELWYN, text: 'Stet.' },
      { from: WILBUR, text: 'No bet.' },
      { from: NOOR, text: 'Filed.' },
    ],
  },
  solid: {
    story: [
      { from: WILBUR, text: 'Good report. I would argue with one page of it, and Noor says that from me this is praise.' },
      { from: NOOR, text: 'The client rang to ask how you spell your name. That is usually a good sign. I spelled it slowly.' },
      { from: SELWYN, text: 'A dependable piece of work. Ask yourself which single paragraph you would sharpen if the client’s board had only three minutes to read it.' },
      { from: WILBUR, text: 'I went to argue with one page of your report. Noor gave me ten minutes and a chair. I lost, and you were not even in the room.' },
      { from: NOOR, text: 'The client rang to check your name. They have you down as two people. I said that you were both pleased.' },
      { from: SELWYN, text: 'I gave your report three minutes, as a board would. I finished it in two, and then I went back for one paragraph. So will they.' },
      { from: WILBUR, text: 'There is one page of yours that I would argue with. I marked it with my bus ticket, and now I need the bus ticket.' },
      { from: NOOR, text: 'The client has sent you a card. The name on it is wrong, but it is nearer than the last one. I am keeping them all.' },
      { from: SELWYN, text: 'I read your report aloud to Ledger, against the clock. Ledger left at two minutes, in the long paragraph. Mine have never kept a cat past one.' },
      { from: WILBUR, text: 'I looked for the page that I would argue with, and I found it. It was one of mine. It had got in with yours.' },
      { from: NOOR, text: 'The client rang, and they had your name right. I had the spelling ready, so I said it anyway.' },
      { from: SELWYN, text: 'A board would give your report three minutes. I gave it a whole cup of tea. There is one paragraph that I would sharpen, and I cannot now find it.' },
    ],
    after: [
      { from: WILBUR, text: 'Good. One page, as usual.' },
      { from: NOOR, text: 'They rang. Good sign.' },
      { from: SELWYN, text: 'Three minutes, well spent.' },
    ],
  },
};

const foundIn = (result: CaseResult) => result.raised?.length ?? result.caught;

function noteKind(result: CaseResult): keyof typeof NOTES | keyof typeof PRAISE {
  const found = foundIn(result);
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

function praiseFor(kind: keyof typeof PRAISE, turn: number, result: CaseResult): ColleagueNote {
  const { story, after } = PRAISE[kind];
  const { from, text, ifClean, ifMissed } = story[turn] ?? after[(turn - story.length) % after.length];
  const isClean = result.totalFindings === 0;
  const hasMissed = foundIn(result) < result.totalFindings;
  return { from, text: (isClean && ifClean) || (hasMissed && ifMissed) || text, kind: 'note' };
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
  const last = finished[finished.length - 1];
  const kind = noteKind(last);
  // A report that a memory spoke for uses up no line, unless the case list showed a base note in its place.
  const turn = finished.slice(0, -1).filter((r, i) => {
    if (noteKind(r) !== kind) return false;
    const upTo = finished.slice(0, i + 1);
    const excludeHabitTopics = listWeakSpotTopics(upTo.flatMap((x) => x.judgements ?? []));
    return !selectMemoryNote(upTo, CAST, { excludeHabitTopics });
  }).length;
  if (kind === 'excellent' || kind === 'solid') return praiseFor(kind, turn, last);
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
