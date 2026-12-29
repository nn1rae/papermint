import type { Run } from '../../engine/engrave';
import type { Look } from '../../engine/types';
import { dim, flat, glow, ground, stroke, type Cover } from '../artKit';
import { bare, cut, cutLine, grainsOf, nib, portraitArt, SOFT, wash } from '../portraitArt';
import { furry, grainsFor, mirror } from './kit';

const oval = (x: number, y: number, rx: number, ry: number) =>
  `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0z`;
/** The same shapes on both sides of a face that looks at us */
const both = (d: string) => d + mirror(d, 150);
const count = <T>(n: number, each: (i: number) => T) => Array.from({ length: n }, (_, i) => each(i));
/** Letters cut solid. A picture cannot use the fonts of the page. */
const roman = (x: number, y: number, size: number, text: string, extra = '') =>
  `<text x="${x}" y="${y}" font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="${size}" text-anchor="middle" fill="#00f" ${extra}>${text}</text>`;

/** An alderman in oils, with whiskers, ermine and a chain of office. His eyes have moved. */
const ALDERMAN: Look = { skin: 2, hair: 'bald', tone: 'white', top: 'suit', colour: 'red', lines: true };
/** Where the portrait of 200 by 222 hangs in the picture */
const HUNG = [44, -15, 1.02] as const;
const [nearChop, farChop] = [
  'M63 88C60 100 52 110 48 123C44 139 50 154 63 159C76 163 88 156 92 145C93 140 91 135 91 130C87 126 80 122 76 115C72 107 70 97 63 88z',
  'M136 88C140 100 147 109 150 122C153 138 147 152 135 157C125 160 118 154 116 144C116 139 118 134 119 130C123 126 128 121 130 114C133 106 133 97 136 88z',
];
const tache = 'M106 117C110 114 119 115 126 120C131 124 136 125 140 122C138 131 128 135 119 132C113 130 109 128 106 125C102 129 96 132 90 134C80 136 70 131 68 122C73 126 78 125 84 121C91 115 101 114 106 117z';
const ermine = 'M78 160C64 168 54 182 50 204C49 220 48 240 48 262C62 262 76 262 88 262C90 240 92 216 101 196C110 216 114 240 116 262C128 262 142 262 154 262C153 240 152 220 150 204C146 182 138 168 124 160C120 172 112 184 101 192C90 184 82 172 78 160z';
/** Down from the ear, and out over the cheek */
const chopHair: Run = (x, y) => Math.atan2(x - (x < 100 ? 78 : 122), y - 62) * 62 + 1.1 * Math.sin(y / 9 + x / 8);
/** Out from under the nose, down, and up again at the points. Above that, the brows: up and out from the nose. */
const tacheHair: Run = (x, y) => {
  const out = Math.abs(x - 106);
  return y < 100 ? y + 0.4 * out + 0.4 * Math.sin(x / 2) : (y - 11 * Math.exp(-(((out - 25) / 14) ** 2))) * 1.1 + 0.5 * Math.sin(x / 4);
};
const erminePelt: Run = (x, y) => x * 0.9 + 1.4 * Math.sin(y / 6 + x / 9);
/** The points of the chain, from shoulder to shoulder */
const links = count(15, (i) => {
  const u = i / 14;
  return [60 + 82 * u, 168 + 96 * u * (1 - u), 48 * (1 - 2 * u), i % 2] as const;
});
const damask = 'M0 -25C9 -17 10 -8 0 2C-10 -8 -9 -17 0 -25zM0 6C4 -2 14 -4 19 -12C21 -2 13 7 2 9V17C6 12 12 12 15 15C11 20 4 20 0 26C-4 20 -11 20 -15 15C-12 12 -6 12 -2 17V9C-13 7 -21 -2 -19 -12C-14 -4 -4 -2 0 6z';
const alderman = () => [
  SOFT, ground(78),
  // The wallpaper
  `<g class="paper">${count(63, (i) => flat(damask, 128, `transform="translate(${-123 + (i % 9) * 68 + (Math.floor(i / 9) % 2) * 34} ${-46 + Math.floor(i / 9) * 46})"`)).join('')}</g>`,
  glow(110, 60, 190, 130, 0.3), dim(300, 200, 170, 150, 0.8), dim(0, 230, 130, 110, 0.5),
  // The frame, and its shadow on the wall
  wash('soft5', [[oval(159, 123, 102, 111), 0.7]]),
  cut(oval(150, 113, 103, 111)), flat(oval(150, 113, 101.8, 109.8), 190, 'class="wood"'),
  `<path d="${oval(150, 113, 101.8, 109.8)}" fill="url(#ball)" opacity="0.6"/>`,
  stroke(oval(150, 113, 98.6, 106.6), 255, 2.6, 'opacity="0.7"'), stroke(oval(150, 113, 91.6, 100), 40, 10, 'opacity="0.7"'),
  cut(count(64, (i) => { const a = (i / 64) * Math.PI * 2; return oval(150 + 91.6 * Math.cos(a), 113 + 100 * Math.sin(a), 3.7, 3.7); }).join('')),
  bare(count(64, (i) => { const a = (i / 64) * Math.PI * 2; return oval(149.6 + 91.6 * Math.cos(a), 112.6 + 100 * Math.sin(a), 2.7, 2.7); }).join('')),
  cut(oval(150, 113, 86.4, 95.4)),
  `<clipPath id="canvas"><path d="${oval(150, 113, 84.4, 93.4)}"/></clipPath><g clip-path="url(#canvas)">`,
  flat('M40 0H260V230H40z', 70, 'class="stone"'), glow(116, 74, 74, 84, 0.5), dim(222, 130, 50, 100, 0.7),
  `<g transform="translate(${HUNG[0]} ${HUNG[1]}) scale(${HUNG[2]})">`,
  portraitArt(ALDERMAN, { glance: 3.2, over: [
    // The robe
    wash('soft5', [['M20 200C40 170 70 160 100 176C130 160 160 170 182 200V262H20z', 0.5]]),
    // The collar and the cravat
    `<g class="cloth">${flat('M94 168H110L113 178 107 187 117 216 102 222 88 216 98 187 91 178z', 226)}</g>`, wash('soft1', [[nib(98, 186, 95, 200, 93, 216, 2) + nib(105, 186, 108, 200, 113, 216, 2.6) + nib(103, 188, 102, 204, 103, 220, 1.4) + nib(97, 180, 102, 187, 108, 180, 2.4), 0.55]]),
    cutLine('M91 178L98 187H107L113 178', 1),
    ...['M77 148C82 160 92 168 101 172L92 185C83 178 76 168 74 152z', 'M127 148C122 160 112 168 103 172L112 185C121 178 128 168 130 152z'].map((d) => cutLine(d, 1.6) + bare(d)),
    furry('ermine', 'hair', ermine, 246, erminePelt, 1.6, wash('soft2', [['M76 156C84 172 92 184 101 190C110 184 120 172 128 156L138 166C124 186 112 198 101 202C90 198 76 184 66 168z', 0.5], ['M118 196C120 220 122 240 122 262H112C110 236 106 214 101 198z', 0.4]])),
    cut([[66, 184], [58, 206], [72, 208], [64, 230], [82, 190], [134, 184], [142, 206], [130, 210], [138, 230], [120, 190]].map(([x, y]) => nib(x, y, x + 1.6, y + 4, x + 1, y + 9, 2.4)).join('')),
    // The whiskers, with the moustache on top
    wash('soft5', [['M44 130C44 156 60 170 80 166C96 160 116 160 130 164C146 162 156 146 152 126L160 140 150 176H50L40 146z', 0.6]]),
    ...[nearChop, farChop].map((chop, i) => furry(`chop${i}`, 'beard', chop, i ? 214 : 240, chopHair, 1.5,
      wash('soft2', i
        ? [['M142 104C150 122 148 146 134 156L148 160 158 130z', 0.55], [nib(127, 124, 122, 138, 126, 154, 3), 0.5]]
        : [['M78 118C86 128 90 138 84 158L94 154V130z', 0.5], [nib(63, 106, 56, 124, 60, 146, 3), 0.42]]))),
    wash('soft2', [['M70 128C82 138 96 136 106 129C116 135 130 137 140 126L138 134C126 142 114 138 106 133C96 140 78 142 70 134z', 0.5]]),
    furry('tache', 'moustache', tache, 250, tacheHair, 1.8, wash('soft1', [[nib(106, 116, 107, 121, 106, 126, 2), 0.6], [nib(112, 128, 122, 133, 134, 128, 2.6), 0.45], [nib(78, 129, 88, 133, 101, 127, 2.2), 0.35]])),
    // White brows, as thick as the moustache
    ...[['browl', 'M76 88C78 81 88 78 98 85C99 87 99 88 98 89C90 86 83 87 76 88z'], ['browr', 'M108 86C114 79 124 78 131 86C131 87 130 88 129 88C122 86 115 87 109 89C108 88 107 87 108 86z']].map(([id, d]) => furry(id, 'moustache', d, 250, tacheHair, 1.2)),
    // The chain, and the badge of the town on it
    links.map(([x, y, turn, side]) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${turn.toFixed(0)})">${side ? cutLine('M-3 0H3', 4.4) + '<path d="M-3 0H3" stroke="#f00" stroke-width="2.2" stroke-linecap="round" fill="none"/>' : `${cut(`${oval(0, 0, 5.4, 4.6)}`)}${bare(oval(0, 0, 4.3, 3.5))}${cut(oval(0, 0, 2.6, 1.8))}`}</g>`).join(''),
    // The badge of the town: a lamp with its rays
    cut(oval(101, 203, 11.4, 11.4)), bare(oval(101, 203, 10.2, 10.2)), cut(oval(101, 203, 8.8, 8.8)),
    bare(count(12, (i) => { const a = (i / 12) * Math.PI * 2; return nib(101 + 3.6 * Math.cos(a), 203 + 3.6 * Math.sin(a), 101 + 5.6 * Math.cos(a), 203 + 5.6 * Math.sin(a), 101 + 8 * Math.cos(a), 203 + 8 * Math.sin(a), 1.5); }).join('') + oval(101, 203, 2.7, 2.7)),
  ].join('') }),
  '</g>',
  '</g>',
].join('');
const hung = (run: Run): Run => (x, y, fine) => run((x - HUNG[0]) / HUNG[2], (y - HUNG[1]) / HUNG[2], fine) * HUNG[2];
const aldermanGrains = grainsFor({
  skin: grainsOf(ALDERMAN, false, HUNG)[1] ?? undefined,
  hair: [hung(erminePelt)],
  beard: [hung(chopHair)],
  moustache: [hung(tacheHair)],
  cloth: grainsOf(ALDERMAN, false, HUNG)[5] ?? undefined,
  wood: [(x, y) => Math.hypot(x - 150, (y - 113) * 0.927)],
  paper: [(x, y) => Math.hypot(x + 700, y - 60), (x, y) => Math.hypot(x - 90, y + 800)],
  stone: [(x, y) => Math.hypot(x - 420, y + 160), (x, y) => Math.hypot(x + 160, y + 200)],
});

