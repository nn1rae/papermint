import type { Grain, Run } from '../../engine/engrave';
import { flat, KINDS, type Kind } from '../artKit';
import { strands } from '../portraitArt';

/** Ruled air behind the subject, bowed a little so that it prints without bands */
const AIR: Grain = [(x, y) => Math.hypot(x - 146, (y + 700) * 1.02), (x, y) => Math.hypot(x + 500, y + 500) * 0.98];

/** The lines for each kind of thing in a picture. A kind with none gets the straight grid. */
export const grainsFor = (grains: Partial<Record<Kind, Grain>>) => KINDS.map((kind) => grains[kind] ?? (kind === 'ground' ? AIR : null));

/** The same path on the other side of an upright line. Only for whole pairs of coordinates, as in M, C, L and Q. */
export const mirror = (d: string, middle: number) =>
  d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${(2 * middle - x).toFixed(1)} ${y}`);

/**
 * Something soft, with loose hairs along its edge. `d` has one M and then only C, all absolute, and none
 * below 0. `long` is the length of the hairs, and `light` the shadows and lights that lie on it.
 */
export const furry = (id: string, kind: Kind, d: string, tone: number, run: Run, long = 2, light = '') =>
  `<clipPath id="${id}"><path d="${d}${strands(d, (x, y) => run(x, y, 1) / long)}"/></clipPath><g clip-path="url(#${id})">${flat('M-400-60H1000V400H-400z', tone, `class="${kind}"`)}${light}</g>`;
