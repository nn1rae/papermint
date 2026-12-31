/**
 * What each thing on the desk lies on: whatever its owner had to hand. Drawn as HTML text, on 272 by 296.
 * The weight of the thing is part of the drawing, so its cloth keeps the dent when somebody keeps the thing.
 */
import type { DeskObject } from '../engine/types';
import { rosette, svgCssUrl } from './artKit';

type Art = DeskObject['art'];
type Point = readonly [number, number];
type Corners = readonly [Point, Point, Point, Point];

const [WIDE, HIGH] = [272, 296];
const FULL = `M0 0H${WIDE}V${HIGH}H0z`;
const DARK = '#050822';

/** The same numbers each time, so that a cloth never changes its creases. */
const dice = (seed: number) => () => {
  seed = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return (seed -= Math.floor(seed));
};
const xy = (x: number, y: number) => `${x.toFixed(1)} ${y.toFixed(1)}`;
const closed = (points: readonly Point[]) => `M${points.map(([x, y]) => xy(x, y)).join('L')}z`;
const between = (a: Point, b: Point, t: number): Point => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** A place on a cloth that nobody laid down straight */
const on = (c: Corners, u: number, v: number) => between(between(c[0], c[1], u), between(c[3], c[2], u), v);

interface Edge {
  step: number;
  bow: number;
  /** How much a hand-cut side wavers */
  waver?: number;
  /** How deep the zigzag scissors cut */
  tooth?: number;
}
const edgeOf = (c: Corners, seed: number, { step, bow, waver = 0, tooth = 0 }: Edge): Point[] => {
  const roll = dice(seed);
  return c.flatMap((from, side) => {
    const to = c[(side + 1) % 4];
    const [dx, dy] = [to[0] - from[0], to[1] - from[1]];
    const long = Math.hypot(dx, dy);
    const count = Math.round(long / step);
    const [bend, phase] = [(roll() - 0.5) * 2 * bow, roll() * 6];
    return Array.from({ length: count }, (_, i): Point => {
      const t = i / count;
      const out = (bend + waver * Math.sin(t * 9 + phase)) * Math.sin(Math.PI * t) + (i % 2) * tooth;
      return [from[0] + dx * t + (dy / long) * out, from[1] + dy * t - (dx / long) * out];
    });
  });
};

/** The parts between the folds. The outer ones run past the edge, and the outline cuts them off. */
const partsOf = (c: Corners, us: number[], vs: number[]) => {
  const past = (all: number[], i: number) => (i === 0 ? -0.06 : i === all.length - 1 ? 1.06 : all[i]);
  return us.slice(1).flatMap((_, i) =>
    vs.slice(1).map((__, j) => {
      const [u, v, u2, v2] = [past(us, i), past(vs, j), past(us, i + 1), past(vs, j + 1)];
      return { i, j, corners: [on(c, u, v), on(c, u2, v), on(c, u2, v2), on(c, u, v2)] };
    })
  );
};

/** It lay folded in a drawer or a pocket, so every part faces the light in its own way. */
const folds = (id: string, c: Corners, us: number[], vs: number[], depth: number, seed: number) => {
  const roll = dice(seed);
  const parts = partsOf(c, us, vs).map(({ i, j, corners }) => {
    const slope = (i + j) % 2;
    const much = depth * (0.7 + roll() * 0.6);
    return `<linearGradient id="${id}${i}${j}" x1="${1 - slope}" y1="0" x2="${slope}" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="${much.toFixed(2)}"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".6" stop-color="${DARK}" stop-opacity="0"/><stop offset="1" stop-color="${DARK}" stop-opacity="${(much * 1.25).toFixed(2)}"/></linearGradient><path d="${closed(corners)}" fill="url(#${id}${i}${j})"/>`;
  });
  const crease = (a: Point, b: Point, i: number) => {
    const [x, y] = between(a, b, 0.5);
    const bend = i % 2 ? 2 : -2;
    const d = `M${xy(...a)}Q${xy(x + bend, y + bend)} ${xy(...b)}`;
    return `<path d="${d}" stroke="${DARK}" stroke-opacity=".1" stroke-width="7"/><path d="${d}" stroke="${DARK}" stroke-opacity=".34" stroke-width="1.3"/><path d="${d}" transform="translate(-1.3 -1.2)" stroke="#fff" stroke-opacity=".42"/>`;
  };
  return `${parts.join('')}<g fill="none">${us.slice(1, -1).map((u, i) => crease(on(c, u, -0.03), on(c, u, 1.03), i)).join('')}${vs.slice(1, -1).map((v, i) => crease(on(c, -0.03, v), on(c, 1.03, v), i + 1)).join('')}</g>`;
};

