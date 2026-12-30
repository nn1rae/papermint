import { dim, flat, glow, ground, letters, type Cover } from '../artKit';
import { bare, cut, cutLine, SOFT, wash } from '../portraitArt';
import { grainsFor } from './kit';

const ink = (x: number, y: number, size: number, text: string) => letters(x, y, size, text).replace('rgb(0,0,0)', '#00f');

/** Cut to 27 round and 25 down */
const legs = 'M97 52H187L198 128L149 132L142 84L135 132L86 128z';
const cloth = 'M99.4 54.4H184.8L195.2 126L151 129.4L143.6 78H140.4L133 129.4L88.8 126z';

/** One of the Bishop’s own shoes, with a buckle */
const shoe = (x: number) =>
  `<g transform="translate(${x} 0)">${dim(4, 212, 34, 6, 0.9)}${cut('M-20 184C-20 178 -6 176 2 180C8 188 22 190 30 197C35 202 35 208 33 211H-20C-23 202 -22 192 -20 184z')}${flat('M-17.6 185C-16 181 -6 179.4 0.6 182.4C7 190 20 192 28 198.6C31.4 201.6 32 204.4 31.4 206H-18.6C-20 199 -19 191 -17.6 185z', 74, 'class="metal"')}${wash('soft1', [], [['M8 191C15 193 22 195.4 26 199L22 200C16 197 11 195 6 194z', 0.8]])}${bare('M-19 207.4H32V208.8H-19z')}${cut('M-6 184H11V199H-6z')}${bare('M-4 186H9V197H-4z')}${cut('M-1 189H6V194H-1z')}</g>`;

/** The marks on a tape, one for each inch */
const inches = Array.from({ length: 12 }, (_, i) => `M${i % 2 ? 50 : 46.6} ${64 + i * 11}H56`).join('');

/** What the Bishop unwrapped, with his shoes where his feet would be */
const trousers = () => [
  SOFT, ground(102), glow(140, 80, 130, 100, 0.8), dim(0, 0, 90, 80, 0.55), dim(300, 226, 110, 80, 0.5),
  // The floor
  cut('M-10 192H310V194.4H-10z'), flat('M-10 194.4H310V240H-10z', 150, 'class="wood"'), cutLine('M-10 207H310M-10 221H310M70 194V207M206 194V207M128 207V221M262 207V221', 1),
  // The hook, and the hanger
  dim(146, 40, 66, 10, 0.5),
  cutLine('M142 30V18C142 10 153 9 153 17C153 21 150 22 148 22', 3.6),
  cut('M142 27L202 46C206 48 205 54 200 54H84C79 54 78 48 82 46z'), flat('M142 30L200 48.4C202 49.4 201.4 51.6 199.4 51.6H84.6C82.6 51.6 82 49.4 84 48.4z', 176, 'class="wood"'), cut('M142 36L172 46H112z'), flat('M142 38.6L165 46H119z', 112),
  // The trousers
  dim(150, 96, 62, 46, 0.8), cut(legs), flat(cloth, 84, 'class="cloth"'),
  wash('soft2', [['M176 62L198 128H178L160 70z', 0.6], ['M128 84L133 130H120z', 0.6], ['M143 74L152 130L160 128L150 74z', 0.4]], [['M108 66L101 126L108 127L116 66z', 0.62], ['M164 68L172 126L178 126L170 68z', 0.42]]),
  cutLine('M112 64L105 127M168 64L176 127', 1.3), cutLine('M142 66V80', 1.6), cutLine('M90 121L133.6 125M150.4 125L194.6 121', 1),
  // The waistband, with a label in it
  cut('M95 50H189V65H95z'), flat('M97.4 52.4H186.6V62.6H97.4z', 128, 'class="hair"'), cut('M104 48H109V67H104zM174 48H179V67H174z'), bare('M105.4 50H107.6V65H105.4zM175.4 50H177.6V65H175.4z'),
  cut('M130 50.6H154V64.4H130z'), bare('M131.6 52.2H152.4V62.8H131.6z'), ink(136, 61.4, 10, '25'),
  // The tape, which goes all the way down
  cut('M43 40H59V196C59 204 72 206 74 198L77 199C76 212 43 212 43 196z'), flat('M45.4 42.4H56.6V196C57 206 72 208 74.6 200C72 211 45.4 210 45.4 196z', 244, 'class="paper"'), bare('M45.4 42.4H56.6V194H45.4z', 0.8), cut('M43 38H59V46H43z'), bare('M45.4 40H56.6V43.6H45.4z'), cutLine(inches, 1),
  ink(46.4, 84, 6.4, '2'), ink(46.4, 106, 6.4, '4'), ink(46.4, 128, 6.4, '6'), ink(46.4, 150, 6.4, '8'),
  // Where the rest of the Bishop goes
  shoe(112), shoe(172),
  // His crozier
  dim(262, 210, 26, 6, 0.8),
  cut('M247 74H255V212H247z'), flat('M249 76H253V210H249z', 196, 'class="metal"'),
  cutLine('M251 78V46C251 14 289 14 289 42C289 62 264 62 264 45C264 34 279 34 278 44', 9.4),
  '<g class="metal"><path d="M251 78V46C251 14 289 14 289 42C289 62 264 62 264 45C264 34 279 34 278 44" fill="none" stroke="rgb(206,206,206)" stroke-width="5.4" stroke-linecap="round"/></g>',
  cutLine('M247.6 60H254.4M247.6 52H254.6M249 43L255.4 45M253 33L258.6 38M261 25L264 31.6M272 22L271 29M283 27L278.6 32M289.6 37L283 38', 1),
  cut('M243 74H259V82H243zM244 96H258V102H244z'), bare('M245 76H257V80H245zM246 97.6H256V100.4H246z'),
  // The slip, on a pin
  '<g transform="translate(35 34) rotate(5 214 112)">', dim(218, 134, 42, 18, 0.7), cut('M178 96H250V134H178z'), flat('M180.2 98.2H247.8V131.8H180.2z', 254, 'class="paper"'), bare('M180.2 98.2H247.8V131.8H180.2z'),
  ink(204.6, 108.6, 9, 'No. 5'), cut('M184 111.4H244V112.4H184z'), ink(187, 120.4, 7.4, 'THE BISHOP'), ink(187, 129, 7.4, 'OF WRANGBY'), cut('M214 92.6a3.6 3.6 0 1 0 .1 0z'), bare('M212.6 94.4a1.4 1.4 0 1 0 .1 0z'), '</g>',
].join('');

const trousersGrains = grainsFor({
  cloth: [(x, y) => (x - 142) * (1 - (y - 60) * 0.0012) * 1.04 + (y - 60) * 0.02, (x, y) => x * 0.6 + y * 0.8],
  hair: [(_, y) => y * 1.1], wood: [(x, y) => y * 1.04 + 1.8 * Math.sin(x / 30)], metal: [(x, y) => x * 0.62 + y * 0.78], paper: [(x, y) => x * 0.8 + y * 0.6],
});

export const COVERS: Record<string, Cover> = {
  'rulebeck-turnup-2031': { art: trousers, piece: [145, 171, 63, 43, -4], grains: trousersGrains },
};