/** A llama sits for an official portrait. It is not impressed. */
/** Down the nose, and out over the cheeks */
const llamaFace: Run = (x, y) => Math.atan2(x - 150, y - 22) * (76 + 0.1 * y) + 0.8 * Math.sin(y / 6 + x / 7);
/** Long wool, in slow waves */
const llamaWool: Run = (x, y) => ((x - 150) / (0.62 + (y - 80) / 210)) * 0.8 + 2.6 * Math.sin(y / 10 + x / 13) + 1.1 * Math.sin(y / 5.3 - x / 6);
const llamaTuft: Run = (x, y) => Math.atan2(x - 150, y - 4) * 48 + 1.6 * Math.sin(y / 6 + x / 5);
const llamaEarFur: Run = (x, y) => Math.abs(x - 150) * 0.9 - (y - 60) * 0.25 + 0.012 * (y - 40) ** 2;
const llamaHead = 'M150 46C168 46 183 56 187 72C191 84 190 96 184 107C177 119 174 131 173 144C174 162 166 175 150 176C134 175 126 162 127 144C126 131 123 119 116 107C110 96 109 84 113 72C117 56 132 46 150 46z';
const llamaMuzzle = 'M150 128C162 128 171 136 173 147C175 162 166 176 150 177C134 176 125 162 127 147C129 136 138 128 150 128z';
const llamaNeck = 'M150 70C172 70 192 74 200 88C206 104 202 118 204 132C212 152 224 172 230 196C236 222 240 250 242 290C180 292 120 292 58 290C60 250 64 222 70 196C76 172 88 152 96 132C98 118 94 104 100 88C108 74 128 70 150 70z';
const llamaEar = 'M167 58C168 44 174 32 176 20C177 11 179 5 183 3C192 8 203 25 203 42C203 56 195 68 186 74C177 73 170 67 167 58z';
const tuft = 'M150 33C163 30 176 37 181 49C185 60 181 70 174 77C170 72 166 74 164 82C159 78 156 79 153 87C149 79 146 78 141 85C138 76 134 74 129 80C127 73 124 73 119 72C114 62 115 54 120 47C126 37 138 31 150 33z';
/** An eye for the right side: large, dark and wet, with a heavy lid that hangs over the top of it */
const llamaEye = (x: number, side: 1 | -1) =>
  `<g transform="translate(${x} 95) scale(${side} 1)">` +
  cut('M-13 4.6C-12 -4 -4 -8 5 -7C11.6 -6 14.4 -1 13 4.4C10.4 11 1 13 -6 10.2C-9 9 -11.6 7.6 -13 4.6z') +
  bare(nib(-6.6, 8.6, 2, 13, 11.4, 5.4, 1.1) + count(11, (i) => { const a = 0.4 + (i / 10) * 2.3; const [c, d] = [Math.cos(a), Math.sin(a)]; return nib(2 + 6 * c, 1 + 5 * d, 2 + 7 * c, 1 + 6 * d, 2 + 8.4 * c, 1 + 7 * d, 0.7); }).join('')) +
  flat('M-13.4 3C-13 -8 -3 -14 6 -12.4C12.6 -11 15.4 -5 14.4 0C6 -4 -5 -3.4 -13.4 3z', 214, 'class="hair"') + cutLine('M-13.4 3C-5 -3.4 6 -4 14.4 0', 1.3) + cutLine('M-11 -5C-6 -12 3 -14.4 10 -10.6', 0.6) +
  // The lashes hang too.
  cut(nib(13.6, -0.6, 16, 1.4, 17.4, 5, 0.9) + nib(11, -1.6, 13.6, 1.4, 14.8, 5.6, 0.8) + nib(8, -2.4, 10.4, 0.8, 11.4, 5, 0.8)) + '</g>' + bare(oval(x - 1.6, 95.6, 2.1, 1.9));
const lockShade = [[84, 176, 92, 200, 84, 226, 6], [104, 150, 114, 176, 106, 204, 6], [124, 178, 132, 200, 124, 230, 5], [148, 184, 154, 206, 146, 232, 5], [172, 176, 180, 200, 172, 226, 6], [194, 152, 204, 176, 197, 206, 7], [214, 176, 222, 202, 216, 230, 7]] as const;
const llama = () => [
  SOFT, ground(74),
  // A curtain, in folds
  wash('soft5', [[count(34, (i) => `M${-398 + i * 41} -60h15v460h-15z`).join(''), 0.62]], [[count(34, (i) => `M${-376 + i * 41} -60h9v460h-9z`).join(''), 0.2]]), glow(120, 70, 130, 110, 0.32), dim(290, 190, 130, 150, 0.8),
  // Ears
  ...[llamaEar, mirror(llamaEar, 150)].map((d, i) => furry(`ear${i}`, 'wood', d, i ? 234 : 190, llamaEarFur, 1.4)),
  wash('soft1', [[both('M176 60C176 44 181 28 184 13C192 22 197 34 196 45C195 54 190 62 184 67C180 66 177 64 176 60z'), 0.85]]),
  bare(both(nib(178, 61, 180, 46, 185, 32, 1.2) + nib(181, 64, 185, 50, 189, 37, 1.2) + nib(185, 65, 190, 54, 192, 44, 1))),
  // The neck and its wool
  furry('neck', 'beard', llamaNeck, 196, llamaWool, 1.6,
    wash('soft5', [['M200 80C206 130 236 190 246 290H176C214 220 200 150 186 110z', 0.62], ['M112 120C116 160 130 182 150 184C172 182 184 160 190 116L206 130C200 180 176 204 150 204C122 204 104 180 98 130z', 0.7], ['M112 92C108 104 120 120 124 140L122 168C108 156 102 130 104 100z', 0.6], ['M188 92C192 104 180 120 176 140L178 168C194 156 200 130 198 100z', 0.7]], [['M98 150C84 180 76 210 74 240H96C92 210 96 180 108 154z', 0.6]]) +
    wash('soft2', [[lockShade.map(([a, b, c, d, e, f, w]) => nib(a, b, c, d, e, f, w)).join(''), 0.55]], [[lockShade.map(([a, b, c, d, e, f, w]) => nib(a - 8, b, c - 8, d, e - 8, f, w - 1)).join(''), 0.5]])),
  // The face
  furry('head', 'hair', llamaHead, 226, llamaFace, 1.5,
    wash('soft5', [['M176 44C196 70 192 110 172 134V176H206V44z', 0.55], ['M112 100C118 116 124 130 126 160L112 170V100z', 0.35]], [['M136 78C146 74 154 80 154 96C154 114 150 126 142 130C136 116 132 94 136 78z', 0.8]]) +
    wash('soft2', [[both('M162 88C158 98 160 112 165 124C168 112 170 104 178 108C170 104 164 98 162 88z'), 0.42], [both('M163 90C172 80 186 80 192 90L190 98C180 88 172 88 163 96z'), 0.45]], [[both(nib(166, 111, 176, 115, 186, 106, 4)), 0.5]])),
  // The muzzle: two nostrils, a split lip, and an opinion
  furry('muzzle', 'skin', llamaMuzzle, 246, llamaFace, 1,
    wash('soft2', [['M164 130C176 138 180 160 164 174H184V130z', 0.5], ['M126 160C134 172 164 174 176 158V178H124z', 0.45], [both('M153 146C157 138 166 137 168 142C165 150 158 156 153 146z'), 0.4], [nib(142, 169, 150, 172, 159, 169, 2.2), 0.4]])),
  cut(both('M154.6 150C154.4 146 158 140.6 164.4 141.4C166 141.8 166 143 164.6 143.6C161.4 144.6 159.4 147 157.8 150C156.8 151.6 154.8 151.6 154.6 150z')),
  cutLine('M150 150V159.6', 1.3), cutLine(both('M150 159.6C155 162.4 161 162 167.6 165.4'), 1.5), cut(both(nib(166.4, 163.6, 169.6, 166, 168.6, 169.4, 1.1))),
  llamaEye(180, 1), llamaEye(120, -1),
  // The tuft
  wash('soft2', [['M118 70C122 80 132 84 141 88C150 90 162 88 168 84C176 80 184 76 188 66V56H112z', 0.5]]),
  furry('tuft', 'moustache', tuft, 246, llamaTuft, 2.4, wash('soft2', [[nib(166, 34, 172, 52, 168, 78, 5) + nib(150, 34, 153, 56, 152, 82, 3.4) + nib(133, 34, 128, 54, 130, 76, 3.4), 0.5], ['M178 32C190 46 188 66 178 78H196V32z', 0.5]])),
  // Something it was eating
  ...[4, 1.8].map((w, i) => `<path d="M132.4 165C118 163 104 166 90 160" fill="none" stroke="${i ? '#f00' : '#00f'}" stroke-width="${w}" stroke-linecap="round"/>`),
  count(5, (i) => [-1, 1].map((up) => { const [x, y] = [96 - i * 4.6, 161.6 - i * 1.7]; const d = nib(x, y, x - 4 - up * 0.6, y + up * 5.4, x - 9, y + up * 4.4 - 2, 4.2); return cutLine(d, 1.6) + bare(d); }).join('')).join(''),
  // The plate
  wash('soft2', [['M110 203H196V224H110z', 0.7]]), cut('M106.6 200.6H193.4V219.4H106.6z'), flat('M108 202H192V218H108z', 236, 'class="metal"'), cutLine('M110.4 204.2H189.6V215.8H110.4z', 0.6), roman(150, 214.2, 11.6, 'GERALD', 'textLength="58"'),
  cut([114.6, 185.4].map((x) => oval(x, 210, 1.7, 1.7)).join('')),
].join('');
const llamaGrains = grainsFor({
  ground: [(x, y) => x + 2 * Math.sin(y / 60 + x / 40), (x, y) => y + 0.2 * x],
  hair: [llamaFace],
  beard: [llamaWool],
  moustache: [llamaTuft],
  wood: [llamaEarFur],
  skin: [llamaFace, (x, y) => Math.hypot(x - 150, y - 110)],
  metal: [(_, y) => y, (x) => x],
});

