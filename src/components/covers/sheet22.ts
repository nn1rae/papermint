import type { Run } from '../../engine/engrave';
import type { Look } from '../../engine/types';
import { dim, flat, glow, ground, letters, type Cover } from '../artKit';
import { bare, cut, cutLine, grainsOf, nib, portraitArt, SOFT, wash } from '../portraitArt';
import { grainsFor } from './kit';

const VICAR: Look = { skin: 2, hair: 'side', tone: 'white', top: 'jumper', colour: 'black', face: 'round', specs: 'round', lines: true };
/** Where he sits in the picture: left, top and size */
const SEAT = [8, -26, 1.24] as const;
const oval = (x: number, y: number, rx: number, ry: number) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0z`;

const box = 'M206 196V104C206 74 224 58 249 58C274 58 292 74 292 104V196z';
const inner = 'M209 193V104C209 76 226 61 249 61C272 61 289 76 289 104V193z';
/** The light from the lamp that has come on */
const rays = Array.from({ length: 16 }, (_, i) => {
  const turn = (i / 16) * Math.PI * 2 + 0.1;
  const [from, to] = [14, i % 2 ? 21 : 27];
  return nib(268 + from * Math.cos(turn), 91 + from * Math.sin(turn), 268 + 18 * Math.cos(turn), 91 + 18 * Math.sin(turn), 268 + to * Math.cos(turn), 91 + to * Math.sin(turn), 2.2);
}).join('');

/** He has only told them how much is in the roof fund. */
const vicar = () => [
  SOFT, ground(92), glow(120, 80, 130, 110, 0.6), dim(300, 0, 110, 90, 0.5),
  // The pike, and what it says that it weighs
  cut('M8 22H64V52H8z'), flat('M10 24H62V50H10z', 236, 'class="paper"'), bare('M10 24H62V50H10z', 0.7), cutLine('M12 26H60V48H12z', 0.8),
  cut('M26 36C32 31 41 31 46 36L52 32V41L46 37C41 42 32 42 26 36z'), bare(oval(31, 35.4, 1, 1)), cutLine('M18 45C19 41 18 39 20 37M55 46C54 43 56 41 55 39', 0.8),
  cut('M18 54H54V65H18z'), bare('M19.2 55.2H52.8V63.8H19.2z'), letters(22.4, 62.6, 8, '41 LB').replace('rgb(0,0,0)', '#00f'),
  `<g transform="translate(${SEAT[0]} ${SEAT[1]}) scale(${SEAT[2]})">`,
  portraitArt(VICAR, { glance: 3.2, id: 'vicar', over: [
    // The collar
    cut('M74 150C82 166 122 166 129 149L133 163C124 183 82 184 71 165z'), bare('M75.6 153.6C84 168.6 121 168.4 128.2 152.6L130.6 162C122 179 84 180 73.6 164z'),
    wash('soft2', [['M112 164C122 161 127 156 128 152L131 162C126 171 118 175 110 176z', 0.4]]),
  ].join('') }), '</g>',
  // The table
  cut('M-10 198H310V240H-10z'), flat('M-10 201H310V240H-10z', 226, 'class="stone"'),
  wash('soft5', [['M190 200H310V216H190z', 0.5], ['M6 210H112V224H6z', 0.4]]),
  // The soup
  '<g transform="translate(-14 7)">', cut('M26 190C26 183 126 183 126 190C126 208 104 217 76 217C48 217 26 208 26 190z'), flat('M28.6 191.4C34 206 54 214.6 76 214.6C98 214.6 118 206 123.4 191.4C112 196 40 196 28.6 191.4z', 238, 'class="metal"'),
  flat('M30 190C30 185.6 122 185.6 122 190C122 194.4 30 194.4 30 190z', 60, 'class="hair"'), cutLine('M33 200C50 209.6 102 209.6 119 200', 1),
  cut('M55 188L26 152C22 146 29 141 34 146L62 186z'), bare('M57.4 186.6L28.6 150.4C26.6 147 30 145 32.4 147.8L60 185z'),
  cutLine('M78 178C72 170 84 164 78 155M96 177C91 170 102 164 96 156', 1.6), '</g>',
  // The box
  '<g transform="translate(6 6)">', dim(250, 197, 56, 7, 1), cut(box), flat(inner, 128, 'class="wood"'),
  wash('soft2', [['M276 72C292 88 289 120 289 193H278V96z', 0.6]], [['M214 190V104C214 84 224 70 238 66C226 80 221 92 221 108V190z', 0.4]]),
  cut('M221 121H277V174H221z'), flat('M223.6 123.6H274.4V171.4H223.6z', 214, 'class="cloth"'),
  cut([230, 238.6, 247.2, 255.8, 264.4].map((x) => `M${x} 121H${x + 3.6}V174H${x}z`).join('')), bare([231, 239.6, 248.2, 256.8, 265.4].map((x) => `M${x} 123H${x + 0.9}V172H${x}z`).join('')),
  cut(oval(232, 182.5, 4.6, 4.6) + oval(266, 182.5, 4.6, 4.6)), bare(nib(229.6, 180, 232, 178.4, 234.4, 180, 1) + nib(263.6, 180, 266, 178.4, 268.4, 180, 1)),
  // One lamp is out
  cut(oval(231, 91, 11, 11)), flat(oval(231, 91, 8.2, 8.2), 70, 'class="hair"'), bare(nib(225.6, 88, 228, 84, 233, 84, 2)),
  // And one is not
  glow(268, 91, 46, 40, 1), bare(rays), cut(oval(268, 91, 12, 12)), bare(oval(268, 91, 9.4, 9.4)), cutLine('M264 95L266 88L268 92L270 88L272 95', 1), '</g>',
].join('');

const [, skin, hair, , , cloth] = grainsOf(VICAR, false, SEAT);
const planks: Run = (x, y) => x * 0.94 + 2 * Math.sin(y / 17);
const vicarGrains = grainsFor({
  skin: skin!, hair: hair!, cloth: cloth!, wood: [planks, (x, y) => x * 0.4 + y * 0.9],
  stone: [(x, y) => y * 1.05 + 1.4 * Math.sin(x / 22)], metal: [(x, y) => Math.hypot(x - 62, (y - 157) * 1.05)], paper: [(x, y) => x * 0.8 + y * 0.6],
});

export const COVERS: Record<string, Cover> = {
  'ditchett-plainsay-2033': { art: vicar, piece: [98, 74, 74, 38, -4], grains: vicarGrains },
};
