import type { Look } from '../../engine/types';
import { dim, flat, glow, ground, letters, type Cover } from '../artKit';
import { bare, cut, cutLine, grainsOf, nib, portraitArt, SOFT, wash } from '../portraitArt';
import { grainsFor } from './kit';

const TIPLADY: Look = { skin: 2, hair: 'bald', tone: 'white', top: 'suit', colour: 'black', face: 'round', beard: 'moustache', bowTie: true, lines: true };
/** Where he lies in the picture: left, top and size */
const SEAT = [34, -22, 1.12] as const;
const oval = (x: number, y: number, rx: number, ry: number) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0z`;

const pillow = 'M44 14C96 24 204 24 256 12C248 52 250 106 260 146C206 136 94 136 40 148C50 108 52 54 44 14z';
const inner = 'M47.600 17.400C98 26.600 202 26.600 252.400 15.600C245.400 54 247 105 256.200 142.400C204 133.400 96 133.400 43.800 144.400C53 106 55 54 47.600 17.400z';
/** Somebody has been round him with the chalk, and round the pillow. */
const chalk = 'M34 230C36 206 42 190 58 176C48 170 34 162 28 154C42 112 42 54 32 6C96 14 206 14 268 2C258 54 260 108 272 150C264 162 250 170 240 176C256 190 262 206 264 230';
const carpet = [[10, 60], [10, 120], [10, 180], [290, 84], [290, 214]].map(([x, y]) =>
  bare(`M${x} ${y - 11}L${x + 8} ${y}L${x} ${y + 11}L${x - 8} ${y}z`, 0.6) + cut(`M${x} ${y - 5}L${x + 3.600} ${y}L${x} ${y + 5}L${x - 3.600} ${y}z`)).join('');

/** One of the Colonel’s shoes, from above */
const shoe = (x: number, turn: number) => `<g transform="translate(${x} 0) rotate(${turn})">${[
  cut('M-9 -12C-9 8 -8 26 0 27C8 26 9 8 9 -12z'), flat('M-6.600 -12C-6.600 8 -6 24 0 24.600C6 24 6.600 8 6.600 -12z', 66, 'class="metal"'), bare(nib(-3.600, 8, -4, 16, -1, 21, 1.800)), cutLine('M-6 4H6M-5 0L5 -4M-5 -4L5 0', 1),
].join('')}</g>`;

/** He is not due to get up until the coffee. */
const body = () => [
  SOFT, ground(104), glow(150, 80, 170, 130, 0.35), carpet,
  `<path d="${chalk}" fill="none" stroke="#f00" stroke-width="3.400" stroke-linecap="round" stroke-dasharray="15 4 9 3"/>`,
  // The pillow, which he brought from home
  dim(152, 146, 122, 16, 1), cut(pillow), flat(inner, 236, 'class="paper"'),
  `<clipPath id="ticking"><path d="${inner}"/></clipPath><g clip-path="url(#ticking)">${[62, 80, 98, 202, 220, 238].map((x) => cutLine(`M${x} 10C${x + (150 - x) * 0.05} 50 ${x + (150 - x) * 0.05} 110 ${x} 150`, 0.9) + cutLine(`M${x + 3} 10C${x + 3 + (150 - x) * 0.05} 50 ${x + 3 + (150 - x) * 0.05} 110 ${x + 3} 150`, 0.9)).join('')}${wash('soft5', [['M96 40C110 10 196 10 210 50C222 90 214 130 196 146H104C86 126 84 76 96 40z', 0.7], ['M226 20H260V146H232z', 0.35]])}</g>`,
  `<g transform="translate(${SEAT[0]} ${SEAT[1]}) scale(${SEAT[2]})">`,
  portraitArt(TIPLADY, { glance: 3.400, id: 'tiplady', over: [
    // One eye is dead
    flat('M77.500 95C80 89.600 93 88.600 98.600 94.600C98 101.600 82 103 77.500 95z', 214, 'class="skin"'),
    wash('soft1', [['M79 92.600C84 89.600 93 90 97.400 93.400L96 95.600H80z', 0.3]]),
    cut('M79 95.600C83 100 93 101 98 97C93 102.600 83.600 102.400 79 95.600z'), cut(nib(80.500, 92.800, 88, 90.600, 96.600, 94, 0.6)),
    cutLine('M81.600 98.400L79.800 100.800M85.400 100.200L84.400 102.800M89.800 100.800L89.800 103.400M94 99.800L95 102.200', 0.8),
  ].join('') }), '</g>',
  // The Colonel’s shoes
  shoe(284, 8), shoe(262, -4), bare(oval(279, 37, 2.200, 3) + oval(290, 45, 1.700, 2.400) + oval(266, 40, 1.500, 2.200)), cutLine(`${oval(279, 37, 2.200, 3)}${oval(290, 45, 1.700, 2.400)}${oval(266, 40, 1.500, 2.200)}`, 0.7),
  // The candlestick, which nobody has touched
  '<g transform="translate(26 206) rotate(-68)">', dim(0, 0, 30, 12, 0.8), cut('M-20 8C-20 2 -12 0 -6 0V-34H-10V-42H10V-34H6V0C12 0 20 2 20 8z'), flat('M-17.400 6C-17 3 -10 2.200 -3.600 2.200V-36.400H-7.600V-39.600H7.600V-36.400H3.600V2.200C10 2.200 17 3 17.400 6z', 206, 'class="wood"'), cutLine('M-6 -12H6M-6 -22H6', 1.200), bare('M-1.800 0V-34H-0.400V0z'), '</g>',
  // His place card
  '<g transform="rotate(-3 152 200)">', cut('M96 184H208V217H96z'), flat('M98.400 186.400H205.600V214.600H98.400z', 250, 'class="paper"'), bare('M98.400 186.400H205.600V214.600H98.400z'), cutLine('M101.400 189.400H202.600V211.600H101.400z', 0.9),
  letters(109, 206.600, 18, 'THE BODY').replace('rgb(0,0,0)', '#00f'), '</g>',
].join('');

const form = grainsOf(TIPLADY, false, SEAT);
const bodyGrains = grainsFor({
  skin: form[1]!, hair: form[2]!, beard: form[3]!, moustache: form[4]!, cloth: form[5]!,
  paper: [(x, y) => y * 0.9 + 3 * Math.sin(x / 40)], metal: [(x, y) => x + y * 0.1], wood: [(x, y) => x * 0.5 + y * 0.9],
});

export const COVERS: Record<string, Cover> = {
  'thrussell-placecard-2034': { art: body, piece: [196, 92, 66, 48, -5], grains: bodyGrains },
};
