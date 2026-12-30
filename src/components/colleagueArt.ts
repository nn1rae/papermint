import type { Run } from '../engine/engrave';
import type { Look } from '../engine/types';
import { arch, bare, cut, cutLine, edged, flat, nib, oval, wash } from './artKit';

/**
 * Wilbur, Selwyn and Noor. Everybody else is put together from their Look, and these three sat for the engraver:
 * a small head, eyes deep under the lids, and a body that turns to the right. The frame is wider than for the others.
 */
interface Sitting {
  /** Half the width of the cheeks, half the width of the chin, and the height of the chin */
  shape: readonly [number, number, number];
  /** How far the eyes are open, and their slant */
  lids: readonly [number, number];
  nose: readonly [wide: number, high: number];
  /** For every face but a talking one. Without it, the lips are the usual ones. */
  mouth?: string;
  mouthSize: readonly [wide: number, high: number];
  mouthAt: number;
  /** Rows of hairs, their width, the height of the arch, and how far they come down at the nose */
  brow: readonly [number, number, number, number];
  paleBrow?: true;
  /** Folds and wrinkles, cut solid */
  marks: string;
  /** How dark the hair is */
  ink: number;
  back?: string;
  front: string;
  run: Run;
  /** Light and dark in the hair */
  locks?: string;
  /** Over the hair: single hairs, an earring */
  loose?: string;
  body: string;
  /**
   * Where they look in their portrait. Side by side, Wilbur and Noor both look at Selwyn, and he looks down.
   * Nobody says so.
   */
  gaze: readonly [side: number, down: boolean];
}

type Stroke = readonly [x0: number, y0: number, cx: number, cy: number, x1: number, y1: number];
const nibs = (list: readonly Stroke[], w: number) => list.map((s) => nib(...s, w)).join('');
const cloth = (shapes: string) => `<g class="cloth">${shapes}</g>`;
const hairKind = (shapes: string) => `<g class="hair">${shapes}</g>`;

/** Thin lips, pressed together */
const FIRM =
  wash('soft2', [
    ['M95 132C101 136.4 110.4 136.4 115.4 131.6 116 139 96 139.6 95 132z', 0.5],
    [nib(91.4, 126, 89.6, 129.6, 90.4, 133, 2.2), 0.5],
    [nib(119, 125.6, 121, 129, 120.4, 132.6, 2.2), 0.55],
  ]) +
  flat('M94 127.2C98 125.4 101 124.4 103 124.3 104.4 124.3 105 124.8 105.8 124.8 106.6 124.8 107.4 124.2 108.8 124.2 111.4 124.4 114 125.2 116.8 126.8 112 127.2 99 127.6 94 127.2z', 0, 'opacity="0.3"') +
  flat('M95.4 128C100 128.6 111 128.4 115.6 127.6 112.6 131.2 109 132.4 105.2 132.4 101 132.4 98 131.4 95.4 128z', 0, 'opacity="0.2"') +
  cut('M91.4 128.6C94.6 127.2 99 127.1 103 127.2 104.8 127.4 106 127.4 107.6 127.1 111.4 126.7 115.6 126.6 118.8 127.9 115 128.2 110.6 127.9 107.6 128.3 105.8 128.7 104.4 128.7 102.8 128.4 98.8 128.1 95 128.3 91.4 128.6z') +
  cut(nib(98.6, 132.4, 105, 134, 111.6, 132, 0.45));

const BODY =
  'M-34 290C-30 232-14 206 22 192 48 182 70 174 80 160L103 204 126 158C134 170 150 176 168 184 196 196 208 222 212 290z';
/** The far side in the shadow, and the shadow of the head */
const BODY_SHADE = wash('soft5', [
  ['M150 176C196 190 214 220 216 290H150C160 250 162 210 150 176z', 0.55],
  ['M-34 290C-30 250-22 226-6 208 6 226 10 262 8 290z', 0.4],
  ['M74 158H132L128 182 84 186z', 0.5],
], [['M18 196C36 186 56 182 68 176 60 196 40 206 14 214z', 0.22]]);
const SLEEVES = wash('soft2', [
  [nib(24, 290, 20, 250, 34, 214, 5), 0.7],
  [nib(182, 290, 182, 250, 172, 214, 5), 0.6],
  [nib(44, 186, 40, 204, 28, 224, 3), 0.3],
], [[nib(29, 290, 26, 252, 39, 216, 2.4), 0.3]]);

const collar = (near: string, away: string) =>
  cloth(flat(near, 250) + flat(away, 226)) +
  cutLine(near + away, 0.8) +
  wash('soft1', [
    [nib(79, 154, 91, 170, 103, 184, 3), 0.5],
    ['M66 166L84 190 90 187 72 162z', 0.16],
    ['M138 164L122 190 117 187 133 158z', 0.34],
  ]);