/** A sleeping car train stands in deep snow at night, with its lamp and its windows lit. */
const [FAR_X, FAR_Y] = [318, 119];
/** A point on the side of the train: `down` is 0 at the roof and 1 at the rails, and all lines run to one far point */
const side = (x: number, down: number) => `${x} ${(FAR_Y + (62 + down * 122 - FAR_Y) * ((FAR_X - x) / 190)).toFixed(1)}`;
const pane = (a: number, b: number, from: number, to: number) => `M${side(a, from)}L${side(b, from)}L${side(b, to)}L${side(a, to)}z`;
const trainNose = 'M34 190V72C34 44 56 27 84 26C111 26 128 40 128 62V190z';
const PINES = [[-330, 140, 1.5], [-240, 138, 1.8], [-150, 140, 1.4], [-70, 140, 1.7], [6, 148, 1.25], [203, 122, 0.72], [234, 124, 0.95], [268, 122, 0.78], [296, 126, 1.15], [350, 128, 1.4], [420, 130, 1.7], [510, 130, 1.5], [600, 130, 1.8]];
const boughs = [[-36, 34, 6], [-60, 36, 5], [-84, 27, 4], [-110, 19, 3]].map(([top, wide, hem]) => {
  const foot = top + 38;
  return `M0 ${top}C${wide * 0.2} ${top + 18} ${wide * 0.6} ${top + 30} ${wide} ${foot}C${wide * 0.8} ${foot + hem} ${wide * 0.6} ${foot + hem} ${wide * 0.46} ${foot - 1}C${wide * 0.3} ${foot + hem + 1} ${-wide * 0.02} ${foot + hem + 2} ${-wide * 0.1} ${foot}C${-wide * 0.3} ${foot + hem + 1} ${-wide * 0.5} ${foot + hem} ${-wide * 0.56} ${foot - 1}C${-wide * 0.7} ${foot + hem} ${-wide * 0.9} ${foot + hem} ${-wide} ${foot}C${-wide * 0.6} ${top + 30} ${-wide * 0.2} ${top + 18} 0 ${top}z`;
});
/** Each bough is dark, and carries snow on its left side. */
const pine = ([x, y, size]: number[]) =>
  `<g transform="translate(${x} ${y}) scale(${size})">${boughs.map((d, i) => cutLine(d, 1.6) + flat(d, 92, 'class="hair"') + `<g transform="translate(-2 ${[-36, -60, -84, -110][i] * 0.2 - 1}) scale(0.72 0.8)">${flat(d, 250, 'class="hair"')}</g>`).join('')}</g>`;
const flakes = [[14, 18, 1.6], [28, 46, 1.1], [150, 16, 1.5], [142, 44, 1.1], [172, 40, 1.8], [186, 14, 1], [196, 62, 1.2], [214, 28, 1.7], [228, 8, 1.2], [240, 48, 1.3], [256, 22, 1.9], [274, 50, 1.2], [286, 12, 1.5], [122, 10, 1.2], [46, 12, 1.2], [166, 66, 1], [292, 34, 1], [-40, 30, 1.8], [-90, 70, 1.6], [-160, 20, 2], [330, 40, 1.8], [380, 14, 1.6], [450, 50, 2]];
const drift = 'M-400 150C-200 142 -60 158 10 152C28 146 40 158 58 162C82 168 100 160 122 166C150 170 176 158 206 149C240 139 276 128 318 123C480 116 700 126 1000 122V400H-400z';
const bank = 'M-400 196C-200 186 -60 206 40 190C96 180 128 200 190 196C240 192 270 176 330 172C500 164 760 184 1000 176V400H-400z';
/** The feet of a wader that has just been to look */
const track = (x: number, y: number, turn: number, size: number) =>
  `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${size} ${size * 0.62})">${cut(nib(0, 3, 0, -2, 0, -7, 1.6) + nib(0, 1, -3, -1, -5, -5, 1.5) + nib(0, 1, 3, -1, 5, -5, 1.5))}</g>`;