/** Wrinkles run from the weight to the edge: x and y of the start, of the bend and of the end. */
const wrinkles = (id: string, strength: number, list: readonly (readonly number[])[]) =>
  list.map(([x, y, bx, by, ex, ey], i) => {
    const long = Math.hypot(ex - x, ey - y);
    const [nx, ny] = [(y - ey) / long, (ex - x) / long];
    const side = (name: string, colour: string, dark: number) => {
      const fade = `<linearGradient id="${id}${name}${i}" gradientUnits="userSpaceOnUse" x1="${x}" y1="${y}" x2="${ex}" y2="${ey}"><stop offset="0" stop-color="${colour}" stop-opacity="0"/><stop offset=".3" stop-color="${colour}" stop-opacity="${(dark * strength).toFixed(3)}"/><stop offset="1" stop-color="${colour}" stop-opacity="0"/></linearGradient>`;
      // Three fans over each other make a soft edge, because blur is slow in Safari.
      const fans = [16, 11, 6].map((w) => {
        const wide = name === 'd' ? w : -w;
        return `<path fill="url(#${id}${name}${i})" d="M${xy(x, y)}Q${xy(bx, by)} ${xy(ex, ey)}L${xy(ex + nx * wide * 1.6, ey + ny * wide * 1.6)}Q${xy(bx + nx * wide * 0.6, by + ny * wide * 0.6)} ${xy(x, y)}z"/>`;
      });
      return fade + fans.join('');
    };
    return side('d', DARK, 0.075) + side('l', '#fff', 0.085);
  }).join('');

/** Where the thing presses down */
const weight = (rx: number, ry: number, y: number, dark: number, turn = 0) =>
  `<radialGradient id="cloth-dent"><stop offset="0" stop-color="${DARK}" stop-opacity="${dark}"/><stop offset=".72" stop-color="${DARK}" stop-opacity="${dark * 0.7}"/><stop offset=".9" stop-color="${DARK}" stop-opacity="${dark * 0.18}"/><stop offset="1" stop-color="${DARK}" stop-opacity="0"/></radialGradient><ellipse cx="136" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${turn} 136 ${y})" fill="url(#cloth-dent)"/>`;

/** What stays when the thing has gone: its own shape, half risen, dark at the top and light at the bottom. */
const dent = (x: number, y: number, wide: number, high: number, round: number, turn: number) => {
  const shape = (grow: number, look: string, down = 0) =>
    `<rect x="${x - wide / 2 - grow}" y="${y - high / 2 - grow + down}" width="${wide + grow * 2}" height="${high + grow * 2}" rx="${round + grow}" ${look}/>`;
  return `<g transform="rotate(${turn} ${x} ${y})">${[5, 3, 1, -1, -3].map((grow) => shape(grow, `fill="${DARK}" fill-opacity=".045"`)).join('')}${[5, 3, 1.4].map((width) => shape(0, `fill="none" stroke="#fff" stroke-opacity=".09" stroke-width="${width}"`, 2.5)).join('')}${[5, 3, 1.4].map((width) => shape(-1, `fill="none" stroke="${DARK}" stroke-opacity=".08" stroke-width="${width}"`, -1)).join('')}</g>`;
};

const weave = (size: number, light: number) =>
  `<pattern id="cloth-weave" width="${size}" height="${size}" patternUnits="userSpaceOnUse" patternTransform="rotate(4)"><path d="M0 ${size / 2}H${size}" stroke="#fff" stroke-opacity="${light}" stroke-width=".7"/><path d="M${size / 2} 0V${size}" stroke="${DARK}" stroke-opacity="${light * 0.9}" stroke-width=".7"/></pattern><path d="${FULL}" fill="url(#cloth-weave)"/>`;

