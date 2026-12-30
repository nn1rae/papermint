import type { Run } from '../../engine/engrave';
import type { Look } from '../../engine/types';
import { dim, flat, glow, ground, letters, type Cover } from '../artKit';
import { bare, cut, cutLine, grainsOf, nib, portraitArt, SOFT, wash } from '../portraitArt';
import { grainsFor } from './kit';

/** She was rude to a duke in 1923, and they put her on the teapot. */
const FOUNDER: Look = { skin: 1, hair: 'bun', tone: 'grey', top: 'blazer', colour: 'black', face: 'long', lines: true };
/** Where she sits in the picture: left, top and size */
const SEAT = [62, 46, 0.74] as const;

const oval = (x: number, y: number, rx: number, ry: number) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0z`;
const body = 'M136 46C188 46 220 78 220 122C220 154 202 178 176 188H96C70 178 52 154 52 122C52 78 84 46 136 46z';
const spout = 'M64 156C38 150 32 128 28 106C25 90 20 80 6 74L10 60C32 60 44 72 50 88C54 100 58 106 66 106z';
const handle = 'M206 82C232 58 272 70 274 108C276 146 240 166 204 160L206 146C234 150 258 136 257 110C256 86 232 80 214 98z';
const lid = 'M90 54C92 34 112 24 136 24C160 24 180 34 182 54C166 61 106 61 90 54z';
const lemon = 'M116 14C120 4 130 0 138 1C147 1 154 6 157 12L163 14L158 18C154 25 146 28 138 28C128 28 119 24 116 14z';
const cushion = 'M22 180C60 190 212 190 250 180C243 192 243 206 250 218C212 212 60 212 22 218C29 206 29 192 22 180z';

const glaze: Run = (x, y) => Math.hypot((x - 136) * 0.86, y - 112) * 1.04;
const brow = (x: number, way: number, lift: number) => nib(x, 85, x + way * 12, 78 - lift, x + way * 25, 86 - lift, 5);
const tassel = (x: number, y: number, way: number) => cutLine([-4, -1.4, 1.4, 4].map((dy) => `M${x + way * 2} ${y + dy * 0.5}L${x + way * 12} ${y + 3 + dy * 1.6}`).join(''), 1.4) +
  cut(oval(x, y, 4, 4)) + flat(oval(x, y, 2.6, 2.6), 200, 'class="wood"');

const teapot = () => [
  SOFT, ground(82), glow(120, 80, 150, 120, 0.7), dim(300, 0, 110, 100, 0.6), dim(0, 0, 60, 60, 0.4),
  // Steam, which is keeping its distance
  bare(nib(8, 54, -2, 40, 12, 24, 2) + nib(18, 50, 28, 36, 16, 18, 2)),
  // The table, with a cloth on it
  cut('M-10 202H310V240H-10z'), flat('M-10 204.4H310V240H-10z', 214, 'class="paper"'), cutLine('M-10 214H310M-10 224H310', 0.7),
  // Somebody has given it a cushion
  dim(136, 218, 128, 9, 0.9), [[22, 181, -1], [250, 181, 1], [22, 216, -1], [250, 216, 1]].map(([x, y, way]) => tassel(x, y, way)).join(''), cut(cushion), flat('M26 183.4C62 192.4 210 192.4 246 183.4C240.6 193 240.6 205 246 214.8C210 209.6 62 209.6 26 214.8C31.4 205 31.4 193 26 183.4z', 126, 'class="cloth"'),
  cutLine('M27 199C70 203 202 203 245 199', 1.2), wash('soft2', [['M32 203C80 206 192 206 240 203L245 214C210 208 62 208 27 214z', 0.5], ['M78 188H194V196H78z', 0.6]], [['M32 188C46 191 58 192 72 192V196C58 196 46 195 34 193z', 0.7]]),
  // The handle and the spout
  cut(handle), flat('M209 83.6C232 62.6 269 73 271 108C273 142 239 162 207 157.6L208 149C237 152.6 261 138 260 110C259 82 231 74.6 213.6 92z', 196, 'class="metal"'), wash('soft2', [['M262 84C276 116 262 150 214 158V150C250 148 266 118 262 84z', 0.5]], [[nib(222, 80, 240, 68, 260, 86, 3.4), 0.8]]),
  cut(spout), flat('M64 152.6C41 146.6 35 126 31 105C28 88 22 77.6 9.4 72.4L12 62.6C32 63 42 74 47.4 89C52 102 57 109 66 109z', 226, 'class="metal"'), wash('soft2', [['M64 154C42 146 35 126 32 106C40 122 52 130 66 132z', 0.55]], [[nib(18, 66, 38, 72, 46, 94, 3.4), 0.8]]),
  // The pot
  cut(body), flat('M136 48.6C186 48.6 217.4 79.6 217.4 122C217.4 152.6 200 175.8 175.4 185.6H96.6C72 175.8 54.6 152.6 54.6 122C54.6 79.6 86 48.6 136 48.6z', 236, 'class="metal"'),
  `<clipPath id="pot"><path d="${body}"/></clipPath><g clip-path="url(#pot)">${wash('soft5', [['M196 62C216 100 214 160 150 190H226V60z', 0.62], ['M54 150C80 184 190 190 218 150V200H54z', 0.4]], [['M66 84C74 66 88 58 100 56C84 72 74 92 72 116H62z', 0.9]])}</g>`,
  // A gold line above her and below
  cutLine('M66 78C104 62 168 62 206 78', 1.4), cutLine('M64 162C104 180 168 180 208 162', 1.4),
  // The founder, in her oval
  cut(oval(136, 122, 50, 58)), flat(oval(136, 122, 47.4, 55.4), 212, 'class="stone"'), cut(oval(136, 122, 43.4, 51.4)),
  `<clipPath id="locket"><path d="${oval(136, 122, 41.8, 49.8)}"/></clipPath><g clip-path="url(#locket)">`, flat('M80 60H200V190H80z', 92, 'class="ground"'), glow(112, 100, 50, 60, 0.6),
  `<g transform="translate(${SEAT[0]} ${SEAT[1]}) scale(${SEAT[2]})">`,
  portraitArt(FOUNDER, { glance: 3, id: 'founder', over: [
    // One eyebrow has heard this before
    cut(brow(95, -1, 0) + brow(109, 1, 8)),
    // A high collar, and a brooch
    cut('M82 146C92 154 114 154 124 146L127 168C116 177 90 177 79 168z'), bare('M84 149.6C94 156 112 156 122 149.6L124.4 166.6C114 173.6 92 173.6 81.6 166.6z'), cutLine('M88 152V171M95 154V173M103 154.6V174M111 154V173M118 152V171', 0.9),
    cut(oval(103, 180, 8, 9.6)), bare(oval(103, 180, 5.8, 7.4)), cut(oval(103, 180, 2.6, 4)),
  ].join('') }), '</g></g>',
  // The lid, and a lemon to lift it by
  cut(lid), flat('M93 52.6C95 36.6 113 26.6 136 26.6C159 26.6 177 36.6 179 52.6C162 58.4 110 58.4 93 52.6z', 226, 'class="metal"'), wash('soft2', [['M158 30C172 36 180 44 180 56H140C156 50 162 40 158 30z', 0.55]], [[nib(100, 48, 104, 36, 120, 31, 5), 0.8]]),
  cut(lemon), flat('M119 14C123 6.6 131 3.4 138 3.6C146 3.6 152 8 155 13.4L157.6 14.4L155.6 16.4C152 22.6 145 25.4 138 25.4C129 25.4 122 22 119 14z', 210, 'class="skin"'), cut([[127, 12], [133, 18], [139, 11], [145, 18], [148, 11], [128, 19]].map(([x, y]) => oval(x, y, 0.8, 0.8)).join('')), bare(nib(123, 13, 128, 7.4, 137, 6.4, 2)),
  // What it says to everybody
  dim(262, 220, 34, 5, 0.9), '<g transform="translate(2 15) rotate(4 262 186)">', cut('M236 170L286 170L292 204H230z'), flat('M238 172.4H284L289 201.6H233z', 250, 'class="paper"'), bare('M238 172.4H284L289 201.6H233z'),
  letters(238.4, 192, 14.6, 'WELL?').replace('rgb(0,0,0)', '#00f'), cutLine('M240 197H282', 0.9), '</g>',
].join('');

const form = grainsOf(FOUNDER, false, SEAT);
const teapotGrains = grainsFor({
  skin: form[1]!, hair: form[2]!, cloth: form[5]!,
  metal: [glaze], stone: [(x, y) => Math.atan2(y - 122, x - 136) * 40], wood: [(x, y) => x * 0.7 + y * 0.7],
  paper: [(x, y) => y * 0.96 + x * 0.1],
});

export const COVERS: Record<string, Cover> = {
  'dunnockby-passingtrade-2033': { art: teapot, piece: [200, 66, 70, 50, 5], grains: teapotGrains },
};