const train = () => [
  SOFT, ground(58), glow(83, 52, 190, 130, 0.42), dim(300, 0, 160, 90, 0.6),
  PINES.map(pine).join(''),
  bare(flakes.map(([x, y, r]) => oval(x, y, r, r)).join('')),
  // The side, with its windows
  cut(`M126 60L${side(300, -0.06)}L${side(300, 1)}L126 190z`),
  flat(`M128 62L${side(300, 0)}L${side(300, 1)}L128 186z`, 118, 'class="wood"'),
  wash('soft2', [[pane(126, 300, 0, 0.1), 0.6], [pane(126, 300, 0.72, 1.05), 0.6], [pane(124, 134, 0, 1), 0.5]], [[pane(136, 296, 0.17, 0.5), 0.35]]),
  bare(pane(128, 300, 0.575, 0.62)), cut(pane(128, 300, 0.64, 0.655)),
  [[136, 153], [160, 174], [180, 192], [197, 207], [211.5, 220], [224, 231], [234.6, 240.6], [243.6, 248.6], [251.4, 255.6], [258, 261.6]].map(([a, b], i) =>
    cut(pane(a - 1.3, b + 1, 0.165, 0.51)) + bare(pane(a, b, 0.19, 0.485)) +
    // Two of the blinds are down, and at the first window somebody looks out.
    (i === 1 || i === 4 ? flat(pane(a, b, 0.19, 0.4), 150, 'class="cloth"') + cut(pane(a, b, 0.4, 0.41)) : '')).join(''),
  cut('M138.6 121.2V114C138.6 110.6 140.6 109 143 108.4C140.6 106.6 140.2 101.6 143.8 100.8C147.6 100.6 148.6 105.4 146.4 108.2C149.4 108.8 151.6 110.6 151.6 114V120.8z'),
  // The front
  cut('M32.4 192V72C32.4 42 56 25 84 24.4C112 24.4 129.4 39 129.4 62V192z'), flat(trainNose, 150, 'class="metal"'),
  `<clipPath id="nose"><path d="${trainNose}"/></clipPath><g clip-path="url(#nose)">`,
  wash('soft5', [['M106 20H140V200H104C116 150 116 70 106 20z', 0.72], ['M20 150H140V200H20z', 0.7]], [['M40 100C40 80 50 60 62 50C58 80 56 120 58 150H42z', 0.8]]),
  glow(82, 50, 44, 34, 1),
  // A pale band that dips to the badge
  cut('M30 99.4H52C64 99.4 70 112 82 112S100 99.4 112 99.4H132V113H114C104 113 98 126.6 82 126.6S60 113 50 113H30z'), bare('M30 101H51.6C63 101 69 113.8 82 113.8S101 101 112.4 101H132V111.4H113.6C103 111.4 97 125 82 125S61 111.4 50.4 111.4H30z'), '</g>',
  ...['M41 71C52 68 64 66.8 77 66.6V87.6C64 87.8 52 88.6 41 90z', 'M87 66.6C99 66.8 111 68 121.6 70.6V89.6C111 88.4 99 87.8 87 87.6z'].map((d) => cutLine(d, 5) + bare(d)),
  cut('M58 88V83C58 79.6 61 78.4 63 78C61 76 61 71.8 64.6 71.4C68.4 71.6 68.4 76 66.4 78C68.4 78.4 71 79.6 71 83V87.6zM59.6 71.4C61 68.6 68 68.4 69.4 71.4L71.6 72.6H58.6z'), cutLine('M99 66.8L103 80M50 69L53 80', 1),
  // The lamp
  cut(oval(82, 49.4, 13.4, 13.4)), bare(oval(82, 49.4, 11.6, 11.6)), cutLine(oval(82, 49.4, 8.4, 8.4), 0.8), cut(count(24, (i) => { const a = (i / 24) * Math.PI * 2; return nib(82 + 9 * Math.cos(a), 49.4 + 9 * Math.sin(a), 82 + 10 * Math.cos(a), 49.4 + 10 * Math.sin(a), 82 + 11.4 * Math.cos(a), 49.4 + 11.4 * Math.sin(a), 0.6); }).join('')),
  // The badge: a wader with a long bent bill
  cut(oval(82, 119, 12.6, 12.6)), bare(oval(82, 119, 11.2, 11.2)), cutLine(oval(82, 119, 9.4, 9.4), 0.7),
  cut('M74.4 119.6C75 115.6 78 113.4 80.4 113.6C82.4 113.8 82.8 115.6 82.6 117C84.6 117.4 88.4 118.4 90 121C87 121.8 85.6 123 82.6 123L83 126.4H82.2L81.6 123L80.4 122.8V126.4H79.6V122.4C78 121.4 77.8 119.4 78.4 117.4C77 117 75.6 117.8 74.4 119.6z'),
  // Marker lamps and buffers
  [[48, 134], [115, 134]].map(([x, y]) => cut(oval(x, y, 5.6, 5.6)) + bare(oval(x, y, 4, 4))).join(''),
  cut('M32 146H129.6V152H32z'), [[53, 150], [109, 150]].map(([x, y]) => cut(oval(x, y, 7.8, 7.8)) + flat(oval(x, y, 6.4, 6.4), 190, 'class="metal"') + bare(nib(x - 4, y - 1, x - 3, y - 4, x + 1, y - 4.6, 1.3)) + cut(oval(x, y, 1.6, 1.6))).join(''),
  // Snow on the roof, and ice under its edge
  cut(nib(40, 57, 40, 62, 40.4, 70, 2) + nib(46, 49, 46, 54, 46, 59, 1.6)),
  cut('M29.4 73C27 44 54 18.4 84 17.4C112 17 130 31 134 53L300 109.6V114.6L128 65.6C126 48 110 36.4 84 36C58 37 42 50 39 70C36 76 30 78 29.4 73z'),
  flat('M31 72.6C29 46 55 20 84 19C111 18.6 129 32.4 132.8 54.4L300 111V113L129.4 63C126.4 45 110 34.8 84 34.6C57 35.4 40.6 49 37.6 69.4C35.6 74 31.4 75.6 31 72.6z', 255, 'class="paper"'),
  bare([[44, 52, 8], [51, 46, 5], [118, 45, 7], [124, 52, 5], [138, 65, 7], [146, 67.6, 4]].map(([x, y, long]) => `M${x - 1.3} ${y - 4}H${x + 1.3}L${x} ${y + long}z`).join('')),
  wash('soft2', [['M112 30C124 36 130 46 132 58L230 90L134 54C130 38 120 28 104 22z', 0.45]]),
  // The snow
  cutLine(drift, 1.4), flat(drift, 226, 'class="paper"'),
  wash('soft5', [['M30 160C60 176 110 172 140 174C180 172 240 142 318 126V134C250 160 190 188 130 188C90 190 40 184 20 170z', 0.62], ['M-300 160H20V190H-300z', 0.3]], [['M150 188C190 178 240 156 300 140V156C250 176 200 192 160 194z', 0.7]]),
  flat(bank, 240, 'class="paper"'), wash('soft5', [['M190 196C240 194 280 182 420 174V190C300 192 250 214 180 214C120 214 90 200 60 200C100 188 150 200 190 196z', 0.42], ['M-300 214H120C200 214 220 236 400 226V300H-300z', 0.36]]),
  [[14, 216, 62, 1.25], [34, 204, 70, 1.15], [55, 208, 80, 1.1], [75, 200, 84, 1], [94, 206, 88, 0.95], [111, 201, 80, 0.88], [127, 206, 74, 0.82], [141, 203, 64, 0.74]].map(([x, y, turn, size]) => track(x, y, turn, size)).join(''),
  // The poles that mark the line
  [[262, 214, 1], [232, 176, 0.56], [252, 158, 0.38], [268, 147, 0.26]].map(([x, y, size]) => `<g transform="translate(${x} ${y}) scale(${size})">${wash('soft2', [['M0 -4L46 4L44 9L0 4z', 0.5]])}${cut('M-5 -58H5V4H-5z')}${bare('M-3.4 -46H3.4V-34H-3.4zM-3.4 -22H3.4V-10H-3.4z')}${cut('M-8.4 -56C-9 -68 9 -69 8.6 -56z')}${bare('M-7 -57C-7 -66.4 7.4 -67 7 -57z')}${bare('M-13 6C-8 -2 9 -3 14 6z')}</g>`).join(''),
].join('');
const trainGrains = grainsFor({
  // Rings of light round the lamp
  ground: [(x, y) => Math.hypot(x - 82, y - 49.4), (x, y) => Math.atan2(x - 82, y - 49.4) * 120],
  hair: [(x, y) => { const tree = PINES.reduce((a, b) => (Math.abs(b[0] - x) < Math.abs(a[0] - x) ? b : a)); return y - 0.75 * Math.abs(x - tree[0]) + 0.012 * (x - tree[0]) ** 2; }],
  metal: [(x, y) => y + 7 * ((x - 80) / 48) ** 2, (x) => 48 * Math.asin(Math.max(-0.98, Math.min(0.98, (x - 81) / 52)))],
  wood: [(x, y) => Math.atan2(y - FAR_Y, FAR_X - x) * 150, (x) => 130 * Math.log(Math.max(4, FAR_X + 60 - x))],
  paper: [(x, y) => y + 5 * Math.sin(x / 34) + 3 * Math.sin(x / 19 + y / 15), (x, y) => x * 0.8 + y * 0.5],
  cloth: [(x) => x],
});

