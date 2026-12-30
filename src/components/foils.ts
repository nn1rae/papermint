import { seededRandom } from '../engine/audio/variation';
import { injectStockCss, rosette } from './artKit';
import { etched, picture, point } from './Hologram';

/** The cuts, the etched pictures and the grids of light for the foils in `foils.css`. */
const at = (radius: number, degrees: number) => point(radius, degrees).replace(' ', ',');
const around = (count: number, draw: (degrees: number, i: number) => string) =>
  Array.from({ length: count }, (_, i) => draw((i * 360) / count, i)).join('');

const BURST = `<path d="M${Array.from({ length: 88 }, (_, i) => point(i % 2 ? 45.6 : 50, (i * 360) / 88)).join('L')}z"/>`;
/** A stamp out of a sheet: the holes between two stamps leave half a circle in each edge. */
const STAMP = (() => {
  const bites = Array.from({ length: 9 }, (_, i) => (i + 0.5) * (100 / 9));
  const holes = bites.flatMap((p) => [[p, 0], [p, 100], [0, p], [100, p]]);
  return `<mask id="m"><path fill="#fff" d="M0 0H100V100H0z"/>${holes.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.1"/>`).join('')}</mask><path mask="url(#m)" d="M0 0H100V100H0z"/>`;
})();
const SHIELD = '<path d="M50 0Q68 9 95 9Q99 9 99 14V46Q97 82 50 100Q3 82 1 46V14Q1 9 5 9Q32 9 50 0z"/>';

/** A balance: everything on it weighs the same, and it never says what lies on the pans. */
const SCALES = `<path d="M50 32V65M42 68h16M45 65h10M32 38Q41 33 50 36Q59 33 68 38"/><circle cx="50" cy="31" r="2"/>${[32, 68]
  .map((x) => `<path d="M${x} 38l-7 15M${x} 38l7 15M${x - 8} 53h16q-1.5 6-8 6t-8-6zM${x - 6} 55h12"/>`)
  .join('')}`;
const EYE = `<path d="M27 51Q50 31 73 51Q50 70 27 51zM30 45Q50 27 70 45"/><circle cx="50" cy="51" r="9.3"/><circle cx="50" cy="51" r="3.6"/>${around(28, (d) => `<path d="M${(50 + 4.6 * Math.cos((d * Math.PI) / 180)).toFixed(1)} ${(51 + 4.6 * Math.sin((d * Math.PI) / 180)).toFixed(1)}L${(50 + 8.4 * Math.cos((d * Math.PI) / 180)).toFixed(1)} ${(51 + 8.4 * Math.sin((d * Math.PI) / 180)).toFixed(1)}"/>`)}${Array.from({ length: 9 }, (_, i) => `<path d="M${at(21, 230 + i * 10)}L${at(25.5, 230 + i * 10)}"/>`).join('')}`;
const LOCK = `<rect x="35" y="47" width="30" height="22" rx="2.5"/><path d="M39 47V41a11 11 0 0 1 22 0V47M43 47V41a7 7 0 0 1 14 0V47"/><circle cx="50" cy="55.5" r="2.8"/><path d="M48.8 58L47.5 64h5L51.2 58"/>${[50, 53, 56, 59, 62, 65].map((y) => `<path d="M37 ${y}H45M55 ${y}H63"/>`).join('')}`;
const KEY = '<circle cx="50" cy="32" r="6.5"/><circle cx="50" cy="32" r="3.6"/><path d="M48.8 38.5V69h2.4V38.5M51.2 60h6v3h-3v2h3v3h-6M47 41h6"/>';
const KEYS = `<g transform="rotate(42 50 50)">${KEY}</g><g transform="rotate(-42 50 50)">${KEY}</g>`;

/** Blades that lean. The light runs over them, so they seem to turn. */
const blades = (count: number, inner: number, outer: number, lean: number) =>
  around(count, (d) => {
    const wide = 200 / count;
    return `<path d="M${at(inner, d)}Q${at((inner + outer) / 2, d + lean * 0.35)} ${at(outer, d + lean)}L${at(outer, d + lean + wide)}Q${at((inner + outer) / 2, d + lean * 0.35 + wide)} ${at(inner, d + wide)}z"/>`;
  });

/** The points of a dot matrix: each layer of colour gets its own part of them. */
const random = seededRandom(11);
const DOTS: string[] = ['', '', ''];
for (let i = 0; i < 24 * 24; i++) {
  const layer = Math.floor(random() * 4);
  if (layer < 3) DOTS[layer] += `M${((i % 24) * 4.167 + 0.4).toFixed(1)} ${(Math.floor(i / 24) * 4.167 + 0.4).toFixed(1)}h3.4v3.4h-3.4z`;
}

const rim = '<circle cx="50" cy="50" r="31.5"/><circle cx="50" cy="50" r="30.3"/>';
const rays = around(72, (d, i) => `<path d="M${at(27, d)}L${at(i % 2 ? 29.4 : 28.4, d)}"/>`);
const fine = 'stroke-width=".35"';
const wound = (radius: number, lines: number, lobes: number, depth: number) =>
  `<g transform="translate(50 50)">${rosette(radius, lines, lobes, depth, fine, 220)}</g>`;

const cut = (foil: number, shape: string) =>
  `.foil--${foil} .holo::before,.foil--${foil} .holo__body{-webkit-mask-image:${picture(shape)};mask-image:${picture(shape)};}`;
const art = (foil: number, inner: string) => `.foil--${foil} .holo__genuine.holo__crest{background-image:${inner};}`;
const layer = (foil: number, n: number, inner: string) => {
  const url = picture(inner);
  return `.foil--${foil} .holo__ring:nth-of-type(${n + 4}){-webkit-mask-image:${url};mask-image:${url};}`;
};
const GOLD = ['#4a2c04', '#fff4cc'] as const;

injectStockCss(
  'papermint-foil-stock',
  [
    cut(1, BURST),
    art(1, picture(etched(`${rim}${rays}${SCALES}`, ...GOLD))),
    cut(2, '<circle cx="50" cy="50" r="50"/>'),
    art(2, picture(etched(`${wound(48.5, 3, 36, 0.035)}${wound(29, 9, 9, 0.24)}${wound(12, 5, 6, 0.3)}<circle cx="50" cy="50" r="2"/>`))),
    layer(2, 0, blades(30, 42.5, 49.5, 9)),
    layer(2, 1, blades(20, 30.5, 42, -16)),
    layer(2, 2, blades(14, 4, 29.5, 62)),
    cut(3, SHIELD),
    art(3, picture(etched(`<g stroke-width=".85">${EYE}</g>`, '#04161c', '#e6f7dc'))),
    cut(4, `<path d="M${Array.from({ length: 288 }, (_, i) => point(47.6 + 2.4 * Math.cos((i * Math.PI) / 9), i * 1.25)).join('L')}z"/>`),
    art(4, picture(etched(`${rim}${wound(28.5, 5, 20, 0.05)}${KEYS}`, '#2a0610', '#f0cf8a'))),
    cut(5, STAMP),
    art(5, picture(etched(`<path d="M6.5 6.5H93.5V93.5H6.5zM8.5 8.5H91.5V91.5H8.5z"/><g stroke-width=".9">${LOCK}</g>`))),
    ...DOTS.map((dots, n) => layer(5, n, `<path d="${dots}"/>`)),
  ].join('\n')
);
