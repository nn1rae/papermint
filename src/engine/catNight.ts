import type { CSSProperties } from 'react';
import type { CaseDefinition } from './types';
import { pawDay } from './workday';

/** The case where Noor says that nobody touches a desk in here, on the morning before. */
const CAT_SLEEPS_IN = 'whoseley-gorilla-2028';

/** The office cat slept among the files, on the night that it crossed the planner. */
export const hasCatSlept = (caseDef: Pick<CaseDefinition, 'id' | 'schedule'>, slotsSpent: number): boolean =>
  caseDef.id === CAT_SLEEPS_IN && pawDay(caseDef.schedule, slotsSpent, caseDef.id) !== null;

/** Right, down and turn, from the top left. A narrow desk has less room beside the files. */
const WIDE = [[-9, -9, -3.6], [8, -7, 3.1], [-10, 8, 2.7], [9, 10, -4.2]] as const;
const TWO = [[-4, -9, -1.9], [4, -7, 1.7], [-4, 8, 1.6], [4, 10, -2.1]] as const;
const ONE = [[-3, -9, -1.8], [3, 9, 1.6]] as const;

/**
 * How far a file is pushed from the place where the cat lay. That place goes by the rows and columns
 * only, so it says nothing about any file. The files keep their order.
 */
export function pushedAside(index: number, columns: number): CSSProperties | undefined {
  const around = columns > 2 ? [1, 2, columns + 1, columns + 2] : columns === 2 ? [0, 1, 2, 3] : [1, 2];
  const push = (columns > 2 ? WIDE : columns === 2 ? TWO : ONE)[around.indexOf(index)];
  return push && ({ '--pushed': `${push[0]}px ${push[1]}px`, '--lies': `${push[2]}deg` } as CSSProperties);
}
