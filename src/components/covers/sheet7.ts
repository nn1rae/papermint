import type { Run } from '../../engine/engrave';
import type { Look } from '../../engine/types';
import { dim, flat, glow, ground, numerals, type Cover } from '../artKit';
import { bare, brow, cut, cutLine, grainsOf, nib, portraitArt, SOFT, wash } from '../portraitArt';
import { furry, grainsFor } from './kit';

/** A gentleman in wax is dusted for visitors. One of his eyebrows has begun to leave. */
const WAXWORK: Look = { skin: 1, hair: 'side', tone: 'black', top: 'suit', colour: 'brown', face: 'long', beard: 'moustache', lines: true };
/** Where he stands in the picture: left, top and size. His hat and his pocket use the numbers of the portrait too. */
const STAND = [30, 1, 1.02] as const;
const bowlerCrown = 'M62 62C56 24 74 6 102 6C131 6 149 24 142 62C122 70 82 70 62 62z';
const bowlerBrim = 'M38 56C46 65 60 62 72 63C92 66 114 66 134 63C146 62 158 65 166 55C169 70 138 81 102 81C66 81 35 71 38 56z';
/** Where the feathers are tied to the handle, and one feather of the duster: how it leans, how long it is and how light */
const TIED = [238, 122] as const;
const feather = (lean: number, long: number, tone: number, i: number) => {
  const [sin, cos] = [Math.sin((lean * Math.PI) / 180), Math.cos((lean * Math.PI) / 180)];
  const at = (out: number, side: number) => `${(TIED[0] + out * cos - side * sin).toFixed(1)} ${(TIED[1] + out * sin + side * cos).toFixed(1)}`;
  const d = `M${at(0, -2)}C${at(long * 0.3, -11)} ${at(long * 0.8, -15)} ${at(long, -3)}C${at(long * 1.04, 5)} ${at(long * 0.7, 14)} ${at(long * 0.36, 9)}C${at(long * 0.2, 6)} ${at(6, 3)} ${at(0, 2)}z`;
  const shaft = nib(...(at(2, 0).split(' ').map(Number) as [number, number]), ...(at(long * 0.5, -3).split(' ').map(Number) as [number, number]), ...(at(long * 0.94, -1).split(' ').map(Number) as [number, number]), 1.5);
  return cutLine(d, 1.9) + furry(`feather${i}`, 'beard', d, tone, dusterRun, 1.4, wash('soft2', [[`M${at(0, 0)}C${at(long * 0.3, 8)} ${at(long * 0.7, 13)} ${at(long, 4)}L${at(long, 16)}L${at(0, 16)}z`, 0.5]])) + bare(shaft);
};
/** Out from the handle */
const dusterRun: Run = (x, y) => Math.atan2(y - TIED[1] - 5, x - TIED[0] - 8) * 46 + 1.2 * Math.sin(Math.hypot(x - TIED[0], y - TIED[1]) / 6);
/** Threads that hang from the brim, and the ones that tie them together */
const threads = [[-15, 40], [-4, 46], [8, 47], [20, 43], [31, 31]] as const;
const cobweb = threads.map(([x, y]) => nib(0, 0, x * 0.5 + 0.8, y * 0.5, x, y, 0.8)).join('') +
  [0.3, 0.52, 0.76, 0.95].map((k) => threads.slice(1).map(([x, y], i) => { const [u, v] = threads[i]; return nib(u * k, v * k, ((x + u) / 2) * k * 0.84, ((y + v) / 2) * k * 0.84, x * k, y * k, 0.8); }).join('')).join('');
