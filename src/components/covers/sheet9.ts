import type { Run } from '../../engine/engrave';
import { dim, flat, glow, ground, numerals, type Cover } from '../artKit';
import { bare, cut, cutLine, nib, SOFT, wash } from '../portraitArt';
import { furry, grainsFor } from './kit';

/** A rocking horse in a shop window. Somebody has given it a very good eye. */
const head = 'M182 30C160 34 143 50 130 72C117 95 98 117 72 135C54 147 38 158 35 175C33 190 42 199 55 200C63 201 70 198 77 195C81 203 95 204 102 195C113 184 128 183 146 184C166 185 183 176 193 160C198 186 194 214 182 250C240 260 300 260 350 250C346 176 312 92 244 46C224 33 202 26 182 30z';
const ear = 'M181 40C176 24 180 8 194 -6C206 8 210 26 204 42C197 48 187 47 181 40z';
const farEar = 'M206 38C206 22 214 8 228 2C234 14 233 30 225 42C219 46 211 44 206 38z';
const mane = 'M196 26C212 18 236 26 262 46C312 84 346 150 354 240C330 214 314 226 296 200C304 178 280 184 274 158C280 138 256 146 250 122C256 104 234 110 230 88C234 72 214 74 208 58C202 48 192 40 196 26z';
const forelock = 'M208 24C192 12 170 16 156 30C146 40 136 48 122 50C132 57 144 56 152 52C146 60 140 64 132 67C150 70 164 62 170 53C170 60 167 66 162 71C180 66 190 54 193 44C202 40 209 34 208 24z';
const maneRun: Run = (x, y) => Math.hypot(x - 90, (y - 250) * 1.06) * 0.92 + 1.8 * Math.sin((x + y) / 13);
const forelockRun: Run = (x, y) => (x * 0.62 + y * 0.78) * 0.2 + (x - y) * 0.72 + 1.3 * Math.sin((x + y) / 9);