/** A whisky cask on its rack, with its number, a glass to taste it from, and what the angels left. */
/** A ring round the cask: 0 is the edge at the front, and 1 the thickest part */
const hoop = (t: number, more = 0) => oval(118 + 36 * t, 103 + 5 * t, 80 + 15 * Math.sin((t * Math.PI) / 2) + more, 82 + 15 * Math.sin((t * Math.PI) / 2) + more);
/** The gaps between the staves, from one ring to the next */
const staves = (n: number, from: number, to: number, w: number) => cut(count(n, (i) => {
  const a = (i / n) * Math.PI * 2 + 0.05;
  const at = (t: number, k = 1) => { const s = 15 * Math.sin((t * Math.PI) / 2); return [118 + 36 * t + (80 + s) * k * Math.cos(a), 103 + 5 * t + (82 + s) * k * Math.sin(a)]; };
  const [[x0, y0], [x1, y1]] = [at(from), at(to)];
  return `M${x0.toFixed(1)} ${y0.toFixed(1)}L${x1.toFixed(1)} ${y1.toFixed(1)}`;
}).join('')).replace('fill="#00f"', `fill="none" stroke="#00f" stroke-width="${w}"`);
const stencil = 'M9 0h8v15H9zM9 18h8v14H9zM1 9L9 0v9zM37 0h8v19h5v6h-5v7h-8v-7H21v-6zM37 10L29 19h8zM63 0C57 1 53 8 53 16S57 31 63 32V26C61 25 60.5 21 60.5 16S61 7 63 6zM67 0C73 1 77 8 77 16S73 31 67 32V26C69 25 69.5 21 69.5 16S69 7 67 6zM80 0h22v7L97 19h-8.5L94 7H80zM87.5 21H96L91.5 32H83z';
const tulip = 'M241 134C240 150 230 157 229 171C228 183 236 189 246 190L245 196L238 200H268L261 196L260 190C270 189 278 183 277 171C276 157 266 150 265 134z';
const dram = 'M230.6 166C230 180 237 187.4 247 188H259C269 187.4 276 180 275.4 166Q253 172 230.6 166z';
const feather = 'M-2 -25C4 -20 8 -12 8.6 -4C9 4 6 12 0 18C-6 15 -9.4 8 -9 0C-8.6 -9 -6 -18 -2 -25z';
const caskHead = 'M46 103a72 74 0 1 0 144 0a72 74 0 1 0 -144 0z';
const cask = () => [
  SOFT, ground(48), glow(110, 60, 190, 130, 0.36), dim(300, 60, 120, 160, 0.8),
  // The neighbours, in the dark
  [-560, -340, -150, 420, 640, 860].map((x) => cut(oval(x, 106, 101, 101)) + flat(oval(x, 106, 100, 100), 74, 'class="metal"') + cutLine(oval(x, 106, 90, 90), 1.4) + flat(oval(x, 106, 80, 82), 84, 'class="wood"') + cutLine(oval(x, 106, 80, 82), 1.6)).join(''),
  dim(420, 130, 110, 120, 0.8), dim(-150, 130, 110, 120, 0.6),
  // The body, from the back to the front
  wash('soft5', [['M70 200C120 214 230 214 262 150V206H70z', 0.7]]),
  cut(hoop(1, 1.4)), flat(hoop(1), 176, 'class="cloth"'), staves(30, 0, 1, 1),
  cut(hoop(0.8, 0.9)), flat(hoop(0.8), 150, 'class="metal"'), cut(hoop(0.52, 0.9)), flat(hoop(0.52), 186, 'class="cloth"'), staves(30, 0, 0.52, 1),
  cut(hoop(0.3, 0.9)), flat(hoop(0.3), 150, 'class="metal"'), cut(hoop(0.06, 0.9)),
  `<clipPath id="body"><path d="${hoop(1)}${hoop(0)}"/></clipPath><g clip-path="url(#body)">`, wash('soft5', [['M190 40C214 80 214 140 180 190H262V40z', 0.55], ['M60 172C100 200 170 204 220 160L240 210H60z', 0.62]], [['M100 4C150 0 190 14 214 40L196 48C176 26 140 14 96 20z', 0.75]]), '</g>',
  // Light on the hoops
  bare(nib(143, 10.4, 176, 16, 200, 38, 2) + nib(128, 14, 158, 18, 181, 36, 1.8)),
  // The ends of the staves, and the head that sits deep between them
  flat(hoop(0), 226, 'class="skin"'), staves(30, -0.02, 0, 1),
  `<path d="${hoop(0)}" fill="url(#side)" opacity="0.6"/>`,
  cut(count(30, (i) => { const a = (i / 30) * Math.PI * 2 + 0.05; const c = Math.cos(a), s = Math.sin(a); return nib(118 + 79.6 * c, 103 + 81.6 * s, 118 + 76 * c, 103 + 78 * s, 118 + 72 * c, 103 + 74 * s, 1.8); }).join('')),
  cut(oval(118, 103, 73, 75)), flat(caskHead, 214, 'class="wood"'),
  `<clipPath id="lid"><path d="${caskHead}"/></clipPath><g clip-path="url(#lid)">`,
  wash('soft5', [['M118 24C70 26 40 60 42 110L50 112C52 70 80 40 120 38C150 38 176 56 186 84L196 80C184 40 150 22 118 24z', 0.72], ['M196 90C190 140 160 172 110 184H200z', 0.5], ['M40 130C60 170 100 184 140 180V200H40z', 0.3]], [['M66 70C80 50 110 44 130 50C120 76 90 100 62 110C58 96 60 82 66 70z', 0.6]]),
  '<g transform="rotate(-6 118 103)">', cutLine([57, 78, 99, 120, 141, 162, 181].map((x) => `M${x} 20V190`).join(''), 1.5),
  // Knots in the wood
  cut([[69, 146], [132, 58], [151, 152]].map(([x, y]) => oval(x, y, 1.9, 3)).join('')), cutLine([[69, 146], [132, 58], [151, 152]].map(([x, y]) => oval(x, y, 3.8, 6.4)).join(''), 0.6),
  '</g></g>',
  // The number
  `<g transform="rotate(-4 118 103) translate(68 88) scale(0.98 0.94)">${cut(stencil)}</g>`,
  // The bung, and the marks of the man who counts
  wash('soft1', [[oval(121, 73, 9, 9), 0.7]]), cut(oval(118.6, 70, 8.8, 8.8)), flat(oval(118, 69.4, 7.6, 7.6), 236, 'class="skin"'), cutLine(oval(118, 69.4, 4.8, 4.8), 0.6), cut(nib(114, 68, 118, 70.4, 122, 68.6, 1)),
  cut([0, 1, 2, 3].map((i) => nib(97 + i * 5, 140, 98 + i * 5, 146, 96.4 + i * 5, 154, 2)).join('') + nib(93, 152, 104, 147, 116.6, 142, 1.8) + [0, 1].map((i) => nib(124 + i * 5, 139, 125 + i * 5, 145, 123.6 + i * 5, 153, 2)).join('')),
  // The rack
  cut('M-400 188H1000V217H-400z'), flat('M-400 189.4H1000V215H-400z', 172, 'class="beard"'), `<path d="M-400 189.4H1000V215H-400z" fill="url(#sky)" opacity="0.7"/>`, bare('M-400 189.4H1000V190.8H-400z'), flat('M-400 217H1000V400H-400z', 26),
  wash('soft2', [['M60 189H232L250 200H80z', 0.75], ['M236 196H284L300 206H246z', 0.75]]),
  ...['M50 190V160C56 172 74 184 96 188V190z', 'M206 190V156C196 172 180 184 158 188V190z'].map((d, i) => cutLine(d, 2.6) + flat(d, i ? 150 : 210, 'class="skin"')),
  // The glass: clear, and a third full
  cutLine(tulip, 3.4), flat(tulip, 78, 'class="stone"'), flat(dram, 186, 'class="moustache"'), wash('soft2', [['M262 168C268 174 266 184 256 189H276V166z', 0.5]], [[oval(243, 179, 6, 5), 0.9]]),
  cutLine('M230.6 166Q253 172 275.4 166', 1), `<path d="${tulip}M241 134Q253 138.6 265 134M246 190Q253 192 260 190" fill="none" stroke="#f00" stroke-width="1.5" stroke-linejoin="round"/>`,
  bare(nib(243.6, 142, 243, 152, 235.6, 162, 2.6) + nib(234.6, 170, 234.4, 180, 241, 185, 2.4) + nib(269.6, 158, 273, 164, 273, 171, 1.2)),
  // One white feather, still in the air
  '<g transform="translate(272 68) rotate(24) scale(1.2)">', cutLine(feather, 1.8), bare(feather),
  cut(count(11, (i) => { const y = -17 + i * 2.9; const x = 1.6 - ((y + 2) / 20) ** 2 * 3; return nib(x, y + 3, x - 3, y + 1.6, x - 7, y - 3, 0.55) + nib(x, y + 3, x + 3, y + 1.4, x + 6.4, y - 3.4, 0.55); }).join('')),
  // It is split in two places, as feathers are.
  cut('M-8 4L-1.4 10.6L-8.6 7zM8.4 -8L2.6 -1.4L8.6 -4.6z'), cut(nib(-1.6, -22, 5, 0, -3, 32, 1.3)),
  bare(nib(-2, 16, -7, 17, -10, 22, 0.9) + nib(-1, 17, 4, 18, 6, 23, 0.9) + nib(-1.4, 19, -5, 21, -7, 26, 0.8) + nib(-1, 20, 2, 22, 3, 27, 0.8) + nib(-0.6, 14, -2, 24, -3.4, 33, 1)), '</g>',
].join('');
const caskGrains = grainsFor({
  // The grain of the boards runs round the knots.
  wood: [(x, y) => {
    const u = x + 0.105 * (y - 103);
    return u * 1.1 + 2.2 * Math.sin(y / 26 + Math.floor((u + 6) / 21) * 2) + [[69, 146], [132, 58], [151, 152]].reduce((sum, [a, b]) => sum + 5 * Math.tanh((u - a) / 3) * Math.exp(-(((u - a) / 9) ** 2) - ((y - b) / 13) ** 2), 0);
  }],
  skin: [(x, y) => Math.hypot(x - 118, y - 103)],
  metal: [(x, y) => Math.hypot(x - 142, (y - 106) * 0.98), (x, y) => Math.atan2(y - 106, x - 142) * 88],
  cloth: [(x, y) => Math.atan2(y - 105, x - 134) * 88 + 0.8 * Math.sin(Math.hypot(x - 134, y - 105) / 2)],
  beard: [(x, y) => y * 1.1 + 1.4 * Math.sin(x / 31) + 0.8 * Math.sin(x / 13 + y / 4)],
  moustache: [(x, y) => y - 0.012 * (x - 253) ** 2, (x) => x],
});

