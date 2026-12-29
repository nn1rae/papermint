import type { Run } from '../../engine/engrave';
import { dim, flat, glow, ground, stroke, type Cover } from '../artKit';
import { bare, cut, cutLine, grainsOf, nib, portraitArt, SOFT, strands, wash } from '../portraitArt';
import { grainsFor, mirror } from './kit';

/** Three bedsheet ghosts in a line-up. The third one wears boots. */
const ghostSheet = 'M0 0C16 0 25 12 27 29C28 42 32 52 37 66C42 90 43 124 45 152C40 158 36 151 30 154C25 158 21 161 15 157C10 153 6 153 0 157C-5 161 -11 161 -16 156C-21 152 -26 153 -31 157C-36 160 -41 157 -45 152C-43 124 -42 90 -37 66C-32 52 -28 42 -27 29C-25 12 -16 0 0 0z';
/** Folds that start under the chin and open towards the hem: where each one hangs from, where it ends, and how deep it is */
const ghostFolds: [number, number, number, number][] = [[-22, 58, -36, 6], [-13, 66, -22, 7], [-2, 62, -5, 6], [9, 68, 10, 8], [19, 56, 24, 7], [27, 62, 38, 6]];
const ghost = (id: string, place: string, eyes: string) =>
  `<g transform="${place}"><clipPath id="${id}"><path d="${ghostSheet}"/></clipPath>${cutLine(ghostSheet, 2.2)}<g clip-path="url(#${id})">${flat('M-60-10H60V170H-60z', 250, 'class="cloth"')}` +
  wash('soft5', [['M14 -6C24 20 24 40 32 60C40 90 38 130 40 170H70V-10z', 0.62], ['M-30 40C-20 54 20 54 30 40L34 66C14 60 -14 60 -34 66z', 0.42], ['M-50 140H50V170H-50z', 0.34]]) +
  wash('soft2', [[ghostFolds.map(([x, y, end, wide]) => `M${x} ${y}Q${(x + end) / 2 - 1} 110 ${end - wide / 2} 166H${end + wide / 2}Q${(x + end) / 2 + 3} 110 ${x} ${y}z`).join(''), 0.66]], [[ghostFolds.map(([x, y, end, wide]) => nib(x - 3, y + 14, (x + end) / 2 - wide * 0.8, 116, end - wide * 1.1, 164, 3)).join(''), 0.8], ['M-20 24C-20 10 -10 3 0 3C6 3 8 8 0 12C-8 16 -14 24 -16 34z', 0.8]]) +
  `${cut(ghostFolds.map(([x, y, end]) => nib(x, y - 4, (x + end) / 2 - 1, 108, end, 162, 1.1)).join('') + nib(-29, 44, -26, 58, -12, 68, 0.9) + nib(-27, 38, -22, 50, -10, 57, 0.7) + nib(29, 42, 27, 58, 14, 70, 0.9))}</g>${eyes}</g>`;
/** Two holes that somebody cut with kitchen scissors. There is nobody behind them. */
const ghostHoles = cut('M-16 27C-16 20 -12 17.6 -9.6 19C-6 20.6 -5.4 27 -6.6 31C-7.6 35 -11 36 -13.4 34C-15.4 32 -16 30 -16 27zM5.6 26C5.6 20.6 8 18 10.8 18.4C14 19 16 23 15.6 28C15.2 33 12.6 35.4 10 34.8C7 34 5.6 30 5.6 26z');
const ghostStare = cut('M-20 27.6C-19.6 20 -15 18 -11.4 18.4C-6.4 19 -3.8 23 -4.2 28C-4.6 33.6 -8 36 -12.4 35.8C-17 35.6 -20 32.6 -20 27.6zM4 28C4 22 7.4 18.4 12 18.4C17 18.4 20 22.4 19.8 27.6C19.6 32.8 16 36 11.8 35.8C7 35.6 4 32.6 4 28z') +
  bare('M-18.4 27.6Q-12 21.4 -5.6 27.6Q-12 33.8 -18.4 27.6zM5.6 27.6Q12 21.4 18.4 27.6Q12 33.8 5.6 27.6z') + cut('M-17 27.4a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0 -6.8 0zM7 27.4a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0 -6.8 0z') + bare('M-15.6 26a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0zM8.4 26a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0z');
/** A work boot from the front, with the toe out to the left */
const workBoot = flat('M-10 -44H10C10 -30 12 -14 13 -4H-33C-35 -14 -28 -19 -20 -20C-14 -22 -11 -28 -10 -36z', 92, 'class="metal"') + wash('soft1', [['M2 -44H12L14 -4H4zM-34 -9H14V-4H-34z', 0.7]], [['M-30 -12C-28 -17 -21 -19 -17 -17C-20 -13 -25 -11 -30 -12z', 0.8]]) +
  cutLine('M-10 -44H10C10 -30 12 -14 13 -4H-33C-35 -14 -28 -19 -20 -20C-14 -22 -11 -28 -10 -36z', 1.3) + cut('M-36 -5H14V4H4V1H-3V4H-32C-35 3 -36 0 -36 -5z') + bare('M-34 -4H13V-2.8H-34z') + cutLine('M-19 -19C-14 -15 -13 -9 -15 -5', 1.2) + cutLine('M-11 -23L6 -25M-10 -29L7 -31M-9 -35L8 -37', 3) + bare('M-11 -23.6L6 -25.6V-24.2L-11 -22.2zM-10 -29.6L7 -31.6V-30.2L-10 -28.2zM-9 -35.6L8 -37.6V-36.2L-9 -34.2z');
const ghosts = () => [
  SOFT, ground(92), glow(130, 60, 190, 130, 0.3), dim(300, 40, 110, 200, 0.5), dim(0, 0, 80, 120, 0.4),
  // The wall that shows how tall a suspect is
  cutLine([-46, -16, 14, 44, 74, 104, 134].map((y) => `M-400 ${y}H1000`).join(''), 1.1), cutLine(Array.from({ length: 30 }, (_, i) => `M96 ${8 + i * 6}h${i % 5 === 1 ? 9 : 5}M193 ${8 + i * 6}h${i % 5 === 1 ? 9 : 5}`).join(''), 1),
  flat('M-400 168H1000V400H-400z', 214, 'class="paper"'), cut('M-400 166.4H1000V168.4H-400z'), wash('soft5', [['M-400 168H1000V178H-400z', 0.5]]),
  wash('soft2', [['M8 200C40 194 100 196 112 206C100 214 30 214 8 200zM102 200C130 194 194 196 206 206C190 214 120 214 102 200zM196 212C230 206 296 208 312 218C290 226 210 224 196 212z', 0.8]]),
  ghost('g1', 'translate(53 48)', ghostHoles), ghost('g2', 'translate(147 48)', ghostHoles),
  cut('M222 160H272L268 182H226z'), '<g transform="translate(233 214) scale(0.94)">', workBoot, '</g><g transform="translate(260 214) scale(-0.94 0.94)">', workBoot, '</g>',
  ghost('g3', 'translate(246 12) scale(1.08 1.07)', ghostStare),
].join('');
/** The middle and the crown of the ghost at this place */
const ghostAt = (x: number) => (x < 100 ? [53, 48] : x < 197 ? [147, 48] : [246, 12]);
const ghostGrains = grainsFor({
  // Over the head in bows, and straight down the folds
  cloth: [
    (x, y) => {
      const [middle, top] = ghostAt(x);
      const [u, down] = [(x - middle) / 45, y - top];
      return y + 11 * u * u * (down < 50 ? 1.6 - down * 0.012 : 1) + 1.1 * Math.sin(u * 11) * Math.min(1, Math.max(0, (down - 50) / 40));
    },
    (x, y) => {
      const [middle, top] = ghostAt(x);
      return ((x - middle) * 46) / (22 + Math.max(0, y - top) * 0.17);
    },
  ],
  metal: [(x, y) => y + 0.012 * (x - 246) ** 2, (x, y) => x + y * 0.3],
  paper: [(_, y) => y * 0.92, (x, y) => (x - 150) / (0.5 + (y - 120) / 110)],
});

