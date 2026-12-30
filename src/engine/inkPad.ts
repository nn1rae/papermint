import { NOOR, SELWYN, WILBUR } from './career';
import { stableHash } from './caseSelector';
import type { CaseDefinition } from './types';

/**
 * How a rubber stamp met the paper: `stamps.css` has a mask for each. Only our own office leaves marks like
 * these. The papers of a supplier stay perfect, so that nobody takes a dry stamp for evidence.
 */
const UNEVEN = ['left', 'corner', 'twice', 'middle', 'top'] as const;
export type Press = (typeof UNEVEN)[number] | 'wet' | 'dry' | 'dryer';

/** How many stamps one inking gives. */
export const STAMPS_PER_INKING = 8;
let used = 0;

/** The next stamp from the pad: the first is too wet, a hand is never even, and the last two run dry. */
export function nextPress(): Press {
  const n = used++ % STAMPS_PER_INKING;
  if (n === 0) return 'wet';
  if (n === STAMPS_PER_INKING - 2) return 'dry';
  if (n === STAMPS_PER_INKING - 1) return 'dryer';
  return UNEVEN[Math.floor(Math.random() * UNEVEN.length)];
}

const pick = <T,>(from: readonly T[], name: string) => from[(stableHash(name) >>> 8) % from.length];

/** The class of a stamp that stays on the paper. It goes by the name of the mark, so it never changes shape. */
export const pressFor = (name: string) => `press--${pick(UNEVEN, name)}`;

/** How each of them stamps: how far the stamp may turn, and what the ink may do. Nobody ever does it the same way twice. */
const HANDS: Record<string, { turn: readonly [from: number, to: number]; presses: readonly Press[] }> = {
  // Straight, and nearly always complete
  [NOOR.name]: { turn: [-1, 1], presses: ['middle', 'top', 'left', 'corner'] },
  // Too much ink, and in a hurry
  [WILBUR.name]: { turn: [7, 21], presses: ['wet', 'twice', 'wet', 'corner'] },
  // Upside down
  [SELWYN.name]: { turn: [164, 187], presses: ['left', 'dry', 'corner', 'top', 'middle'] },
};

/** One strike of a colleague's own stamp. It goes by what they stamped, so the mark never changes on its paper. */
export function strike(by: string, on: string) {
  const { turn: [from, to], presses } = HANDS[by];
  const seed = (part: string) => stableHash(`${on} ${part}`) >>> 8;
  return { press: pick(presses, `${on} ink`), turn: from + (seed('turn') % (to - from + 1)), cross: seed('pen') };
}

/** The player presses as hard as they are sure. It repeats their own answer, and nothing else. */
export const SURE_PRESS = { hunch: 'dryer', likely: 'left', certain: 'twice' } as const;

/** Who booked the client's brief in at our office. */
export const bookedInBy = (briefTitle: string) => pick([NOOR, WILBUR, SELWYN], briefTitle).name;

/** The same person stamped the brief and the report in one go. */
export const sealedBy = ({ documents, title }: Pick<CaseDefinition, 'documents' | 'title'>) =>
  bookedInBy(documents.find((doc) => doc.kind === 'brief')?.title ?? title);