/** A racing pigeon on a coin, in profile, where the head of a king would be. */
const pigeonHead = 'M98 72C100 58 110 46 126 42C146 38 163 48 168 66C171 78 170 92 174 104C178 116 186 124 196 132C176 150 130 154 90 134C100 126 108 117 108 107C108 99 104 94 101 88C98 83 97 77 98 72z';
const pigeonBreast = 'M106 112C98 128 84 138 80 158C77 180 88 206 104 226H220C232 206 238 186 236 170C224 152 206 138 184 120C166 130 130 130 106 112z';
const pigeonWing = 'M126 226C112 200 116 172 138 158C160 146 196 146 218 156C230 162 240 170 246 180V226z';
/** Back over the head from the bill, and down the neck */
const neckDown: Run = (x, y) => Math.atan2(y - 78, x - 92) * 54 + 0.9 * Math.sin(Math.hypot(x - 92, y - 78) / 2.4) * Math.min(1, Math.max(0.2, (y - 80) / 30));
/** The small feathers of the shoulder. Each row lies on the one under it. */
const plume = 'M-6.4 -12V1C-6.4 6 -3 9.4 0 9.4C3 9.4 6.4 6 6.4 1V-12z';
const coverts = [5, 4, 3, 2, 1, 0].map((row) => count(8, (i) => `<g transform="translate(${118 + i * 11.6 + (row % 2) * 5.8} ${152 + row * 12 + 0.045 * (i * 11.6 - 46) ** 2 * 0.25}) rotate(${10 - i * 3})">${cutLine(plume, 1)}${flat(plume, 226, 'class="cloth"')}<path d="${plume}" fill="url(#side)" opacity="0.5"/></g>`).join('')).join('');
const pigeon = () => [
  SOFT, ground(128), glow(80, 40, 210, 150, 0.6), dim(290, 220, 190, 160, 0.9),
  // The coin: a rim, a ring of pearls, and the field
  wash('soft5', [[oval(159, 123, 108, 108), 0.8]]), cut(oval(150, 113, 109.4, 109.4)), flat(oval(150, 113, 108, 108), 226, 'class="metal"'), `<path d="${oval(150, 113, 108, 108)}" fill="url(#ball)" opacity="0.6"/>`,
  cut(oval(150, 113, 101.4, 101.4)), bare(oval(150, 113, 100.4, 100.4)), cut(oval(150, 113, 99, 99)), flat(oval(150, 113, 98, 98), 70, 'class="stone"'), glow(104, 74, 84, 84, 0.5), dim(216, 170, 80, 80, 0.8),
  bare(count(72, (i) => { const a = (i / 72) * Math.PI * 2; return oval(150 + 93.4 * Math.cos(a), 113 + 93.4 * Math.sin(a), 2.1, 2.1); }).join('')),
  // What it flew
  [...'700 MILES'].map((letter, i) => `<g transform="rotate(${20 + i * 8.2} 150 113)">${roman(150, 37, 11.5, letter).replace('#00f', '#f00')}</g>`).join(''),
  // The bird, raised from the field
  `<clipPath id="field"><path d="${oval(150, 113, 98.6, 98.6)}"/></clipPath><g clip-path="url(#field)">`,
  `<g transform="translate(7 6)">${wash('soft2', [[`${pigeonBreast}${pigeonHead}`, 0.75]])}</g>`,
  cutLine(`${pigeonBreast}${pigeonHead}`, 2.8),
  `<clipPath id="breast"><path d="${pigeonBreast}"/></clipPath><g clip-path="url(#breast)">`, flat('M70 100H250V230H70z', 214, 'class="beard"'),
  wash('soft5', [['M90 190C120 214 190 214 246 190V240H90z', 0.4], ['M88 128C120 148 170 150 206 134L212 150C180 160 120 162 86 142z', 0.5], ['M112 170C104 190 110 210 122 230H134V160z', 0.5]], [['M88 158C92 146 104 146 108 152C106 172 100 190 98 200C88 188 84 172 88 158z', 0.7]]), '</g>',
  cutLine(pigeonWing, 2.4), `<clipPath id="wing"><path d="${pigeonWing}"/></clipPath><g clip-path="url(#wing)">`, flat('M100 130H260V230H100z', 226, 'class="cloth"'),
  wash('soft5', [['M190 150C230 156 250 180 250 230H160C200 220 210 180 190 150z', 0.4]], [['M126 176C134 160 160 152 184 156C160 166 140 180 134 204C124 196 122 186 126 176z', 0.5]]),
  coverts,
  // The two dark bars that every such pigeon wears
  cut('M182 148C170 164 168 190 176 226H190C182 194 184 168 197 151zM212 151C202 168 200 192 206 226H217C212 196 214 172 225 157z'), '</g>',
  // The neck, where the feathers shine
  furry('neck', 'hair', pigeonHead, 178, neckDown, 1.3,
    wash('soft5', [['M148 38C172 60 164 100 198 136L204 40z', 0.6], ['M86 126C130 148 170 142 198 122V164H86z', 0.42], ['M96 86C112 96 116 108 108 122L92 120z', 0.35]], [['M106 62C112 50 124 45 138 47C130 58 118 65 106 68z', 0.85], ['M116 104C128 109 146 106 156 97C160 111 155 120 142 124C128 125 117 117 116 104z', 0.7], ['M112 78C120 82 132 82 140 77C138 86 124 92 114 88z', 0.5]])),
  // Bill and cere
  cut('M99.4 70C94 71 86 73 80 76.6C75.6 79.4 74.4 84 75.4 89C78 87.6 80 87.4 82 88C88 90.4 97 90 103.4 88z'),
  flat('M98 72C92 73 86 74.8 81 77.8C77.4 80 76 83.4 76.4 87C78.4 85.6 81 85 84 85C90 85 96 84.4 101 83z', 150, 'class="skin"'), flat('M81.6 86.6C88 88.6 96 88.8 102 87L101 84.6C95 86 88 86.4 81.6 86.6z', 190, 'class="skin"'), bare(nib(80, 80.6, 85, 76.4, 92, 75.4, 1.4)),
  cut('M89 74.6C88.6 68 94 63.6 101 62.4C107 61.6 109.4 65.6 107.4 70C104 76 95 78 89 74.6z'), bare('M90.6 73.6C90.6 68.6 95 65 101 63.8C105.4 63.2 107.4 66 105.8 69.4C103 74.4 95.6 76 90.6 73.6z'), cutLine('M95 71.6C98 69 102 68 105 68.6', 0.8),
  // The eye, half under its lid
  bare(oval(127, 67, 10.8, 9.8), 0.85), '<clipPath id="eye"><path d="M116 65.6C120 60.4 134 60 138 65.4C137 73 132 76 127 76C122 76 117.4 73 116 65.6z"/></clipPath>',
  cut('M114.6 65.8C118 58.4 136 57.8 139.6 65C138.6 73.6 133 77.4 127 77.4C121 77.4 116 73.8 114.6 65.8z'), `<g clip-path="url(#eye)">${bare(oval(127, 67.6, 9.3, 9.3))}${cutLine(oval(127, 67.4, 7, 7), 0.7)}${cut(oval(127, 67, 4.7, 4.7))}</g>`, bare(oval(125.2, 65, 1.6, 1.6)),
  cut(nib(113, 62, 124, 53.4, 140, 61, 1.5)), '</g>',
].join('');
const aroundCoin = (x: number, y: number) => Math.atan2(x - 150, 113 - y);
const pigeonGrains = grainsFor({
  // Two waves that cross each other, as on the back of a banknote
  ground: [(x, y) => Math.hypot(x - 150, y - 113) + 7 * Math.sin(aroundCoin(x, y) * 14), (x, y) => Math.hypot(x - 150, y - 113) - 7 * Math.sin(aroundCoin(x, y) * 14)],
  metal: [(x, y) => Math.hypot(x - 150, y - 113), (x, y) => aroundCoin(x, y) * 104],
  stone: [(x, y) => Math.hypot(x - 150, y - 113), (x, y) => aroundCoin(x, y) * 80],
  hair: [neckDown],
  beard: [(x, y) => (Math.atan2(y - 60, x - 150) * 110) + 1.2 * Math.sin(Math.hypot(x - 150, y - 60) / 2.6)],
  cloth: [(x, y) => Math.hypot((x - 130) * 0.5, y - 250) * 1.1 + 0.4 * Math.sin(x / 3)],
  skin: [(x, y) => y + 0.02 * (x - 100) ** 2],
});

/** The windmill at the last hole of a crazy golf course, a ball that waits, and a sign on a string. */
const tower = 'M113 58H167L191 187H89z';
const cap = 'M103.6 59C104 37 123 20.4 140 19.6C157 20.4 176 37 176.4 59C160 65 120 65 103.6 59z';
const mown = 'M-400 168C-200 162 -40 172 60 167C120 164 200 170 260 165C400 160 700 170 1000 166V400H-400z';
/** One sail: a beam, with a lattice on one side of it */
const sail = cut('M-27 17L2.6 14V85L-27 81z') + bare('M-25.6 18.4L-2.6 16.2V81.8L-25.6 79z') +
  cutLine('M-14 17V80M-26 28.4L-2 27M-26 39L-2 38.4M-26 49.6L-2 49.6M-26 60L-2 61M-26 70.4L-2 72', 1.5) + cut('M-2.8 0H2.8L2 87H-2z') + bare('M-1.2 6H1L0.7 85H-0.9z');