/** A very old tortoise sits for an official portrait, and looks down on you. */
const plateRings = (corners: [number, number][], x: number, y: number) => {
  const ring = (k: number) => `M${corners.map(([a, b]) => `${(x + (a - x) * k).toFixed(1)} ${(y + (b - y) * k).toFixed(1)}`).join('L')}z`;
  // One ring for every few years, and the smooth old middle
  return cutLine([0.84, 0.7, 0.57, 0.45].map(ring).join(''), 0.8) + cutLine(ring(1), 3.2);
};
const shellPlates: [corners: [number, number][], x: number, y: number][] = [
  [[[241, 148], [257, 97], [325, 107], [391, 171], [362, 223], [263, 200]], 304, 154],
  [[[105, 152], [118, 103], [77, 116], [27, 179], [15, 222], [75, 200]], 68, 160],
  [[[241, 148], [257, 97], [227, 66], [160, 66], [110, 104], [105, 152]], 190, 104],
];
const tortoiseHead = 'M203 98C202 114 194 124 180 127C158 126 128 130 105 128C92 124 86 114 85 94C78 88 71 78 74 64C77 50 90 45 102 46C120 38 146 34 166 41C188 48 202 72 203 98z';
const tortoiseNeck = 'M97 112C100 122 101 129 98 136C94 146 100 151 101 158C98 168 100 173 101 180C96 190 97 196 97 203C92 214 92 220 92 228C90 280 86 340 80 400C140 400 200 400 250 400C240 340 226 270 221 214C222 204 218 197 214 191C216 181 214 175 210 169C212 159 210 153 206 147C208 138 206 130 204 104C170 120 130 120 97 112z';
/** A crease in old skin: wide where it starts, and gone where it ends */
const crease = ([x, y, x2, y2, sag, wide]: number[]) => `M${x} ${y}Q${(x + x2) / 2} ${(y + y2) / 2 + sag} ${x2} ${y2}Q${(x + x2) / 2} ${(y + y2) / 2 + sag + wide} ${x} ${y + wide}z`;
const creases = [[97, 135, 170, 146, 12, 4], [206, 126, 142, 157, 11, 4], [100, 157, 164, 168, 9, 4], [209, 147, 138, 177, 8, 4], [100, 179, 168, 187, 6, 4], [213, 169, 142, 197, 6, 4], [96, 202, 166, 207, 3, 4], [217, 191, 138, 216, 3, 4], [91, 223, 164, 226, 0, 4]].map(crease).join('');
const tortoiseEye = (x: number, y: number, size: number) =>
  `<g transform="translate(${x} ${y}) scale(${size})">${bare('M-14 0C-8 -7 8 -9 15 -3C10 8 -7 10 -14 0z')}${cut('M-6.6 -0.4a6.6 6.6 0 1 0 13.2 0a6.6 6.6 0 1 0 -13.2 0z')}${bare('M-4.4 -2.8a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0z')}${cut('M-17 1.6C-10 -8.6 8 -12.4 18 -2.6C9 -7.6 -7 -5.8 -17 1.6z')}${cutLine('M-14 0C-7 10 10 8 15 -3', 0.9)}</g>`;
const tortoise = () => [
  SOFT, ground(56), glow(70, 60, 150, 130, 0.34), dim(300, 0, 120, 90, 0.6),
  // The shell behind the head
  flat('M-8 262C4 170 70 66 206 64C330 66 420 150 420 262V400H-8z', 150, 'class="stone"'), wash('soft5', [['M200 60C330 66 430 150 420 262V300H290C300 200 280 120 200 60z', 0.5], ['M84 70C96 50 200 56 214 100V230H90z', 0.6]], [['M40 170C60 130 80 116 104 110C98 140 90 170 60 196z', 0.4], ['M262 104L318 112L340 136C310 130 280 124 258 132z', 0.4]]),
  shellPlates.map(([corners, x, y]) => plateRings(corners, x, y)).join(''), cutLine('M-8 262C4 170 70 66 206 64C330 66 420 150 420 262', 2),
  // The dark inside it, and its rim
  cut('M-20 262C20 206 70 180 150 178C240 180 290 206 330 262V400H-20z'), cut('M-69 400Q-60 296 -26 249C20 194 70 164 150 162C240 164 290 194 336 249Q370 296 379 400L362 400Q352 306 322 260C284 210 236 184 150 182C74 184 24 210 -12 260Q-44 306 -52 400z'),
  flat('M-66 400Q-57 297 -24 251C22 196 71 166.6 150 164.6C239 166.6 288 196 334 251Q367 297 376 400L365 400Q355 304 325 258C286 208 237 181.4 150 179.4C73 181.4 23 208 -15 258Q-47 304 -55 400z', 205, 'class="cloth"'),
  cutLine('M14 206L27 228M52 182L65 205M250 181L240 204M291 206L279 228', 1.4),
  // The neck
  `<clipPath id="neck"><path d="${tortoiseNeck}"/></clipPath>`, cutLine(tortoiseNeck, 2.4), '<g clip-path="url(#neck)">', flat('M60 90H270V400H60z', 226, 'class="skin"'),
  wash('soft5', [['M178 100C196 150 192 200 206 300H260V90z', 0.6], ['M80 104H214V132C180 152 120 152 90 134z', 0.7]]), wash('soft2', [[creases, 0.7]], [[[[104, 150, 134, 158, 160, 156], [106, 172, 136, 180, 160, 178], [104, 194, 134, 200, 158, 198], [102, 216, 130, 220, 156, 218]].map(([a, b, c, d, e, f]) => nib(a, b, c, d, e, f, 4)).join(''), 0.9]]), cut(creases), '</g>',
  // The head
  `<clipPath id="face"><path d="${tortoiseHead}"/></clipPath>`, cutLine(tortoiseHead, 2.4), '<g clip-path="url(#face)">', flat('M60 20H220V140H60z', 236, 'class="skin"'),
  wash('soft5', [['M176 40C194 70 190 110 172 134H220V36z', 0.6], ['M80 116C120 126 170 122 206 108V140H80z', 0.55]], [['M88 58C104 44 140 40 158 44C150 56 110 58 92 66z', 0.8]]),
  wash('soft2', [['M150 66C160 56 186 58 192 72C196 84 184 92 170 90C158 88 148 78 150 66z', 0.4], ['M74 62C82 58 94 62 95 72C94 80 84 84 76 78z', 0.36], [nib(94, 104, 140, 100, 188, 114, 5), 0.4]], [[nib(156, 58, 172, 47, 194, 60, 3), 0.8], ['M172 94C180 90 192 92 194 98C188 104 178 102 172 94z', 0.6]]), '</g>',
  // Its scales, a beak, and what is under the eyes at this age
  cutLine('M106 47L112 56L128 57L142 49L160 51M112 56L103 62M128 57L135 67L148 63M142 49L139 40M160 51L166 42M103 62L97 58M135 67L128 73', 0.9),
  cut(nib(152, 84, 166, 95, 190, 83, 1.1) + nib(158, 92, 172, 101, 192, 90, 0.9) + nib(150, 64, 162, 46, 194, 60, 1.2) + nib(76, 59, 84, 51, 95, 59, 1) + nib(77, 81, 84, 87, 92, 80, 0.8) + nib(194, 72, 199, 74, 201, 79, 0.8) + nib(193, 76, 197, 80, 198, 85, 0.8)),
  tortoiseEye(171, 72, 1.12), tortoiseEye(83, 71, 0.72),
  cut('M102 65.6C103 62.6 107.6 63 108 66C106.4 68.6 103 68.6 102 65.6zM118.6 64.6C120 61.8 124.6 62 125 65C123.4 67.6 119.6 67.6 118.6 64.6z'),
  cut('M85.6 98C94 91.6 104 94.4 112 95C122 95 130 90.6 144 92.4C162 94.6 174 104 196 113.6C190 114.6 182 112 174 108.4C160 102 146 96 134 97C124 98 118 99.4 110 98.6C102 97.4 94 95.6 85.6 98z'),
].join('');
const tortoiseGrains = grainsFor({
  // Round the skull, and in slack bows down the neck
  skin: [(x, y) => (y - 92) * (0.86 + 0.12 * ((x - 142) / 60) ** 2) - Math.min(1, Math.max(0.4, y * 0.01)) * 9 * ((x - 150) / 58) ** 2, (x, y) => (x - 142) * (0.8 + 0.1 * ((y - 88) / 45) ** 2) + y * 0.18],
  stone: [(x, y) => Math.hypot(x - 190, y - 260) * 0.86, (x, y) => Math.atan2(x - 190, 400 - y) * 230],
  cloth: [(x, y) => Math.atan2(x - 155, 330 - y) * 150],
});

