import type { Grain } from '../engine/engrave';

/** Shapes for the engraved pictures. They are drawn in greys, and the engraver turns them into lines. */

/** The shapes with one of these classes say what is where, so that every kind of thing gets its own lines. */
export const KINDS = ['ground', 'skin', 'hair', 'beard', 'moustache', 'cloth', 'wood', 'metal', 'paper', 'stone'] as const;
export type Kind = (typeof KINDS)[number];

/** Draw a cover when it first approaches the window. Its stamp and missing piece share the SVG. */
export type Drawing = string | (() => string);
const drawings = new WeakMap<() => string, string>();

export function readDrawing(art: Drawing): string {
  if (typeof art === 'string') return art;
  let svg = drawings.get(art);
  if (svg === undefined) {
    svg = art();
    drawings.set(art, svg);
  }
  return svg;
}

/** The picture on a case */
export interface Cover {
  /** A drawing in greys, on a frame of 300 by 226 */
  art: Drawing;
  /**
   * What is cut out of the picture until the case is solved: x, y, width, height and turn.
   * It is chosen for the picture alone, and says nothing about the case.
   */
  piece: readonly [number, number, number, number, number];
  /** The slope of the lines, in degrees */
  turn?: number;
  /** Cut like the people: how the lines run over each of the KINDS. Then there is no `turn`. */
  grains?: readonly (Grain | null)[];
}

const grey = (v: number) => `rgb(${v},${v},${v})`;

/** One flat shape. 0 is black and 255 is white. */
export const flat = (d: string, tone: number, extra = '') => `<path d="${d}" fill="${grey(tone)}" ${extra}/>`;

type Shade = 'side' | 'down' | 'sky' | 'soft' | 'ball' | 'shine';

/** A shape with light and shadow over it: `side` for upright things, `ball` for round ones. */
export const shaded = (d: string, tone: number, shade: Shade = 'side', strength = 0.8) =>
  `${flat(d, tone)}<path d="${d}" fill="url(#${shade})" opacity="${strength}"/>`;

export const stroke = (d: string, tone: number, width: number, extra = '') =>
  `<path d="${d}" fill="none" stroke="${grey(tone)}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

const blob = (shade: Shade) => (x: number, y: number, rx: number, ry: number, strength: number) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${shade})" opacity="${strength}"/>`;
/** A pool of light */
export const glow = blob('shine');
/** A pool of shadow */
export const dim = blob('soft');

/** The wall behind everything. It runs past the frame, so that every line reaches the edge. */
export const ground = (tone: number) => flat('M-400-60H1000V400H-400z', tone);

/** A few typed or printed letters. A picture cannot use the fonts of the page. */
export const letters = (x: number, y: number, size: number, text: string, tone = 0, extra = '') =>
  `<text x="${x}" y="${y}" font-family="'Courier New',Courier,monospace" font-weight="700" font-size="${size}" fill="${grey(tone)}" ${extra}>${text}</text>`;
export const numerals = (x: number, y: number, size: number, text: string, tone = 0, extra = '') =>
  `<text x="${x}" y="${y}" font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="${size}" text-anchor="middle" fill="${grey(tone)}" ${extra}>${text}</text>`;

const stops = (list: [at: number, colour: string, strength: number][]) =>
  list.map(([at, colour, strength]) => `<stop offset="${at}" stop-color="${colour}" stop-opacity="${strength}"/>`).join('');

/** The light comes from the top left in every picture. */
export const SHADES = `<defs>
<linearGradient id="side" x1="0" x2="1">${stops([[0, '#fff', 0.3], [0.42, '#000', 0], [1, '#000', 0.5]])}</linearGradient>
<linearGradient id="down" x1="0" x2="0" y1="0" y2="1">${stops([[0, '#000', 0.62], [1, '#000', 0]])}</linearGradient>
<linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">${stops([[0, '#fff', 0.35], [1, '#000', 0.34]])}</linearGradient>
<radialGradient id="soft">${stops([[0, '#000', 0.6], [1, '#000', 0]])}</radialGradient>
<radialGradient id="ball" fx=".3" fy=".24">${stops([[0, '#fff', 0.62], [0.42, '#fff', 0], [0.55, '#000', 0.06], [1, '#000', 0.62]])}</radialGradient>
<radialGradient id="shine">${stops([[0, '#fff', 0.75], [1, '#fff', 0]])}</radialGradient>
</defs>`;

const curve = (points: number, at: (turn: number) => [number, number]) =>
  `M${Array.from({ length: points + 1 }, (_, i) =>
    at((i / points) * Math.PI * 2)
      .map((v) => v.toFixed(1))
      .join(' ')
  ).join('L')}`;

/** The rosette of a banknote, around 0 0: one wavy ring, turned a little for each line. */
export const rosette = (radius: number, lines: number, lobes: number, depth: number, paint: string, points = 220) =>
  Array.from({ length: lines }, (_, line) => {
    const turn = (line / lines) * ((Math.PI * 2) / lobes);
    const ring = curve(points, (t) => {
      const wave = Math.cos(lobes * (t + turn)) + 0.45 * Math.cos(lobes * 2 * (t - turn));
      const r = radius * (1 - depth + depth * wave);
      return [r * Math.cos(t), r * Math.sin(t)];
    });
    return `<path d="${ring}" ${paint}/>`;
  }).join('');

/** A band of waves that cross each other, from the left to the right */
export const band = (length: number, height: number, lines: number, waves: number, paint: string) =>
  Array.from({ length: lines }, (_, line) => {
    const shift = (line / lines) * Math.PI * 2;
    const points = Array.from({ length: Math.round(waves * 14) + 1 }, (_, i) => {
      const t = i / (waves * 14);
      const swell = 0.62 + 0.38 * Math.cos(t * waves * Math.PI + shift);
      return `${(t * length).toFixed(1)} ${(height / 2 + (height / 2 - 1) * Math.sin(t * waves * Math.PI * 2 + shift) * swell).toFixed(1)}`;
    });
    return `<path d="M${points.join('L')}" ${paint}/>`;
  }).join('');

/** Turns an SVG string into a short CSS url(...), using a blob URL so browsers never re-parse large data URIs. */
export function svgCssUrl(svg: string): string {
  if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function' && typeof Blob !== 'undefined') {
    return `url("${URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }))}")`;
  }
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/** Appends a static stylesheet once so generated SVG URLs are parsed once instead of re-evaluated via :root custom properties. */
export function injectStockCss(id: string, css: string): void {
  if (typeof document === 'undefined' || !document.head || document.getElementById(id)) return;
  const tag = document.createElement('style');
  tag.id = id;
  tag.textContent = css;
  document.head.appendChild(tag);
}