/** The eye: its middle, and its two lids */
const [eyeX, eyeY] = [154, 96];
const lids = 'M122 103C130 82 146 72 162 74C176 76 184 86 188 97C178 110 164 117 150 116C138 115 128 110 122 103z';
const disc = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0z`;
const spokes = Array.from({ length: 40 }, (_, i) => {
  const [sin, cos] = [Math.sin((i * Math.PI) / 20), Math.cos((i * Math.PI) / 20)];
  const far = 15 - (i % 3);
  return nib(eyeX + 9 * cos, eyeY + 9 * sin, eyeX + 12 * cos, eyeY + 12 * sin, eyeX + far * cos, eyeY + far * sin, 0.8);
}).join('');
const lashes = [[127, 92, -9, -7], [134, 84, -8, -10], [142, 78, -5, -12], [151, 74, -2, -13], [161, 73, 2, -13], [170, 76, 6, -11], [178, 82, 9, -8]]
  .map(([x, y, dx, dy]) => nib(x, y, x + dx * 0.4, y + dy * 0.7, x + dx, y + dy, 2)).join('');
const stud = (x: number, y: number, r = 3.4) => cut(disc(x, y, r)) + bare(disc(x - 0.4, y - 0.5, r - 1.4));
const dapple = ([x, y, r]: readonly [number, number, number]) => disc(x, y, r);

const horse = () => [
  SOFT, ground(62), glow(120, 60, 170, 120, 0.42), dim(20, 226, 120, 60, 0.7), dim(300, 20, 90, 90, 0.4),
  // The bars of the window, and the street lamp on the other side of it
  flat('M20 -60H27V400H20zM-400 40H400V46H-400z', 24), bare('M26 -60H27V400H26zM-400 40H400V41H-400z', 0.8),
  cutLine(farEar, 2.2), flat(farEar, 120, 'class="stone"'), wash('soft2', [['M214 40C214 26 220 14 228 8C232 20 230 32 224 42z', 0.6]]),
  // The head and the neck
  cutLine(head, 2.8), flat(head, 206, 'class="stone"'),
  '<clipPath id="horseHead"><path d="', head, '"/></clipPath><g clip-path="url(#horseHead)">',
  wash('soft5', [
    // Under the jaw, down the throat, and behind the cheek
    ['M96 206C120 188 150 192 174 184C190 178 198 164 200 146L214 156C214 196 204 224 194 260H150V210z', 0.62],
    ['M150 184C176 176 188 150 184 118C196 140 196 168 176 186z', 0.36],
    ['M70 200C86 176 110 164 132 158C116 176 104 190 100 206z', 0.32],
    ['M112 108C104 128 86 142 66 154C82 150 104 140 118 118z', 0.24],
    ['M118 100C124 118 148 124 176 114C164 130 132 130 118 112z', 0.5],
  ], [['M172 36C150 46 138 64 128 84C116 104 100 120 78 136L86 142C108 128 126 108 138 86C148 66 160 50 178 44z', 0.8], ['M150 128C166 126 178 134 178 150C172 166 156 172 144 166C136 152 138 134 150 128z', 0.42]]),
  // Dapples, which somebody put on with a sponge
  wash('soft2', [], [[([[232, 132, 11], [256, 172, 13], [226, 178, 9], [218, 214, 12], [252, 214, 10], [208, 104, 8], [112, 150, 7], [128, 166, 6], [164, 146, 9], [146, 158, 6], [104, 132, 5]] as const).map(dapple).join(''), 0.62]]),
  '</g>',
  // The nostril and the mouth, both of them painted
  cut('M48 166C44 160 50 152 60 153C68 155 68 163 62 168C56 172 51 171 48 166z'), bare('M51 163C50 158 55 155 60 156.4C56 157.4 53 159.6 51 163z'),
  cut('M37 184C50 178 66 180 84 190C94 192 101 189 106 184C104 194 94 200 82 196.4C66 190 50 188 38 189.6z'),
  bare('M46 183.6L52 183.4L51.6 187.4L46 187.6zM53.6 183.6L60 184.8L59 188.4L53.2 187.6zM61.4 185.2L67.6 187.4L66.2 190.6L60.6 188.8zM69 188L75 190.8L73 193.6L67.8 191.2z'),
  cutLine('M42 176C44 172 47 172 49 174M66 150C70 152 72 158 70 164', 1.2),
  // An ear that hears the shop bell
  cutLine(ear, 2.4), flat(ear, 214, 'class="stone"'), wash('soft2', [['M190 42C186 28 189 14 195 4C201 16 203 30 199 42z', 0.72]]),
  // The bridle
  ...['M126 78C136 104 152 142 190 162L186 170C146 150 128 110 118 90z', 'M84 128C96 144 104 164 104 188L95 194C95 168 88 150 76 136z'].map((d) => cutLine(d, 1.8) + flat(d, 84, 'class="metal"')),
  bare(nib(125, 82, 144, 128, 187, 163, 1) + nib(83, 131, 100, 156, 102, 187, 1)),
  stud(134, 113), stud(148, 135), stud(166, 152), stud(94, 153), stud(99.4, 172),
  cutLine(disc(188, 165, 8.4), 2), flat(disc(188, 165, 8.4), 226, 'class="paper"'), cutLine(disc(188, 165, 4.6), 1), cut(disc(188, 165, 1.8)),
  // The eye. It belongs to somebody
  cutLine(lids, 6), bare(lids), '<clipPath id="horseLids"><path d="', lids, '"/></clipPath><g clip-path="url(#horseLids)">',
  wash('soft2', [['M118 104C126 80 146 70 164 72C180 74 190 88 192 100L186 98C176 82 160 79 146 83C136 86 128 94 124 106z', 0.6]]),
  cut(disc(eyeX, eyeY, 17)), bare(disc(eyeX, eyeY, 15.6)), flat(disc(eyeX, eyeY, 15.6), 172, 'class="wood"'), cut(spokes),
  // A crumb, at seven o’clock
  cut('M144.6 104.4C146 101.4 149.6 102 150.4 104.6C151 107.6 148 110 145.6 108.8C144 107.8 143.8 106 144.6 104.4z'),
  cut(disc(eyeX, eyeY, 8.6)),
  // Whoever is looking in at the window, in his cap
  bare(`M${eyeX - 5} ${eyeY + 7}C${eyeX - 5} ${eyeY + 2.6} ${eyeX - 2} ${eyeY + 2.4} ${eyeX - 1.6} ${eyeY + 1.2}C${eyeX - 3} ${eyeY - 0.6} ${eyeX - 2.6} ${eyeY - 2} ${eyeX - 2.4} ${eyeY - 2.4}L${eyeX - 4.4} ${eyeY - 2.6}C${eyeX - 3} ${eyeY - 5.8} ${eyeX + 2.6} ${eyeY - 5.6} ${eyeX + 2.6} ${eyeY - 2.4}C${eyeX + 3} ${eyeY - 0.4} ${eyeX + 2} ${eyeY + 0.6} ${eyeX + 1.6} ${eyeY + 1.2}C${eyeX + 2} ${eyeY + 2.4} ${eyeX + 5} ${eyeY + 2.6} ${eyeX + 5} ${eyeY + 7}z`),
  bare(disc(eyeX - 8, eyeY - 8, 3.2)), '</g>',
  cut(lashes), cutLine('M130 74C142 62 162 60 178 70', 1.5), cutLine('M130 118C146 126 164 125 178 116', 1.1), bare(disc(125.6, 103, 1.2)),
  // The mane is real hair, and has been brushed
  cutLine(mane, 1.6), furry('horseMane', 'hair', mane, 78, maneRun, 1.8, wash('soft5', [['M300 90C330 140 350 190 354 250H300C320 200 316 140 290 96z', 0.5]], [['M206 30C236 34 276 70 300 112L286 116C262 80 232 52 204 42z', 0.42]])),
  cutLine(forelock, 1.6), furry('horseForelock', 'beard', forelock, 84, forelockRun, 1.6, wash('soft2', [['M150 66C174 58 194 46 208 28V46L170 78H136z', 0.4]], [['M196 20C178 18 160 32 150 50L156 52C166 38 180 26 198 26z', 0.5]])),
  cut(nib(204, 26, 176, 24, 148, 47, 1.3) + nib(203, 32, 184, 36, 162, 60, 1.4) + nib(192, 22, 164, 22, 136, 46, 1.1)),
  // Who it is
  '<g transform="translate(238 198) rotate(9)">', wash('soft2', [['M-34 -14H40V28H-34z', 0.6]]), cut('M-36 -17H36V19H-36z'), flat('M-34.6 -15.6H34.6V17.6H-34.6z', 246, 'class="paper"'), cutLine('M-31.6 -12.6H31.6V14.6H-31.6z', 0.8),
  numerals(0, 6.6, 15, 'No. 212', 0).replace('rgb(0,0,0)', '#00f'), stud(-28, -9, 1.8), stud(28, -9, 1.8), stud(-28, 11, 1.8), stud(28, 11, 1.8), '</g>',
].join('');

const horseGrains = grainsFor({
  // Round the carved wood, across the length of the head and then up the neck
  stone: [(x, y) => Math.hypot(x - 20, (y + 60) * 0.8) * 0.96 + 2 * Math.sin((x - y) / 44), (x, y) => (x - y) * 0.7 + 0.002 * (x + y - 260) ** 2],
  hair: [maneRun], beard: [forelockRun],
  metal: [(x, y) => (x - y) * 0.72],
  // Out from the middle of the eye
  wood: [(x, y) => Math.atan2(y - eyeY, x - eyeX) * 14],
  paper: [(_, y) => y * 0.92],
});

export const COVERS: Record<string, Cover> = {
  'glimhurst-peeper-2029': { art: horse, piece: [196, 92, 88, 40, -3], grains: horseGrains },
};