const sails = (part: string) => `<g transform="translate(140 74) rotate(38)">${[0, 90, 180, 270].map((turn) => `<g transform="rotate(${turn})">${part}</g>`).join('')}</g>`;
const flag = 'M246 20C258 12 270 28 292 19V56C272 66 258 48 246 57z';
const cloud = (x: number, y: number, size: number) => `<g transform="translate(${x} ${y}) scale(${size})">${flat('M-40 8C-44 0 -34 -6 -26 -3C-24 -14 -8 -16 -3 -8C4 -16 20 -12 20 -2C30 -6 42 0 38 8z', 250, 'class="paper"')}</g>`;
const windmill = () => [
  SOFT, ground(150), glow(110, 150, 260, 110, 0.75), dim(150, -40, 420, 110, 0.5),
  cloud(44, 38, 0.9), cloud(226, 92, 0.8), cloud(300, 124, 0.7), cloud(-90, 80, 1.6), cloud(-240, 50, 2), cloud(420, 70, 1.8), cloud(590, 100, 2), cloud(780, 60, 2.2),
  // The volcano of the hole before
  flat('M-44 174C-20 156 6 134 17 112L23 115L30 111L36 114C46 136 66 158 88 174z', 130, 'class="beard"'), wash('soft2', [['M30 112C40 140 60 164 90 176H40C42 156 38 132 30 112z', 0.5]]),
  cutLine('M-44 174C-20 156 6 134 17 112L23 115L30 111L36 114C46 136 66 158 88 174', 1.3), cutLine('M24 116C20 128 28 134 25 146C23 154 28 160 27 168', 3.6), '<path d="M24 116C20 128 28 134 25 146C23 154 28 160 27 168" fill="none" stroke="#f00" stroke-width="1.8"/>',
  [[27, 104, 5], [33, 95, 6.6], [27, 84, 8.4]].map(([x, y, r]) => cut(oval(x, y, r + 1, r + 1)) + flat(oval(x, y, r, r), 246, 'class="paper"') + cutLine(`M${x + r * 0.5} ${y - r * 0.2}A${r * 0.6} ${r * 0.6} 0 0 1 ${x - r * 0.2} ${y + r * 0.5}`, 0.8)).join(''),
  // The grass, and the carpet between its boards
  cutLine(mown, 1.6), flat(mown, 122, 'class="cloth"'), glow(60, 200, 130, 40, 0.5),
  flat(count(24, (i) => { const k = i - 12; return `M${140 + k * 14} 168L${140 + k * 130} 400H${140 + k * 130 + 65}L${140 + k * 14 + 7} 168z`; }).join(''), 255, 'opacity="0.3"'),
  wash('soft5', [['M150 180L196 172L300 186L260 204L190 196z', 0.7]]),
  cut('M108 183L104 183L-190 400H-120L112 188H168L400 400H470L176 183z'), bare('M108.6 184.4H104.6L-184 400H-128L110 186z M171.4 184.4H175.4L464 400H408L170 186z'),
  flat('M111 187H169L402 400H-122z', 88, 'class="skin"'),
  // The mill
  cut('M111.4 56.6H168.6L192.8 188.6H87.2z'), flat(tower, 240, 'class="stone"'), `<clipPath id="tower"><path d="${tower}"/></clipPath><g clip-path="url(#tower)">`,
  wash('soft5', [['M158 50C162 100 168 150 172 194H200V50z', 0.85], ['M106 50H176V66H106z', 0.8], ['M84 100L98 192H84z', 0.3]]),
  // The sails throw a shadow on the boards.
  `<g transform="translate(6 7)">${sails(flat('M-27 17L3 14V85L-27 81z', 0, 'opacity="0.42"'))}</g>`,
  cutLine(count(13, (i) => { const y = 64 + i * 10; const w = 27 + (y - 58) * 0.19; return `M${(140 - w - 2).toFixed(1)} ${y - 4}Q140 ${y + 5} ${(140 + w + 2).toFixed(1)} ${y - 4}`; }).join(''), 0.9), '</g>',
  cut('M119 189V157C119 131 161 131 161 157V189z'), bare('M120.4 189V157C120.4 133 159.6 133 159.6 157V189z'), cut('M125.6 189V158C125.6 140 154.4 140 154.4 158V189z'), cutLine('M120.6 163H125M155 163H159.4M121 150L125.8 152.6M159 150L154.2 152.6M127 140L130.6 144.6M153 140L149.4 144.6M140 136.6V143', 0.9),
  // The cap
  cut('M102 60C102 36 122 19 140 18C158 19 178 36 178 60C160 67 120 67 102 60z'), flat(cap, 128, 'class="wood"'),
  `<clipPath id="cap"><path d="${cap}"/></clipPath><g clip-path="url(#cap)">`, wash('soft2', [['M150 18C166 30 170 48 166 66H180V30z', 0.6], ['M102 54C120 62 160 62 178 54V68H102z', 0.5]], [['M112 52C114 38 122 28 134 24C128 34 124 44 122 55z', 0.7]]), '</g>', cut(oval(140, 14.4, 3.6, 3.6)), bare(oval(139.4, 13.8, 2, 2)),
  sails(sail), cut(oval(140, 74, 9, 9)), bare(oval(140, 74, 7, 7)), cut(oval(140, 74, 4.4, 4.4)), bare(oval(138.8, 72.8, 1.3, 1.3)),
  // The flag
  wash('soft2', [['M240 203H292V209H240z', 0.5]]), cut(oval(243, 205, 13, 4)), cut('M240.6 14H246V206H240.6z'), bare('M242 15.4H244.4V204H242z'), cut(oval(243.2, 13, 3.6, 3.6)),
  cut('M244.6 19C258 9.6 271 26 293.6 17V57.4C271 67.6 258 50 244.6 59z'), flat(flag, 236, 'class="moustache"'), `<clipPath id="flag"><path d="${flag}"/></clipPath><g clip-path="url(#flag)">`, wash('soft5', [['M262 0H282V70H258z', 0.42]]), '</g>', roman(269.4, 49, 28, '18'),
  // The rope, and the sign that hangs on it
  ...[62, 218].map((x) => wash('soft1', [[`M${x} 214L${x + 26} 218L${x + 24} 221L${x} 217z`, 0.6]]) + cut(`M${x - 3.6} 178H${x + 3.6}V217H${x - 3.6}z`) + bare(`M${x - 2} 179.4H${x + 0.8}V215.6H${x - 2}z`) + cut(oval(x, 177, 4.6, 4.6)) + bare(oval(x - 0.6, 176.4, 3, 3))),
  ...['M65 184Q88 193 116 191', 'M215 184Q192 193 166 191'].map((d) => cutLine(d, 3) + `<path d="${d}" fill="none" stroke="#f00" stroke-width="1.2" stroke-dasharray="2.4 1"/>`),
  '<g transform="rotate(-2 141 205)">', wash('soft2', [['M118 190H171V228H118z', 0.8]]), cut('M112.6 186H168.6V223H112.6z'), bare('M114.2 187.6H167V221.4H114.2z'), cutLine('M116.4 189.8H164.8V219.2H116.4z', 0.7), roman(140.6, 203, 13.6, 'BACK', 'textLength="42" lengthAdjust="spacingAndGlyphs"'), roman(140.6, 216.4, 13.6, 'SOON', 'textLength="42" lengthAdjust="spacingAndGlyphs"'), '</g>',
  // The ball
  wash('soft2', [[oval(98, 219, 14, 4.4), 0.85]]), cut(oval(90, 209, 12, 12)), flat(oval(90, 209, 10.6, 10.6), 250, 'class="hair"'), wash('soft2', [['M98 200C104 208 100 218 90 219.6C84 220 80 217 79 214C90 216 98 210 98 200z', 0.5]]),
  cut([[88, 203], [93.4, 204.6], [85, 207.6], [90.6, 209], [96, 210], [87.6, 213.4], [93, 214.6], [82.6, 212]].map(([x, y]) => oval(x, y, 0.8, 0.8)).join('')),
  // A gull on the post, which has seen better golf
  '<g transform="translate(62 173) scale(1.05)">', cutLine('M-1 -4V1M2.4 -4V1', 1.1),
  ...[cutLine, (d: string) => bare(d)].map((paint) => paint('M-13 -20C-13 -24.6 -9 -27 -5.4 -26C-2.4 -25 -2 -22 -2 -19.6C2 -18 8 -15 14 -9.6C10 -9 7 -7.4 3 -4.6C-2 -3 -7 -5 -8 -10C-8.6 -13 -7.6 -15 -8 -17.6C-9 -19 -10.6 -19.6 -13 -20z', 2)),
  cut('M-12.4 -22.4L-17.6 -20.6C-18 -19.4 -17.4 -18.6 -16.6 -18.4L-12 -19.4zM0 -15C5 -14.6 11 -12 16.4 -8.4C10 -9 4 -8.4 -1.6 -9.6C-3 -11.6 -2 -14 0 -15z'), cut(oval(-8.6, -22.4, 1, 1)), '</g>',
].join('');
const windmillGrains = grainsFor({
  ground: [(x, y) => y + 1.6 * Math.sin(x / 46 + y / 30), (x, y) => x + 0.2 * y],
  paper: [(x, y) => y + 1.2 * Math.sin(x / 8), (x) => x],
  stone: [(x, y) => y - 9 * ((x - 140) / (27 + (y - 58) * 0.19)) ** 2 * -0.9, (x, y) => ((x - 140) / (27 + (y - 58) * 0.19)) * 36],
  wood: [(x, y) => Math.atan2(x - 140, 90 - y) * 52],
  beard: [(x, y) => Math.atan2(x - 26, y - 80) * 60 + 0.8 * Math.sin(y / 4)],
  cloth: [(x, y) => Math.atan2(x - 140, y - 140) * 90, (_, y) => 150 * Math.log(Math.max(4, y - 130))],
  skin: [(_, y) => 90 * Math.log(Math.max(4, y - 150)), (x, y) => Math.atan2(x - 140, y - 152) * 60],
  moustache: [(x, y) => y + 5 * Math.sin((x - 246) / 7.4), (x) => x],
  hair: [(x, y) => Math.hypot(x - 86, y - 205), (x, y) => Math.atan2(y - 205, x - 86) * 10],
});

/** A wheel of cheese on a plank in a cave, under a lamp, with one wedge pulled out. */
const [wheelX, wheelY, wheelR, wheelFlat] = [112, 98, 92, 36];
/** A point on the edge of the wheel, `down` units under the top */
const onWheel = (turn: number, down = 0) => `${(wheelX + wheelR * Math.cos(turn)).toFixed(1)} ${(wheelY + wheelFlat * Math.sin(turn) + down).toFixed(1)}`;
const [CUT_A, CUT_B, TALL] = [0.24, 1.12, 56];
const rind = `M${onWheel(CUT_B)}A${wheelR} ${wheelFlat} 0 0 1 ${onWheel(Math.PI)}V${wheelY + TALL}A${wheelR} ${wheelFlat} 0 0 0 ${onWheel(CUT_B, TALL)}z`;
const wheelTop = `M${wheelX} ${wheelY}L${onWheel(CUT_B)}A${wheelR} ${wheelFlat} 0 1 1 ${onWheel(CUT_A)}z`;
const cutFace = `M${wheelX} ${wheelY}L${onWheel(CUT_A)}V${wheelY + wheelFlat * Math.sin(CUT_A) + TALL}L${wheelX} ${wheelY + TALL}z`;
/** Holes: dark on the side away from the light, and with a lip that catches it */
const holes = (list: number[][]) => list.map(([x, y, rx, ry]) =>
  cut(oval(x, y, rx, ry)) + flat(oval(x + rx * 0.2, y + ry * 0.2, rx * 0.74, ry * 0.74), 150, 'class="moustache"') + bare(nib(x - rx * 0.3, y + ry * 1.12, x + rx * 0.9, y + ry * 1.1, x + rx * 1.1, y - ry * 0.2, 0.9))).join('');
