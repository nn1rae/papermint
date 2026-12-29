import type { Run } from '../../engine/engrave';
import { dim, flat, glow, ground, stroke, type Cover } from '../artKit';
import { bare, cut, cutLine, nib, SOFT, wash } from '../portraitArt';
import { furry, grainsFor, mirror } from './kit';

const each = <T>(list: readonly T[], draw: (item: T, i: number) => string) => list.map(draw).join('');
const count = (n: number) => Array.from({ length: n }, (_, i) => i);
/** From 0 to 1 in equal steps */
const steps = (n: number) => count(n + 1).map((i) => i / n);

/** A smooth curve through all the points */
const smooth = (p: number[][]) =>
  `M${p[0].map((v) => v.toFixed(1)).join(' ')}` +
  each(p.slice(1), (q, i) => {
    const a = p[i - 1] ?? p[i], b = p[i], c = p[i + 2] ?? q;
    return `C${[b[0] + (q[0] - a[0]) / 6, b[1] + (q[1] - a[1]) / 6, q[0] - (c[0] - b[0]) / 6, q[1] - (c[1] - b[1]) / 6, q[0], q[1]].map((v) => v.toFixed(1)).join(' ')}`;
  });

/** The number at `t`, on a smooth curve through the points [t, number] */
const follow = (p: [number, number][]) => (t: number) => {
  if (t <= p[0][0]) return p[0][1];
  const i = p.findIndex(([to]) => t < to) - 1;
  if (i < 0) return p[p.length - 1][1];
  const slope = (k: number) => { const [a, b] = [p[Math.max(0, k - 1)], p[Math.min(p.length - 1, k + 1)]]; return (b[1] - a[1]) / (b[0] - a[0]); };
  const long = p[i + 1][0] - p[i][0], s = (t - p[i][0]) / long;
  return p[i][1] * (1 + 2 * s) * (1 - s) ** 2 + slope(i) * long * s * (1 - s) ** 2 + p[i + 1][1] * s * s * (3 - 2 * s) + slope(i + 1) * long * s * s * (s - 1);
};
/** Lines that lie closer to each other at the sides of something round. `u` is from -1 to 1. */
const round = (u: number) => u * (1 + 0.3 * u * u);

/** A titan arum, still shut, in an iron urn under the ribs of a glasshouse at night. A fly waits for the opening. */
const belly = follow([[58, 50], [70, 41], [84, 37], [104, 42], [128, 51], [150, 55], [170, 49], [186, 37], [196, 28]]);
const spikeWide = follow([[4, 1], [9, 5], [24, 10], [44, 14.6], [62, 17.6], [90, 20]]);
const urnWide = follow([[184, 60], [196, 58], [208, 44], [220, 26], [232, 18]]);
/** One fold of the great leaf, `u` from the left edge to the right */
const fold = (u: number, from = 70, to = 192) => steps(9).map((t) => { const y = from + (to - from) * t; return [150 + u * belly(y), y + 5 * (1 - u * u) * t]; });
/** The frill, all the way round the mouth */
const frill = (t: number) => [150 + Math.cos(t) * (51 + 3 * Math.sin(8 * t + 1)), 66 + Math.sin(t) * 10 + 3.4 * Math.sin(11 * t + 0.5)];
const lip = steps(44).map((t) => frill(Math.PI * (1 - t)));
const greatLeaf = `${smooth(lip)}L${smooth([...fold(1, 66)]).slice(1)}L${smooth([...fold(-1, 66)].reverse()).slice(1)}z`;
const spike = `${smooth(steps(10).map((t) => [150 - spikeWide(4 + 86 * t), 4 + 86 * t]))}L${smooth(steps(10).map((t) => [150 + spikeWide(90 - 86 * t), 90 - 86 * t])).slice(1)}z`;
const urn = 'M88 192Q150 206 212 192C212 204 190 212 174 222L170 260H130L126 222C110 212 88 204 88 192z';
const rim = 'M80 186C80 198 220 198 220 186V193C220 207 80 207 80 193';
const label = '<g transform="translate(228 150) rotate(7)">' + wash('soft2', [['M-14 -10H24V18H-14z', 0.5]]) + cut('M-3.4 10H3.4V40H-3.4z') + bare('M-2.2 12H2.2V38H-2.2z') + cut('M-18.2 -13.2H18.2V13.2H-18.2z') + flat('M-17 -12H17V12H-17z', 255, 'class="paper"') +
  each(['NOT', 'YET'], (word, i) => `<text x="0" y="${-1.6 + i * 10}" font-family="'Courier New',Courier,monospace" font-weight="700" font-size="11" text-anchor="middle" fill="#00f">${word}</text>`) + '</g>';
/** It walks up the spike. */
const fly = `<g transform="translate(143 46) rotate(-76) scale(1.25)">${cutLine('M-1.6 -1.4L-3.6 -4M-1.6 1.4L-3.6 4M0.6 -1.6L0.8 -4.2M0.6 1.6L0.8 4.2M2 -1.2L4 -3.4M2 1.2L4 3.4', 0.6)}${cut('M-3.4 0a3.6 2 0 1 0 7.2 0a3.6 2 0 1 0 -7.2 0zM3 0a1.6 1.8 0 1 0 3.2 0a1.6 1.8 0 1 0 -3.2 0z')}${bare('M2 -0.3C-1 -2.6 -5 -2.8 -6 -1.8C-5 -0.6 -1 -0.2 2 -0.3zM2 0.3C-1 2.6 -5 2.8 -6 1.8C-5 0.6 -1 0.2 2 0.3z')}${cutLine('M2 -0.3C-1 -2.6 -5 -2.8 -6 -1.8C-5 -0.6 -1 -0.2 2 -0.3zM2 0.3C-1 2.6 -5 2.8 -6 1.8C-5 0.6 -1 0.2 2 0.3z', 0.45)}</g>`;
/** The free edge of the leaf runs down across the front of it. */
const seam = steps(30).map((t) => { const y = 74 + 122 * t, u = 0.34 - 0.62 * t ** 1.4; return [150 + u * belly(y) + (1 - t) * 1.8 * Math.sin(t * 34), y]; });
const sheath = (s: number) => `M${150 + s * 6} 196C${150 + s * 16} 176 ${150 + s * 34} 160 ${150 + s * 58} 134C${150 + s * 62} 160 ${150 + s * 54} 184 ${150 + s * 34} 196z`;
const pleats = [-0.86, -0.66, -0.42, -0.15, 0.13, 0.4, 0.64, 0.84];
/** A strip along a fold, wide in the middle of the leaf and thin at its ends */
const strip = (u: number, wide: number) => `${smooth(fold(u, 72, 188))}L${smooth(fold(u + wide, 72, 188).reverse()).slice(1)}z`;
const blade = (x: number, y: number, size: number, turn: number, tone: number) =>
  `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${size})">${flat('M0 0C-19 -24 -15 -66 3 -96C19 -66 17 -24 0 0z', tone, 'class="hair"')}${flat('M0 0C5 -30 5 -66 3 -96C19 -66 17 -24 0 0z', 0, 'opacity="0.42"')}${cutLine('M0 0C-19 -24 -15 -66 3 -96C19 -66 17 -24 0 0z', 1)}${bare(nib(0, -4, 5, -48, 3, -88, 1.3))}</g>`;