const svg = (inner: string) => `<svg viewBox="0 0 ${WIDE} ${HIGH}" aria-hidden="true">${inner}</svg>`;
const cut = (id: string, shape: string, inner: string) =>
  `<clipPath id="${id}"><path d="${shape}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
/** A thin thing, so its own shadow is short. */
const laid = (shape: string, inner: string, sewn = '') =>
  svg(`<path d="${shape}" fill="#04071a" opacity=".5" transform="translate(1.5 4)"/><path d="${shape}" fill="#04071a" opacity=".22" transform="translate(2 8)"/>${cut('cloth-cut', shape, inner)}${sewn}`);

// ---------- The box: a cloth for glasses, because of the dark glass ----------

const LENS: Corners = [[14, 38], [250, 16], [262, 252], [22, 272]];
const [ACROSS, DOWN] = [[0, 0.5, 1], [0, 0.34, 0.67, 1]];
/** How far the foil of each part is turned from the next, down the left side and then down the right */
const TURNS = [0, 64, -38, 118, 30, -90];

/** The foil is printed on it as on a sticker, and says as little. */
const lensCloth = () => {
  const edge = closed(edgeOf(LENS, 5, { step: 4.6, bow: 4, tooth: 3.2 }));
  const IN = 0.075;
  const corners = ([[IN, IN], [1 - IN, IN], [1 - IN, 1 - IN], [IN, 1 - IN]] as const).map(([u, v]) => on(LENS, u, v));
  const plait = corners.map((from, side) => {
    const to = corners[(side + 1) % 4];
    const [dx, dy] = [to[0] - from[0], to[1] - from[1]];
    const long = Math.hypot(dx, dy);
    return Array.from({ length: 5 }, (_, strand) => {
      const line = Array.from({ length: 141 }, (__, i) => {
        const t = i / 140;
        const out = Math.sin(t * Math.PI * 18 + (strand * Math.PI * 2) / 5) * 6.5 * (0.7 + 0.3 * Math.cos(t * Math.PI * 6));
        return xy(from[0] + dx * t - (dy / long) * out, from[1] + dy * t + (dx / long) * out);
      });
      return `<path d="M${line.join('L')}"/>`;
    }).join('');
  }).join('');
  const sheet = (inner: string) =>
    svgCssUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDE} ${HIGH}" width="${WIDE}" height="${HIGH}">${inner}</svg>`).replaceAll('"', "'");
  const mask = (inner: string) => {
    const url = sheet(inner);
    return `-webkit-mask-image:${url};mask-image:${url}`;
  };
  const border = `<mask id="m"><path d="${FULL}" fill="#fff"/>${corners.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17"/>`).join('')}</mask><g fill="none" stroke="#fff" stroke-width=".95"><g mask="url(#m)">${plait}</g>${corners
    .map(([x, y]) => `<g transform="translate(${xy(x, y)})">${rosette(13, 10, 7, 0.32, 'fill="none" stroke="#fff" stroke-width=".95"', 60)}<circle r="16.5"/></g>`)
    .join('')}</g>`;
  const inside = closed([on(LENS, 0.15, 0.15), on(LENS, 0.85, 0.15), on(LENS, 0.85, 0.85), on(LENS, 0.15, 0.85)]);
  const words = (side: 'genuine' | 'void', line: string) =>
    `<i class="cloth__words holo__${side}" style="${mask(
      `<clipPath id="i"><path d="${inside}"/></clipPath><g clip-path="url(#i)" font-family="Arial,sans-serif" font-weight="700" font-size="7.4">${Array.from(
        { length: 13 },
        (_, i) => `<text transform="translate(${-6 - (i % 2) * 34} ${44 + i * 19}) rotate(-5.3)" textLength="330">${line}</text>`
      ).join('')}</g>`
    )}"></i>`;
  // Each part between the folds is a piece of foil of its own, so the colour breaks at every fold.
  const foil = partsOf(LENS, ACROSS, DOWN).map(({ corners: part }, i) => {
    const place = part.map(([x, y]) => `${((x / WIDE) * 100).toFixed(1)}% ${((y / HIGH) * 100).toFixed(1)}%`).join(',');
    return `<i data-shine style="--turn:${TURNS[i]};clip-path:polygon(${place})"></i>`;
  }).join('');
  const creases = wrinkles('cloth-w', 1, [[52, 96, 30, 84, 18, 66], [222, 208, 240, 222, 256, 226], [60, 214, 48, 234, 26, 248], [214, 92, 236, 72, 240, 40]]);
  return `${laid(edge, `<path d="${FULL}" fill="#3f4672"/>${weave(2.4, 0.13)}${folds('cloth-f', LENS, ACROSS, DOWN, 0.24, 3)}${creases}`)}<span class="cloth__foil" style="${mask(border)}">${foil}</span>${words('genuine', 'GENUINE • MICROFIBRE • GENUINE • MICROFIBRE •')}${words('void', 'SAYS WHO? • PROVE IT • SAYS WHO? • PROVE IT •')}${svg(
    cut('cloth-top', edge, folds('cloth-g', LENS, ACROSS, DOWN, 0.2, 3) + weight(122, 104, 150, 0.6))
  )}`;
};