const waxwork = () => [
  SOFT, ground(70),
  // The curtain behind him, in folds
  wash('soft5', [[Array.from({ length: 34 }, (_, i) => `M${-398 + i * 41} -60h15v460h-15z`).join(''), 0.6]], [[Array.from({ length: 34 }, (_, i) => `M${-376 + i * 41} -60h9v460h-9z`).join(''), 0.2]]),
  glow(112, 78, 130, 116, 0.42), dim(290, 210, 120, 110, 0.7), dim(0, 0, 80, 90, 0.4),
  `<g transform="translate(${STAND[0]} ${STAND[1]}) scale(${STAND[2]})">`,
  portraitArt(WAXWORK, { glance: 3, oneBrow: true, over: [
    // Bare wax where the eyebrow was, and the eyebrow on its way down
    `<g transform="translate(-8 25) rotate(-38 88 86)">${wash('soft1', [['M80 86C86 82 94 82 99 87L98 91C92 88 86 88 80 90z', 0.35]])}${cut(brow(false, 3, 0.75, 3.4))}</g>`,
    // The bowler
    wash('soft5', [['M64 78C84 90 120 90 140 78L138 96C120 88 84 88 66 98z', 0.6]]),
    `<clipPath id="bowler"><path d="${bowlerCrown}"/></clipPath><g clip-path="url(#bowler)">${flat('M40 0H170V90H40z', 74, 'class="metal"')}`,
    wash('soft5', [['M122 0H170V80H128C134 50 132 20 122 0z', 0.55]], [['M72 14C82 8 96 8 100 12C90 24 84 40 84 56H70C66 40 66 24 72 14z', 0.62]]), '</g>', cutLine(bowlerCrown, 1.2),
    cut('M60.6 48C82 57 122 57 143.4 48C143.6 54 143 60 142 64C122 71 82 71 62 64C61 60 60.4 54 60.6 48z'), bare('M61 50C82 59 122 59 143 50V51.6C122 60.6 82 60.6 61 51.6z'),
    flat(bowlerBrim, 84, 'class="metal"'), wash('soft2', [['M102 70C130 70 150 66 166 56V72L102 84z', 0.5]], [[nib(42, 60, 62, 72, 100, 74, 5), 0.7]]), cutLine(bowlerBrim, 1.3), bare(nib(40, 58, 58, 66.4, 104, 67.6, 1)),
    // A stiff collar, and a cravat with a pin
    flat('M86 162L101 177L117 162C126 174 124 192 113 206L101 232L90 206C78 192 77 174 86 162z', 112, 'class="wood"'), wash('soft2', [['M104 176C116 180 122 186 112 206L101 232V200z', 0.55], [nib(90, 172, 92, 190, 99, 214, 3) + nib(110, 172, 109, 190, 103, 214, 3), 0.5]], [[nib(86, 172, 85, 186, 93, 202, 3), 0.5]]), cutLine('M86 162L101 177L117 162C126 174 124 192 113 206L101 232L90 206C78 192 77 174 86 162z', 1.1),
    ...['M81 148L101 172L93 181L76 163z', 'M122 148L102 172L110 181L127 163z'].map((d) => bare(d) + cutLine(d, 1.1)),
    cut('M97.4 190a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z'), bare('M98.4 190a3 3 0 1 0 6 0a3 3 0 1 0 -6 0z'), cut('M100.6 191a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0z'),
    // The pocket, and what other men keep a handkerchief in it for
    '<g transform="translate(140 197) rotate(5)">',
    cutLine('M0 -17C-1 -20 2 -21 1 -24', 1.6),
    cut('M-7.4 14V-13C-7.4 -18.4 7.4 -18.4 7.4 -13V14z'), flat('M-6.2 14V-12.8C-6.2 -17 6.2 -17 6.2 -12.8V14z', 226, 'class="stone"'), wash('soft1', [['M2 -16H7V14H2z', 0.5]]),
    // Wax that ran down it
    cut('M-8.6 -12C-8.6 -16 -3 -17 -2.6 -12V-3C-2.6 0.6 -5 0.6 -5.2 -2C-5.4 -4 -5.6 4 -7 4C-8.8 4 -8.6 0 -8.6 -2zM2 -13C3 -17 8.6 -16 8.6 -12V-6C8.6 -3 6 -3 5.8 -6C5.6 -9 2.4 -8 2 -13z'), bare('M-7.6 -12C-7.4 -15 -3.8 -15.6 -3.6 -12V-3C-3.8 -0.8 -4.4 -1 -4.6 -4C-5.4 -6.4 -6 -5 -6.2 1C-6.4 3 -7.6 3 -7.6 0zM3 -13C4 -15.6 7.4 -15 7.6 -12V-6.4C7.4 -4.4 6.6 -4.8 6.4 -7C6 -9.6 3.4 -9.6 3 -13z'),
    cut('M-18 12Q0 9 20 13L19 17Q0 13 -18 16z'), bare('M-17 13Q0 10.2 19 14V15Q0 11.4 -17 14.2z'),
    '</g>',
  ].join('') }),
  '</g>',
  // A cobweb that the duster has not reached, and its owner
  `<g transform="translate(76 71)">${bare(cobweb + nib(-15, 40, -15.4, 52, -15, 64, 0.7))}${cutLine('M-15 67l-5 -4M-15 68l-6 0M-15 69l-5 4M-15 67l5 -4M-15 68l6 0M-15 69l5 4', 0.8)}${cut('M-17.6 68a2.6 3.2 0 1 0 5.2 0a2.6 3.2 0 1 0 -5.2 0z')}</g>`,
  // The card for visitors
  '<g transform="translate(47 193) rotate(-5)">', wash('soft2', [['M-34 -14H40V28H-34z', 0.6]]), cut('M-37 -18H37V20H-37z'), flat('M-35.6 -16.6H35.6V18.6H-35.6z', 246, 'class="paper"'), cutLine('M-32.4 -13.4H32.4V15.4H-32.4z', 0.8),
  numerals(0, -1, 12, 'DO NOT', 0).replace('rgb(0,0,0)', '#00f'), numerals(0, 11.6, 12, 'TOUCH', 0).replace('rgb(0,0,0)', '#00f'), '</g>',
  // The duster
  cut('M240.6 118.4L334 211.8L327 218.8L233.6 125.4z'), flat('M241 120.6L334 213.6L329 218.6L236 125.6z', 190, 'class="wood"'), wash('soft1', [['M236 125.6L239 123L332 216L329 218.6z', 0.6]], [['M241 120.6L334 213.6L332.6 215L239.6 122z', 0.8]]),
  [[-196, 58, 150], [-108, 58, 160], [-184, 66, 206], [-120, 66, 200], [-170, 72, 176], [-134, 72, 184], [-157, 74, 236], [-146, 66, 212]].map(([lean, long, tone], i) => feather(lean, long, tone, i)).join(''),
  '<g transform="translate(243 127) rotate(45)">', cut('M-9 -7.6H9V7.6H-9z'), flat('M-7.8 -6.4H7.8V6.4H-7.8z', 214, 'class="paper"'), cutLine('M-4 -7V7M0 -7V7M4 -7V7', 0.9), '</g>',
].join('');
const waxworkForm = grainsOf(WAXWORK, false, STAND);
const waxworkGrains = grainsFor({
  skin: waxworkForm[1] ?? undefined, hair: waxworkForm[2] ?? undefined, moustache: waxworkForm[4] ?? undefined, cloth: waxworkForm[5] ?? undefined,
  beard: [dusterRun],
  // Round the crown of the hat, and along the brim
  metal: [(x, y) => Math.hypot((x - 134) * 0.8, y - 92), (x, y) => (x - 134) * 0.9 + y * 0.2],
  // Down the cravat, and along the handle
  wood: [(x, y) => (x > 200 ? (x - y) * 0.7 : x + 1.4 * Math.sin(y / 5)), (x, y) => (x + y) * 0.7],
  stone: [(x) => x], paper: [(_, y) => y * 0.92],
});

export const COVERS: Record<string, Cover> = {
  'brindlecombe-howdo-2028': { art: waxwork, piece: [84, 78, 116, 36, -3], grains: waxworkGrains },
};
