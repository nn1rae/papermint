import type { Run } from '../../engine/engrave';
import { dim, flat, glow, ground, numerals, type Cover } from '../artKit';
import { bare, cut, cutLine, nib, SOFT, wash } from '../portraitArt';
import { furry, grainsFor } from './kit';

/** A stick of seaside rock, a good deal larger than life. A cat has found it, and so have the ants. */
const [endX, endY, endW, endH] = [108, 118, 66, 76];
const round = (k: number) => `M${endX - endW * k} ${endY}a${endW * k} ${endH * k} 0 1 0 ${endW * k * 2} 0a${endW * k} ${endH * k} 0 1 0 ${-endW * k * 2} 0z`;
const stickSide = 'M92 44L420 -46L450 84L124 192z';
/** One of the stripes that run down the outside */
const stripe = (from: number, wide: number) => {
  const at = (k: number) => [`${92 + 32 * k} ${44 + 148 * k}`, `${420 + 30 * k} ${-46 + 130 * k}`];
  const [[a, b], [c, d]] = [at(from), at(from + wide)];
  return `M${a}L${b}L${d}L${c}z`;
};
const paw = 'M212 0C210 10 208 18 203 26C196 34 191 44 193 54C195 62 203 65 209 62C212 70 224 71 228 63C235 66 244 61 245 52C246 41 241 32 238 24C236 16 237 8 238 0C230 0 220 0 212 0z';
const pawRun: Run = (x, y) => (x - 216) * (1 + Math.max(0, y) * 0.004) + 1.1 * Math.sin(y / 5);
const ant = (x: number, y: number, turn: number, load = '') =>
  `<g transform="translate(${x} ${y}) rotate(${turn})">${cutLine('M-4 0L-8 6M0 0L-1 6.4M3 0L7 6M-4 -1L-9 -4M8 -2L12 -6M8 -1L13 -2', 0.9)}${cut('M-11 -1a4.4 3 0 1 0 8.8 0a4.4 3 0 1 0 -8.8 0zM-3 -1a2.4 1.9 0 1 0 4.8 0a2.4 1.9 0 1 0 -4.8 0zM2.4 -1.6a3 2.6 0 1 0 6 0a3 2.6 0 1 0 -6 0z')}${load}</g>`;
const crumb = cut('M3 -6L6 -14L15 -13L16 -6L9 -3z') + bare('M4.6 -6.6L7 -12.6L14 -11.8L14.6 -6.8L9 -4.4z');

const rock = () => [
  SOFT, ground(74), glow(70, 40, 170, 120, 0.34), dim(290, 190, 130, 90, 0.5),
  // The counter
  flat('M-400 176H1000V400H-400z', 212, 'class="paper"'), cut('M-400 174.6H1000V176.4H-400z'),
  wash('soft5', [['M70 188C130 202 240 178 330 140V190C240 214 120 216 60 200z', 0.72]]),
  // The side of the stick, with its stripes
  cutLine(stickSide, 2.4), flat(stickSide, 176, 'class="metal"'),
  [[0.13, 0.13], [0.42, 0.13], [0.71, 0.13]].map(([from, wide]) => flat(stripe(from, wide), 70, 'class="metal"')).join(''),
  wash('soft5', [[stripe(0.72, 0.3), 0.62], [stripe(-0.04, 0.07), 0.4], ['M110 40L176 26L206 180L124 194z', 0.32]], [[stripe(0.2, 0.12), 0.66]]),
  bare(stripe(0.265, 0.016)),
  // The end of it
  cutLine(round(1), 2.6), flat(round(1), 88, 'class="wood"'),
  wash('soft5', [['M108 194C150 190 176 156 174 112L160 116C158 150 138 176 108 182z', 0.6]], [['M44 112C44 74 70 44 104 42L105 54C78 58 58 82 57 112z', 0.5]]),
  cut(round(0.835)), flat(round(0.815), 250, 'class="stone"'),
  wash('soft5', [['M108 180C140 178 164 150 162 108C170 150 150 186 108 184z', 0.4]]),
  // The number, laid by hand and not quite square
  '<g transform="translate(108 118) scale(0.9 1) rotate(-3)">',
  cutLine('M-15 -34L-42 10H-6M-15 -34V34', 11), cutLine('M35 -13a14.5 17 0 1 0 -29 0a14.5 17 0 1 0 29 0C36 14 30 30 12 35', 11),
  bare([nib(-19, -33, -32, -14, -44, 8, 1.7), nib(-18, -30, -18.4, 0, -18, 33, 1.7), nib(3, -14, 3, -30, 19, -33, 1.7), nib(33, -2, 32, 22, 14, 32.4, 1.7)].join('')),
  '</g>',
  // Bubbles and small cracks in the sugar
  cutLine('M70 76a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M142 152a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0M96 170a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0', 0.8),
  cut(nib(118, 57, 124, 64, 121, 72, 1) + nib(64, 142, 71, 145, 74, 152, 0.9)),
  // The paw of somebody who is not allowed in here
  wash('soft2', [['M200 40C198 66 212 80 232 76C248 74 254 56 250 36z', 0.62]]),
  cutLine(paw, 2.2), furry('rockPaw', 'hair', paw, 132, pawRun, 1.3, wash('soft2', [['M230 0H250V54C244 66 234 68 230 66C240 50 234 20 230 0z', 0.55], ['M190 3H250V9H190zM190 16H250V22H190z', 0.7]], [['M198 40C196 50 199 57 204 59C202 50 203 42 207 36zM213 48C212 58 215 65 219 66C220 58 219 50 218 44z', 0.62]])),
  cutLine('M209 62C207 56 207 51 209 46M228 63C230 57 230 51 228 46', 1.6),
  // His claws are only a little way out
  cut('M199 62L200.5 69L204 63zM216 67L219 75L222 67zM236 63L239.5 69L240 61z'),
  // What it costs
  cutLine('M216 132C214 100 196 52 164 26M216 132C220 98 204 50 172 24', 1.1),
  '<g transform="translate(236 140) rotate(-13)">', wash('soft2', [['M-24 -16H34V24H-24z', 0.6]]), cut('M-29 -14L-20 -22H30V18H-29z'), flat('M-27.6 -13.4L-19.4 -20.6H28.6V16.6H-27.6z', 246, 'class="paper"'),
  cut('M-21 -13a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0z'), numerals(2, 9, 25, '49p', 0).replace('rgb(0,0,0)', '#00f'), '</g>',
  ant(30, 207, -6), ant(62, 213, 3, crumb), ant(118, 212, -4),
].join('');

const rockGrains = grainsFor({
  // Round the stick, and along it
  metal: [(x, y) => { const [along, across] = [x * 0.963 - y * 0.27, x * 0.27 + y * 0.963]; return along * 0.94 + 0.0022 * (across - 150) ** 2; }, (x, y) => x * 0.27 + y * 0.963],
  // Round the rim
  wood: [(x, y) => Math.atan2((y - endY) / endH, (x - endX) / endW) * 64, (x, y) => Math.hypot((x - endX) / endW, (y - endY) / endH) * 70],
  // Pulled sugar, in rings that are not quite true
  stone: [(x, y) => Math.hypot((x - endX - 3) * 1.12, y - endY + 2) + 0.7 * Math.sin(x / 7)],
  hair: [pawRun],
  paper: [(_, y) => y * 0.92, (x, y) => (x - 150) / (0.5 + (y - 120) / 110)],
});

export const COVERS: Record<string, Cover> = {
  'hawkerby-awning-2029': { art: rock, piece: [46, 84, 104, 42, -3], grains: rockGrains },
};