const arum = () => [
  SOFT, ground(58), glow(150, 96, 150, 120, 0.42), dim(0, 230, 130, 120, 0.8), dim(300, 220, 140, 130, 0.9),
  // The arches go back to one point, behind the bud.
  each([0.5, 0.8, 1.25, 1.95, 3], (s) => stroke(`M${150 - 106 * s} 260V${128 - 20 * s}A${106 * s} ${106 * s} 0 0 1 ${150 + 106 * s} ${128 - 20 * s}V260`, 172, 0.9 + 1.2 * s) ),
  each([15, 45, 70, 110, 135, 165], (a) => { const x = Math.cos((a * Math.PI) / 180) * 106, y = -20 - Math.sin((a * Math.PI) / 180) * 106; return stroke(`M${150 + x * 0.5} ${128 + y * 0.5}L${150 + x * 4} ${128 + y * 4}`, 150, 1.1); }),
  // The earth in the urn, and a label on a stick
  flat('M80 186a70 9 0 0 1 140 0a70 9 0 0 1 -140 0z', 30, 'class="stone"'), label,
  // The inside of the leaf, and the spike in it
  flat(`${smooth(steps(88).map((t) => frill(Math.PI * 2 * t)))}z`, 30, 'class="stone"'), cutLine(`${smooth(steps(88).map((t) => frill(Math.PI * 2 * t)))}z`, 1.2),
  bare(each(count(8), (i) => { const a = frill(Math.PI * (1.08 + i * 0.11)), b = frill(Math.PI * (1.08 + i * 0.11) + 0.2); return nib(a[0], a[1] + 1, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.6, b[0], b[1] + 1, 1); })),
  `<clipPath id="spike"><path d="${spike}"/></clipPath><g clip-path="url(#spike)">`, flat(spike, 236, 'class="skin"'),
  wash('soft2', [['M156 0C164 26 168 56 164 92H176V0z', 0.55], ['M128 68Q150 84 174 66V94H126z', 0.8], [nib(146, 16, 141, 46, 143, 74, 2) + nib(154, 14, 155, 46, 156, 74, 2), 0.35]], [['M147 14C140 34 138 54 138 68C143 54 146 34 149 16z', 0.8]]),
  '</g>', cutLine(spike, 1.3), fly,
  // The great leaf, still wrapped round it
  `<clipPath id="wrap"><path d="${greatLeaf}"/></clipPath><g clip-path="url(#wrap)">`, flat('M60 40H240V220H60z', 226, 'class="cloth"'),
  wash('soft5', [[`${smooth(fold(0.5))}L230 200V60z`, 0.6], ['M90 176Q150 196 210 176V210H90z', 0.7], [`${smooth(fold(-0.93))}L70 200V60z`, 0.4]], [[strip(-0.6, 0.45), 0.7]]),
  wash('soft1', [[each(pleats, (u) => strip(u, 0.07)), 0.62]], [[each(pleats, (u) => strip(u - 0.055, 0.035)), 0.6]]),
  wash('soft2', [[`${smooth(seam)}L${smooth([...seam].reverse().map(([x, y]) => [x + 7, y])).slice(1)}z`, 0.7]]), bare(`${smooth(seam)}L${smooth([...seam].reverse().map(([x, y], i) => [x - (i / 30) * 2.4, y])).slice(1)}z`), cutLine(smooth(seam), 1.1),
  '</g>', cutLine(greatLeaf, 1.5), bare(`${smooth(lip.map(([x, y]) => [x, y + 0.6]))}L${smooth([...lip].reverse().map(([x, y]) => [x, y + 2.6])).slice(1)}z`),
  // Two dry sheaths at its foot
  each([-1, 1], (s) => flat(sheath(s), s < 0 ? 190 : 130, 'class="beard"') + wash('soft1', [[nib(150 + s * 14, 194, 150 + s * 42, 170, 150 + s * 56, 142, 5), 0.5]]) + cutLine(sheath(s), 1.3)),
  // The urn
  each([-1, 1], (s) => cutLine(`M${150 + s * 60} 194C${150 + s * 92} 184 ${150 + s * 98} 212 ${150 + s * 78} 214C${150 + s * 66} 214 ${150 + s * 66} 201 ${150 + s * 76} 202`, 5.4) + `<path d="M${150 + s * 60} 194C${150 + s * 92} 184 ${150 + s * 98} 212 ${150 + s * 78} 214C${150 + s * 66} 214 ${150 + s * 66} 201 ${150 + s * 76} 202" fill="none" stroke="#f00" stroke-width="2.4" stroke-linecap="round"/>`),
  wash('soft2', [['M96 184Q150 196 204 184V190H96z', 0.8]]),
  `<clipPath id="urn"><path d="${urn}"/></clipPath><g clip-path="url(#urn)">`, flat(urn, 150, 'class="metal"'),
  wash('soft2', [['M170 180H220V240H160z', 0.55], ['M80 186H220V194H80z', 0.8], [each([-0.75, -0.45, -0.12, 0.2, 0.5, 0.78], (u) => nib(150 + 58 * u, 190, 150 + 54 * u, 206, 150 + 20 * u, 222, 3)), 0.7]], [[each([-0.62, -0.3, 0.04, 0.34], (u) => nib(150 + 58 * u, 194, 150 + 52 * u, 206, 150 + 20 * u, 220, 3)), 0.8]]),
  '</g>', cutLine(urn, 1.4),
  flat(`${rim}z`, 226, 'class="metal"'), wash('soft2', [['M176 180H226V206H170z', 0.45]], [['M96 193Q116 197 140 198V203Q112 202 96 198z', 0.8]]), cutLine(`${rim}z`, 1.3),
  blade(22, 244, 1.05, -34, 120), blade(-2, 250, 1.1, 12, 150), blade(282, 244, 1.05, 34, 100), blade(304, 250, 1.1, -12, 130),
].join('');
const arumGrains = grainsFor({
  cloth: [(x, y) => round((x - 150) / belly(y)) * 48, (x, y) => y + 14 * (1 - ((x - 150) / belly(y)) ** 2)],
  skin: [(x, y) => round((x - 150) / Math.max(4, spikeWide(y))) * 14, (x, y) => y + (x - 150) ** 2 / 40],
  stone: [(x) => x, (_, y) => y],
  metal: [(x, y) => y - (x - 150) ** 2 / 420, (x, y) => ((x - 150) / urnWide(y)) * 46],
  beard: [(x, y) => (x < 150 ? x + y : y - x + 300) * 0.75 + Math.abs(x - 150) * 0.35],
  paper: [(_, y) => y, (x) => x],
  hair: [(x, y) => (x < 150 ? x * 0.8 + y * 0.6 : y * 0.6 - x * 0.8)],
});