// ---------- The barometer: a chamois leather, to give it back dry ----------

const chamois = () => {
  const skin: Corners = [[20, 34], [240, 18], [258, 262], [30, 276]];
  const edge = closed(edgeOf(skin, 12, { step: 6, bow: 9, waver: 4.5 }));
  const roll = dice(9);
  const pores = Array.from({ length: 420 }, () => {
    const at = xy(roll() * WIDE, roll() * HIGH);
    return `<path d="M${at}l${(roll() * 3 - 1.5).toFixed(1)} ${(roll() * 2).toFixed(1)}" stroke="${roll() > 0.5 ? '#fff3c9' : '#5c3c10'}" stroke-opacity="${(0.12 + roll() * 0.2).toFixed(2)}" stroke-width=".9"/>`;
  }).join('');
  return laid(
    edge,
    `<radialGradient id="cloth-skin" cx=".35" cy=".25" r=".95"><stop offset="0" stop-color="#f2dba0" stop-opacity=".75"/><stop offset=".6" stop-color="#c19a55" stop-opacity="0"/><stop offset="1" stop-color="#5e3c10" stop-opacity=".55"/></radialGradient><path d="${FULL}" fill="#c19a55"/><path d="${FULL}" fill="url(#cloth-skin)"/>${pores}${wrinkles('cloth-w', 1.7, [[58, 78, 36, 60, 28, 40], [214, 84, 232, 58, 236, 24], [226, 206, 246, 228, 252, 252], [62, 224, 48, 244, 34, 268], [20, 150, 36, 156, 46, 152]])}${weight(104, 112, 152, 0.5)}`,
    `<path d="${edge}" fill="none" stroke="#fbe9b8" stroke-opacity=".6" stroke-width="1.1"/>`
  );
};

// ---------- The jar: one tea towel out of a cupboard full of them ----------

