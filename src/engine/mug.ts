import type { GameState } from './types';

/** How many files can carry a mark of the mug at once. The oldest ring fades first. */
export const MUG_MARKS = 3;

type Mug = Pick<GameState, 'mugOn' | 'mugRings'>;

/** The files that the player did not believe: the rings, and then the mug itself. */
export const doubtedFiles = ({ mugOn, mugRings = [] }: Mug): string[] => (mugOn ? [...mugRings, mugOn] : mugRings);

/** It never leaves a file without a ring. */
export const liftMug = (mug: Mug): Mug => ({ mugOn: undefined, mugRings: doubtedFiles(mug) });

export const standMug = (mug: Mug, docId: string): Mug => ({
  mugOn: docId,
  mugRings: doubtedFiles(mug).filter((id) => id !== docId).slice(1 - MUG_MARKS),
});