/** An old telephone on a rock, with its cable in the sea and one island far away. A gull has given up waiting. */
const bodyWide = follow([[80, 32], [96, 34], [118, 44], [140, 62], [152, 74], [166, 80], [182, 82]]);
const flank = (s: number) => steps(10).map((t) => [124 + s * bodyWide(82 + 90 * t), 82 + 90 * t]);
const telephone = `${smooth(flank(-1))}L${smooth(flank(1).reverse()).slice(1)}z`;
const handset = 'M33 76C30 50 50 37 78 35C108 33 140 33 170 35C198 37 218 50 215 76L166 78C167 65 161 57 149 56C132 54.6 116 54.6 99 56C87 57 81 65 82 78z';
const cup = (x: number) => `M${x - 27} 74Q${x} 80 ${x + 27} 74L${x + 28} 84Q${x} 93 ${x - 28} 84z`;
const horns = ['M93 86C82 74 80 58 88 49C94 46 98 49 96 55C92 65 97 74 108 83z', 'M155 86C166 74 168 58 160 49C154 46 150 49 152 55C156 65 151 74 140 83z'];
const lead = 'M200 166C222 160 238 166 243 180C247 194 254 206 276 208';
const rock = 'M-70 220L-44 200L-8 186L18 174L60 170H200L232 176L246 188L249 204L257 218L262 240V400H-70z';
/** The dial. The zero is next to the stop, as on a real one. */
const hole = (i: number) => { const turn = ((-52 - i * 29) * Math.PI) / 180; return [Math.cos(turn) * 25, Math.sin(turn) * 25]; };
const disc = (x: number, y: number, r: number) => `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
const dial = '<g transform="translate(124 131)">' + cut(disc(0, 0, 36.6)) + flat(disc(0, 0, 35.2), 236, 'class="metal"') + wash('soft2', [['M20 -30C40 -8 36 24 8 36L6 32C30 22 32 -6 16 -28z', 0.6]]) + cut(disc(0, 0, 32.4)) + flat(disc(0, 0, 31.4), 104, 'class="metal"') +
  wash('soft2', [], [['M-30 -6C-27 -20 -18 -29 -6 -31L-3 -11L-12 -4z', 0.7], ['M28 10C25 20 18 26 8 30L5 12L12 6z', 0.35]]) +
  each(count(10), (i) => { const [x, y] = hole(i); return cut(disc(x, y, 6)) + bare(disc(x + 0.2, y + 0.3, 5)) + `<text x="${x.toFixed(1)}" y="${(y + 3.1).toFixed(1)}" font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="7.6" text-anchor="middle" fill="#00f">${'1234567890'[i]}</text>`; }) +
  cut(disc(0, 0, 13.6)) + bare(disc(0, 0, 12.4)) + cutLine(disc(0, 0, 10.6), 0.5) + '<text y="-2.6" font-family="Georgia,serif" font-weight="700" font-size="4.6" text-anchor="middle" fill="#00f">ULSAY</text><text y="7.4" font-family="Georgia,serif" font-weight="700" font-size="10.4" text-anchor="middle" fill="#00f">1</text>' +
  cutLine('M34 15L22.6 10.4', 5.6) + '<path d="M34 15L22.6 10.4" fill="none" stroke="#f00" stroke-width="3" stroke-linecap="round"/></g>';
const gull = 'M62 17C60 10 54 7.6 49.4 8.6C46 9.4 44.6 12 45 17C46 24 47 28 52 32C60 37 74 35 84 31L100 28L86 24C78 19 69 20 62 17z';
const phone = () => [
  SOFT, ground(214), wash('soft5', [['M-60 -40H360V26C240 46 120 10 -60 40z', 0.3]], [['M-60 78H360V128H-60z', 0.7]]),
  bare(nib(-30, 62, 10, 54, 34, 61, 5) + nib(196, 26, 250, 18, 330, 27, 7) + nib(226, 34, 262, 30, 310, 36, 3) + nib(-40, 20, -6, 14, 26, 21, 5)),
  // The sea, and the island on the edge of it
  flat('M-400 126H1000V400H-400z', 118, 'class="hair"'), wash('soft5', [['M180 190H340V260H180z', 0.5]], [['M-60 136H360V150H-60z', 0.35]]),
  flat('M222 127C232 122 240 121 247 115C253 110 263 110 269 114C276 119 284 123 300 127z', 92, 'class="beard"'), wash('soft1', [['M262 111C272 117 282 122 300 128H268z', 0.6]]),
  cut('M250 113V104L256 99L262 104V113z'), bare('M251.4 112.6V104.8L255.6 101.2V112.6z'), cut('M252.6 112.6V107.4H254.4V112.6zM259 101V97H260.8V103z'),
  bare(each([[214, 131, 92], [-20, 133, 60], [236, 138, 70], [-30, 143, 66], [222, 147, 40], [252, 156, 60], [-24, 156, 48], [-30, 170, 36], [240, 168, 44], [262, 182, 50], [286, 196, 40], [276, 220, 36]], ([x, y, long]) => nib(x, y, x + long / 2, y - 1.2, x + long, y + 0.4, 0.9 + (y - 126) / 45))),
  // The rock
  flat(rock, 96, 'class="stone"'), flat('M-44 200L-8 186L18 174L60 170H200L232 176L246 188L206 192L164 188L118 198L72 191L24 197L-10 212z', 226, 'class="stone"'),
  wash('soft1', [['M72 191L118 198L104 240H52z', 0.35], ['M164 188L206 192L212 214L186 250H150z', 0.45], ['M206 192L246 188L249 204L257 218L262 250H216z', 0.7]], [['M24 197L72 191L56 226L20 236z', 0.45], ['M118 198L164 188L152 226L122 240z', 0.4]]),
  cutLine('M-44 200L-10 212L24 197L72 191L118 198L164 188L206 192L246 188M118 198L110 220L116 240M164 188L152 212L158 240M206 192L214 212L208 240M24 197L14 216L22 240M72 191L60 214', 1), cutLine(rock, 1.5),
  each([[88, 208], [95, 213], [86, 216], [172, 206], [180, 211], [36, 210]], ([x, y]) => cut(`M${x - 3.6} ${y + 2.4}L${x - 1.4} ${y - 2}H${x + 1.4}L${x + 3.6} ${y + 2.4}z`) + bare(`M${x - 2.4} ${y + 1.7}L${x - 0.9} ${y - 1.2}H${x + 0.2}L${x - 0.4} ${y + 1.7}z`)),
  // The cable, and its rings on the water
  bare(nib(246, 187, 250, 200, 256, 212, 1.8) + nib(254, 208, 262, 222, 266, 246, 2.2)), wash('soft2', [['M202 172C222 168 234 172 238 184L232 188C226 178 216 176 202 178z', 0.6]]),
  cutLine(lead, 8), `<path d="${lead}" fill="none" stroke="#f00" stroke-width="5.2"/><path d="${lead}" fill="none" stroke="#00f" stroke-width="5.4" stroke-dasharray="1.3 2.9"/>`,
  flat('M263 206Q276 214 290 206V216H263z', 104, 'class="hair"'), bare(nib(262, 206, 276, 216, 292, 205, 1.8) + nib(260, 212, 278, 224, 306, 209, 1.8)),
  // The body of the telephone
  wash('soft2', [['M30 178H216C224 184 220 190 206 190H52C38 190 30 186 30 178z', 0.85]]),
  `<clipPath id="telephone"><path d="${telephone}"/></clipPath><g clip-path="url(#telephone)">`, flat(telephone, 70, 'class="cloth"'),
  wash('soft2', [['M150 80C152 116 176 140 210 160V180H130z', 0.5]], [['M98 84C97 112 78 138 52 156L48 164C64 160 98 134 104 86z', 0.62], ['M156 90C160 112 176 134 196 148C176 142 156 116 152 90z', 0.2]]),
  bare(nib(96, 96, 92, 122, 60, 148, 3.4)), '</g>', cutLine(telephone, 1.4),
  flat('M40 169H208Q212 169 212 173V180H36V173Q36 169 40 169z', 84, 'class="wood"'), wash('soft1', [['M150 168H214V182H150z', 0.5]]), cutLine('M40 169H208Q212 169 212 173V180H36V173Q36 169 40 169z', 1.4), bare('M40 171H150V172.6H39z'),
  dial,
  // The handset in its cradle
  wash('soft2', [['M92 82H158V92C140 96 108 96 90 92z', 0.7]]),
  `<clipPath id="handset"><path d="${handset}"/></clipPath><g clip-path="url(#handset)">`, flat(handset, 64, 'class="skin"'),
  wash('soft2', [['M196 40C214 48 220 64 218 82H190C200 66 202 54 196 40zM84 50H166V60H84z', 0.6]], [['M42 64C44 50 58 44 80 42.6C110 40 140 40 168 42.6C140 46 110 46 82 49C62 51 52 56 47 68z', 0.55]]),
  bare(nib(44, 58, 48, 45, 74, 42.4, 3.4) + nib(82, 41.6, 124, 38.6, 160, 41.2, 2.6)), '</g>', cutLine(handset, 1.4),
  each([58, 190], (x, i) => flat(cup(x), i ? 70 : 104, 'class="wood"') + `<clipPath id="cup${i}"><path d="${cup(x)}"/></clipPath><g clip-path="url(#cup${i})">${wash('soft1', [[`M${x + 8} 70H${x + 34}V96H${x + 4}z`, 0.5]])}</g>` + bare(nib(x - 24, 78, x - 20, 80, x - 8, 81.4, 1.6)) + cutLine(cup(x), 1.4)),
  each(horns, (horn, i) => flat(horn, i ? 150 : 214, 'class="metal"') + cutLine(horn, 1.4)), bare(nib(87, 54, 82, 66, 92, 79, 2) + nib(157, 50, 163, 60, 160, 70, 1.6)),
  // The gull
  cutLine('M64 33V38M71 33V38', 1.6), bare(gull), wash('soft1', [['M54 29C64 36 78 32 88 28L76 36H56z', 0.5]]), cut('M60 21C70 20 80 25 98 27L84 29.6C74 30.6 64 28 60 21z'), bare(nib(66, 23, 74, 25, 82, 26.4, 1)), cutLine(gull, 1.2), bare('M34.6 18.6C35 16 39 14.4 45.4 13.4V18.4C42 18.6 38 17.6 36 20z') + cutLine('M45 18.6C42 18.6 38 17.6 36 20C34 19 34.4 16.4 45 13.2M45 16L38 16.8', 1), cutLine('M49.6 13.4Q51.4 14.6 53.4 13.2', 1.1),
].join('');
const phoneGrains = grainsFor({
  ground: [(x, y) => y + 3 * Math.sin(x / 90)],
  hair: [(x, y) => y * 0.9 + 1.3 * Math.sin(x / 13 + y / 5) + Math.sin(x / 29 - y / 9)],
  beard: [(x, y) => y + Math.abs(x - 258) * 0.35],
  stone: [(x, y) => x * 0.42 + y * 0.9, (x, y) => x * 0.86 - y * 0.42],
  cloth: [(x, y) => round((x - 124) / bodyWide(y)) * 52, (x, y) => y + 12 * (1 - ((x - 124) / bodyWide(y)) ** 2)],
  skin: [(x, y) => y + ((x - 124) / 21) ** 4 / 120, (x) => x],
  wood: [(x) => x],
  metal: [(x, y) => Math.hypot(x - 124, y - 131), (x, y) => Math.atan2(y - 131, x - 124) * 30],
});

/** A prize marrow, shown like the crown jewels: a velvet cushion, a rosette, and a rope to keep people back. */
const marrowTop = follow([[34, 88], [35, 79], [39, 68], [48, 56], [66, 45], [100, 36], [150, 30], [204, 27], [244, 33], [266, 45], [276, 58], [281, 72], [282, 84]]);
const marrowLow = follow([[34, 90], [35, 99], [39, 110], [48, 122], [66, 133], [100, 142], [150, 147], [204, 146], [244, 138], [266, 124], [276, 110], [281, 97], [282, 86]]);
/** Where a line along the marrow is: `v` from -1 at the top to 1 at the foot */
const along = (v: number, from = 34, to = 282) => steps(22).map((t) => { const x = from + ((to - from) * (1 - Math.cos(Math.PI * t))) / 2; return [x, marrowTop(x) + ((marrowLow(x) - marrowTop(x)) * (1 + Math.sin((v * Math.PI) / 2))) / 2]; });
const marrow = `${smooth(along(-1))}L${smooth(along(1).reverse()).slice(1)}z`;
/** A dark stripe with a ragged edge, as on a real one */
const ragged = (v: number, wide: number, seed: number) => {
  const edge = (side: number) => steps(44).map((t) => { const x = 35 + 246 * t, w = wide * (0.66 + 0.2 * Math.sin(t * 23 + seed * side) + 0.24 * Math.sin(t * 61 + seed * 3 + side) + 0.12 * Math.sin(t * 97 + seed)); return along(v + side * w, x, x + 1)[0]; });
  return `${smooth(edge(-1))}L${smooth(edge(1).reverse()).slice(1)}z`;
};
/** Pale spots in the dark stripes, and dark ones in the pale */
const spots = (n: number, rows: number[]) => each(count(n), (i) => { const v = rows[i % rows.length] + 0.05 * Math.sin(i * 7), [x, y] = along(v, 52 + ((i * 47.3) % 206), 270)[0]; return nib(x, y, x + 3, y - 0.2, x + 5 + (i % 3) * 1.6, y + 0.2, 1.9); });
const cushion = 'M38 150C50 132 78 126 104 130H208C238 126 262 132 274 150C264 172 264 184 270 200C228 212 84 212 42 200C48 184 48 168 38 150z';
const tassel = (x: number, y: number, turn: number) =>
  `<g transform="translate(${x} ${y}) rotate(${turn})">${cut('M-4.4 4L-9 26Q0 30 9 26L4.4 4z')}${flat('M-3.4 5L-7.6 25Q0 28 7.6 25L3.4 5z', 236, 'class="beard"')}${cutLine('M-2.6 9L-4.4 24M0 9V26M2.6 9L4.4 24', 0.9)}${cut('M-6.6 2a6.6 6.6 0 1 0 13.2 0a6.6 6.6 0 1 0 -13.2 0z')}${flat('M-5.4 2a5.4 5.4 0 1 0 10.8 0a5.4 5.4 0 1 0 -10.8 0z', 230, 'class="paper"')}${bare('M-3.6 0.6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0z')}</g>`;
const petal = (x: number, y: number, r: number, i: number, n: number) => { const [a, b] = [i, i + 1].map((k) => ((k * 360) / n) * (Math.PI / 180)), m = (a + b) / 2; return `M${x} ${y}L${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}Q${(x + Math.cos(m) * r * 1.16).toFixed(1)} ${(y + Math.sin(m) * r * 1.16).toFixed(1)} ${(x + Math.cos(b) * r).toFixed(1)} ${(y + Math.sin(b) * r).toFixed(1)}z`; };
const rosette = (x: number, y: number) =>
  cut(`M${x - 9} ${y + 8}L${x - 19} ${y + 48}L${x - 8} ${y + 42}L${x - 1} ${y + 51}L${x + 4} ${y + 10}zM${x + 2} ${y + 10}L${x + 10} ${y + 50}L${x + 16} ${y + 41}L${x + 26} ${y + 43}L${x + 12} ${y + 6}z`) +
  flat(`M${x - 8} ${y + 8}L${x - 17} ${y + 45.6}L${x - 7.6} ${y + 40.4}L${x - 1.8} ${y + 47.6}L${x + 3} ${y + 10}z`, 246, 'class="cloth"') + flat(`M${x + 3} ${y + 10}L${x + 10.6} ${y + 46.6}L${x + 15.4} ${y + 39.4}L${x + 23.6} ${y + 41}L${x + 11} ${y + 6}z`, 190, 'class="cloth"') +
  cut(each(count(18), (i) => petal(x, y, 22.4, i, 18))) + each(count(18), (i) => flat(petal(x, y, 21, i, 18), i % 2 ? 252 : 176, 'class="metal"')) + cutLine(each(count(18), (i) => { const a = (i * 20 * Math.PI) / 180; return `M${x + Math.cos(a) * 13} ${y + Math.sin(a) * 13}L${x + Math.cos(a) * 20.6} ${y + Math.sin(a) * 20.6}`; }), 0.8) +
  cut(`M${x - 13.4} ${y}a13.4 13.4 0 1 0 26.8 0a13.4 13.4 0 1 0 -26.8 0z`) + bare(`M${x - 12} ${y}a12 12 0 1 0 24 0a12 12 0 1 0 -24 0z`) + `<text x="${x}" y="${y + 6}" font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="17" text-anchor="middle" fill="#00f">1</text>`;
const ropeSag = (x: number) => 224 - ((x - 150) / 140) ** 2 * 44;
const rope = smooth(steps(16).map((t) => [6 + 288 * t, ropeSag(6 + 288 * t)]));
const twist = each(count(52), (i) => { const x = 14 + i * 5.4, y = ropeSag(x); return `M${x - 2.6} ${(y - 3.4).toFixed(1)}Q${x + 1.6} ${(y - 1).toFixed(1)} ${x + 2.4} ${(ropeSag(x + 2) + 3.4).toFixed(1)}`; });
const post = (x: number, i: number) => cut(`M${x - 7.4} 172H${x + 7.4}V400H${x - 7.4}z`) + flat(`M${x - 6} 172H${x + 6}V400H${x - 6}z`, 200, 'class="skin"') + wash('soft1', [[`M${x + 1} 172H${x + 7}V260H${x + 1}z`, 0.7]]) + bare(`M${x - 4} 180H${x - 2.2}V260H${x - 4}z`) +
  cut(`M${x - 11} 166H${x + 11}V175H${x - 11}z`) + flat(`M${x - 9.8} 167.2H${x + 9.8}V173.8H${x - 9.8}z`, 214, 'class="skin"') + `<clipPath id="knob${i}"><path d="M${x - 10.6} 156a10.6 10.6 0 1 0 21.2 0a10.6 10.6 0 1 0 -21.2 0z"/></clipPath>` + cut(`M${x - 12} 156a12 12 0 1 0 24 0a12 12 0 1 0 -24 0z`) + `<g clip-path="url(#knob${i})">${flat(`M${x - 12} 143H${x + 12}V169H${x - 12}z`, 226, 'class="paper"')}${wash('soft2', [[`M${x + 5} 144C${x + 8} 156 ${x + 2} 162 ${x - 8} 164V172H${x + 16}V144z`, 0.75]])}</g>` + bare(`M${x - 6.6} 151.6a3 2.6 0 1 0 6 0a3 2.6 0 1 0 -6 0z`);
const stalk = 'M52 66C40 68 30 62 22 50L6 62C10 82 22 96 38 104z';
const prize = () => [
  SOFT, ground(62), glow(150, 90, 200, 120, 0.4), dim(0, 0, 110, 110, 0.7), dim(300, 0, 110, 110, 0.7), dim(150, 240, 240, 60, 0.8),
  // The plinth, and the cushion on it
  flat('M66 200H246L252 214V400H60V214z', 96, 'class="stone"'), wash('soft5', [['M60 196H254V216H60z', 0.7], ['M190 200H262V260H190z', 0.4]]), cutLine('M60 215H252', 1.4),
  tassel(39, 152, 62), tassel(273, 152, -62), tassel(43, 199, 30), tassel(269, 199, -30),
  `<clipPath id="cushion"><path d="${cushion}"/></clipPath><g clip-path="url(#cushion)">`, flat(cushion, 170, 'class="cloth"'),
  wash('soft5', [['M44 118H276V140C240 166 90 170 44 138z', 0.95], ['M190 196C230 190 260 180 280 160V214H170z', 0.6]], [['M56 178C90 172 130 178 160 186C130 196 84 194 56 190z', 0.6]]),
  wash('soft1', [[nib(44, 152, 74, 156, 104, 176, 4) + nib(46, 198, 76, 184, 104, 186, 4) + nib(268, 152, 240, 158, 214, 174, 4) + nib(266, 198, 238, 188, 216, 188, 4) + nib(130, 206, 134, 194, 128, 184, 3), 0.6]], [[nib(47, 157, 74, 162, 100, 180, 3) + nib(52, 194, 78, 181, 100, 182, 3) + nib(258, 166, 238, 168, 220, 178, 2.4), 0.6]]),
  '</g>', cutLine(cushion, 4.4), `<path d="${cushion}" fill="none" stroke="#f00" stroke-width="2.2"/><path d="${cushion}" fill="none" stroke="#00f" stroke-width="2.4" stroke-dasharray="0.8 2.6"/>`,
  // The stalk and its tendril
  cutLine('M22 54C6 34 20 10 38 14C52 18 46 36 34 33C26 30 30 21 37 24', 4.6), '<path d="M22 54C6 34 20 10 38 14C52 18 46 36 34 33C26 30 30 21 37 24" fill="none" stroke="#f00" stroke-width="2" stroke-linecap="round"/>',
  flat(stalk, 196, 'class="hair"'), wash('soft1', [['M8 70C14 86 24 98 38 104L50 90C34 88 20 78 12 62z', 0.6]]), cutLine('M20 54C28 66 40 72 52 73M14 58C22 74 34 82 48 84', 1), cutLine(stalk, 1.4), `<g transform="translate(14 56) rotate(-37)">${cut('M-11.4 0a11.4 6 0 1 0 22.8 0a11.4 6 0 1 0 -22.8 0z')}${bare('M-10 0a10 4.8 0 1 0 20 0a10 4.8 0 1 0 -20 0z')}${cutLine('M-6 0H-2M2 0H6M0 -3V-1M0 1V3M-4 -2.4L-2 -1M4 -2.4L2 -1', 0.9)}</g>`,
  // The marrow
  `<clipPath id="marrow"><path d="${marrow}"/></clipPath><g clip-path="url(#marrow)">`, flat(marrow, 242, 'class="wood"'),
  each([[-0.8, 0.09, 1], [-0.47, 0.1, 2.2], [-0.15, 0.105, 3.1], [0.17, 0.105, 4.3], [0.48, 0.1, 5.2], [0.8, 0.09, 6.1]], ([v, wide, seed]) => flat(ragged(v, wide, seed), 62)), cut(spots(40, [-0.62, -0.31, 0, 0.3, 0.6])), bare(spots(48, [-0.47, -0.15, 0.17, 0.48])),
  wash('soft5', [[`${smooth(along(0.45))}L300 160H20z`, 0.62], ['M262 20H300V150H230C258 130 270 80 262 40z', 0.5], ['M30 60C38 80 40 100 52 126H20V60z', 0.3]], [['M66 62C100 44 170 38 224 44C190 50 110 56 74 74z', 0.75]]),
  '</g>', bare(nib(78, 57, 130, 44, 196, 42.6, 3) + nib(206, 43, 216, 43, 226, 45, 2)), cutLine(marrow, 1.6),
  // The scar of the flower
  cut('M279 80C282 80 283 84 282.6 87C281.6 90 279 90 278 87C277.4 84 277.6 81 279 80z'), rosette(222, 160),
  // The rope
  cutLine(rope, 10), `<path d="${rope}" fill="none" stroke="#f00" stroke-width="7.4"/>`, cutLine(twist, 1.1), post(8, 0), post(292, 1),
].join('');
const half = (x: number, y: number) => { const [a, b] = [marrowTop(x), marrowLow(x)]; return (2 * y - a - b) / Math.max(8, b - a); };
const prizeGrains = grainsFor({
  wood: [(x, y) => round(half(x, y)) * 48],
  hair: [(x, y) => y * 0.8 - x * 0.7],
  cloth: [(x, y) => y + 12 * Math.cos((x - 156) / 40), (x, y) => x + (y - 180) * 0.3 * Math.sin((x - 156) / 40)],
  stone: [(x) => x],
  skin: [(x) => x * 1.1, (_, y) => y],
  paper: [(x, y) => y + (Math.min(Math.abs(x - 8), Math.abs(x - 292)) ** 2) / 30, (x) => x],
  metal: [(x, y) => Math.hypot(x - 222, y - 160)],
  beard: [(x) => x],
});

/** The badger, in the cap and collar of a station master, sits for an official portrait. */
const both = (d: string) => d + mirror(d, 150);
const badgerHead = 'M150 60C174 58 198 66 207 84C214 98 218 112 224 126C214 128 212 132 214 140C204 142 200 146 198 154C190 164 180 172 172 180C164 186 136 186 128 180C120 172 110 164 102 154C100 146 96 142 86 140C88 132 86 128 76 126C82 112 86 98 93 84C102 66 126 58 150 60z';
const badgerEar = 'M88 98C74 96 66 84 70 72C74 60 90 58 100 68C104 78 100 92 88 98z';
const badgerMuzzle = 'M150 126C162 126 172 134 176 146C180 158 176 170 166 176C158 180 142 180 134 176C124 170 120 158 124 146C128 134 138 126 150 126z';
/** The dark stripe over an eye, from the cap down to the jaw */
const mask = 'M170 60C190 62 202 76 204 94C206 114 198 136 184 156C178 152 172 140 169 130C164 118 158 108 158 94C157 80 160 68 170 60z';
/** Hair of the head: it runs out from the nose, up over the brow and back along the cheeks. */
const headFur: Run = (x, y, fine) => { const [dx, dy] = [Math.abs(x - 150) + 6, y - 158]; return Math.atan2(dy, dx) * 66 + 0.7 * fine * Math.sin(Math.hypot(dx, dy) / 6 + Math.atan2(dy, dx) * 14); };
const muzzleFur: Run = (x, y) => Math.atan2(y - 132, Math.abs(x - 150) + 3) * 26;
const badgerEye = (x: number, s: 1 | -1, id: string) => {
  const lid = 'M-11 0.6C-7 -4 -2 -5.6 2.6 -5C8 -4.2 11.4 -1 12.6 3C8 7 3 8 -1 7.4C-6 6.6 -9 4 -11 0.6z';
  return `<clipPath id="${id}"><path d="${lid}"/></clipPath><g transform="translate(${x} 106) scale(${s} 1)">${bare(nib(-13, 3, 0, 16.4, 15.4, 5, 1.2) + nib(-9, -8.6, 4, -17, 14, -4.6, 1.1))}${cut('M-13.4 0.8C-9 -8 -3 -10.4 3 -9.6C9.4 -8.8 14 -3.6 14.8 3.2C9.6 8.4 3.6 9.4 -1 8.8C-7 8 -11 5 -13.4 0.8z')}` +
    `<g clip-path="url(#${id})">${bare(lid)}${cut('M-14 -9H16V1C8 -4.6 -2 -5 -14 1.6z')}${cut('M-5.2 1a6.4 6.6 0 1 0 12.8 0a6.4 6.6 0 1 0 -12.8 0z')}</g>${bare(nib(-8, -4, 2, -11, 12, -2.4, 1))}</g>${bare(`M${x - 2.6} 104.4a2 2 0 1 0 4 0a2 2 0 1 0 -4 0z`)}`;
};
const capBand = 'M90 44Q150 26 210 44L206 68Q150 50 94 68z';
const capTop = 'M90 45C64 40 66 20 96 11C126 3 174 3 204 11C234 20 236 40 210 45Q150 27 90 45z';
const peak = 'M92 66Q150 47 208 66C216 74 216 82 210 88C190 74 110 74 90 88C84 82 84 74 92 66z';
const jacket = 'M-60 300V262C-30 222 20 206 74 194L104 172L150 226L196 172L226 194C280 206 330 222 360 262V300z';
const lapel = 'M106 176L82 190L70 210L88 216L80 228L128 290H150V226z';
const wing = 'M112 168L150 200L137 217L100 185z';
/** A ticket behind the band, already punched */
const ticket = '<g transform="translate(194 40) rotate(14) scale(1.2)">' + cut('M-8.4 -16H8.4V16H-8.4z') + bare('M-7.2 -14.8H7.2V16H-7.2z') + cut('M-2 -9.6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0z') + cutLine('M-4.6 -4H4.6M-4.6 -1H2', 0.9) + '</g>';
const badger = () => [
  SOFT, ground(64), glow(150, 80, 190, 140, 0.5), dim(0, 0, 100, 100, 0.6), dim(300, 0, 110, 110, 0.7),
  // Coat, shirt, tie and collar
  flat(jacket, 74, 'class="cloth"'), wash('soft5', [['M230 196C290 208 340 230 360 262V300H210z', 0.6], ['M96 176L150 222L204 176L214 200L160 260H140L86 200z', 0.6]], [['M20 214C40 204 60 200 74 200C60 220 50 250 46 290H4C6 260 10 230 20 214z', 0.35]]),
  cutLine(jacket, 1.4), flat('M106 170H194L166 290H134z', 236, 'class="paper"'), wash('soft2', [['M104 168H196L180 198H120z', 0.75]]),
  flat('M141 203H159L165 214L158 226H142L135 214z', 150, 'class="metal"'), flat('M142 226H158L172 300H128z', 150, 'class="metal"'), wash('soft2', [['M153 203H168L174 300H156z', 0.5]]), cutLine('M159 203L165 214L158 226L172 300M141 203L135 214L142 226L128 300M142 226H158', 1.2),
  each([lapel, mirror(lapel.replace('H150', 'L150 290'), 150)], (d, i) => flat(d, i ? 78 : 112, 'class="cloth"') + cutLine(d, 1.4)), cutLine(both('M88 216L104 212'), 1.1),
  bare(both(nib(83, 192, 76, 200, 72, 209, 1.2) + nib(82, 229, 104, 260, 127, 288, 1.2))),
  each([wing, mirror(wing, 150)], (d, i) => bare(d) + (i ? wash('soft1', [['M190 172L202 186L166 219L158 208z', 0.35]]) : '') + cutLine(d, 1.5)),
  // Buttons
  each([102, 198], (x) => cut(`M${x - 5.4} 208a5.4 5.4 0 1 0 10.8 0a5.4 5.4 0 1 0 -10.8 0z`) + bare(`M${x - 4.2} 208a4.2 4.2 0 1 0 8.4 0a4.2 4.2 0 1 0 -8.4 0z`) + cutLine(`M${x - 2} 208a2 2 0 1 0 4 0a2 2 0 1 0 -4 0z`, 0.7)),
  // Ears
  ...[badgerEar, mirror(badgerEar, 150)].map((d, i) => furry(`ear${i}`, 'beard', d, 40, headFur, 1.4)),
  bare(each(count(9), (i) => both(nib(94 - i * 2.6 + 3, 66 - Math.sin(i / 2.6) * 1 + i * 0.5, 84 - i * 2, 61 + i * 1.6, 80 - i * 1.6, 60 + i * 2.6, 1.5)))),
  // The head: white, with its two dark stripes
  furry('head', 'hair', badgerHead, 246, headFur, 1.6, [
    wash('soft5', [['M204 96C214 120 214 150 190 172L170 196H240V90z', 0.6], ['M96 146C120 176 180 176 206 146V200H96z', 0.45], ['M84 60H216V90C190 74 110 74 84 90z', 0.9]]),
    ...[mask, mirror(mask, 150)].map((d, i) => furry(`mask${i}`, 'beard', d, 34, headFur, 1.5, wash('soft2', [], [[i ? nib(104, 84, 100, 104, 108, 126, 6) : nib(180, 84, 194, 96, 192, 122, 5), i ? 0.4 : 0.22]]))),
  ].join('')),
  furry('muzzle', 'moustache', badgerMuzzle, 252, muzzleFur, 1.6, wash('soft2', [['M168 134C182 148 182 168 164 178C172 162 172 148 168 134z', 0.5], ['M128 168C140 176 160 176 172 168V186H128z', 0.5], ['M134 146C132 156 138 160 146 160L142 164C132 162 128 154 134 146z', 0.25]])),
  badgerEye(121, -1, 'eyeA'), badgerEye(179, 1, 'eyeB'),
  // Nose and mouth
  cut('M150 128C160 127.6 168 131 168 138C168 147 158 153 150 155C142 153 132 147 132 138C132 131 140 127.6 150 128z'), bare('M137.6 136C139 131.6 146 130 153 131C150 134.6 143 135 137.6 136z'), bare(nib(136.6, 143, 139, 147.6, 143, 149.6, 1.1) + nib(163.4, 143, 161, 147.6, 157, 149.6, 0.9)),
  cutLine('M150 154V163', 1.5), cut(both('M149.4 162C152 168.6 162 170.6 171 166.6C164 173 153 172 149.4 164.6z')),
  cut(both(each([[164, 156], [170, 157], [167, 161], [173.4, 161.6]], ([x, y]) => `M${x} ${y - 0.8}L${x + 0.8} ${y}L${x} ${y + 0.8}L${x - 0.8} ${y}z`))),
  // The cap
  `<clipPath id="capTop"><path d="${capTop}"/></clipPath><g clip-path="url(#capTop)">`, flat(capTop, 78, 'class="wood"'), wash('soft2', [['M196 0C240 10 240 40 210 48L186 40C204 30 206 14 196 0z', 0.6], ['M88 46Q150 26 212 46L210 38Q150 18 90 38z', 0.6]], [['M82 28C94 15 124 9 152 10C128 13 104 18 92 32C88 38 80 34 82 28z', 0.55]]), bare(nib(80, 31, 92, 16, 128, 11, 1.8)), '</g>', cutLine(capTop, 1.5),
  ticket, flat(capBand, 52, 'class="skin"'), wash('soft2', [['M186 34L212 42V70L182 60z', 0.6]], [['M100 44L124 36V56L102 62z', 0.35]]), cutLine(capBand, 1.4),
  bare(smooth([[91, 47], [120, 38.6], [150, 35.8], [180, 38.6], [209, 47]]) + 'L208.6 49.4' + smooth([[208.6, 49.4], [180, 41], [150, 38.2], [120, 41], [91.4, 49.4]]).slice(1).replace(/^[^C]*/, '') + 'z'),
  flat(peak, 40, 'class="stone"'), wash('soft1', [], [['M100 72C114 64 136 61 156 61C136 66 116 70 102 78z', 0.6]]), bare(nib(104, 70, 124, 62.6, 150, 61.4, 1.8) + 'M90.6 86.4C110 72.6 190 72.6 209.4 86.4L210 88C190 74 110 74 90 88z'), cutLine(peak, 1.4),
  // Its badge: a wheel with wings
  '<g transform="translate(150 46)">', cut('M-30 -6C-20 -9 -14 -7 -8 -3V6C-14 7 -24 4 -30 -6zM30 -6C20 -9 14 -7 8 -3V6C14 7 24 4 30 -6z'), bare('M-27 -5C-19 -7.2 -14 -5.4 -9 -2V4.6C-14 5.4 -22 3 -27 -5zM27 -5C19 -7.2 14 -5.4 9 -2V4.6C14 5.4 22 3 27 -5z'), cutLine('M-22.6 -2.6L-9 0M-18 1.4L-9 2.8M22.6 -2.6L9 0M18 1.4L9 2.8', 0.8),
  cut('M-11 0a11 11 0 1 0 22 0a11 11 0 1 0 -22 0z'), bare('M-9.8 0a9.8 9.8 0 1 0 19.6 0a9.8 9.8 0 1 0 -19.6 0z'), cut('M-7.2 0a7.2 7.2 0 1 0 14.4 0a7.2 7.2 0 1 0 -14.4 0z'), '<path d="M-7.4 0H7.4M0 -7.4V7.4M-5.2 -5.2L5.2 5.2M-5.2 5.2L5.2 -5.2" stroke="#f00" stroke-width="1.3"/>', bare('M-2.4 0a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0z'), '</g>',
].join('');
const badgerGrains = grainsFor({
  hair: [headFur],
  beard: [headFur],
  moustache: [muzzleFur],
  cloth: [(x, y) => Math.abs(x - 150) * 0.8 + y * 0.42, (x, y) => y * 0.9 - Math.abs(x - 150) * 0.3],
  paper: [(_, y) => y, (x) => x],
  metal: [(x, y) => (x + y) * 0.72],
  wood: [(x, y) => y + (x - 150) ** 2 / 260, (x, y) => ((x - 150) / (74 + y * 0.2)) * 70],
  skin: [(x) => (x - 150) * 1.1, (x, y) => y - (x - 150) ** 2 / 200],
  stone: [(x, y) => y - (x - 150) ** 2 / 190],
});

/** A garden gnome, photographed for the police: height lines on the wall and a number in his hands. */
const hat = 'M93 84C104 70 112 44 130 22C138 12 148 5 156 8C164 11 163 20 165 28C170 50 190 66 207 84C172 70 130 70 93 84z';
const brim = 'M88 84C124 66 176 66 212 84C217 88 216 95 211 98C176 80 124 80 89 98C84 95 83 88 88 84z';
const gnomeFace = 'M100 86C98 104 100 128 112 150H188C200 128 202 104 200 86C170 74 130 74 100 86z';
const beard = 'M99 104C101 122 108 134 120 138C136 142 164 142 180 138C192 134 199 122 201 104C208 122 212 148 205 168C198 188 184 198 172 204C164 208 156 212 150 214C144 212 136 208 128 204C116 198 102 188 95 168C88 148 92 122 99 104z';
/** It runs out from under the nose, and then down in waves. */
const beardHair: Run = (x, y, fine) => { const down = Math.max(0, y - 126), out = 1 + 0.004 * down; return ((x - 150) / out) * 0.9 + (3 + down * 0.03) * fine * Math.sin(y / 11 + Math.abs(x - 150) / 16) * Math.tanh((x - 150) / 12); };
const tash = 'M150 131C142 122 126 122 114 130C106 136 98 138 92 132C92 144 104 153 118 153C134 153 146 146 150 138z';
const tashHair: Run = (x, y) => y - 0.0042 * (Math.abs(x - 150) - 30) ** 2 * -1;
const brow = 'M142 101C140 92 128 86 116 88C108 89 102 94 100 102C110 97 122 97 132 101C136 103 140 104 142 101z';
const smock = 'M-20 300V262C-6 216 44 186 104 168H196C256 186 306 216 320 262V300z';
/** One finger over the edge of the board */
const fingerAt = (y: number, long: number) => `M50 ${y}H${50 + long}C${57 + long} ${y} ${57 + long} ${y + 10.4} ${50 + long} ${y + 10.4}H50z`;
const sleeve = 'M-30 300C-24 250 -4 212 28 184L54 190L56 224C40 234 32 260 30 300z';
const cuff = 'M34 172L58 178V222L36 230Q30 200 34 172z';
const hand = (id: string) =>
  flat(sleeve, 120, 'class="cloth"') + wash('soft2', [['M56 190C40 206 24 240 16 300H36L60 226z', 0.55]]) + cutLine(sleeve, 1.4) +
  each([[176, 20], [186.6, 26], [197.2, 25], [207.8, 18]], ([y, long]) => cutLine(fingerAt(y, long), 2.4) + flat(fingerAt(y, long), 240, 'class="skin"')) +
  `<clipPath id="${id}"><path d="${[[176, 20], [186.6, 26], [197.2, 25], [207.8, 18]].map(([y, long]) => fingerAt(y, long)).join('')}"/></clipPath><g clip-path="url(#${id})">${wash('soft1', [[each([176, 186.6, 197.2, 207.8], (y) => `M50 ${y + 7}H84V${y + 11}H50z`) + 'M46 170H62V222H46z', 0.5]])}</g>` +
  flat(cuff, 236, 'class="paper"') + wash('soft1', [['M50 180L58 178V222L50 226z', 0.4]]) + cutLine(cuff, 1.5);
const gnomeEye = (x: number, s: 1 | -1) =>
  `<g transform="translate(${x} 109) scale(${s} 1)">${cut('M-13.4 1C-9 -8 -2 -9.6 3 -8.8C9 -8 13 -4 14.6 2C10 7 4 8.4 -1 8C-7 7.4 -11 5 -13.4 1z')}${bare('M-10.6 1C-7 -4 -2 -4.6 3 -4.2C8 -3.8 11 -1 12.4 2C8 6 3 7 -1 6.6C-6 6 -8.6 4 -10.6 1z')}${cut('M-5 0.8a6 5.8 0 1 0 12 0a6 5.8 0 1 0 -12 0z')}${cutLine('M-9 12Q1 16.6 11 11.4M12.6 4.6L17.4 7.4M13 1.6L18.6 2.4', 0.9)}</g>${bare(`M${x - 2.6} 107.6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0z`)}`;
const shade = `${hat}${brim}${beard}${smock}`;
const height = (x: number, y: number, mark: string) => `<text x="${x}" y="${y}" font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="19" text-anchor="middle" fill="#00f">${mark}</text>`;
const gnome = () => [
  SOFT, ground(236), glow(100, 70, 200, 150, 0.5), dim(330, 130, 130, 220, 0.8), dim(150, 250, 260, 90, 0.7),
  cutLine(each([24, 80, 136, 192], (y) => `M-400 ${y}H1000`), 1.6), cutLine(each([52, 108, 164], (y) => `M-400 ${y}H1000`), 0.8),
  each([['40', 24], ['30', 80], ['20', 136]] as const, ([mark, y]) => height(26, y - 5, mark) + height(274, y - 5, mark)),
  // The flash throws his shadow on the wall.
  `<g transform="translate(15 8)" opacity="0.72" filter="url(#soft2)">${each(shade.split('z').slice(0, 4), (d) => flat(`${d}z`, 0))}</g>`,
  flat(smock, 110, 'class="cloth"'), wash('soft5', [['M96 164H204L240 200V260H70V196z', 0.6], ['M240 180C290 200 320 220 330 300H240z', 0.4]]), cutLine(smock, 1.5),
  // His face
  each([[99, 224], [201, 150]], ([x, tone]) => flat(`M${x - 9} 113a9 13 0 1 0 18 0a9 13 0 1 0 -18 0z`, tone, 'class="skin"') + cutLine(`M${x - 9} 113a9 13 0 1 0 18 0a9 13 0 1 0 -18 0z`, 1.4) + cutLine(x < 150 ? 'M95 107C92 111 93 117 96 120' : 'M205 107C208 111 207 117 204 120', 1)),
  `<clipPath id="face"><path d="${gnomeFace}"/></clipPath><g clip-path="url(#face)">`, flat(gnomeFace, 222, 'class="skin"'),
  wash('soft2', [['M94 78H206V96C176 84 124 84 94 96z', 0.75], ['M184 88H206V150H182C192 130 190 108 184 88z', 0.5], ['M136 100C132 112 132 124 128 132L140 136V100zM164 100C170 112 170 124 174 132L162 136V100z', 0.5], ['M108 104Q124 96 138 106L136 114H110zM162 106Q176 96 192 104L190 114H164z', 0.35]], [['M104 122C110 116 122 118 126 126C120 134 108 132 104 122z', 0.8], ['M176 122C182 117 192 119 193 125C190 132 180 132 176 122z', 0.5]]), '</g>',
  gnomeEye(123, -1), gnomeEye(177, 1),
  // Beard, moustache, nose and brows
  furry('beard', 'beard', beard, 246, beardHair, 1.4, wash('soft5', [['M186 110C204 140 200 180 160 220H226V100z', 0.5], ['M96 146C120 160 180 160 206 146V166C180 178 120 178 96 166z', 0.4]]) + wash('soft2', [[nib(120, 156, 112, 176, 126, 200, 4) + nib(137, 158, 140, 184, 144, 214, 3.4) + nib(166, 158, 160, 184, 156, 214, 3.4) + nib(184, 154, 188, 178, 174, 200, 4), 0.55]])),
  cut(nib(134, 158, 150, 147, 166, 158, 4)),
  ...[tash, mirror(tash, 150)].map((d, i) => cutLine(d, 3.8) + furry(`tash${i}`, 'moustache', d, 252, tashHair, 1.5, wash('soft1', [[i ? 'M208 134C200 148 186 152 172 150C160 150 154 144 150 138V160H212z' : 'M92 136C104 148 120 150 132 149C142 148 148 142 150 138V160H88z', 0.34]]))),
  '<clipPath id="nose"><path d="M132 120a18 15.4 0 1 0 36 0a18 15.4 0 1 0 -36 0z"/></clipPath><g clip-path="url(#nose)">', flat('M130 100H170V140H130z', 240, 'class="stone"'), wash('soft2', [['M156 104C168 114 164 130 146 131C140 131 136 129 132 125V140H174V104z', 0.6]]), '</g>', cutLine('M132 120a18 15.4 0 1 0 36 0a18 15.4 0 1 0 -36 0z', 1.4), bare('M138.6 113.6C140 109.6 145 107.6 149 108.4C148 112.4 143 115.4 138.6 113.6z'),
  ...[brow, mirror(brow, 150)].map((d, i) => cutLine(d, 3.6) + furry(`brow${i}`, 'moustache', d, 252, tashHair, 2.4)),
  // His hat, with an old chip in the brim
  `<clipPath id="hat"><path d="${hat}"/></clipPath><g clip-path="url(#hat)">`, flat(hat, 96, 'class="hair"'), wash('soft2', [['M158 0C162 30 176 54 214 90H176C160 64 152 34 158 0z', 0.65], [nib(134, 50, 150, 58, 172, 50, 5) + nib(140, 34, 152, 42, 166, 36, 4) + nib(120, 66, 150, 76, 190, 68, 4), 0.6]], [['M108 76C116 54 128 34 142 16C140 36 130 58 122 74z', 0.55]]), bare(nib(110, 72, 120, 42, 142, 17, 2.4)), '</g>', cutLine(hat, 1.5),
  flat(brim, 170, 'class="wood"'), wash('soft1', [['M160 70C186 72 206 80 214 86V100C196 88 178 84 158 82z', 0.45]]), cutLine(brim, 1.5),
  bare('M190 74.4L198 77.4L212 84C216 88 216 95 211 98L201 93L198 87L192 85L194 80z'), cutLine('M190 74.4L194 80L192 85L198 87L201 93', 1.3), cutLine('M189 75L178 68L179 59L168 52L170 42', 2.2), bare('M190 75L177.6 68.4L178.6 59.4L167.6 52.4L170 42L169 52L179.8 59L179 67.6z'),
  // The board
  cut('M66 172H234V222H66z'), '<path d="M70.6 176.6H229.4V217.4H70.6z" fill="none" stroke="#f00" stroke-width="1"/><text x="150" y="211" font-family="\'Courier New\',Courier,monospace" font-weight="700" font-size="43" letter-spacing="1.6" text-anchor="middle" fill="#f00">6830</text>',
  hand('left'), `<g transform="translate(300 0) scale(-1 1)">${hand('right')}</g>`,
].join('');
const gnomeGrains = grainsFor({
  ground: [(_, y) => y, (x) => x],
  cloth: [(x, y) => Math.abs(x - 150) * 0.7 + y * 0.55, (x, y) => y * 0.8 - Math.abs(x - 150) * 0.5],
  skin: [(x, y) => y + (x - 150) ** 2 / 170, (x) => round((x - 150) / 60) * 52],
  stone: [(x, y) => y + (x - 150) ** 2 / 44, (x, y) => x + ((x - 150) * (y - 120) ** 2) / 700],
  beard: [beardHair],
  moustache: [tashHair],
  hair: [(x, y) => Math.hypot(x - 153, y + 60) * 1.02],
  wood: [(x) => x * 0.95],
  paper: [(_, y) => y, (x) => x],
});

/** An oak card index with one drawer out. The drawer comes forward from one point above the frame. */
const forward = (x: number, y: number, k: number) => [150 + (x - 150) * k, -40 + (y + 40) * k];
const poly = (points: number[][]) => `M${points.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L')}z`;
/** The label holder of brass, `w` and `h` from its middle to its edge, and the cup to pull under it */
const brass = (x: number, y: number, w: number, h: number, pull: number, size: number, tone: number) =>
  cut(`M${x - w - 1} ${y - h - 1}H${x + w + 1}V${y + h + 1}H${x - w - 1}z`) + flat(`M${x - w} ${y - h}H${x + w}V${y + h}H${x - w}z`, tone, 'class="metal"') + cut(`M${x - w + size * 3.4} ${y - h + size * 3.4}H${x + w - size * 3.4}V${y + h - size * 3.4}H${x - w + size * 3.4}z`) +
  flat(`M${x - w + size * 4.2} ${y - h + size * 4.6}H${x + w - size * 4.2}V${y + h - size * 4.2}H${x - w + size * 4.2}z`, tone + 20, 'class="paper"') +
  cut(`M${x - size * 13 - 1.2} ${pull - 1}H${x + size * 13 + 1.2}C${x + size * 13 + 1} ${pull + size * 8} ${x + size * 7} ${pull + size * 11 + 1.2} ${x} ${pull + size * 11 + 1.2}C${x - size * 7} ${pull + size * 11 + 1.2} ${x - size * 13 - 1} ${pull + size * 8} ${x - size * 13 - 1.2} ${pull - 1}z`) +
  flat(`M${x - size * 13} ${pull}H${x + size * 13}C${x + size * 13} ${pull + size * 8} ${x + size * 7} ${pull + size * 11} ${x} ${pull + size * 11}C${x - size * 7} ${pull + size * 11} ${x - size * 13} ${pull + size * 8} ${x - size * 13} ${pull}z`, tone, 'class="metal"');
const shut = (x: number, y: number, i: number) =>
  flat(`M${x - 43} ${y}H${x + 43}V${y + 50}H${x - 43}z`, 116, 'class="wood"') + cutLine(`M${x - 43} ${y}H${x + 43}V${y + 50}H${x - 43}zM${x - 37} ${y + 44}H${x + 37}V${y + 6}`, 1.1) + bare(`M${x - 42} ${y + 1.2}H${x + 42}V${y + 2}H${x - 41.4}V${y + 49}H${x - 42.2}z`, 0.7) + brass(x, y + 18, 17, 10.4, y + 34, 1, 176) + cutLine(`M${x - 9} ${y + 16}H${x + 5 + (i % 3) * 2}M${x - 9} ${y + 20}H${x + (i % 2) * 5}`, 1);
const cardsFrom = 1.05, cardStep = 0.066;
/** One card of the row, and the shadow of the next card on it */
const card = (i: number, tab = 0, word = '') => {
  const k = cardsFrom + i * cardStep, [left, top] = forward(110.5, 62, k), [right, foot] = forward(189.5, 78, k), t = 150 + tab * k;
  const edge = `M${left} ${foot}V${top}${tab ? `H${t - 13 * k}L${t - 11 * k} ${top - 7 * k}H${t + 11 * k}L${t + 13 * k} ${top}` : ''}H${right}V${foot}z`;
  return flat(edge, 252, 'class="paper"') + flat(`M${left} ${top + 3.4}H${right}V${foot}H${left}z`, 120) + cutLine(edge, 1.1) + (word ? `<text x="${t}" y="${(top + 0.4).toFixed(1)}" font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="${(6.8 * k).toFixed(1)}" text-anchor="middle" fill="#00f">${word}</text>` : '');
};
/** The card that is pulled up, with the last word on it */
const lastWord = '<g transform="rotate(-2.4 150 90)">' + cut('M104.8 12.8H195.2V110H104.8z') + flat('M106 14H194V110H106z', 255, 'class="paper"') + wash('soft2', [['M178 12H200V110H188z', 0.3], ['M100 74H200V110H100z', 0.6]]) +
  `<text x="112" y="35" font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="17.4" fill="#00f">zythum</text>` + cutLine('M106 40.6H194', 0.9) + cutLine('M113 48.6H184M113 55.6H178M113 62.6H186M113 69.6H168', 1.3) +
  cutLine('M181.6 11V25.6a3.4 3.4 0 0 0 6.8 0V9.4a5 5 0 0 0 -10 0V22', 2.6) + '<path d="M181.6 11V25.6a3.4 3.4 0 0 0 6.8 0V9.4a5 5 0 0 0 -10 0V22" fill="none" stroke="#f00" stroke-width="1" stroke-linecap="round"/></g>';
const side = (x: number, out: number) => poly([forward(x, 60, 1), forward(x, 60, 1.68), forward(x + out, 60, 1.68), forward(x + out, 60, 1)]);
const cards = () => [
  SOFT, flat('M-400-60H1000V400H-400z', 26, 'class="stone"'),
  each([-2, -1, 0, 1, 2], (column) => each([-1, 0, 1, 2, 3], (row) => shut(150 + column * 94, 4 + row * 58, column * 2 + row + 9))),
  flat('M-400-60H1000V400H-400z', 0, 'opacity="0.24"'), glow(30, 30, 120, 110, 0.22),
  // The lamp is at the upper left, and the open drawer throws its shadow down and to the right.
  dim(300, 226, 190, 170, 1), dim(300, 0, 150, 110, 0.6), dim(0, 226, 130, 100, 0.6),
  wash('soft5', [['M190 60L250 130V226H96L70 214L200 200z', 0.95], ['M98 50H202V80H98z', 0.8]]),
  cut(poly([forward(105, 60, 1), forward(105, 60, 1.7), forward(195, 60, 1.7), forward(195, 60, 1)])),
  // The cards stand between the two sides of the drawer.
  card(0), card(1), lastWord, card(2), card(3, 22, 'ZE'), card(4), card(5), card(6, -20, 'ZO'), card(7), card(8),
  each([side(105, 5), side(190, 5)], (d, i) => flat(d, i ? 140 : 226, 'class="beard"') + cutLine(d, 1.2)),
  // The front
  flat('M72 130H228V213H72z', 218, 'class="wood"'), wash('soft5', [['M182 128H240V220H168z', 0.5], ['M66 196H234V222H66z', 0.5]], [['M76 134H150L110 180H76z', 0.45]]),
  bare('M72.6 130.6H227.4V133.4H72.6z'), cutLine('M72 130H228V213H72zM72 134.4H228', 1.5),
  cutLine('M82 143H218V204H82z', 1.2), bare('M83.2 202.8V144.2H217V145.4H84.4V202.8zM80 206H220V207H80z'),
  wash('soft2', [['M126 148H184V186H126zM134 188H176C174 204 160 206 148 204z', 0.75]]), brass(150, 164, 29, 17, 187, 1.36, 222),
  wash('soft1', [['M160 187H168C168 197 160 202 150 202C158 199 161 194 160 187z', 0.6]]), bare(nib(136, 189, 137, 196, 145, 199.4, 1.6)), cutLine('M133 189.4H167', 1),
  each([[124.2, 150.4], [175.8, 150.4], [124.2, 177.6], [175.8, 177.6]], ([x, y]) => cut(`M${x - 1.5} ${y}a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0z`)),
  `<text x="150" y="173" font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="26" text-anchor="middle" fill="#00f">Z</text>`,
].join('');
const cardsGrains = grainsFor({
  wood: [(x, y) => y * 1.05 + 9 / (1 + ((x - 96) / 26) ** 2) - 8 / (1 + ((x - 206) / 34) ** 2) + 1.4 * Math.sin(x / 31 + y / 13)],
  metal: [(_, y) => y, (x) => x],
  paper: [(_, y) => y, (x) => x],
  beard: [(x, y) => Math.atan2(x - 150, y + 40) * 170],
  stone: [(x) => x],
});

/** A giant hand, very careful, lifts the model church out of its village by the spire. */
type Bone = [x: number, y: number, half: number];
/** One side of a finger, from a row of joints with half the width at each */
const edge = (row: Bone[], side: number) => row.map(([x, y, half], i) => { const a = row[Math.max(0, i - 1)], b = row[Math.min(row.length - 1, i + 1)], long = Math.hypot(b[0] - a[0], b[1] - a[1]); return [x + (side * half * (b[1] - a[1])) / long, y - (side * half * (b[0] - a[0])) / long]; });
const outline = (row: Bone[]) => {
  const [a, b] = row.slice(-2), long = Math.hypot(b[0] - a[0], b[1] - a[1]), out = [(b[0] - a[0]) / long, (b[1] - a[1]) / long];
  return smooth([...edge(row, 1), ...[-0.8, 0, 0.8].map((t) => [b[0] + b[2] * (out[0] * Math.cos(t) - out[1] * Math.sin(t)), b[1] + b[2] * (out[1] * Math.cos(t) + out[0] * Math.sin(t))]), ...edge(row, -1).reverse()]);
};
/** Shadow along the side of a finger that is away from the light, and light on the other side */
const turnedAway = (row: Bone[], strength = 0.5) =>
  `<g filter="url(#soft2)">${stroke(smooth(edge(row, 1)), 0, 11, `opacity="${strength}"`)}${stroke(smooth(edge(row.map(([x, y, half]) => [x, y, half * 0.45]), -1)), 255, 5, 'opacity="0.7"')}</g>`;
const digit = (row: Bone[], id: string, tone: number) =>
  `${cutLine(outline(row), 2.8)}${flat(outline(row), tone, 'class="skin"')}<clipPath id="${id}"><path d="${outline(row)}"/></clipPath><g clip-path="url(#${id})">${turnedAway(row)}</g>`;
const little: Bone[] = [[232, 38, 12], [190, 22, 12], [150, 14, 11], [112, 12, 10.4], [86, 21, 9.4], [71, 37, 8.4], [63, 54, 6.6]];
const ring: Bone[] = [[230, 42, 14], [192, 29, 14.4], [154, 21, 13], [120, 21, 12], [97, 32, 11], [85, 53, 9.6], [80, 74, 7.8]];
const middle: Bone[] = [[226, 48, 16], [196, 38, 16.4], [162, 31, 14.4], [133, 30, 13.2], [113, 46, 12], [104, 69, 10.4], [102, 90, 8.2]];
const index: Bone[] = [[210, 48, 20], [180, 42, 15.8], [154, 44, 14.2], [135, 58, 13], [126, 79, 11.2], [124, 101, 8.6]];
const thumb: Bone[] = [[256, 84, 28], [218, 91, 20.4], [191, 101, 16.4], [170, 109, 14.6], [152, 112, 13.4], [138, 109, 10]];
const palm = 'M188 32L206 28C226 25 250 10 274 -12L336 66C306 82 284 104 258 112C238 118 220 112 200 116L186 88C194 76 186 60 168 57z';
const open = 'M206 28C226 25 250 10 274 -12M200 116C220 112 238 118 258 112C284 104 306 82 336 66M168 57C186 60 194 76 186 88';
const house = (x: number, y: number, w: number) => {
  const wall = `M${x} ${y - w * 0.46}H${x + w}V${y + 40}H${x}z`, roof = `M${x - 2.6} ${y - w * 0.46 + 1}L${x + w * 0.18} ${y - w * 0.86}H${x + w * 0.82}L${x + w + 2.6} ${y - w * 0.46 + 1}z`, pot = `M${x + w * 0.62} ${y - w * 0.8}V${y - w * 1.04}H${x + w * 0.62 + 4.4}V${y - w * 0.8}z`;
  return flat(pot, 190, 'class="stone"') + cutLine(pot, 1) + flat(wall, 236, 'class="stone"') + flat(`M${x + w * 0.7} ${y - w * 0.46}H${x + w}V${y + 40}H${x + w * 0.7}z`, 0, 'opacity="0.35"') + cutLine(wall, 1.1) + flat(roof, 104, 'class="wood"') + cutLine(roof, 1.1) + cut(`M${x + w * 0.16} ${y - w * 0.28}h4.4v5.4h-4.4zM${x + w * 0.62} ${y - w * 0.28}h4.4v5.4h-4.4z`);
};
/** The church, hung from the tip of its spire */
const arch = (x: number, y: number, w: number, h: number) => `M${x - w} ${y}V${y - h + w}Q${x - w} ${y - h} ${x} ${y - h - w * 0.4}Q${x + w} ${y - h} ${x + w} ${y - h + w}V${y}z`;
const spireShape = 'M0 -4L15.4 41H-15.4z', nave = 'M13 58H67V86H13z', naveRoof = 'M12 59L21 38H60L70 59z', tower = 'M-13.4 41H13.4V86H-13.4z', slab = 'M-21 86H75L70 94H-16z';
const church = [
  flat(nave, 214, 'class="stone"'), flat('M13 58H67V63H13z', 0, 'opacity="0.45"'), cutLine(nave, 1.2), flat(naveRoof, 96, 'class="wood"'), cutLine(naveRoof, 1.3), bare('M21.6 39H59.4V40.4H21.2z'),
  each([24, 40, 56], (x) => cut(arch(x, 80, 4, 13)) + `<path d="M${x} 79V67M${x - 3} 73H${x + 3}" stroke="#f00" stroke-width="0.8"/>`),
  flat(tower, 250, 'class="stone"'), flat('M5 41H13.4V86H5z', 0, 'opacity="0.36"'), flat('M-13.4 41H13.4V45H-13.4z', 0, 'opacity="0.4"'), cutLine(tower, 1.3), cutLine('M-13.4 65H13.4', 0.9),
  cut('M-6 54a6 6 0 1 0 12 0a6 6 0 1 0 -12 0z'), bare('M-4.9 54a4.9 4.9 0 1 0 9.8 0a4.9 4.9 0 1 0 -9.8 0z'), cutLine('M0 50.4V54L2.6 55.6', 0.9), cut(arch(0, 86, 4.6, 15)),
  flat(spireShape, 150, 'class="wood"'), flat('M0 -4L15.4 41H4z', 0, 'opacity="0.5"'), cutLine(spireShape, 1.3), cutLine('M0 -4L4 41', 0.8), cut('M-17 39.6H17V42.6H-17z'), bare('M-15.8 40.5H15.8V41.7H-15.8z'),
  flat(slab, 80, 'class="beard"'), cutLine(slab, 1.4), bare('M-19.6 87.2H73.4L72.8 88.4H-19z'),
].join('');
const crumbs = [[114, 193], [125, 197], [134, 194.6], [147, 200], [158, 196.4], [170, 201]];
/** The vicar has seen it. */
const vicar = (x: number, y: number) => cut(`M${x - 4} ${y}L${x - 2.4} ${y - 10}H${x + 2.4}L${x + 4} ${y}z`) + cutLine(`M${x - 2} ${y - 9}L${x - 6.6} ${y - 14.4}M${x + 2} ${y - 9}L${x + 6} ${y - 15}`, 1.7) + cut(`M${x - 3.4} ${y - 13.4}a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0 -6.8 0z`) + bare(`M${x - 2.5} ${y - 13.4}a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0zM${x - 1.6} ${y - 10.4}H${x + 1.6}V${y - 9.2}H${x - 1.6}z`);
const lift = () => [
  SOFT, ground(60), glow(120, 150, 210, 100, 0.55), dim(0, 0, 110, 90, 0.6), dim(300, 150, 90, 80, 0.4),
  // The village, with an empty plot
  each([[-18, 194, 22], [8, 193, 24], [36, 195, 22], [64, 194, 20], [204, 194, 22], [232, 193, 24], [262, 195, 22], [288, 194, 24]], ([x, y, w]) => house(x, y, w)),
  flat('M-400 198Q150 190 1000 198V400H-400z', 150, 'class="metal"'), cutLine('M-400 198Q150 190 1000 198', 1.2),
  flat('M92 226L112 201H206L228 226V260H92z', 232, 'class="paper"'), cutLine('M92 226L112 201H206L228 226', 1.2), wash('soft2', [['M112 205H200L208 219H104z', 0.5]]), cut('M122 206.6H194L202 217.6H114z'), bare('M123 207.6H193L194 209H121.8z'),
  each([[-14, 218, 34], [28, 220, 36], [236, 220, 36], [280, 218, 34]], ([x, y, w]) => house(x, y, w)), vicar(223, 215),
  // The hand comes in from the top right.
  digit(little, 'little', 204), digit(ring, 'ring', 216), digit(middle, 'middle', 228),
  cutLine(outline(index), 2.8), flat(outline(index), 242, 'class="skin"'), `<clipPath id="index"><path d="${outline(index)}"/></clipPath><g clip-path="url(#index)">${turnedAway(index)}</g>`,
  // Its nail, from the side
  bare('M115.6 90C113.6 97 114 104 117 108.4C119.6 106 119.4 97 118.6 90C117.6 88.6 116.2 88.6 115.6 90z'), cutLine('M115.6 90C113.6 97 114 104 117 108.4C119.6 106 119.4 97 118.6 90C117.6 88.6 116.2 88.6 115.6 90z', 1),
  `<g transform="translate(129.5 108) rotate(5) scale(0.87)">${church}</g>`, cut(each(crumbs, ([x, y]) => `M${x - 1.6} ${y}L${x} ${y - 1.4}L${x + 1.8} ${y + 0.4}L${x} ${y + 1.6}z`)),
  // The back of the hand joins them, and then the thumb.
  cutLine(open, 2.8), cutLine(outline(thumb), 2.8), flat(palm, 240, 'class="skin"'), flat(outline(thumb), 242, 'class="skin"'),
  `<clipPath id="palm"><path d="${palm}"/></clipPath><g clip-path="url(#palm)">`, wash('soft5', [['M340 60C300 84 280 108 252 118C230 120 210 118 200 120L214 104C250 100 280 80 320 40z', 0.6]], [['M206 40C230 30 250 20 268 4L286 24C262 44 236 54 212 58z', 0.6]]),
  wash('soft2', [[nib(212, 46, 236, 40, 262, 22, 2.6) + nib(208, 66, 236, 62, 272, 42, 2.4), 0.4], ['M160 58L168 49C196 58 202 78 186 92H176C196 78 184 62 168 57z', 0.5]]), '</g>',
  `<clipPath id="thumb"><path d="${outline(thumb)}"/></clipPath><g clip-path="url(#thumb)">`, `<g filter="url(#soft2)">${stroke(smooth(edge(thumb, 1).slice(2)), 0, 12, 'opacity="0.55"')}</g>`, '</g>',
  cutLine('M170 97C174 100 175 104 174 108M166 98C170 101 171 105 170 109', 0.9),
  bare('M131 112C132 105 142 103 151 107C154 110 152 116 147 118C140 120 131 118 131 112z'), cutLine('M131 112C132 105 142 103 151 107C154 110 152 116 147 118C140 120 131 118 131 112z', 1.1), cutLine('M147 107.6C149.6 110 149 114.6 146 117', 0.7),
  // Folds of the skin over the joints
  cutLine('M136 45Q139 48 141 53M131 49Q135 52 137 57M118 72Q122 71 126 73M112 35Q116 37 118 42M108 40Q112 42 115 46M96 62Q99 61 103 62M95 24Q99 26 101 30M66 50Q69 49 73 51', 0.9),
  // Cuff and sleeve
  cut('M258 -20L318 86L352 66L292 -40z'), flat('M260 -19L318.6 83.6L350 65L292 -38z', 250, 'class="paper"'), wash('soft2', [['M300 40L324 92L356 70L330 30z', 0.45]]), cut('M284 20a5.4 5.4 0 1 0 10.8 0a5.4 5.4 0 1 0 -10.8 0z'), bare('M285.4 20a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z'), cut('M289.4 17L290.2 19.2L292.4 20L290.2 20.8L289.4 23L288.6 20.8L286.4 20L288.6 19.2z'),
  flat('M276 -30L330 72L700 -100L600 -300z', 60, 'class="cloth"'), cutLine('M276 -30L330 72', 1.8),
].join('');
/** Round the hole between finger and thumb. The jump lies where their tips meet. */
const roundHand: Run = (x, y) => { const turn = Math.atan2(y - 76, x - 160) - 2.32; return (turn < -Math.PI ? turn + 2 * Math.PI : turn) * 52 + 0.004 * (Math.hypot(x - 160, y - 76) - 34) ** 2; };
const liftGrains = grainsFor({
  skin: [roundHand, (x, y) => Math.hypot(x - 160, y - 76)],
  stone: [(_, y) => y, (x) => x],
  wood: [(_, y) => y],
  metal: [(x, y) => y + (x - 150) ** 2 / 4000],
  paper: [(x, y) => x * 0.87 - y * 0.5, (x, y) => x * 0.5 + y * 0.87],
  cloth: [(x, y) => x * 0.5 + y * 0.87, (x, y) => x * 0.87 - y * 0.5],
  beard: [(x) => x],
});

export const COVERS: Record<string, Cover> = {
  'haverthwick-bellglass-2027': { art: arum, piece: [94, 98, 112, 42, -4], grains: arumGrains },
  'ropewalk-headword-2027': { art: cards, piece: [92, 142, 116, 42, -3], grains: cardsGrains },
  'long-patience-leadsman-2028': { art: phone, piece: [76, 107, 96, 46, 3], grains: phoneGrains },
  'tithewright-rowkeeper-2028': { art: prize, piece: [92, 62, 128, 46, -3], grains: prizeGrains },
  'kindlewick-2027': { art: badger, piece: [92, 90, 116, 34, -3], grains: badgerGrains },
  'fettlemere-2027': { art: lift, piece: [92, 78, 108, 44, -4], grains: liftGrains },
  'tetherby-2027': { art: gnome, piece: [92, 92, 116, 33, 3], grains: gnomeGrains },
};
