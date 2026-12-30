import type { Run } from '../../engine/engrave';
import { dim, flat, glow, ground, letters, type Cover } from '../artKit';
import { bare, cut, cutLine, nib, SOFT, wash } from '../portraitArt';
import { grainsFor } from './kit';

const ink = (x: number, y: number, size: number, text: string) => letters(x, y, size, text).replace('rgb(0,0,0)', '#00f');

/** A star of bare paper with thin points, long and short in turn */
const bang = (x: number, y: number, points: number, long: number, short: number) =>
  `M${Array.from({ length: points * 2 }, (_, i) => {
    const angle = (i / points) * Math.PI - 0.2;
    const r = i % 2 ? short : long * (i % 4 ? 0.66 : 1);
    return `${(x + r * Math.cos(angle)).toFixed(1)} ${(y + r * Math.sin(angle)).toFixed(1)}`;
  }).join('L')}z`;

/** The pinked edge of crêpe paper, from the top down */
const pinked = (x: number, top: number, bottom: number, teeth: number, way: 1 | -1) =>
  Array.from({ length: teeth }, (_, i) => {
    const step = (bottom - top) / teeth;
    return `L${x + 5 * way} ${(top + step * (i + 0.5)).toFixed(1)}L${x} ${(top + step * (i + 1)).toFixed(1)}`;
  }).join('');

const body = 'M58 62C62 56 68 54 74 54H176L170 64L180 72L171 82L182 91L172 101L181 110L172 120L178 130H74C68 130 62 128 58 122C62 104 62 80 58 62z';
const frill = `M58 78C40 74 22 62 4 46${pinked(4, 46, 138, 9, -1)}C22 122 40 110 58 106z`;
const butt = 'M2 -30L-6 -20L3 -11L-7 -2L2 8L-6 18L3 30H28C33 30 36 26 38 21C36 8 36 -8 38 -21C36 -26 33 -30 28 -30z';
const buttFrill = `M38 -11C50 -14 62 -24 74 -38${pinked(74, -38, 38, 8, 1)}C62 24 50 14 38 11z`;

const round: Run = (_, y) => y * 1.06;
const crepe: Run = (x, y) => Math.atan2(y - 92, x - 96) * 74;