/** The stamp of the dairy, a moon, round the rind */
const moons = count(9, (i) => {
  const a = 1.36 + i * 0.2;
  return `<g transform="translate(${onWheel(a, 30)}) scale(${Math.max(0.2, Math.sin(a)).toFixed(2)} 1)">${cut('M2.6 -6.4C-2 -6.6 -5.6 -3.4 -5.6 0.4C-5.6 4.4 -2 7.2 2.6 6.6C-0.4 4.8 -1.4 2.4 -1.4 0C-1.4 -2.6 -0.2 -5 2.6 -6.4z')}</g>`;
}).join('');
const stitches = [17, 43].map((down) => cut(count(34, (i) => { const a = 1.18 + i * 0.057; const [x, y] = onWheel(a, down).split(' ').map(Number); return oval(x, y, Math.max(0.35, 1.1 * Math.sin(a)), 1.1); }).join(''))).join('');
/** The wheels that still wait, on shelves in the dark */
const waiting = (x: number, y: number, w: number, tall: number, tone: number) => {
  const d = `M${x - w} ${y - tall}V${y - 3}A${w} 5 0 0 0 ${x + w} ${y - 3}V${y - tall}z`;
  return cutLine(d, 1.4) + flat(d, tone, 'class="cloth"') + `<path d="${d}" fill="url(#side)"/>` + cutLine(oval(x, y - tall, w, 5), 1.2) + flat(oval(x, y - tall, w, 5), tone + 42, 'class="cloth"');
};
const shelf = (y: number, tone: number) => cut(`M-400 ${y - 1}H1000V${y + 8}H-400z`) + flat(`M-400 ${y}H1000V${y + 6.6}H-400z`, tone + 30, 'class="wood"');
const cheese = () => [
  SOFT, ground(40),
  ...[[-8, 60], [44, 82], [92, 70]].map(([y, tone], row) => count(20, (i) => waiting(-390 + i * 68 + row * 27 + ((i * 7) % 5), y, 27 + ((i * 3) % 4), 20 + ((i * 5 + row) % 3) * 4, tone)).join('') + shelf(y, tone)),
  glow(150, 24, 150, 100, 0.55), dim(-20, 110, 130, 130, 0.9), dim(330, 100, 120, 130, 0.9),
  // The lamp
  cutLine('M150 -60V8', 2.4), cut('M124.6 27C126 13 136 7 146 6.4V2H154V6.4C164 7 174 13 175.4 27z'), flat('M126.6 25.6C128 14.6 138 8.6 150 8.2C162 8.6 172 14.6 173.4 25.6z', 128, 'class="metal"'), `<path d="M126.6 25.6C128 14.6 138 8.6 150 8.2C162 8.6 172 14.6 173.4 25.6z" fill="url(#side)"/>`, bare('M125 26H175V28.4H125z'), cut('M139 28.4H161V29.6H139z'), bare('M141 29C141 41 159 41 159 29z'),
  // The plank
  cut('M-400 138H1000V400H-400z'), flat('M-400 139.4H1000V211H-400z', 176, 'class="wood"'), glow(150, 160, 210, 60, 0.5), cutLine('M-400 163H1000M-400 187H1000', 1.1), bare('M-400 210H1000V212H-400z'), flat('M-400 213H1000V400H-400z', 74, 'class="wood"'), dim(330, 180, 110, 60, 0.7), dim(-30, 190, 90, 60, 0.6),
  // The wheel, and the shadow it lies in
  wash('soft5', [['M24 156C30 206 130 212 190 194C230 184 236 160 206 146z', 0.85]]),
  cutLine(`M${onWheel(CUT_B)}V${(wheelY + wheelFlat * Math.sin(CUT_B) + TALL).toFixed(1)}A${wheelR} ${wheelFlat} 0 0 1 ${onWheel(Math.PI, TALL)}V${wheelY}A${wheelR} ${wheelFlat} 0 0 1 ${onWheel(0)}V${wheelY + TALL}L${onWheel(CUT_A, TALL)}`, 3),
  flat(`M${onWheel(0)}V${wheelY + TALL}L${onWheel(CUT_A, TALL)}V${wheelY}z`, 120, 'class="skin"'),
  // Inside. The rind in front hides a part of it.
  flat(cutFace, 238, 'class="paper"'), `<clipPath id="face"><path d="${cutFace}"/></clipPath><g clip-path="url(#face)">`, wash('soft5', [['M100 90L152 128V170H100z', 0.6], ['M112 146L210 158V176H112z', 0.4]]), '</g>',
  holes([[160, 118, 6.4, 5.8], [180, 137, 7, 7.4], [186, 116, 3.6, 3.6], [165, 142, 3.4, 3.4]]),
  flat(rind, 206, 'class="skin"'), `<clipPath id="rind"><path d="${rind}"/></clipPath><g clip-path="url(#rind)">`,
  wash('soft5', [['M110 130C140 132 160 124 170 118V200H96C108 180 112 150 110 130z', 0.5], ['M14 146C40 172 90 184 160 178V200H14z', 0.45], ['M14 96H26V170H14z', 0.4]], [['M34 118C46 126 60 132 74 134V176C56 172 42 166 34 160z', 0.6]]), stitches, moons, '</g>',
  `<g class="hair">${flat(wheelTop, 238)}</g>`, `<clipPath id="top"><path d="${wheelTop}"/></clipPath><g clip-path="url(#top)">`, wash('soft5', [['M14 92C20 60 90 50 150 60L200 80V50H10z', 0.32], ['M20 110C40 134 100 140 156 132V150H20z', 0.3]], [['M50 92C60 74 100 68 130 74C130 88 90 104 60 106z', 0.8]]), '</g>',
  cutLine(`${wheelTop}M${wheelX} ${wheelY}L${onWheel(CUT_A)}V${(wheelY + wheelFlat * Math.sin(CUT_A) + TALL).toFixed(1)}M${onWheel(CUT_B)}V${(wheelY + wheelFlat * Math.sin(CUT_B) + TALL).toFixed(1)}`, 1.4),
  // The wedge that came out to meet us
  wash('soft5', [['M170 196L268 190L300 200L280 214L180 214z', 0.95]]),
  cut('M168.4 158.4L221 134.4C246 136 262 144 269.4 154.6V199.6L168.4 209.4z'),
  flat('M170 159L221 136C245 137.6 260 145 267.6 154.6z', 246, 'class="hair"'), flat('M170 160.8L267.8 156V198.4L170 207.8z', 250, 'class="beard"'),
  '<clipPath id="wedge"><path d="M170 160.8L267.8 156V198.4L170 207.8z"/></clipPath><g clip-path="url(#wedge)">', wash('soft5', [['M240 150H280V210H232C246 196 246 170 240 150z', 0.4], ['M166 200L270 188V214H166z', 0.35]]), '</g>', cut('M170 159.4L267.8 154.6V156L170 160.8z'),
  flat('M261 155.4L267.8 155V198.4L261 199z', 150, 'class="skin"'), cutLine('M261 156V199', 0.8),
  holes([[188, 177, 7.6, 7.8], [212, 170, 5, 4.8], [233, 183, 9, 9], [208, 192, 5.4, 5.2], [250, 167, 4, 4], [186, 197, 3, 3]]),
  // A guest
  '<g transform="translate(20 199)">', wash('soft1', [[oval(4, 0.6, 15, 2.4), 0.8]]), cutLine('M-10 -2C-18 1 -24 -4 -32 0', 2.4), '<path d="M-10 -2C-18 1 -24 -4 -32 0" fill="none" stroke="#f00" stroke-width="1"/>',
  ...[cutLine, (d: string) => flat(d, 214, 'class="stone"')].map((paint) => paint('M-11 0C-13 -9 -5 -15 3 -13.6C5 -18 9 -19 12 -17.4C16 -16 19 -12.6 21.6 -10C20.6 -7.6 16 -7 12.6 -6.6C12 -3 10 -1 11.6 0z', 2)),
  cut(oval(8, -18.6, 4.4, 4.6)), bare(oval(8, -18.6, 3.2, 3.4)), cut(`${oval(14.4, -12.6, 1.2, 1.2)}${oval(21.4, -10, 1, 0.9)}`), cut(nib(16, -9, 20, -6, 23, -5.6, 0.5) + nib(16, -9.6, 21, -8, 25, -8.6, 0.5)), cutLine('M7 -7Q10 -6.6 11.6 -4', 0.9), cut(nib(9, -0.6, 13, -2, 17, 0.4, 2.2)), '</g>',
].join('');
const cheeseGrains = grainsFor({
  // Rings under the lamp
  ground: [(x, y) => Math.hypot(x - 150, y - 30), (x, y) => Math.atan2(x - 150, y - 30) * 90],
  skin: [(x, y) => y - wheelFlat * Math.sqrt(Math.max(0.01, 1 - ((x - wheelX) / (wheelR + 2)) ** 2)), (x) => wheelR * Math.asin(Math.max(-0.99, Math.min(0.99, (x - wheelX) / (wheelR + 2))))],
  hair: [(x, y) => Math.hypot(x - wheelX, (y - wheelY) * 2.2) * 0.72, (x, y) => (x + y * 1.6) * 0.8],
  paper: [(x, y) => y - 0.1 * x, (x) => x],
  beard: [(x, y) => y + 0.05 * x, (x) => x],
  moustache: [(x, y) => (x + y) * 0.9],
  cloth: [(x) => x, (_, y) => y],
  metal: [(x, y) => Math.hypot(x - 150, (y - 40) * 1.2)],
  wood: [(x, y) => y + 1.3 * Math.sin(x / 27 + Math.floor(y / 24)) + 0.7 * Math.sin(x / 11 + y / 3)],
  stone: [(x, y) => Math.hypot(x - 44, y - 200)],
});

export const COVERS: Record<string, Cover> = {
  'tansy-row-limebox-2027': { art: alderman, piece: [97, 63, 104, 34, 3], grains: aldermanGrains },
  'whimbrel-eiderdown-2027': { art: train, piece: [30, 44, 104, 46, -2], grains: trainGrains },
  'kilnavrach-gauger-2027': { art: cask, piece: [70, 78, 108, 48, -4], grains: caskGrains },
  'weathervane-alight-2027': { art: pigeon, piece: [70, 42, 98, 46, -3], grains: pigeonGrains },
  'kevin-thrupling-it-2027': { art: windmill, piece: [84, 104, 112, 48, 3], grains: windmillGrains },
  'latchmoor-gates-2027': { art: llama, piece: [98, 78, 104, 34, -3], grains: llamaGrains },
  'duskwarden-2027': { art: cheese, piece: [177, 161, 84, 38, -4], grains: cheeseGrains },
};
