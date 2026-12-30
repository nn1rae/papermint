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

/** The player presses as hard as they are sure. It repeats their own answer, and nothing else. */
export const SURE_PRESS = { hunch: 'dryer', likely: 'left', certain: 'twice' } as const;

/** Who booked the client's brief in at our office. */
export const bookedInBy = (briefTitle: string) => pick([NOOR, WILBUR, SELWYN], briefTitle).name;

/** The same person stamped the brief and the report in one go. */
export const sealedBy = ({ documents, title }: Pick<CaseDefinition, 'documents' | 'title'>) =>
  bookedInBy(documents.find((doc) => doc.kind === 'brief')?.title ?? title);