const towel = (isKept: boolean) => {
  const linen: Corners = [[18, 20], [246, 8], [258, 276], [26, 290]];
  const cutting = { step: 7, bow: 4, waver: 1.6 };
  const edge = closed(edgeOf(linen, 4, cutting));
  const hem = closed(edgeOf(linen.map(([x, y]): Point => [136 + (x - 136) * 0.965, 149 + (y - 149) * 0.97]) as unknown as Corners, 4, cutting));
  const stripe = (at: number, wide: number, dark: number, isAcross = false) => {
    const [a, b] = isAcross ? [on(linen, -0.05, at), on(linen, 1.05, at)] : [on(linen, at, -0.05), on(linen, at, 1.05)];
    return `<path d="M${xy(...a)}L${xy(...b)}" stroke-width="${wide}" stroke-opacity="${dark}"/>`;
  };
  const stripes = [[0.12, 13, 0.9], [0.185, 2, 1], [0.055, 2, 1], [0.88, 13, 0.9], [0.815, 2, 1], [0.945, 2, 1]].map(([at, wide, dark]) => stripe(at, wide, dark)).join('') +
    [[0.09, 13, 0.5], [0.15, 2, 0.7], [0.91, 13, 0.5], [0.85, 2, 0.7]].map(([at, wide, dark]) => stripe(at, wide, dark, true)).join('');
  return laid(
    edge,
    `<path d="${FULL}" fill="#d8d6cc"/><g stroke="#33518f">${stripes}</g>${weave(3, 0.4)}${folds('cloth-f', linen, [0, 0.34, 0.67, 1], [0, 0.5, 1], 0.26, 7)}${wrinkles('cloth-w', 1.4, [[60, 60, 40, 40, 34, 16], [212, 220, 238, 234, 256, 260], [54, 236, 40, 252, 30, 272], [216, 66, 232, 46, 236, 16]])}${isKept ? dent(136, 160, 134, 160, 20, -11) : weight(92, 122, 150, 0.46, -11)}`,
    `<path d="${edge}" fill="none" stroke="#fff" stroke-opacity=".7"/><path d="${hem}" fill="none" stroke="#76716a" stroke-opacity=".55" stroke-dasharray="3 2.4"/><path d="M${xy(...on(linen, 0.5, 0))}m-9 1q-1-15 8-16t9 15" fill="none" stroke="#d8d6cc" stroke-width="3.4"/>`
  );
};

// ---------- The ship: a corner of the blanket that the porter wraps things in ----------

const blanket = (isKept: boolean) => {
  const wool: Corners = [[12, 52], [254, 36], [262, 246], [18, 262]];
  const cutting = { bow: 6, waver: 2 };
  const edge = closed(edgeOf(wool, 8, { ...cutting, step: 6 }));
  const roll = dice(4);
  const fluff = Array.from({ length: 700 }, (_, i) => {
    const at = xy(roll() * WIDE, 20 + roll() * 260);
    const [turn, long] = [roll() * 6.3, 2 + roll() * 5];
    const colour = i % 19 ? ['#dcdcd2', '#23273a', '#8f97a8'][i % 3] : '#a24a4a';
    return `<path d="M${at}q${xy(Math.cos(turn) * long, Math.sin(turn) * long)} ${xy(Math.cos(turn + 0.9) * long, Math.sin(turn + 0.9) * long)}" stroke="${colour}" stroke-opacity="${(0.16 + roll() * 0.26).toFixed(2)}" stroke-width=".8"/>`;
  }).join('');
  // Red wool, sewn by hand, so no two stitches are as long as each other.
  const holes = edgeOf(wool, 8, { ...cutting, step: 13 });
  const stitches = `<path d="${closed(holes)}${holes.map(([x, y], i) => {
    const [x2, y2] = holes[(i + 1) % holes.length];
    const long = (8 + ((i * 7) % 4)) / (Math.hypot(x2 - x, y2 - y) || 1);
    return `M${xy(x, y)}l${xy((y - y2) * long, (x2 - x) * long)}`;
  }).join('')}"/>`;
  // The stand has one long foot.
  const foot = isKept ? dent(136, 198, 160, 11, 5, -1) : weight(128, 60, 190, 0.55);
  return laid(
    edge,
    `<path d="${FULL}" fill="#6f7583"/><g fill="none">${fluff}</g>${folds('cloth-f', wool, [0, 0.5, 1], [0, 0.5, 1], 0.24, 5)}${wrinkles('cloth-w', 1.3, [[40, 100, 26, 90, 14, 86], [232, 214, 246, 228, 258, 232]])}${foot}`,
    `<g fill="none" stroke-linecap="round"><g stroke="#3a1420" stroke-opacity=".5" stroke-width="2.4" transform="translate(.8 1.2)">${stitches}</g><g stroke="#b9545a" stroke-width="2">${stitches}</g></g>`
  );
};

// ---------- The card: two sheets of the laundry's tissue ----------