/** One of nine thousand, just after the bang */
const cracker = () => [
  SOFT, ground(70), glow(196, 84, 130, 110, 0.75), dim(0, 0, 90, 60, 0.6), dim(300, 0, 80, 60, 0.5),
  // The table, which has been laid
  cut('M-10 158H310V240H-10z'), flat('M-10 160.6H310V240H-10z', 224, 'class="cloth"'), cutLine('M-10 166H310', 1), dim(96, 166, 120, 13, 0.75), dim(262, 164, 60, 9, 0.6),
  // The bang
  cut(bang(204, 88, 15, 86, 25)), bare(bang(204, 88, 15, 80, 22)),
  // The half that has everything in it
  '<g transform="rotate(-7 110 92)">',
  cut(frill), flat(`M58 80.6C40 77 23 66 7 50.6${pinked(7, 50.6, 133.4, 9, -1)}C23 118 40 107 58 103.4z`, 176, 'class="hair"'),
  cutLine('M56 84C40 80 26 72 12 62M56 88C40 86 26 82 10 76M56 92H8M56 96C40 98 26 102 10 108M56 100C40 104 26 112 12 122', 1.3),
  cut(body), flat('M61 64C64.4 58.6 69 56.6 74 56.6H171L166.6 64.4L176 72.4L167.4 82L178 91L168.4 101L177 110L168.4 120L173.4 127.4H74C69 127.4 64.4 125.4 61 120C64.6 103 64.6 81 61 64z', 150, 'class="metal"'),
  wash('soft5', [['M60 106H176V130H60z', 0.7]], [['M66 62H170V74H66z', 0.75]]),
  // The string at the neck, and the band
  cut('M52 74H60V110H52z'), bare('M54 76H58V108H54z'), cutLine('M54 81H58M54 86H58M54 91H58M54 96H58M54 101H58', 1.1),
  cut('M78 54H86V130H78zM150 54H158V130H150z'), bare('M80 54H84V130H80zM152 54H156V130H152z'),
  // The label, and the year that they started
  cut('M118 63C138 63 146 76 146 92C146 108 138 121 118 121C98 121 90 108 90 92C90 76 98 63 118 63z'), flat('M118 65.6C136 65.6 143.4 78 143.4 92C143.4 106 136 118.4 118 118.4C100 118.4 92.6 106 92.6 92C92.6 78 100 65.6 118 65.6z', 250, 'class="paper"'),
  cutLine('M118 69C133.6 69 140 80 140 92C140 104 133.6 115 118 115C102.4 115 96 104 96 92C96 80 102.4 69 118 69z', 0.8),
  ink(99.6, 91, 9, 'TUGWELL'), cut('M104 94H132V95.4H104z'), ink(106.4, 106, 9.6, '1888'), cut('M118 72L119.6 77L124.6 77L120.6 80L122.2 84.6L118 81.8L113.8 84.6L115.4 80L111.4 77L116.4 77z'),
  '</g>',
  // The half that has nothing in it
  '<g transform="translate(236 94) rotate(12)">',
  cut(buttFrill), flat(`M38 -8.6C50 -11 61 -20 71 -33${pinked(71, -33, 33, 8, 1)}C61 20 50 11 38 8.6z`, 176, 'class="hair"'), cutLine('M41 -5C52 -9 62 -16 70 -24M41 -2C52 -4 62 -7 72 -11M41 2C52 4 62 7 72 11M41 5C52 9 62 16 70 24', 1.3),
  cut(butt), flat('M5.4 -27.4L-2 -20L6.8 -11L-3 -2L6 8L-2 18L6 27.4H28C31.6 27.4 34 24.6 35.4 20C33.4 8 33.4 -8 35.4 -20C34 -24.6 31.6 -27.4 28 -27.4z', 150, 'class="metal"'),
  wash('soft5', [['M4 12H34V30H4z', 0.6]], [['M6 -24H32V-14H6z', 0.6]]), cut('M35 -14H42V14H35z'), bare('M37 -12H40V12H37z'), cutLine('M37 -7H40M37 -2H40M37 3H40M37 8H40', 1.1), '</g>',
  // What is left of the snap
  cutLine('M178 84C186 82 190 86 197 84M212 86C220 90 226 86 236 90', 3.4),
  // The hat, going up
  '<g transform="translate(244 30) rotate(16)">', cut('M-31 13L-34 -13L-20 -1L-15 -20L-4 -4L4 -23L10 -4L22 -18L22 1L35 -9L30 15C12 21 -14 20 -31 13z'), flat('M-28.6 11L-31 -7L-18.6 3.4L-14 -13.6L-4 1.6L3.4 -16.4L8.6 1L19.4 -11.6L19.6 5.6L31.4 -4L27.8 13C11 18 -13 17 -28.6 11z', 236, 'class="paper"'), cutLine('M-26 7C-12 12 10 13 26 9M-18.6 3.4V9M-4 1.6V12M8.6 1V12M19.6 5.6V11', 1), '</g>',
  // The comb, which is very small
  '<g transform="translate(150 26) rotate(-24)">', cut('M-14 -5H14V0H-14zM-14 0H-12V7H-14zM-10.4 0H-9V7H-10.4zM-7.4 0H-6V7H-7.4zM-4.4 0H-3V7H-4.4zM-1.4 0H0V7H-1.4zM1.6 0H3V7H1.6zM4.6 0H6V7H4.6zM7.6 0H9V7H7.6zM12 0H14V7H12z'), bare('M-12 -3.4H12V-1.8H-12z'), '</g>',
  // The joke
  dim(166, 206, 122, 12, 0.8),
  cut('M172 104C190 108 198 124 188 138C180 149 158 148 150 158L166 164C176 154 200 154 208 138C218 118 202 96 178 92z'), bare('M175 101.6C193 106 201.4 124 190.6 139.6C182 151 162 150 154.4 158.6L165 161.6C176 152 197 151 205.4 136.6C214 118 200 99 179 94.8z'), cutLine('M196 112C202 122 200 132 192 140', 1),
  '<g transform="rotate(-3 162 184)">', cut('M50 160H274V208H50z'), flat('M52.4 162.4H271.6V205.6H52.4z', 255, 'class="paper"'), bare('M52.4 162.4H271.6V205.6H52.4z'),
  ink(89.6, 181, 18, 'Derek, please'), ink(73, 199, 18, 'ring your mother.'), ink(253.6, 171, 7, '217'), '</g>',
  // Walnuts, which nobody has opened either
  ...[[24, 196], [38, 206]].map(([x, y]) => dim(x + 3, y + 8, 14, 4, 0.8) + cut(`M${x - 11} ${y}C${x - 11} ${y - 12} ${x + 11} ${y - 12} ${x + 11} ${y}C${x + 11} ${y + 11} ${x - 11} ${y + 11} ${x - 11} ${y}z`) + flat(`M${x - 9} ${y}C${x - 9} ${y - 9.6} ${x + 9} ${y - 9.6} ${x + 9} ${y}C${x + 9} ${y + 8.8} ${x - 9} ${y + 8.8} ${x - 9} ${y}z`, 170, 'class="wood"') + cutLine(`M${x - 9} ${y}C${x - 4} ${y + 3} ${x + 4} ${y - 3} ${x + 9} ${y}M${x - 5} ${y - 4}C${x - 2} ${y - 6} ${x} ${y - 3} ${x + 3} ${y - 5}M${x - 4} ${y + 5}C${x - 1} ${y + 3} ${x + 2} ${y + 6} ${x + 5} ${y + 4}`, 1.1) + bare(nib(x - 6, y - 4, x - 4, y - 7, x, y - 7, 1.4))),
].join('');

const crackerGrains = grainsFor({
  metal: [round], hair: [crepe], cloth: [(x, y) => y * 1.03 + 1.6 * Math.sin(x / 26)], paper: [(x, y) => x * 0.8 + y * 0.6], wood: [(x, y) => Math.hypot(x - 30, y - 190) * 1.05],
});

export const COVERS: Record<string, Cover> = {
  'paperquip-groan-2030': { art: cracker, piece: [92, 66, 84, 50, -7], grains: crackerGrains },
};