/** One great firework over a village on a hill, and once more in the water. */
const [fireX, fireY] = [138, 80];
/** Sparks fly out from the middle, get brighter, and begin to fall. The last one burns with a point of light. */
const sparks = (count: number, first: number, from: number, to: number, wide: number, drop: number, star = 0) =>
  Array.from({ length: count }, (_, i) => {
    const turn = ((i + first) / count) * Math.PI * 2;
    const [c, s, long] = [Math.cos(turn), Math.sin(turn), 1 - ((i * 7) % 5) * 0.045];
    const at = (r: number) => [fireX + r * c, fireY + r * s + drop * (r / to) ** 2] as const;
    const [[x0, y0], [x1, y1], [x2, y2]] = [at(from * long), at(((from + to) / 2) * long), at(to * long)];
    // The point in the middle of a curve is half way to its corner.
    const spark = nib(x0, y0, 2 * x1 - (x0 + x2) / 2, 2 * y1 - (y0 + y2) / 2, x2, y2, wide);
    return star ? `${spark}M${x2 - star} ${y2}a${star} ${star} 0 1 0 ${star * 2} 0a${star} ${star} 0 1 0 ${-star * 2} 0z` : spark;
  }).join('');
const cottage = (x: number, y: number, wide: number) =>
  `<g transform="translate(${x} ${y})">${cut(`M${-wide / 2} 30V0H${wide / 2}V30zM${wide * 0.18} -4V-15h5V-4z`)}${flat(`M${-wide / 2 - 2} 1L${-wide / 2 + 3} -9H${wide / 2 - 3}L${wide / 2 + 2} 1z`, 196, 'class="wood"')}${cutLine(`M${-wide / 2 - 2} 1L${-wide / 2 + 3} -9H${wide / 2 - 3}L${wide / 2 + 2} 1z`, 1)}${bare(`M${-wide * 0.32} 4h4v5h-4zM${wide * 0.12} 4h4v5h-4z`)}</g>`;
/** Light on water: x, y and half the length of each glint */
const waterGlints = [[140, 181, 15], [124, 185, 8], [153, 186, 9], [140, 190, 21], [108, 191, 4], [172, 190, 4], [119, 195, 11], [152, 196, 13], [181, 195, 4], [137, 201, 25], [98, 201, 6], [180, 201, 8], [114, 207, 13], [153, 208, 17], [192, 207, 6], [86, 207, 4], [136, 214, 28], [182, 215, 10], [92, 214, 9], [116, 222, 17], [160, 223, 20], [74, 222, 8], [204, 222, 9], [140, 231, 34]];
const hills = 'M-400 118C-200 120 -60 124 0 138C34 146 62 160 92 178H-400zM1000 108C500 114 340 122 294 132C250 142 214 160 186 178H1000z';
const firework = () => [
  SOFT, ground(36), glow(fireX, 82, 112, 96, 0.5), dim(0, 10, 150, 130, 0.5), dim(300, 10, 150, 130, 0.6),
  bare('M18 22a1 1 0 1 0 2 0a1 1 0 1 0 -2 0zM40 58a.8 .8 0 1 0 1.6 0a.8 .8 0 1 0 -1.6 0zM262 20a1 1 0 1 0 2 0a1 1 0 1 0 -2 0zM282 58a.8 .8 0 1 0 1.6 0a.8 .8 0 1 0 -1.6 0zM8 92a.8 .8 0 1 0 1.6 0a.8 .8 0 1 0 -1.6 0z'),
  bare(sparks(34, 0, 12, 106, 2.3, 30, 1.8) + sparks(34, 0.5, 30, 80, 1.7, 17, 1.3) + sparks(17, 0.5, 9, 54, 2, 7)), glow(fireX, fireY, 34, 34, 1), bare(`M${fireX - 8} ${fireY}a8 8 0 1 0 16 0a8 8 0 1 0 -16 0z`),
  flat(hills, 40, 'class="wood"'), wash('soft2', [], [['M40 146C62 154 84 166 104 180L92 182C74 170 54 158 36 150zM236 146C214 154 198 164 180 180L190 182C206 168 222 158 240 150z', 0.4]]), cutLine('M-400 118C-200 120 -60 124 0 138C34 146 62 160 92 178M186 178C214 160 250 142 294 132C340 122 500 114 1000 108', 1.4),
  cottage(-14, 128, 22), cottage(16, 138, 20), cottage(42, 150, 20), cottage(68, 163, 19), cottage(212, 162, 21), cottage(292, 132, 24),
  // The church, with the light on one side of its spire
  cut('M240 172V114H262V172z'), flat('M237 116L251 76V116z', 236, 'class="wood"'), cut('M251 74L266 117H251z'), cutLine('M236 116.6L251 74', 1.2), bare(nib(251.4, 74, 258, 94, 266, 117, 0.7) + 'M250.5 66H251.7V74H250.5zM248.6 68.6H253.6V69.8H248.6zM261.4 118H262.2V170H261.4z'), bare('M248.5 122h5v8h-5zM248.5 138h5v8h-5z'),
  flat('M-400 176H1000V400H-400z', 26, 'class="metal"'), glow(fireX, 214, 130, 60, 0.6), cut('M-400 175H1000V176.8H-400z'),
  bare(waterGlints.map(([x, y, half]) => `M${x - half} ${y}Q${x} ${y - 2.4} ${x + half} ${y}Q${x} ${y + 2.4} ${x - half} ${y}z`).join('')), bare('M69 184h2v9h-2zM61 186h2v6h-2zM249.4 184h3v14h-3zM210 184h2v8h-2z', 0.8),
].join('');
const fireworkGrains = grainsFor({
  // The light goes out from the burst in rings, through the smoke.
  ground: [(x, y) => Math.hypot(x - fireX, y - fireY), (x, y) => Math.hypot(x - fireX, y + 420)],
  wood: [(x, y) => y + 0.4 * Math.abs(x - fireX)],
  metal: [(x, y) => y + 0.5 * Math.sin(x / 9 + y / 4), (x, y) => (x - fireX) / (0.4 + (y - 150) / 80)],
});