const tissue = (isKept: boolean) => {
  const sheet = (id: string, c: Corners, seed: number) => {
    const edge = closed(edgeOf(c, seed, { step: 9, bow: 2, waver: 0.8 }));
    const roll = dice(seed);
    const crackle = Array.from({ length: 26 }, () => {
      const [u, v] = [roll(), roll()];
      const d = `M${xy(...on(c, u, v))}L${xy(...on(c, u + (roll() - 0.5) * 0.4, v + (roll() - 0.5) * 0.4))}`;
      return `<path d="${d}" stroke="#fff" stroke-opacity=".32" stroke-width=".8"/><path d="${d}" transform="translate(.9 .9)" stroke="#313a6e" stroke-opacity=".28" stroke-width=".8"/>`;
    }).join('');
    return `<path d="${edge}" fill="#04071a" opacity=".3" transform="translate(1.5 3.5)"/>${cut(id, edge, `<path d="${FULL}" fill="#f3f1ea" fill-opacity=".61"/>${folds(`${id}f`, c, [0, 0.33, 0.67, 1], [0, 0.25, 0.5, 0.75, 1], 0.3, seed)}${crackle}`)}<path d="${edge}" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width=".8"/>`;
  };
  // A card weighs next to nothing, so it leaves no dent. The paper is only flat where it lay.
  const flat = '<path d="M50 88l174 9-7 134-175-9z" fill="#fff" fill-opacity=".13" stroke="#313a6e" stroke-opacity=".28" stroke-width="1.2"/>';
  return svg(
    sheet('cloth-a', [[34, 18], [256, 44], [236, 284], [12, 256]], 6) + sheet('cloth-b', [[14, 40], [246, 22], [262, 258], [28, 274]], 14) + (isKept ? flat : weight(112, 88, 152, 0.4))
  );
};

// ---------- The glove: the cloth that a signalman pulls the levers with, because a bare hand rusts them ----------

const leverCloth = (isKept: boolean) => {
  const cotton: Corners = [[14, 22], [258, 12], [262, 280], [12, 288]];
  const edge = closed(edgeOf(cotton, 11, { step: 7, bow: 5, waver: 1.8 }));
  const checks = Array.from({ length: 10 }, (_, i) => {
    const at = 0.05 + i * 0.1;
    const look = `stroke-width="${i % 2 ? 9 : 3}"`;
    return `<path d="M${xy(...on(cotton, at, -0.05))}L${xy(...on(cotton, at, 1.05))}M${xy(...on(cotton, -0.05, at))}L${xy(...on(cotton, 1.05, at))}" ${look}/>`;
  }).join('');
  // It goes round the lever in the same place every time, so the red has gone from there.
  const worn = `<radialGradient id="cloth-worn"><stop offset="0" stop-color="#cfc6b4" stop-opacity=".78"/><stop offset="1" stop-color="#cfc6b4" stop-opacity="0"/></radialGradient><ellipse cx="136" cy="252" rx="150" ry="24" fill="url(#cloth-worn)"/>`;
  return laid(
    edge,
    `<path d="${FULL}" fill="#bdb4a2"/><g stroke="#9a423d" stroke-opacity=".62">${checks}</g>${weave(3, 0.3)}${worn}${folds('cloth-f', cotton, [0, 0.5, 1], [0, 0.5, 1], 0.2, 9)}${isKept ? dent(134, 158, 112, 158, 34, 13) : weight(84, 116, 152, 0.4, 13)}`,
    `<path d="${edge}" fill="none" stroke="#fff" stroke-opacity=".45"/>`
  );
};

/** What it is, for somebody who hears the desk, and how to draw it. Only a thing that somebody keeps leaves an empty one. */
export const CLOTHS: Record<Art, { name: string; draw: (isKept: boolean) => string }> = {
  box: { name: 'glasses cloth', draw: lensCloth },
  barometer: { name: 'chamois leather', draw: chamois },
  jar: { name: 'tea towel', draw: towel },
  ship: { name: 'corner of a blanket', draw: blanket },
  card: { name: 'tissue paper', draw: tissue },
  glove: { name: 'lever cloth', draw: leverCloth },
};
