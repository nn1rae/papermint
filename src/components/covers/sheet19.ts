import type { Run } from '../../engine/engrave';
import type { Look } from '../../engine/types';
import { dim, flat, glow, ground, letters, type Cover } from '../artKit';
import { bare, cut, cutLine, grainsOf, nib, portraitArt, SOFT, wash } from '../portraitArt';
import { furry, grainsFor } from './kit';

const HERMIT: Look = { skin: 2, hair: 'bald', tone: 'grey', top: 'jumper', colour: 'brown', face: 'long', lines: true };
/** Where he sits in the picture: left, top and size */
const SEAT = [6, 8, 1.08] as const;
const seated = (run: Run): Run => (x, y, fine) => run((x - SEAT[0]) / SEAT[2], (y - SEAT[1]) / SEAT[2], fine) * SEAT[2];

const beard = 'M61 92C61 108 52 118 46 132C38 150 42 168 48 182C54 198 66 206 76 222C84 232 92 240 102 246C112 240 120 230 128 220C138 206 150 196 155 180C160 164 162 148 154 132C148 118 140 108 139 92C136 104 132 114 122 118C114 121 108 119 101 119C94 119 86 121 78 118C68 114 64 104 61 92z';
const lip = 'M101 117C108 111 118 113 126 119C132 124 138 124 143 119C142 129 136 134 127 134C117 134 107 131 101 125C95 131 85 134 75 134C66 134 60 129 59 119C64 124 70 124 76 119C84 113 94 111 101 117z';
const hood = 'M100 14C132 14 158 38 162 78C166 108 172 128 182 146C166 152 154 156 146 166C152 140 146 118 142 96C140 66 126 50 101 50C76 50 62 66 60 96C56 118 50 140 56 166C48 156 36 152 20 146C30 128 36 108 40 78C44 38 68 14 100 14z';

const hang: Run = (x, y) => (x - 101) * (1 + Math.max(0, y - 150) * 0.004) + 3.2 * Math.sin(y / 9) * Math.tanh((x - 101) / 12);
const comb: Run = (x, y) => (y - 6 * Math.exp(-(((Math.abs(x - 101) - 28) / 14) ** 2))) * 1.15;
const sack: Run = (x, y) => Math.hypot(x - 101, (y - 96) * 0.94);
const rock: Run = (x, y) => y * 0.9 + 3 * Math.sin(x / 13) + 1.6 * Math.sin((x + y) / 7);

const brow = (x: number, way: number) => nib(x, 84, x + way * 12, 75, x + way * 25, 86, 7);
const bee = (x: number, y: number, turn: number) => `<g transform="translate(${x} ${y}) rotate(${turn})">${[
  bare('M-1 -3C-6 -10 -1 -13 2 -4zM3 -4C4 -12 10 -11 5 -3z'), cutLine('M-1 -3C-6 -10 -1 -13 2 -4zM3 -4C4 -12 10 -11 5 -3z', 0.8),
  cut('M-7 0C-7 -5 7 -5 8 0C7 5 -7 5 -7 0z'), bare('M-3 -3.4H-1V3.4H-3zM1.6 -3.4H3.6V3.4H1.6z'), cutLine('M8 -1L11 -4M8 0L12 -1', 0.7),
].join('')}</g>`;
const finger = (x: number, y: number) => cut(`M${x} ${y}C${x} ${y - 5} ${x + 19} ${y - 5} ${x + 19} ${y}C${x + 19} ${y + 5} ${x} ${y + 5} ${x} ${y}z`) +
  flat(`M${x + 1.4} ${y}C${x + 1.4} ${y - 3.4} ${x + 17.4} ${y - 3.4} ${x + 17.4} ${y}C${x + 17.4} ${y + 3.4} ${x + 1.4} ${y + 3.4} ${x + 1.4} ${y}z`, 214, 'class="skin"') + bare(`M${x + 12} ${y - 2}h4v3.6h-4z`, 0.8);

