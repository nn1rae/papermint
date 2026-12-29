import type { Run } from '../../engine/engrave';
import { dim, flat, glow, ground, numerals, type Cover } from '../artKit';
import { bare, cut, cutLine, nib, SOFT, wash } from '../portraitArt';
import { furry, grainsFor, mirror } from './kit';

/** Everything in the head is drawn on the right and mirrored about this line. */
const MID = 118;
const both = (d: string) => d + mirror(d, MID);
const disc = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0z`;

const skull = 'M118 24C142 22 164 32 176 52C186 68 188 86 184 104C190 120 184 140 170 154C156 168 138 176 118 176C98 176 80 168 66 154C52 140 46 120 52 104C48 86 50 68 60 52C72 32 94 22 118 24z';
const ear = 'M158 50C156 32 166 14 184 12C202 12 212 28 208 46C206 62 194 74 180 74C170 72 160 62 158 50z';
const innerEar = 'M167 50C166 36 173 25 184 24C195 24 200 34 198 46C196 56 188 63 180 63C173 61 168 57 167 50z';
const body = 'M118 146C146 146 170 152 188 166C212 184 226 214 232 250C234 266 236 280 236 292C160 292 76 292 0 292C0 280 2 266 4 250C10 214 24 184 48 166C66 152 90 146 118 146z';
const arm = 'M176 236C180 206 194 184 214 166C222 158 232 150 242 148C256 148 266 158 266 172C264 194 250 218 238 246C234 262 232 276 230 290C210 290 190 290 172 290C172 272 173 252 176 236z';
const muzzle = 'M118 92C134 91 148 100 152 116C156 134 148 152 134 158C124 162 112 162 102 158C88 152 80 134 84 116C88 100 102 91 118 92z';
const paddle = disc(246, 60, 40);

/** Away from the nose on all sides, in tufts */
const headFur: Run = (x, y) => Math.atan2(x - MID, 124 - y) * 54 + 1.5 * Math.sin(Math.hypot(x - MID, y - 124) / 7 + x / 26);
const coat: Run = (x, y) => Math.atan2(x - MID, y - 40) * 118 + 1.9 * Math.sin(y / 9 + Math.abs(x - MID) / 15);
const chin: Run = (x, y) => Math.atan2(x - MID, 100 - y) * 34 + 0.8 * Math.sin(Math.hypot(x - MID, y - 100) / 4);
const armFur: Run = (x, y) => (x * 0.86 + y * 0.5) * 0.95 + 1.6 * Math.sin((y - x) / 9);

const claw = (x: number, y: number, turn: number) => `<g transform="translate(${x} ${y}) rotate(${turn})">${cut('M-4.4 -1C-4.6 -8 -1 -13 4 -15C4.6 -9 5 -4 4.4 1z')}${bare('M-2.6 -2C-2.6 -7 -0.4 -10.4 2.6 -12.4C2.8 -8 2.8 -5 2.4 -2z')}</g>`;
/** A glass eye, which has seen a good many sales */
const eye = (x: number) => [
  cut(disc(x, 88, 10.4)), flat(disc(x, 88, 8.6), 96, 'class="metal"'), cut(disc(x, 88.6, 5.4)), bare(disc(x - 3, 84.4, 2.5)),
  bare(nib(x - 4.6, 92.6, x, 95.6, x + 4.8, 92.2, 1.3)), cut(nib(x - 13, 86, x, 71, x + 13, 85, 3)),
].join('');
const patch = both('M136 70C146 64 160 66 168 76C172 88 168 100 158 104C148 104 136 98 132 88C131 80 132 74 136 70z');

/** A stuffed bear at a sale. He has the paddle up, and the price has stopped moving. */
const bear = () => [
  SOFT, ground(60), glow(110, 70, 190, 140, 0.4), dim(20, 226, 150, 70, 0.6), dim(300, 190, 110, 120, 0.6),
  // Himself
  furry('bearBody', 'beard', body, 92, coat, 1.3, wash('soft5', [
    ['M60 160C80 192 156 192 176 160L190 200C160 226 76 226 46 200z', 0.8], ['M196 172C222 196 234 240 236 292H190C202 250 204 206 196 172z', 0.5]],
    [['M14 236C20 206 36 184 58 172C52 196 34 214 28 246z', 0.42]])),
  ...[ear, mirror(ear, MID)].map((d, i) => furry(`bearEar${i}`, 'hair', d, i ? 122 : 104, headFur, 1.4)),
  wash('soft2', [[both(innerEar), 0.72]]), cut(both(nib(172, 58, 176, 44, 184, 32, 1.2) + nib(178, 60, 184, 48, 190, 36, 1.2) + nib(184, 60, 190, 52, 194, 42, 1))),
  furry('bearHead', 'hair', skull, 128, headFur, 1.4, wash('soft5', [
    ['M168 40C196 76 196 140 150 176H214V40z', 0.55], ['M66 146C88 176 148 176 170 146V184H66z', 0.55], [both('M126 60C132 74 132 88 128 100L118 96V60z'), 0.24]],
    [['M68 64C74 42 94 30 114 30C104 44 88 54 80 74z', 0.5], ['M56 118C56 106 62 100 70 100C74 114 72 130 68 140z', 0.36]]) +
    wash('soft2', [[patch, 0.42]], [[both('M136 72C144 64 158 64 166 72C156 70 146 70 138 76z'), 0.42]])),
  // The muzzle, the nose and the start of a smile
  wash('soft2', [[muzzle, 0.5]]), furry('bearMuzzle', 'moustache', muzzle, 226, chin, 2.4, wash('soft2', [
    ['M134 100C152 112 152 146 130 160H156V100z', 0.36], ['M96 148C108 154 128 154 140 148V164H96z', 0.4]])),
  cut('M118 100C130 98 142 101 142 108C142 117 130 126 118 127C106 126 94 117 94 108C94 101 106 98 118 100z'),
  bare('M101 107C103 103 111 102 117 103.4C113 106 106 108 101 110z'), bare(both(nib(124, 118, 129, 119, 132, 114, 1.6))),
  cutLine('M118 127V139', 2.2), cutLine(both('M118 139C122 148 134 149 141 142'), 2.4),
  cut(both([[136, 128], [143, 125], [139, 134], [146, 132]].map(([x, y]) => disc(x, y, 1)).join(''))),
  eye(92), eye(144),
  // A seam that has come undone, and what he is made of
  cutLine('M44 196C54 214 58 236 56 262', 1.8), cut(Array.from({ length: 6 }, (_, i) => nib(42 + i * 2.6, 204 + i * 10, 49 + i * 2, 202 + i * 10, 57 + i * 0.8, 206 + i * 10, 1.6)).join('')),
  ...['M50 214C40 208 32 206 22 208', 'M52 218C42 218 34 220 26 226', 'M51 216C44 210 38 202 36 194'].map((d) => cutLine(d, 3.4) + `<path d="${d}" fill="none" stroke="#f00" stroke-width="1.6" stroke-linecap="round"/>`),
  // The label from 1921
  cutLine('M78 164C88 184 100 194 116 199M158 164C148 184 134 194 116 199', 3), '<path d="M78 164C88 184 100 194 116 199M158 164C148 184 134 194 116 199" fill="none" stroke="#f00" stroke-width="1.3"/>',
  '<g transform="translate(116 209) rotate(-4)">', wash('soft2', [['M-38 -9H46V30H-38z', 0.7]]), cut('M-30 -14H30L41 -3V24H-41V-3z'), flat('M-29.4 -12.6H29.4L39.6 -2.4V22.6H-39.6V-2.4z', 246, 'class="paper"'), cut(disc(0, -7.4, 2.4)),
  numerals(0, 14.6, 17, 'LOT 61', 0).replace('rgb(0,0,0)', '#00f'), '</g>',
  // The paddle
  wash('soft5', [[disc(252, 68, 42), 0.6]]), cut('M239 96H253V176H239z'), flat('M241 96H251V176H241z', 172, 'class="wood"'),
  cut(paddle), flat(disc(246, 60, 38), 248, 'class="paper"'), cutLine(disc(246, 60, 33.4), 1.1), numerals(246, 81, 60, '9', 0).replace('rgb(0,0,0)', '#00f'),
  // The arm that holds it. He has not had to put it down since September
  furry('bearArm', 'cloth', arm, 112, armFur, 1.5, wash('soft5', [['M250 170C240 200 224 236 220 292H244V170z', 0.6], ['M172 292C172 250 176 226 188 204L178 204L160 292z', 0.6]], [['M206 180C216 168 228 158 240 154C232 172 214 192 200 214z', 0.42]])),
  claw(229, 158, -26), claw(239, 153, -10), claw(250, 153, 8), claw(260, 159, 24),
  // A moth, which has taken an interest
  '<g transform="translate(66 28) rotate(-24)">', cut('M0 -1C5 -9 14 -10 17 -5C17 1 9 5 1 3C9 6 10 11 6 13C2 13 0 8 0 5C0 8 -2 13 -6 13C-10 11 -9 6 -1 3C-9 5 -17 1 -17 -5C-14 -10 -5 -9 0 -1z'),
  bare('M2.6 -0.6C6 -6 12 -7.6 14.6 -4.4C14 -0.6 8 2 3.4 1.4zM-2.6 -0.6C-6 -6 -12 -7.6 -14.6 -4.4C-14 -0.6 -8 2 -3.4 1.4z'), cut(disc(9, -3, 1.5) + disc(-9, -3, 1.5)), cutLine('M-0.6 -3C-2 -7 -4 -9 -6 -10M0.6 -3C2 -7 4 -9 6 -10', 0.9), '</g>',
].join('');

const bearGrains = grainsFor({
  hair: [headFur], beard: [coat], moustache: [chin], cloth: [armFur],
  metal: [(x, y) => Math.hypot(x - (x < MID ? 92 : 144), y - 88) * 1.1],
  wood: [(x) => x * 1.1],
  paper: [(_, y) => y * 0.92],
});

export const COVERS: Record<string, Cover> = {
  'wragthorpe-thrice-2029': { art: bear, piece: [58, 66, 122, 38, -3], grains: bearGrains },
};