const button = (x: number, y: number, r: number) => cut(oval(x, y, r, r)) + bare(oval(x - r / 5, y - r / 4, r * 0.42, r * 0.42));

const LAPELS = 'M62 176L50 200 66 206 58 214C72 236 84 262 90 290M146 176L156 198 144 205 151 212C142 236 136 262 134 290';
const BOW = 'M105 181C96 172 86 170 80 174 78 182 79 192 83 198 91 198 99 192 105 187zM109 181C118 172 126 170 132 173 134 182 132 191 129 196 121 197 114 192 109 187z';
/** Three pieces, a bow that he ties himself, and the good pen with its cap on */
const SUIT = [
  cloth(flat(BODY, 52)),
  BODY_SHADE,
  cloth(flat('M80 158L104 192 128 157 140 172 124 262H92L70 170z', 246)),
  wash('soft2', [['M84 160L108 190 126 160 130 172 112 214 104 214 80 172z', 0.3], [nib(112, 206, 114, 232, 112, 262, 1.6), 0.35]]),
  cloth(flat('M66 170L70 176C84 196 98 216 110 232 118 214 128 194 138 178L142 170 160 290H40z', 68)),
  wash('soft2', [[nib(110, 232, 112, 260, 111, 290, 2.6), 0.7], [nib(68, 176, 86, 204, 109, 234, 3), 0.4]]),
  button(116, 244, 2.6),
  button(117, 262, 2.6),
  cloth(
    flat('M80 158C74 164 68 170 62 176L50 200 66 206 58 214C72 236 84 262 90 290H22L30 200z', 44) +
      flat('M126 158C132 164 138 170 146 176L156 198 144 205 151 212C142 236 136 262 134 290H190L176 196z', 40)
  ),
  wash('soft2', [[nib(62, 176, 74, 220, 96, 290, 4), 0.5], [nib(146, 176, 146, 220, 130, 290, 4), 0.5]], [[nib(56, 216, 70, 238, 86, 290, 1.8), 0.5]]),
  cutLine(LAPELS, 1),
  bare(nib(60.5, 177, 54, 188, 52, 199, 0.9) + nib(60.6, 214.6, 75, 238, 92, 289, 1)),
  SLEEVES,
  collar('M79 151C86 160 96 170 105 181L92 194C84 186 76 178 71 169 72 162 75 156 79 151z', 'M126 150C121 160 114 170 108 181L121 192C128 184 134 176 137 168 136 160 131 154 126 150z'),
  cloth(flat(BOW, 34)),
  cutLine(BOW, 0.8),
  bare(nibs([[84, 177, 93, 178, 102, 183], [84, 192, 92, 190, 101, 186], [128, 177, 120, 178, 112, 183]], 0.8)),
  cut('M103 179C106 178 109 178 111 179 112 183 112 187 111 190 108 191 106 191 103 190 102 186 102 182 103 179z'),
  bare(nib(104.4, 181, 104, 185, 104.6, 189, 0.7)),
  `<g transform="rotate(7 168 220)">${bare('M164.6 200.6C166 199 170 199 171.4 200.6V223H164.6z')}${cut('M168.6 203h1.7v15.4c0 1.6-1.7 1.6-1.7 0zM164.6 219.4h6.8v1.4h-6.8z')}</g>`,
  bare(nib(156, 221.4, 168, 222.4, 181, 227.4, 1.3)),
  cut(nib(156, 223.4, 168, 224.4, 181, 229.4, 1)),
].join('');

const ribs = (from: number, to: number) =>
  Array.from({ length: 24 }, (_, i) => {
    const [x, y] = [from + ((to - from) * i) / 23, 176 + i * 5];
    return nib(x, y, x + 4, y - 0.8, x + 9, y - 1, 0.55);
  }).join('');
const CARDIGAN = [
  cloth(flat(BODY, 92)),
  BODY_SHADE,
  cloth(flat('M80 150C86 160 118 160 125 149L132 164C132 180 126 210 120 290H92C88 220 78 184 72 168z', 236)),
  wash('soft2', [['M80 156C92 168 114 168 126 154L130 168C116 180 92 180 76 168z', 0.42], [nib(108, 182, 112, 230, 108, 290, 3), 0.22], [nib(92, 184, 98, 230, 98, 290, 3), 0.28]]),
  cutLine('M78 163C90 174 116 173 129 161', 0.9),
  cloth(flat('M76 158C70 164 66 168 62 173 74 200 88 236 92 290H80C74 240 62 204 48 180z', 62) + flat('M126 156C132 162 138 168 142 172 134 200 124 236 122 290H134C138 240 146 206 156 180z', 50)),
  cut(ribs(56, 82) + ribs(140, 122)),
  cutLine('M62 173C74 200 88 236 92 290M142 172C134 200 124 236 122 290', 0.8),
  SLEEVES,
  // The cord. What hangs on it is the player's, once the archive is open.
  cutLine('M82 164C88 190 98 206 107 213M126 161C122 188 114 204 107 213', 1),
].join('');
/** On the cord round Noor's neck */
export const ARCHIVE_KEY =
  cutLine(oval(107, 218, 4.6, 4.6), 2) + cut('M106 222.4h2.4V242h-2.4zM108 234h4.4v2.6H108zM108 239h3.6v2.4H108z') + bare(nib(106.7, 223, 106.9, 232, 106.7, 241, 0.5));