/** He has been asked straight out, and he has put it in writing. */
const hermit = () => [
  SOFT, ground(64), glow(120, 80, 130, 110, 0.4),
  // The hermitage, which was built to look as if nobody had built it
  cut('M-10 -10H310V236H282C290 170 280 96 246 52C214 14 168 6 118 8C66 10 30 40 14 92C4 130 6 180 12 236H-10z'),
  flat('M-10 -10H310V236H285C293 168 283 94 248 50C215 11 168 3 118 5C64 7 27 38 11 91C1 130 3 180 9 236H-10z', 138, 'class="stone"'),
  cutLine('M-10 60L16 70M22 14L44 42M84 -10L90 8M150 -10L148 6M212 -10L200 14M262 14L240 40M310 60L268 82M310 128L284 134M310 184L288 186M-10 128L6 130M-10 186L6 184', 2.2),
  wash('soft5', [['M250 50C285 94 295 168 287 236H310V30z', 0.45]], [['M20 20C60 -4 130 -6 180 2L176 8C120 2 60 10 26 44z', 0.4]]),
  // Ferns, that came by themselves
  cut([[262, 62, 26], [270, 78, 34], [30, 40, 150]].map(([x, y, turn]) => [-34, -14, 6, 26].map((lean) => { const a = ((turn + lean + 60) * Math.PI) / 180; return nib(x, y, x + Math.cos(a) * 12 + 3, y + Math.sin(a) * 12, x + Math.cos(a) * 24, y + Math.sin(a) * 26, 3); }).join('')).join('')),
  `<g transform="translate(${SEAT[0]} ${SEAT[1]}) scale(${SEAT[2]})">`,
  portraitArt(HERMIT, { glance: 3, over: [
    // The robe
    flat('M-6 260C-4 196 20 166 58 150H144C184 166 206 196 208 260z', 104, 'class="cloth"'), cutLine('M-6 260C-4 196 20 166 58 150M144 150C184 166 206 196 208 260', 1.4),
    wash('soft5', [['M150 156C180 172 204 200 208 260H176C180 220 170 186 150 156z', 0.6]], [['M10 230C14 196 30 178 50 168C36 190 28 214 28 240z', 0.35]]),
    wash('soft5', [['M56 100C50 140 80 200 104 214C140 200 160 150 146 100z', 0.4]]),
    furry('hermitBeard', 'beard', beard, 226, hang, 1.7, wash('soft5', [['M136 100C160 140 156 180 106 246H172V100z', 0.4], ['M62 124C78 142 126 142 142 124L138 146H66z', 0.45]]) +
      wash('soft1', [[[[-34, 150, 186], [-24, 160, 204], [-13, 146, 182], [-5, 178, 226], [6, 150, 190], [15, 172, 214], [25, 146, 178], [35, 156, 190]].map(([hair, from, to]) => nib(101 + hair, from, 101 + hair + 5, (from + to) / 2, 101 + hair * 0.86, to, 3.4)).join(''), 0.4]])),
    cut([[-30, 140, 172], [-18, 168, 206], [-9, 150, 188], [1, 172, 220], [11, 144, 178], [20, 166, 204], [30, 142, 172]].map(([hair, from, to]) => nib(101 + hair, from, 101 + hair - 4, (from + to) / 2, 101 + hair * 0.88, to, 1)).join('')),
    wash('soft2', [['M60 126C70 142 92 142 101 130C110 142 134 142 142 126L138 138H64z', 0.6]]),
    furry('hermitLip', 'moustache', lip, 236, comb, 1.4, wash('soft2', [[nib(101, 115, 102, 121, 101, 127, 3), 0.6]])),
    // The hood
    cut(hood), flat('M100 17C130 17 155 40 159 78C162 108 168 128 177 144C164 148 154 152 148 159C152 136 148 116 144 96C142 64 127 47 101 47C75 47 60 64 58 96C54 116 50 136 54 159C48 152 38 148 25 144C34 128 40 108 43 78C47 40 70 17 100 17z', 122, 'class="wood"'),
    wash('soft2', [['M58 98C60 66 76 48 101 48C126 48 141 66 143 98C136 74 124 60 101 60C78 60 66 74 58 98z', 0.75], ['M132 24C152 40 158 70 162 100L172 140L150 154C152 130 148 112 146 90C144 60 140 40 132 24z', 0.5]], [['M52 60C58 36 76 24 96 22C78 34 66 46 58 66z', 0.5]]),
    // He has a good deal of eyebrow
    cut(brow(95, -1) + brow(107, 1)), bare(nib(92, 83, 84, 78, 74, 84, 2.2) + nib(110, 83, 118, 78, 128, 84, 2.2)),
  ].join('') }), '</g>',
  // The slate
  '<g transform="rotate(5 232 150)">', dim(240, 190, 60, 14, 0.8),
  cut('M182 108H286V188H182z'), flat('M184 110H284V186H184z', 168, 'class="metal"'), cutLine('M184 110L192 118M284 110L276 118M184 186L192 178M284 186L276 178', 1.1),
  cut('M191 117H277V179H191z'), flat('M193 119H275V177H193z', 26, 'class="ground"'),
  letters(204, 146, 25, 'NOT').replace('rgb(0,0,0)', '#f00'), letters(219, 169, 25, 'ME').replace('rgb(0,0,0)', '#f00'), bare(nib(218, 173.4, 236, 171.6, 252, 173, 2)),
  [136, 146.4, 156.8].map((y) => finger(175, y)).join(''), '</g>',
  // Two of the bees, and the newt
  bee(214, 58, -18), bee(243, 80, 24), cutLine('M203 62C196 66 192 60 186 64', 0.8),
  cut('M214 221C224 214 240 212 256 213C262 208 274 208 280 213C276 219 266 220 258 219C244 219 230 222 214 221z'), cutLine('M254 218L250 225M262 219L266 226M246 214L241 208M260 211L263 205', 2), bare('M272 211.6a1.2 1.2 0 1 0 .1 0zM232 216.6L248 215V216.2L234 218z'),
].join('');

const [, skin, , , , cloth] = grainsOf(HERMIT, false, SEAT);
const hermitGrains = grainsFor({
  skin: skin!, cloth: cloth!, beard: [seated(hang)], moustache: [seated(comb)], wood: [seated(sack), (x, y) => x * 0.7 + y * 0.7],
  stone: [rock], metal: [(x, y) => y * 1.03 + 0.8 * Math.sin(x / 12)],
});

export const COVERS: Record<string, Cover> = {
  'tarryfield-cobble-2032': { art: hermit, piece: [66, 78, 72, 48, -4], grains: hermitGrains },
};