/** A tuba from the front. It has a band cap, and it is watching you. */
const tubaRing = (x: number, y: number, rx: number, ry: number) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0z`;
/** A tube of polished metal along a line: dark edges, and one long light */
const tubaTube = (line: string, wide: number) =>
  `<path d="${line}" fill="none" stroke="#00f" stroke-width="${wide}"/><g class="metal">${stroke(line, 150, wide - 2.4)}</g>${stroke(line, 235, wide * 0.5, 'transform="translate(-1.5 -1)"')}<path d="${line}" fill="none" stroke="#f00" stroke-width="${wide * 0.14}" transform="translate(${-wide * 0.16} -1)"/>`;
const bandLook = { skin: 1, hair: 'crop', tone: 'black', top: 'uniform', colour: 'navy' } as const;
const capTop = 'M72 27C74 8 112 2 150 2C188 2 226 8 228 27C227 35 214 38 205 40H95C86 38 73 35 72 27z';
const tuba = () => [
  SOFT, ground(60), glow(130, 40, 190, 120, 0.34), dim(300, 40, 100, 160, 0.5), dim(0, 200, 90, 120, 0.5),
  flat('M-60 262C-40 190 10 142 92 122H208C290 142 340 190 360 262V420H-60z', 60, 'class="cloth"'),
  tubaTube('M60 118C26 120 10 142 10 176V420', 26), tubaTube('M290 420V120', 17), tubaTube('M270 420V112', 17), cutLine('M270 98V112M290 106V120', 5), bare('M269 98H271V112H269zM289 106H291V120H289z'),
  cutLine('M264 97H276M284 105H296', 6), bare('M263 95.4H277V98.4H263zM283 103.4H297V106.4H283z'),
  // The cap covers the rest of the hair.
  '<clipPath id="undercap"><path d="M-60 24H360V420H-60z"/></clipPath><g clip-path="url(#undercap)"><g transform="translate(9 -62) scale(1.41)">', portraitArt(bandLook, { glance: -3 }), '</g></g>',
  wash('soft2', [['M92 44H208V62C180 54 120 54 92 62z', 0.8]]),
  `<clipPath id="cap"><path d="${capTop}"/></clipPath><g clip-path="url(#cap)">`, flat(capTop, 128, 'class="stone"'), wash('soft5', [['M170 0H240V44H150C196 40 206 20 170 0z', 0.6]], [['M78 24C86 8 124 3 152 5C130 14 104 20 88 32z', 0.75]]), '</g>', cutLine(capTop, 1.8), bare(nib(82, 20, 104, 6, 144, 4.6, 1)),
  cut('M94 30H206L204 46H96z'), bare('M95 31H205V33H95zM96 41.6H204V42.8H96z'),
  // A lyre, as every band has
  cutLine('M150 28C139 28 135 22 138 16C140 12 142 9 138 5M150 28C161 28 165 22 162 16C160 12 158 9 162 5M139 13H161M147 13V27M153 13V27', 4), '<path d="M150 28C139 28 135 22 138 16C140 12 142 9 138 5M150 28C161 28 165 22 162 16C160 12 158 9 162 5M139 13H161M147 13V27M153 13V27" fill="none" stroke="#f00" stroke-width="1.7" stroke-linecap="round"/>',
  cut('M93 44C112 38 188 38 207 44C211 53 204 58 193 56C173 49 127 49 107 56C96 58 89 53 93 44z'), bare(nib(106, 47.6, 140, 41, 178, 45.4, 1.6)),
  // The bell: a rolled rim, a wide flare and the dark throat
  cut(tubaRing(150, 178, 126, 98)), flat(tubaRing(150, 178, 124, 96), 248, 'class="metal"'), `<clipPath id="bell"><path d="${tubaRing(150, 178, 124, 96)}"/></clipPath><g clip-path="url(#bell)">`, wash('soft2', [['M214 92C262 116 284 158 272 206C268 226 258 242 246 256H290V80z', 0.6]]), '</g>', cutLine(tubaRing(150, 179.6, 118, 91), 2),
  `<clipPath id="flare"><path d="${tubaRing(150, 180, 117, 90)}"/></clipPath><g clip-path="url(#flare)">`, flat(tubaRing(150, 180, 118, 91), 222, 'class="metal"'),
  wash('soft5', [['M24 200C20 120 90 80 158 84C100 98 62 140 62 200C62 236 74 262 92 280H24z', 0.66], ['M100 210C96 164 124 146 150 146C178 146 204 164 202 210C202 250 190 280 150 280C110 280 100 250 100 210z', 0.72]], [['M206 110C246 128 262 164 252 214C246 236 234 252 218 262C238 214 234 156 192 116z', 0.9]]),
  bare('M98 208C86 172 106 146 142 139.6C114 151 98 176 98 208zM203 158C221 178 223 206 208 230C214 204 214 180 203 158zM218 116C252 138 265 178 246 214C253 178 243 144 218 116z'),
  '</g>',
  cut(tubaRing(150, 216, 32, 44)), cutLine('M120 200a30 40 0 0 1 60 0', 1), bare(nib(126, 196, 130, 180, 146, 177, 1.6)),
].join('');
const [, tubaSkin, tubaHair] = grainsOf(bandLook, false, [9, -62, 1.41]);
const tubaGrains = grainsFor({
  skin: tubaSkin!, hair: tubaHair!,
  cloth: [(x, y) => Math.hypot(x - 330, y + 60) * 0.8, (x, y) => Math.hypot(x + 30, y + 60) * 0.8],
  // Spun metal: rings round the throat, and light that runs out to the rim. The tubes stand beside it.
  metal: [(x, y) => Math.hypot(x - 150, (y - 190) * 1.28) * 0.92, (x, y) => Math.atan2(x - 150, 190 - y) * 84],
  stone: [(x, y) => y + 0.0022 * (x - 150) ** 2, (x, y) => (x - 150) * 0.8 + y * 0.3],
});

/** A garden fork in a lawn, with the earth cut open. One earthworm down there holds a glass to the metal. */
const wormLine: [x: number, y: number, half: number][] = [[167, 68, 3.4], [167, 75, 8.6], [168, 86, 11.8], [170, 101, 13], [174, 118, 13.6], [185, 136, 14.6], [205, 149, 16.6], [229, 149, 16.6], [250, 142, 14], [269, 147, 13.6], [279, 163, 13.6], [274, 182, 13.6], [256, 194, 13.6], [235, 203, 13.6], [221, 219, 13.6], [220, 241, 13.6], [232, 270, 13.6], [236, 310, 13], [226, 360, 13], [230, 420, 13]];
/** Points along the worm, close together: where it is, half its width, the way it runs, and how far from the head */
let wormFar = 0;
const wormSteps = wormLine
  .slice(0, -1)
  .flatMap(([x, y, r], i) => {
    const [a, c, d] = [wormLine[Math.max(0, i - 1)], wormLine[i + 1], wormLine[Math.min(wormLine.length - 1, i + 2)]];
    const mix = (b: number, k: 0 | 1, t: number) => b + 0.5 * ((c[k] - a[k]) * t + (2 * a[k] - 5 * b + 4 * c[k] - d[k]) * t * t + (3 * b - a[k] - 3 * c[k] + d[k]) * t ** 3);
    return [0, 0.25, 0.5, 0.75].map((t) => [mix(x, 0, t), mix(y, 1, t), r + (c[2] - r) * t]);
  })
  .map(([x, y, r], i, all) => {
    const [p, q] = [all[Math.max(0, i - 1)], all[Math.min(all.length - 1, i + 1)]];
    const long = Math.hypot(q[0] - p[0], q[1] - p[1]);
    if (i) wormFar += Math.hypot(x - p[0], y - p[1]);
    return { x, y, r, tx: (q[0] - p[0]) / long, ty: (q[1] - p[1]) / long, far: wormFar };
  });
type WormStep = (typeof wormSteps)[number];
const wormEdge = ({ x, y, r, tx, ty }: WormStep, k: number) => `${(x - ty * r * k).toFixed(1)} ${(y + tx * r * k).toFixed(1)}`;
const wormSkin = `M${wormSteps.map((p) => wormEdge(p, 1)).join('L')}L${[...wormSteps].reverse().map((p) => wormEdge(p, -1)).join('L')}z`;
/** A line along the worm: `k` is -1 at one side and 1 at the other */
const wormAlong = (k: number) => `M${wormSteps.map((p) => wormEdge(p, k)).join('L')}`;
/** Its rings, but not over the smooth saddle */
const wormRings = wormSteps.map((p, i) => (i % 2 || (i > 20 && i < 31) ? '' : `M${wormEdge(p, 1)}Q${(p.x + p.tx * 6).toFixed(1)} ${(p.y + p.ty * 6).toFixed(1)} ${wormEdge(p, -1)}`)).join('');
/** How far along the worm a point lies, and how far from its middle line */
const onWorm = (x: number, y: number) => {
  const near = (p: WormStep) => (x - p.x) ** 2 + (y - p.y) ** 2;
  const p = wormSteps.reduce((best, step) => (near(step) < near(best) ? step : best));
  return [p.far + (x - p.x) * p.tx + (y - p.y) * p.ty, (y - p.y) * p.tx - (x - p.x) * p.ty];
};
const soilStone = (x: number, y: number, r: number) => `<g transform="translate(${x} ${y}) rotate(${((x * 13) % 44) - 22}) scale(${r})">${cut('M-1.15 .2C-1.1 -.7 -.3 -1 .3 -.8C1 -.6 1.3 0 1.1 .4C.8 .9 -.9 .9 -1.15 .2z')}${flat('M-1 .1C-1 -.6 -.3 -.85 .3 -.68C.9 -.5 1.1 0 .95 .3C.7 .7 -.8 .7 -1 .1z', 210, 'class="stone"')}<path d="M-1 .1C-1 -.6 -.3 -.85 .3 -.68C.9 -.5 1.1 0 .95 .3C.7 .7 -.8 .7 -1 .1z" fill="url(#ball)"/></g>`;
const grassBlades = (x0: number, step: number, tall: number) =>
  Array.from({ length: Math.ceil(700 / step) }, (_, i) => {
    const [x, h, lean] = [x0 + i * step, tall * (0.6 + ((i * 7) % 5) * 0.12), ((i * 5) % 7) - 3];
    return `M${x - 2.2} 56Q${x - 1} ${54 - h * 0.6} ${x + lean} ${54 - h}Q${x + 2} ${54 - h * 0.5} ${x + 2.4} 56z`;
  }).join('');
const forkHead = 'M-6 56C-6 33 13 20 38 20H68C93 20 112 33 112 56H97C96 46 89 39 78 37V56H62V37H44V56H28V37C17 39 10 46 9 56z';
const worm = () => [
  SOFT, ground(250), wash('soft5', [['M-400 34H1000V60H-400z', 0.3]]),
  flat('M-400 52H1000V400H-400z', 62, 'class="cloth"'), wash('soft5', [['M-400 50H1000V74H-400z', 0.7], ['M-400 190H60V400H-400z', 0.4]], [['M130 60C200 70 290 90 330 130V240H140C120 180 116 110 130 60z', 0.14]]),
  soilStone(18, 206, 10), soilStone(53, 118, 6), soilStone(134, 172, 11), soilStone(88, 208, 8), soilStone(246, 92, 9), soilStone(288, 112, 6), soilStone(170, 208, 8), soilStone(301, 212, 9),
  // The fork
  flat('M43 -62h20v60h-20z', 170, 'class="wood"'), wash('soft1', [['M56 -62H64V-2H56z', 0.6]]), cutLine('M43 -62V-2M63 -62V-2', 1.4),
  flat('M39 -4h28v26h-28z', 90, 'class="metal"'), flat(forkHead, 110, 'class="metal"'), wash('soft1', [['M56 -4H68V22H56zM80 24C98 28 108 40 110 56H98C98 44 92 36 80 34z', 0.6]], [['M0 50C2 36 18 25 40 24H66L62 28H42C22 29 8 38 4 52zM42 -3H46V20H42z', 0.8]]), cutLine(`${forkHead}M39 -4h28v26h-28z`, 1.5),
  ...[2, 36, 70, 104].map((x) => {
    const tine = `M${x - 6.5} 52H${x + 6.5}L${x + 4.6} 158L${x} 188L${x - 4.6} 158z`;
    return cutLine(tine, 2.4) + flat(tine, 246, 'class="metal"') + flat(`M${x + 1} 52H${x + 6.5}L${x + 4.6} 158L${x} 188z`, 96) + bare(`M${x - 4.4} 56H${x - 2.4}L${x - 1.8} 160L${x - 0.6} 176L${x - 3.2} 158z`);
  }),
  cut('M-400 51H1000V56H-400z'), cut(grassBlades(-200, 6.4, 13)), cut(grassBlades(-197, 9.2, 19)),
  // The glass, with its mouth on the metal
  cut('M110 73L158 78.6C162.6 88 162.6 106 158 115.4L110 121C105 109 105 85 110 73z'), flat('M112 75L157 80C161 88 161 106 157 114L112 119C107.6 109 107.6 85 112 75z', 70, 'class="metal"'),
  bare('M112 75L157 80V81.6L112 76.8zM112 119L157 114V112.4L112 117.2zM146 79.4L157 80.6C161 88 161 106 157 113.4L146 114.6C150 106 150 88 146 79.4zM117 81L141 83.6C142.6 85.4 143 87 143.4 88.6L116 86.8C116 84.6 116.4 82.6 117 81z'),
  cutLine('M112 75C107.6 85 107.6 109 112 119C116.4 109 116.4 85 112 75z', 3.4), '<path d="M112 75C107.6 85 107.6 109 112 119C116.4 109 116.4 85 112 75z" fill="none" stroke="#f00" stroke-width="1.6"/>',
  // The worm lies in its tunnel.
  cutLine(wormAlong(0), 34), flat(wormSkin, 236, 'class="skin"'), `<clipPath id="worm"><path d="${wormSkin}"/></clipPath><g clip-path="url(#worm)"><g filter="url(#soft2)">`,
  stroke(wormSkin, 0, 9, 'opacity="0.45" transform="translate(-3 -4.6)"'), stroke(wormAlong(0), 0, 12, 'opacity="0.42" transform="translate(5 8)"'), stroke(wormAlong(0), 255, 9, 'transform="translate(-2 -4)"'), '</g>', cutLine(wormRings, 1), '</g>', cutLine(wormSkin, 1.2),
].join('');
const wormGrains = grainsFor({
  ground: [(x, y) => y + 1.4 * Math.sin(x / 34)],
  // The metal hums, and the earth around it does too.
  cloth: [(x, y) => Math.hypot(x - 104, (y - 150) * 0.72) + 0.9 * Math.sin(x / 7 + y / 11)],
  metal: [(x, y) => x + y * 0.04, (_, y) => y],
  wood: [(x, y) => x + 0.8 * Math.sin(y / 9)],
  skin: [(x, y) => { const [far, off] = onWorm(x, y); return far + 0.022 * off * off; }, (x, y) => onWorm(x, y)[1]],
  stone: [(x, y) => y + x * 0.3, (x, y) => x - y * 0.3],
});

/** Boat nineteen of the lantern parade: a dragon of willow and paper, lit from inside, on a black river. */
const dragonHull = 'M34 156C60 165 98 157 126 152C162 147 212 149 246 147C262 145 272 139 281 128C284 154 270 182 244 190H86C60 188 42 174 34 156z';
const dragonNeck = 'M106 84C112 102 102 122 86 137C72 149 54 156 34 157L132 168C150 146 162 114 152 84C146 64 134 52 118 48z';
const dragonTail = 'M240 151C268 147 291 127 289 100C287 80 265 71 253 83C244 94 250 108 262 106C256 100 258 92 266 94C274 98 272 114 262 124C252 134 236 141 218 147z';
const dragonFace = 'M36 20C45 6 44 -12 31 -21C22 -27 9 -27 0 -23C-10 -19 -16 -10 -25 -7C-35 -4 -45 -9 -56 -12C-68 -14 -79 -8 -82 2C-84 11 -81 19 -74 23C-67 20 -59 13 -47 13C-34 13 -26 19 -12 19C0 19 9 17 15 23C20 29 30 29 36 20z';
const dragonJaw = 'M-68 25C-71 31 -69 38 -60 41C-46 44 -20 42 4 40C20 39 30 32 36 18L16 18C6 28 -8 27 -24 25C-40 23 -52 22 -68 25z';
/** Paper on a frame of willow, with a light behind every part of it: the lights are x, y and half the size each way. */
const litPaper = (id: string, shape: string, lights: number[][], ribs: string, kind = 'paper', thin = 1.5) =>
  `<clipPath id="${id}"><path d="${shape}"/></clipPath>${cutLine(shape, 3.6)}<g clip-path="url(#${id})">${flat(shape, 146, `class="${kind}"`)}${lights.map(([x, y, rx, ry]) => glow(x, y, rx * 1.4, ry * 1.4, 1) + glow(x, y, rx * 0.9, ry * 0.9, 0.9)).join('')}${cutLine(ribs, thin)}</g>`;
const boatLantern = (x: number, y: number, r: number) =>
  glow(x, y, r * 2, r * 2, 0.5) + litPaper(`at${x}`, `M${x - r} ${y}a${r} ${r * 0.9} 0 1 0 ${r * 2} 0a${r} ${r * 0.9} 0 1 0 ${-r * 2} 0z`, [[x, y, r, r]], [-0.55, -0.2, 0.2, 0.55].map((k) => `M${x - r} ${y + r * k}q${r} ${4 + k * 5} ${r * 2} 0`).join(''), 'cloth', 1) + cut(`M${x - 5} ${y - r - 2}h10v4h-10zM${x - 5} ${y + r - 3}h10v4h-10z`);
/** A tongue of the mane: root, tip and how thick it is */
const maneTongue = (x: number, y: number, tx: number, ty: number, w: number) => `M${x} ${y - w}Q${(x + tx) / 2 + 2} ${(y + ty) / 2 - w * 1.5} ${tx} ${ty}Q${(x + tx) / 2} ${(y + ty) / 2 + w * 0.7} ${x} ${y + w}z`;
/** Parts of clean paper, each with an outline and a few creases */
const crisp = (shape: string, creases = '') => cutLine(shape, 2.6) + bare(shape) + cut(creases);
const dragonMane = [maneTongue(30, 2, 74, -4, 8), maneTongue(30, 14, 76, 16, 9), maneTongue(26, 24, 66, 38, 9)];
const dragon = () => [
  SOFT, ground(34), glow(130, 84, 190, 110, 0.36), dim(300, 0, 130, 90, 0.6),
  // The far bank, and the river
  flat('M-400 146C-60 148 -20 140 6 142C20 136 40 144 60 146H250C262 140 280 134 296 138C320 134 400 146 1000 144V400H-400z', 26, 'class="stone"'), cut('M-400 152H1000V153.6H-400z'), flat('M-400 153H1000V400H-400z', 40, 'class="stone"'), glow(156, 204, 170, 44, 0.5),
  cutLine('M158 98Q210 126 268 84', 3), '<path d="M158 98Q210 126 268 84" fill="none" stroke="#f00" stroke-width="1.2"/>',
  litPaper('tail', dragonTail, [[274, 84, 12, 10], [280, 104, 10, 10], [274, 122, 12, 10], [256, 136, 14, 9], [257, 92, 9, 10], [234, 146, 12, 7]], 'M282 83L270 96M290 104L272 108M280 126L264 118M262 141L252 130M242 151L236 138M254 81L260 94', 'skin'),
  boatLantern(184, 122, 11), boatLantern(213, 124, 11), boatLantern(242, 114, 11),
  crisp(maneTongue(149, 108, 171, 118, 6.5) + maneTongue(145, 126, 164, 138, 6)),
  litPaper('neck', dragonNeck, [[128, 74, 18, 14], [133, 96, 22, 12], [128, 116, 24, 12], [114, 134, 26, 11], [86, 151, 30, 8]], 'M150 78C132 76 116 82 106 92M156 100C138 98 118 104 108 116M152 122C132 118 110 122 96 134M144 144C118 138 92 142 70 152', 'skin'),
  litPaper('hull', dragonHull, [52, 73, 95, 117, 136, 202, 219, 242, 263].map((x) => [x, 171, 12, 17]), 'M62 160Q60 175 68 192M84 161Q80 176 86 192M106 156Q104 174 108 192M128 152Q126 172 129 192M209 148Q212 170 209 192M231 148Q235 168 229 192M253 146Q259 164 249 192M269 139Q273 156 263 184', 'cloth'),
  cutLine('M34 156C60 165 98 157 126 152C162 147 212 149 246 147C262 145 272 139 281 128', 3.8), bare(nib(48, 160.6, 100, 160.6, 128, 151.8, 0.9) + nib(198, 147.4, 262, 151, 279, 130, 0.9)),
  cut('M139 154H197V187H139z'), bare('M142 157H194V184H142z'), cutLine('M144.4 159.4H191.6V181.6H144.4z', 0.7), '<text x="168" y="179.4" font-family="\'Times New Roman\',Times,serif" font-weight="700" font-size="25" text-anchor="middle" fill="#00f">19</text>',
  '<g transform="translate(98 58) rotate(-5)">',
  crisp('M12 -20C16 -42 44 -54 86 -46C62 -43 44 -32 36 -12zM30 -14C42 -31 66 -36 100 -24C76 -26 56 -18 46 0z', nib(20, -24, 34, -42, 70, -45, 1) + nib(28, -18, 38, -34, 60, -40, 0.9) + nib(38, -10, 54, -28, 84, -26, 1)),
  crisp(dragonMane.join(''), nib(30, 2, 52, -5, 68, -3.6, 0.9) + nib(30, 15, 52, 12, 70, 16, 0.9) + nib(28, 25, 48, 26, 61, 36, 0.9)),
  crisp('M-60 38C-62 52 -52 60 -57 76C-48 70 -44 62 -43 54C-41 60 -42 66 -45 72C-34 64 -30 52 -30 39z', nib(-52, 42, -52, 56, -52, 70, 1) + nib(-40, 42, -38, 54, -41, 66, 1)),
  cut('M-76 16C-62 8 -30 14 14 18L20 32C-20 34 -50 32 -70 30z'),
  litPaper('jaw', dragonJaw, [[-54, 33, 14, 7], [-28, 34, 14, 7], [-2, 34, 14, 7], [23, 29, 10, 9]], 'M-41 18Q-44 32 -40 46M-15 20Q-18 34 -14 46M12 20Q16 30 12 42'),
  litPaper('upper', dragonFace, [[-69, 5, 12, 13], [-46, 1, 11, 11], [-24, 7, 12, 11], [0, 12, 16, 8], [28, 6, 13, 18], [8, -18, 16, 7]], 'M-57 -13C-52 -4 -52 6 -56 18M-35 -5C-32 4 -33 12 -36 18M21 -8C14 4 12 16 15 26'),
  bare('M-70 20L-64.6 35L-58.4 14.5zM-52 13L-47.6 24.5L-43 13zM-34 14.5L-30 25L-25.6 17zM-16 18L-12.6 26.5L-8.4 18.6z'),
  cut('M-76 5C-77 -5 -67 -8 -60 -3C-66 -3 -69 0 -69 5C-70 9 -75 9 -76 5z'),
  // The eye, under a brow of folded paper
  cut('M-19 2C-12 -10 9 -12 19 -2C9 11 -9 12 -19 2z'), bare('M-15.6 1C-10 -6.4 7 -8 15.4 -1C8 7.4 -7 8.4 -15.6 1z'), cut('M-6.4 -0.6a5.6 5.6 0 1 0 11.2 0a5.6 5.6 0 1 0 -11.2 0z'), bare('M-4.4 -2.6a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0z'),
  crisp('M-26 -5C-18 -16 -4 -22 10 -19C18 -17 25 -18 31 -22C33 -13 26 -7 14 -8C2 -10 -8 -6 -17 3C-20 2 -24 -1 -26 -5z', nib(-20, -4, -6, -16, 14, -13, 0.9)),
  crisp('M-68 10C-88 15 -95 33 -85 46C-78 55 -81 66 -91 71C-78 70 -70 58 -77 46C-85 33 -83 21 -68 10z'),
  '</g>',
  bare([[76, 196, 14], [110, 195, 10], [146, 196, 18], [188, 195, 12], [220, 196, 14], [62, 201, 8], [98, 202, 16], [134, 201, 9], [166, 202, 20], [206, 202, 13], [240, 201, 10], [82, 208, 14], [122, 209, 13], [154, 208, 12], [190, 209, 17], [226, 208, 9], [104, 215, 17], [146, 215, 15], [212, 215, 15], [86, 222, 12], [126, 223, 18], [166, 222, 14], [202, 223, 12]].map(([x, y, half]) => `M${x - half} ${y}Q${x} ${y - 2.2} ${x + half} ${y}Q${x} ${y + 2.2} ${x - half} ${y}z`).join('')),
].join('');
const dragonGrains = grainsFor({
  // The paper is stretched from rib to rib.
  paper: [(x, y) => y + 0.0035 * (x - 70) ** 2, (x, y) => x + 0.12 * y],
  skin: [(x, y) => (x < 200 ? y + 0.42 * x : Math.atan2(y - 108, x - 262) * 30), (x, y) => (x < 200 ? x - 0.42 * y : Math.hypot(x - 262, y - 108))],
  cloth: [(x, y) => y + 0.0016 * (x - 156) ** 2, (x, y) => (x - 156) * (1 - (y - 170) * 0.003)],
  stone: [(x, y) => y + 0.6 * Math.sin(x / 11 + y / 5), (x, y) => (x - 150) / (0.5 + (y - 130) / 90)],
});

const both = (d: string) => d + mirror(d, 146);

/** Fur parts from the bridge of the nose, up over the crown and out over the cheeks. */
const faceFur: Run = (x, y) => {
  const far = Math.hypot(x - 146, y - 104);
  return Math.atan2(x - 146, 104 - y) * 58 + 0.9 * Math.sin(far / 5 + x / 9) + 0.6 * Math.sin(far / 3.1 - y / 7);
};
/** From under the nose it fans down, over the lips and the chin. */
const chinFur: Run = (x, y) => Math.atan2(x - 146, y - 88) * 42 + 0.5 * Math.sin(y / 3 + x / 5);
/** Along the arm, and then over the knuckles to the toes */
const armFur: Run = (x, y) => Math.hypot(x - 206, (y - 236) * 1.1) + 0.8 * Math.sin(x / 5);
const pawFur: Run = (x, y) => Math.atan2(x - 224, y - 122) * 46;
/** It hangs from the neck, in long calm locks. */
const coatFur: Run = (x, y) => ((x - 146) / (0.72 + (y - 120) / 260)) * 0.7 + 1.3 * Math.sin(y / 15 + x / 17);

const catHead = 'M146 36C162 36 176 41 185 51C193 60 199 73 203 87C207 97 212 105 211 113C208 122 203 126 198 131C187 141 168 146 146 146C124 146 105 141 94 131C89 126 84 122 81 113C80 105 85 97 89 87C93 73 99 60 107 51C116 41 130 36 146 36z';
const catEar = 'M158 46C168 32 184 18 202 11C206 9 208 11 208 15C211 36 210 62 202 88C188 74 172 60 158 46z';
const catCoat = 'M104 122C88 142 62 160 50 190C42 210 38 240 36 280C110 282 190 282 262 280C258 240 252 206 240 188C226 164 204 146 188 122C164 128 128 128 104 122z';
const catBib = 'M106 128C98 150 102 176 112 198C122 220 128 250 130 280C146 281 156 281 166 280C170 250 176 220 184 198C192 176 194 150 186 128C160 138 132 138 106 128z';
const catMuzzle = 'M146 100C156 100 168 104 175 112C181 119 179 128 170 131C166 132.5 162 132.6 159 133C158 141 153 145 146 145C139 145 134 141 133 133C130 132.6 126 132.5 122 131C113 128 111 119 117 112C124 104 136 100 146 100z';
const catArm = 'M186 146C200 139 218 143 228 156C222 176 208 190 206 226C192 226 185 200 183 180C182 166 182 152 186 146z';
const catPaw = 'M197 170C195 159 202 150 215 149C229 148 239 155 240 166C241 173 237 178 232 177C230 183 222 184 219 180C215 185 206 183 205 178C200 178 198 175 197 170z';

/** One eye: a dark rim, a round iris with spokes that are longer under the lid, a slit, and the window in it */
const catEye = (x: number, side: 1 | -1) => {
  const lid = 'M-16 4C-13.4 -6 -7 -13 1.4 -13C10 -13 15.6 -7.6 17.4 -3C16 6 9.6 12 1.4 12C-6.4 12 -12.4 8.6 -16 4z';
  const spokes = Array.from({ length: 44 }, (_, i) => {
    const turn = (i / 44) * Math.PI * 2;
    const [dx, dy] = [Math.cos(turn), Math.sin(turn)];
    const inner = (dy < -0.2 ? 6.4 : 9) + (i % 2) * 1.8;
    return nib(1 + dx * 16, -0.6 + dy * 15, 1 + dx * 12, -0.6 + dy * 11, 1 + dx * inner, -0.6 + dy * inner, 0.8);
  }).join('');
  return `<clipPath id="lid${x}"><path d="${lid}"/></clipPath><g transform="translate(${x} 82) scale(${side} 1)">` +
    `<g clip-path="url(#lid${x})">${bare(lid)}${cut(spokes)}${cut('M-17 -3C-10 -9.8 12 -10 19 -4V-16H-17z')}</g>` +
    cut('M1.2 -12.4C8.6 -7 8.6 5.4 1.2 10.6C-6.2 5.4 -6.2 -7 1.2 -12.4z') + cutLine(lid, 1.1) +
    cut('M-20.6 8C-16.4 -6 -9 -14.4 1.6 -14.4C10.6 -14.4 16 -9 18.6 -3.4C14.6 -7 10 -12 1.4 -12.2C-7 -12.2 -12.6 -5 -15 3.6C-16.4 6 -18.4 7.6 -20.6 8z') +
    '</g>' + bare(`M${x - 3} 77.4a2.4 2.7 0 1 0 4.8 0a2.4 2.7 0 1 0 -4.8 0z`);
};

/** Dark bands of a tabby. They are soft tone, with a few hairs cut on top. */
const bands = both(
  nib(150, 38, 151, 50, 149.4, 64, 3.4) + nib(158, 38, 161, 52, 156, 68, 4) + nib(169, 42, 176, 54, 184, 66, 4.4) + nib(158, 66, 163, 56, 169, 43, 3.4) +
    nib(191, 88, 201, 90, 213, 84, 3.6) + nib(190, 99, 202, 104, 215, 101, 4) + nib(184, 112, 196, 120, 210, 118, 4)
);
const coatBands = [[60, 176, 84, 170, 104, 176], [52, 196, 80, 188, 110, 196], [46, 218, 76, 208, 116, 218], [196, 146, 206, 152, 214, 146], [184, 206, 192, 200, 206, 204]]
  .map(([x, y, a, b, c, d]) => nib(x, y, a, b, c, d, 5)).join('');
const whiskers = both(nib(170, 113, 208, 101, 250, 97, 1.3) + nib(171, 118, 212, 113, 257, 119, 1.3) + nib(169, 123, 208, 126, 246, 139, 1.2));

/** String that was wound three ways. Each turn of it is one curve, and the twist is left to the lines of the engraver. */
const wound = (turn: number, from: number, to: number, bow: number) => {
  const rows = Array.from({ length: Math.round((to - from) / 4.6) + 1 }, (_, i) => from + i * 4.6);
  return `<g transform="rotate(${turn})">${flat(`M-42 ${from}Q0 ${from + bow} 42 ${from}V${to}Q0 ${to + bow} -42 ${to}z`, 205)}${cutLine(rows.map((y) => `M-42 ${y.toFixed(1)}Q0 ${(y + bow).toFixed(1)} 42 ${y.toFixed(1)}`).join(''), 0.95)}</g>`;
};

/** The loose end */
const tail = 'M214 216C204 224 190 222 184 214C178 206 186 200 190 206C194 213 182 222 172 217';

/** The cat of the string museum: a tabby with a white bib, a staff badge, and one paw on the ball of string. */
const cat = () => [
  SOFT, ground(66), glow(130, 86, 210, 170, 0.3), dim(300, 120, 130, 230, 0.7), dim(0, 230, 120, 150, 0.7), dim(0, 0, 90, 90, 0.5),
  // The coat, the bib and the shadow of the head
  `<clipPath id="coat"><path d="${catCoat}${strands(catCoat, (x, y) => coatFur(x, y, 1) * 0.5)}"/></clipPath><g clip-path="url(#coat)">`,
  flat('M0 100H300V290H0z', 138, 'class="beard"'),
  wash('soft1', [[coatBands, 0.85]]), wash('soft5', [['M196 120C230 150 250 200 256 290H200C206 230 200 170 176 130z', 0.5], ['M40 290C44 240 50 200 62 178L50 176L20 290z', 0.4]], [['M66 178C78 164 92 154 100 150C98 176 90 206 84 230C74 220 66 200 66 178z', 0.4]]),
  '</g>',
  `<clipPath id="bib"><path d="${catBib}${strands(catBib, (x, y) => coatFur(x, y, 1) * 0.4)}"/></clipPath><g clip-path="url(#bib)">`, flat('M80 110H220V290H80z', 255, 'class="beard"'),
  wash('soft5', [['M100 116H194V142C172 155 122 155 100 142z', 0.8], ['M180 130H200V290H176C184 240 188 180 180 130z', 0.4]]), '</g>',
  // Ears
  ...[catEar, mirror(catEar, 146)].map((ear, i) => `<clipPath id="ear${i}"><path d="${ear}${strands(ear, (x, y) => faceFur(x, y, 1) * 0.7)}"/></clipPath><g clip-path="url(#ear${i})">${flat('M60 0H230V100H60z', i ? 190 : 150, 'class="hair"')}</g>`),
  wash('soft1', [[both('M173 50C180 38 191 28 202 20C204 38 203 58 197 76C188 68 180 59 173 50z'), 0.82]]),
  bare(both(nib(177, 53, 184, 44, 188, 30, 1.1) + nib(180, 57, 188, 46, 193, 32, 1.2) + nib(184, 61, 192, 50, 197, 38, 1.1) + nib(189, 66, 196, 56, 200, 46, 1))),
  // Head
  `<clipPath id="head"><path d="${catHead}${strands(catHead, (x, y) => faceFur(x, y, 1) * 0.42)}"/></clipPath><g clip-path="url(#head)">`,
  flat('M60 20H230V160H60z', 196, 'class="hair"'),
  wash('soft5', [['M180 40C196 70 196 110 168 146H220V40z', 0.5], ['M90 120C110 140 180 142 204 118V150H90z', 0.42]], [['M104 66C106 54 122 46 138 46C132 58 120 68 104 72z', 0.4], ['M96 98C102 94 112 100 114 110C108 118 100 114 96 98z', 0.6]]),
  wash('soft1', [[bands, 0.82]]),
  wash('soft2', [[both(nib(156, 92, 153, 82, 157, 70, 3)), 0.45]], [[both('M158 66C166 62 178 64 186 72C178 69 168 68 160 71z') + both('M158 97C166 100 176 99 184 93C182 102 168 107 158 103z'), 0.75], ['M142 60C144 72 143 86 141 98H150C149 86 148 72 149 60z', 0.55]]),
  '</g>',
  // Muzzle, nose and mouth
  `<clipPath id="muzzle"><path d="${catMuzzle}${strands(catMuzzle, (x, y) => faceFur(x, y, 1) * 0.6)}"/></clipPath><g clip-path="url(#muzzle)">`, flat('M90 90H200V160H90z', 252, 'class="moustache"'),
  wash('soft2', [['M112 120C118 130 130 131 138 128L134 136C124 137 110 134 112 120z', 0.34], ['M180 120C174 130 162 131 154 128L158 136C168 137 182 134 180 120z', 0.44], ['M168 106C186 112 186 126 172 134C176 122 174 114 168 106z', 0.3], [nib(139, 128.4, 146, 131, 153, 128.4, 2), 0.42], ['M152 132C158 134 162 140 156 147H134C146 146 152 142 152 132z', 0.36]]), '</g>',
  cut('M135.6 97.4C139 94.6 153 94.6 156.4 97.4C156 102.6 150.6 107 146 109C141.4 107 136 102.6 135.6 97.4z'), bare('M139.4 98.2C142 96.8 147 96.8 149 97.6C147 99.4 142 99.8 139.4 98.2z', 0.9),
  cutLine('M146 109V116', 1.3), cut('M146.8 114.6C148 121 156 123.4 163.6 119.8C157 125 147.4 124.4 146 117.8C144.6 124.4 135 125 128.4 119.8C136 123.4 144 121 145.2 114.6z'),
  cut(both([[160, 112], [166, 112], [172, 114.6], [161, 117], [168, 118.4]].map(([x, y]) => `M${x} ${y - 0.7}L${x + 0.8} ${y}L${x} ${y + 0.7}L${x - 0.8} ${y}z`).join(''))),
  catEye(172, 1), catEye(120, -1),
  // The ribbon and the badge
  cut('M108 138L112.6 135.6L142 166H137zM184 138L179.4 135.6L150 166H155z'), bare('M110.2 137.6L111.6 137L140.6 165.4H139zM181.8 137.6L180.4 137L151.4 165.4H153z'),
  '<g transform="translate(146 184) rotate(-3)">', wash('soft2', [['M-17 -16H25V31H-17z', 0.6]]), cut('M-5 -24H5V-15H-5z'), bare('M-2.6 -21.6H2.6V-19.6H-2.6z'),
  cut('M-20 -17H20V29H-20z'), bare('M-18.8 -15.8H18.8V27.8H-18.8z'),
  flat('M-12 -10H12V11H-12z', 120, 'class="skin"'), cutLine('M-12 -10H12V11H-12z', 0.9),
  bare('M-8 -8.4L-4 -4.4H4L8 -8.4C9.6 -2 8 3 4.6 5C9 6 10.4 8.4 10.6 10.4H-10.6C-10.4 8.4 -9 6 -4.6 5C-8 3 -9.6 -2 -8 -8.4z'), cut('M-4.6 -1.4a1.2 1.5 0 1 0 2.4 0a1.2 1.5 0 1 0 -2.4 0zM2.2 -1.4a1.2 1.5 0 1 0 2.4 0a1.2 1.5 0 1 0 -2.4 0zM-1.2 1.4H1.2L0 2.8z'),
  cutLine('M-12 16H12M-12 20.6H3', 1.5), '</g>',
  // The arm, the ball of string, and the paw that keeps it
  `<clipPath id="arm"><path d="${catArm}${strands(catArm, (x, y) => armFur(x, y, 1) * 1.4)}"/></clipPath><g clip-path="url(#arm)">`, flat('M160 130H260V230H160z', 180, 'class="hair"'),
  wash('soft1', [[nib(202, 140, 198, 156, 202, 176, 4) + nib(182, 178, 196, 184, 212, 182, 4) + nib(183, 196, 196, 201, 210, 198, 4), 0.8]]), wash('soft2', [['M178 148C178 180 184 214 202 228H170V148z', 0.7]]), '</g>',
  '<clipPath id="twine"><path d="M-34.6 0a34.6 34.6 0 1 0 69.2 0a34.6 34.6 0 1 0 -69.2 0z"/></clipPath><g transform="translate(237 187)">', wash('soft5', [['M-38 -16C-20 -38 32 -36 42 0C42 26 20 42 0 42C-24 42 -40 20 -38 -16z', 0.5]]), cut('M-35.8 0a35.8 35.8 0 1 0 71.6 0a35.8 35.8 0 1 0 -71.6 0z'),
  '<g clip-path="url(#twine)"><g class="cloth">', wound(-24, -42, 40, -12), wound(50, -16, 11.6, 11), wound(-72, 9, 36.6, -14), '</g>', glow(-14, -12, 26, 24, 0.7), dim(24, 22, 40, 36, 1), '</g></g>',
  cutLine(tail, 3.4), `<path d="${tail}" fill="none" stroke="#f00" stroke-width="1.7" stroke-linecap="round"/>`,
  wash('soft2', [['M196 178C206 194 232 192 243 172L244 188H200z', 0.8]]),
  `<clipPath id="paw"><path d="${catPaw}${strands(catPaw, (x, y) => pawFur(x, y, 1) * 0.6)}"/></clipPath>`, cutLine(catPaw, 4), '<g clip-path="url(#paw)">', flat('M186 136H250V196H186z', 250, 'class="moustache"'),
  wash('soft2', [['M224 150C238 154 242 164 238 174C236 182 228 184 225 180C233 172 233 160 224 150z', 0.36], ['M195 172C207 178 227 178 241 170V188H195z', 0.34]]), '</g>',
  cut(nib(205, 179, 203, 174, 205.4, 169, 1) + nib(219, 181, 217, 175, 218.6, 169, 1) + nib(232, 178, 231, 173, 231, 168.6, 0.9)),
  cut(whiskers), bare(whiskers),
].join('');
/** The badge has a plain photograph, and the string a twist. */
const catGrains = grainsFor({
  skin: [(_, y) => y, (x) => x],
  hair: [(x, y, fine) => (x + y > 331 ? armFur : faceFur)(x, y, fine)],
  beard: [coatFur],
  moustache: [(x, y, fine) => (x > 190 ? pawFur : chinFur)(x, y, fine), (x, y) => (x > 190 ? Math.hypot(x - 224, y - 122) : Math.hypot(x - 146, y - 88))],
  cloth: [(x, y) => (x + y) * 0.72],
});

export const COVERS: Record<string, Cover> = {
  'dapplemere-beckon-2028': { art: ghosts, piece: [200, 28, 92, 32, 3], grains: ghostGrains },
  'featherfrank-2028': { art: tortoise, piece: [68, 53, 130, 34, -2], grains: tortoiseGrains },
  'vesperline-skystave-2028': { art: firework, piece: [84, 58, 108, 44, -3], grains: fireworkGrains },
  'tuttiwell-standlight-2028': { art: tuba, piece: [92, 50, 116, 32, 2], grains: tubaGrains },
  'tuftally-2028': { art: worm, piece: [106, 70, 88, 48, -3], grains: wormGrains },
  'osierworks-paperfleet-2028': { art: dragon, piece: [16, 38, 114, 42, -3], grains: dragonGrains },
  'wickersedge-2028': { art: cat, piece: [90, 62, 114, 36, -3], grains: catGrains },
};