/** His tie is in the filing cabinet. */
const JUMPER = [
  cloth(flat(BODY, 96)),
  BODY_SHADE,
  cloth(flat('M80 156L106 196 128 155 138 168 110 226 70 170z', 240)),
  wash('soft2', [['M82 160L105 194 126 160 129 170 106 208 80 172z', 0.4]]),
  cloth(flat('M66 170L72 168C84 192 98 212 110 224 120 208 130 190 137 167L144 171C138 196 126 218 111 238 94 222 76 200 66 170z', 76)),
  SLEEVES,
  collar('M79 149C84 162 93 174 102 185L85 199C78 191 71 182 68 171 70 162 74 154 79 149z', 'M127 148C123 161 115 173 109 184 113 188 117 191 122 194 129 186 136 177 139 167 137 159 132 152 127 148z'),
  cutLine('M106 188C107 200 109 212 110 224', 0.6),
  button(107.4, 203, 1.5),
].join('');

/** One short lock, thick to the end, with a light side and a dark side */
function lock([x0, y0, cx, cy, x1, y1]: Stroke, w: number, seed: number): string {
  const edge = (side: 1 | -1) =>
    Array.from({ length: 25 }, (_, i) => {
      const t = i / 24;
      const [x, y] = [[x0, cx, x1], [y0, cy, y1]].map(([a, b, c]) => (1 - t) ** 2 * a + 2 * t * (1 - t) * b + t * t * c);
      const [dx, dy] = [[x0, cx, x1], [y0, cy, y1]].map(([a, b, c]) => (1 - t) * (b - a) + t * (c - b));
      const half = (side * w * (t > 0.9 ? Math.sqrt(Math.max(0.03, 1 - ((t - 0.9) / 0.1) ** 2)) : 1 + 0.08 * Math.sin(i * 1.4 + seed))) / Math.hypot(dx, dy);
      return `${(x - dy * half).toFixed(1)} ${(y + dx * half).toFixed(1)}`;
    });
  const d = `M${[...edge(1), ...edge(-1).reverse()].join('L')}z`;
  const beside = (by: number) => [x0 + w * by, y0, cx + w * by, cy, x1 + w * by, y1] as const;
  return hairKind(flat(d, 46)) + wash('soft1', [[nib(...beside(0.7), w * 0.4), 0.8]], [[nib(...beside(-0.3), w * 0.5), 0.42]]) + cutLine(d, 0.5);
}
const LOCKS = [
  ...Array.from({ length: 13 }, (_, i): Stroke => {
    const turn = ((-104 + (i * 208) / 12) * Math.PI) / 180;
    const [s, c, long] = [Math.sin(turn), Math.cos(turn), 24 + 4 * Math.sin(i * 2.3)];
    return [100 + s * 31, 72 - c * 28, 100 + s * (39 + long * 0.45), 70 - c * (38 + long * 0.36), 100 + s * (44 + long * 0.36), 76 - c * (34 + long * 0.2) + Math.abs(s) * 8];
  }),
  // Over the forehead
  ...([[74, 48, 62, 54, 64, 79], [86, 42, 77, 47, 75, 68], [100, 40, 94, 48, 89, 64], [112, 41, 113, 50, 104, 66], [123, 45, 128, 52, 120, 68], [131, 52, 140, 58, 136, 79]] satisfies Stroke[]),
].map((stroke, i) => lock(stroke, 4.75, i)).join('');

/** Strands that lie over each other */
const strandsIn = (light: readonly Stroke[], w: number, bright: number, dark: number) =>
  wash('soft1', [[nibs(light.map(([a, b, c, d, e, f]) => [a + w * 0.7, b, c + w * 0.7, d, e + w * 0.7, f]), w * 0.7), dark]], [[nibs(light, w), bright]]);

