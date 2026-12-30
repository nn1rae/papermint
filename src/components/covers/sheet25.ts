import type { Run } from '../../engine/engrave';
import { dim, flat, glow, ground, type Cover } from '../artKit';
import { bare, cut, cutLine, SOFT, wash } from '../portraitArt';
import { grainsFor } from './kit';

const oval = (x: number, y: number, rx: number, ry: number) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0z`;
const post = (x: number, top: number, foot: number, half = 5) => `M${x - half} ${top}C${x - half} ${top - 5} ${x + half} ${top - 5} ${x + half} ${top}L${x + half - 1} ${foot}H${x - half + 1}z`;

/** Four more, along the wall, pushed in */
const others = [22, 62, 238, 278].map((x) =>
  `<g opacity=".62">${cut(`${post(x - 13, 84, 184, 2.600)}${post(x + 13, 84, 184, 2.600)}M${x - 12} 90H${x + 12}V99H${x - 12}zM${x - 12} 108H${x + 12}V115H${x - 12}zM${x - 17} 136H${x + 17}V143H${x - 17}z`)}</g>`).join('');

/** Her chair, with her tin on it. She has gone to see about the kettle. */
const chair = () => [
  SOFT, ground(74), glow(84, 40, 150, 110, 0.8), dim(290, 60, 110, 130, 0.5),
  // The floor
  cut('M-10 180H310V183H-10z'), flat('M-10 183H310V240H-10z', 118, 'class="stone"'),
  others,
  // A clock on the wall. It says five.
  dim(228, 40, 34, 32, 0.6), cut(oval(224, 34, 24, 24)), flat(oval(224, 34, 21, 21), 150, 'class="wood"'), flat(oval(224, 34, 17, 17), 250), bare(oval(224, 34, 16.500, 16.500)),
  cutLine('M224 20V23.500M224 44.500V48M210 34H213.500M234.500 34H238', 2), cutLine('M224 34V22.600', 1.900), cutLine('M224 34L229 42', 2.800), cut(oval(224, 34, 2, 2)),
  // The shadow of the chair
  dim(166, 208, 104, 16, 0.9),
  // The back
  cut(post(104, 26, 212, 7)), cut(post(196, 26, 212, 7)),
  flat(post(104, 28, 210, 5), 196, 'class="wood"'), flat(post(196, 28, 210, 5), 140, 'class="wood"'), bare('M100.600 30H102.200V204H100.600zM192.600 30H193.800V204H192.600z'),
  ...[38, 64, 90].map((y) => cut(`M108 ${y}C130 ${y - 7} 170 ${y - 7} 192 ${y}V${y + 15}C170 ${y + 9} 130 ${y + 9} 108 ${y + 15}z`) + flat(`M110 ${y + 2}C130 ${y - 4.600} 170 ${y - 4.600} 190 ${y + 2}V${y + 11.600}C170 ${y + 6.400} 130 ${y + 6.400} 110 ${y + 11.600}z`, 186, 'class="wood"')),
  // The seat and the front legs
  cut(post(88, 156, 222, 7)), cut(post(212, 156, 222, 7)), flat(post(88, 158, 220, 5), 206, 'class="wood"'), flat(post(212, 158, 220, 5), 146, 'class="wood"'),
  cut('M92 184H208V191H92z'), flat('M95 186H205V189H95z', 170, 'class="wood"'),
  cut('M100 134H200L222 156C222 163 219 167 214 167H86C81 167 78 163 78 156z'), flat('M101.600 136.600H198.400L218 156H82z', 214, 'class="cloth"'), flat('M81 158.600H219C218.600 162 216.600 164.400 213 164.400H87C83.400 164.400 81.400 162 81 158.600z', 132, 'class="wood"'),
  // The tin
  dim(158, 152, 52, 9, 0.8),
  cut('M112 112H188V144C188 154 112 154 112 144z'), flat('M114.600 114H185.400V143C185.400 151 114.600 151 114.600 143z', 150, 'class="metal"'), wash('soft5', [['M168 112H188V152H168z', 0.6]], [['M118 112H130V150H118z', 0.8]]),
  cut('M108 104C108 92 192 92 192 104V113C192 123 108 123 108 113z'), flat('M110.600 105V112.400C110.600 120.400 189.400 120.400 189.400 112.400V105z', 128, 'class="metal"'), flat(oval(150, 104, 39.400, 7.400), 226, 'class="metal"'), bare(oval(136, 102, 14, 2)),
  // A label, and what it says is not for the likes of you
  bare('M132 124H168V143H132z'), cutLine('M132 124H168V143H132zM138 130H162M138 134H158M138 138H160', 1.300),
  // A pencil, worn down from the end that does the work
  '<g transform="rotate(-9 176 98)">', cut('M152 93H192L201 97L192 101H152z'), flat('M160 94.800H190V99.200H160z', 170, 'class="paper"'), bare('M190.600 95L196 97L190.600 99z'), '</g>',
  // One biscuit, on the floor. Somebody will be spoken to.
  dim(256, 210, 18, 5, 0.8), cut(oval(252, 206, 12, 5.400)), flat(oval(252, 205, 10.400, 4), 214, 'class="stone"'), cut(oval(248, 204.600, 1.200, 0.800) + oval(254, 206, 1.200, 0.800) + oval(256, 203.600, 1.200, 0.800)),
].join('');

const slats: Run = (x, y) => y * 0.98 + 1.400 * Math.sin(x / 19);
const chairGrains = grainsFor({
  wood: [slats, (x, y) => x * 0.8 + y * 0.5], metal: [(x) => x * 1.02], cloth: [(x, y) => x * 0.7 + y * 0.7, (x, y) => x * 0.7 - y * 0.7], stone: [(_, y) => y * 1.05], paper: [(x, y) => x * 0.5 + y],
});

export const COVERS: Record<string, Cover> = {
  'friday-june-2031': { art: chair, piece: [196, 8, 58, 52, 3], grains: chairGrains },
};