export const COLLEAGUES: Record<NonNullable<Look['colleague']>, Sitting> = {
  wilbur: {
    shape: [35.5, 16, 150], lids: [0.88, 0], nose: [1.2, 1.04], mouthSize: [1.06, 1.1], mouthAt: 1.5,
    brow: [3, 0.85, 2.6, 1.8], marks: '', ink: 42, gaze: [2, false],
    front: 'M62 90C58 76 60 58 67 48 76 38 90 35 101 35 118 35 131 41 137 52 141 64 140 78 138 90 137 82 136 76 133 71 128 66 116 62 101 62 86 62 74 64 68 70 65 76 63.6 83 62 90z',
    run: (x, y) => Math.atan2(x - 100, 96 - y) * 22 + Math.hypot(x - 100, y - 84) * 0.8,
    loose: LOCKS,
    body: JUMPER,
  },
  selwyn: {
    shape: [33, 13, 153], lids: [0.81, 5], nose: [1.1, 1.14], mouth: FIRM, mouthSize: [0.98, 1], mouthAt: 3.5,
    brow: [3, 0.7, 3.6, 1.5], paleBrow: true, ink: 236, gaze: [0.4, true],
    marks: nibs([
      [80, 70, 98, 65.4, 118, 70.4], [84, 75.6, 99, 71.6, 118, 76], [78, 97.6, 74.6, 97.6, 72, 95], [78, 100, 74.6, 102, 73, 103],
      [128, 97.6, 131, 97.6, 133, 95.6], [81, 105, 88, 110, 96.6, 105], [110.6, 105, 117, 109.6, 124.6, 104.6],
      [94.6, 113.6, 87, 119, 86, 127], [118, 113.4, 124, 118.6, 123.8, 126.6], [101.6, 84, 101, 88, 102, 91], [105.6, 84, 106.4, 87.6, 105.6, 91],
    ], 0.6),
    front: 'M66 106C54 100 50 88 53 78 50 66 56 50 68 42 84 30 116 28 131 40 145 48 148 64 143 78 142 86 140 92 136 97 136.6 88 136 80 133.6 73 131 60 124 53 114 51 102 49 92 54 84 62 77 68 73 74 71.6 82 70.6 90 69.6 98 66 106z',
    run: (x, y) => arch(x + 1.8 * Math.sin(y / 9), y, 126, 92, 0.9),
    locks: strandsIn([[122, 46, 96, 34, 70, 62], [130, 48, 104, 30, 64, 58], [112, 50, 88, 48, 72, 78], [60, 72, 56, 84, 62, 100], [66, 66, 60, 82, 67, 98]], 3.4, 0.55, 0.42),
    loose:
      bare(nibs([[62, 70, 50, 78, 50, 92], [60, 86, 52, 96, 55, 107], [70, 44, 78, 34, 92, 31], [118, 32, 132, 34, 141, 46], [143, 72, 149, 84, 142, 96]], 0.9)) +
      cut(nibs([[64, 74, 55, 82, 54, 94], [84, 60, 94, 50, 108, 49], [70, 50, 84, 38, 104, 35]], 0.5)),
    body: SUIT,
  },
  noor: {
    shape: [35.5, 16, 149], lids: [0.85, 1], nose: [1.16, 1.14], mouth: FIRM, mouthSize: [0.98, 1.18], mouthAt: 2,
    brow: [4, 0.8, 3, 2.1], ink: 58, gaze: [-2.5, false],
    // She has been here for twenty years.
    marks: nibs([
      [94.6, 114, 88.8, 118.4, 87.4, 124.6], [117.8, 113.6, 122.2, 117, 122.4, 122], [78.6, 98, 75, 99.4, 72, 98.6],
      [111, 104.6, 117, 108, 123, 104.2], [82, 105, 89, 108.6, 96, 104.6],
    ], 0.45),
    // A knot, low on the neck
    back: 'M70 112C74 120 74 130 70 137 66 143 58 144 52 140 46 135 45 126 49 119 54 111 63 108 70 112z',
    front: 'M62 104C50 74 60 44 90 35 124 28 148 50 142 88 142 96 140 102 137 106 138 94 137 84 133 76 126 66 112 62 97 57 86 63 76 70 72.6 80 70 90 70 98 66 107z',
    run: (x, y) => (y > 108 && x < 72 ? Math.hypot(x - 78, y - 108) + 1.3 * Math.sin((x + y) / 7) : arch(x, y, 96, 100, 0.92) + 1.2 * Math.sin((x + y) / 9)),
    locks:
      strandsIn([[95, 56, 84, 62, 71, 82], [93, 53, 76, 60, 67, 88], [90, 50, 70, 60, 63, 94]], 2.6, 0.62, 0.3) +
      strandsIn([[100, 54, 122, 58, 138, 84], [102, 48, 130, 54, 142, 82]], 2.6, 0.26, 0.5),
    loose: cut(nibs([[70, 104, 66, 116, 70, 126], [138, 102, 143, 112, 139, 121], [60, 70, 54, 82, 56, 96]], 0.7)) + edged('M136.6 116h.1', 6),
    body: CARDIGAN,
  },
};
