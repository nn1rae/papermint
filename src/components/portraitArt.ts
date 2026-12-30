import type { Grain, Run } from '../engine/engrave';
import type { Look } from '../engine/types';
import { arch, at, bare, cut, cutLine, dim, edged, flat, glow, ground, nib, oval, shaded, stroke, wash } from './artKit';
import { COLLEAGUES } from './colleagueArt';

export { bare, cut, cutLine, nib, wash };

/** All in greys, from 0 to 255: skin in full light */
const SKIN: Record<Look['skin'], number> = { 1: 235, 2: 218, 3: 196, 4: 170, 5: 142, 6: 120 };

const HAIR: Record<NonNullable<Look['tone']>, number> = {
  black: 56,
  brown: 84,
  auburn: 108,
  blond: 172,
  grey: 150,
  white: 236,
};

const CLOTH: Record<Look['colour'], [base: number, shade: number]> = {
  green: [86, 58],
  mint: [188, 147],
  violet: [96, 69],
  mustard: [174, 137],
  orange: [153, 119],
  red: [89, 64],
  navy: [71, 47],
  blue: [147, 114],
  pink: [178, 142],
  cream: [234, 200],
  brown: [104, 74],
  grey: [148, 114],
  black: [50, 26],
};

/** Half the width of the cheeks, half the width of the chin, and the height of the chin. */
const FACE = { oval: [36, 16, 147], round: [39, 20, 145], long: [34, 14, 152], square: [37, 24, 147] };

const circles = (at: [x: number, y: number][], r: number, tone: number) =>
  at.map(([x, y]) => flat(oval(x, y, r, r), tone)).join('');

export const SOFT = `<defs>${[1, 2, 5]
  .map((size) => `<filter id="soft${size}" x="-.3" y="-.3" width="1.6" height="1.6" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${[0, 0.9, 1.7, 0, 0, 5][size]}"/></filter>`)
  .join('')}</defs>`;

/** The class of a shape or a group says what it is, and the engraver picks the lines by it. */
const SKIN_KIND = 'class="skin"';
const woven = (shapes: string) => `<g class="cloth">${shapes}</g>`;

/** Small differences, from -1 to 1, so that two people with the same hair are not twins */
const own = (look: Look, part: number) =>
  Math.sin(part * [...JSON.stringify(look)].reduce((sum, letter) => (sum * 31 + letter.charCodeAt(0)) % 9973, 7));
/** Larger or smaller, round one point */
const sized = (x: number, y: number, wide: number, high: number, shapes: string) =>
  `<g transform="translate(${x} ${y}) scale(${wide.toFixed(3)} ${high.toFixed(3)}) translate(${-x} ${-y})">${shapes}</g>`;

const many = (at: [x: number, y: number][], r: number) => at.map(([x, y]) => oval(x, y, r, r)).join('');
/** Round and bumpy, like tight curls */
const cloud = Array.from({ length: 90 }, (_, i) => {
  const turn = (i / 90) * Math.PI * 2;
  const far = 54 + 1.3 * Math.sin(turn * 17) + 1.1 * Math.sin(turn * 29 + 1);
  return `${i ? 'L' : 'M'}${at(100 + far * Math.cos(turn))} ${at(77 + far * Math.sin(turn))}`;
}).join('') + 'z';

/** What lies behind the head */
const HAIR_BACK: Partial<Record<Look['hair'], string>> = {
  afro: cloud,
  curls: many([[58, 90], [54, 72], [63, 54], [80, 42], [101, 37], [121, 42], [137, 54], [146, 72], [143, 90]], 14),
  bob: 'M57 100C48 54 74 33 101 33 130 33 154 54 147 100L149 131C139 139 129 137 124 130H78C72 139 60 140 51 132z',
  long: 'M54 96C47 52 74 33 101 33 129 33 154 52 147 96 149 126 153 142 156 158 157 170 151 178 145 183 142 176 138 177 133 185 129 179 126 172 126 160H76C75 172 72 181 65 186 62 177 58 178 53 183 46 178 43 170 45 158 49 142 52 124 53 96z',
  waves: 'M53 96C46 52 74 32 101 32 129 32 156 52 149 92 146 106 158 114 154 128 151 138 162 146 154 158 146 168 130 164 126 152H76C74 164 58 170 48 158 40 146 52 138 48 126 44 114 56 108 53 96z',
  bun: oval(101, 38, 17, 13),
  plait: 'M56 96C48 40 152 40 145 96 146 110 140 120 132 123H70C61 118 55 108 56 96z',
};

/** What grows round the forehead */
const HAIR_FRONT: Partial<Record<Look['hair'], string>> = {
  crop: 'M61.5 97C57 62 70 38 100 37.4 128 37.4 142.4 60 138 95 136.6 90 136 84 134.4 79 133 72 129 66 123 63.6 114 60.6 96 59.4 84 62.4 77 64.6 73 70 71 77 69.6 83 69.6 89 68.4 98 66 99 62.6 99 61.5 97z',
  short: 'M61 98C54 64 66 37 97 33 104 31 122 31 132 43 143 56 141 76 138 95 136.4 88 136 82 134 76 131 69 126 65 120 62 104 66 88 63 80 58.6 76 63 73 70 71.4 78 70 86 69.8 92 68.4 100 66 101 62.4 101 61 98z',
  side: 'M61 99C54 66 68 38 92 34 120 28 143 44 141 72 141 82 139.6 90 138 96 136.6 87 135.6 79 132 71.6 126 66 112 66 100 62 91 59 85 55 81.6 51 80 58 74 66 71.8 76 70 86 69.6 93 68.4 101 65 102 62 101 61 99z',
  curls: many([[68, 65], [80, 55], [95, 50.6], [110, 50.6], [124, 56], [134.6, 67]], 10.4) + many([[63.6, 80], [138.6, 82]], 8),
  afro: 'M58 98C50 22 150 22 142 96L137 94C137 84 135 76 130.6 70 122 62.6 84 61.6 76 68.6 71 74 69.6 84 68.4 98z',
  bob: 'M61 112C53 50 78 36 100 36 126 36 147 52 140.4 108 137.6 100 136.6 88 135 78 124 72.6 84 72 71.6 79 69.6 90 69.8 102 67.6 114z',
  long: 'M61 122C51 50 78 35.4 101 35.4 126 35.4 149 52 139.6 118 137.4 104 137 92 134 82 129 70 117 61 104.6 55 91 60 77 68 72 80 69.4 92 69.8 108 66 124z',
  waves: 'M60 118C50 50 78 35.4 101 35.4 126 35.4 150 52 140.4 116 135.6 104 138.6 94 134 82 127 68 108 64 92 54 86 64 75 68 72 80 67.6 92 71 106 66 120z',
  bun: 'M61.6 97C57 60 72 39 100 39 128 39 142.4 60 138 95 136.8 88 135.6 80 132.6 74 126 65 114 60.6 101 60.6 88 60.6 77 65 72.6 75 70 82 69.4 90 68.2 98z',
  plait: 'M61 102C54 50 78 36 100 36 126 36 146 52 139 100 137.4 92 137 86 134 79 128 68 112 63 92 56 84 62 75 68 72 79 69.6 88 69.6 96 67 104z',
  fringe: 'M66 101C57 95 54 78 59.6 68 62.6 61 68 60 70.6 63 68.6 71 69.8 80 69.4 90L67 101zM136 97C142.6 90 143.6 76 139.6 67 137.4 61.6 133.6 61 131.8 64 134 71 135.8 80 135.6 90z',
};

/** Loose hairs along the edge of a shape, in the way the hair grows, so that no edge looks like a helmet */
export function strands(d: string, run: Run): string {
  if (/[aHLV]/.test(d)) return '';
  const n = d.split('z')[0].match(/[\d.]+/g)!.map(Number);
  // A hair has to run round the same way as the shape, or it cuts a hole where the two overlap.
  let area = 0;
  for (let i = 0; i + 4 <= n.length; i += 2) area += n[i] * n[i + 3] - n[i + 2] * n[i + 1];
  const thick = area > 0 ? -0.8 : 0.8;
  const hairs: string[] = [];
  for (let i = 0; i + 8 <= n.length; i += 6) {
    for (let t = 0; t < 1; t += 0.08) {
      const [a, b, c, e] = [(1 - t) ** 3, 3 * t * (1 - t) ** 2, 3 * t * t * (1 - t), t ** 3];
      const [x, y] = [0, 1].map((k) => a * n[i + k] + b * n[i + 2 + k] + c * n[i + 4 + k] + e * n[i + 6 + k]);
      const centre = run(x, y, 1);
      const across = run(x + 0.1, y, 1) - centre;
      const down = run(x, y + 0.1, 1) - centre;
      const reach = (1.7 + 0.9 * Math.sin(hairs.length * 2.4)) / Math.hypot(across, down);
      hairs.push(nib(x - down * reach, y + across * reach, x, y, x + down * reach, y - across * reach, thick));
    }
  }
  return hairs.join('');
}

/** The same curves, drawn backwards: only for a path of one M and one C. Inside another shape, it is a hole. */
const backwards = (d: string) => {
  const [start, ...rest] = d.match(/[\d.]+ [\d.]+/g)!.reverse();
  return `M${start}C${rest.join(' ')}z`;
};

/** A shape with loose hairs round it, and light on it. With two paths in the clip, Safari can lose it, and the hair hides the face. */
const hairy = (kind: 'hair' | 'beard' | 'moustache', d: string, run: Run, tone: number, id: string, light: string) =>
  `<clipPath id="${id}"><path d="${d}${strands(d, run)}"/></clipPath><g clip-path="url(#${id})">${flat('M0 0H200V262H0z', tone, `class="${kind}"`)}${light}</g>`;

/** Hair in light from the top left: dark at the roots and on the far side, with a shine on the crown */
function lock(run: Run, d: string, tone: number, id: string, behind = false, locks = ''): string {
  const light = tone > 140;
  const back = (part: [string, number]) => (behind ? [part] : []);
  return hairy(
    'hair', d, run, behind ? tone * 0.8 : tone, id,
    wash('soft5', [['M124 20C142 50 138 90 134 190H170V20z', light ? 0.62 : 0.5], ...back(['M66 90H138V190H66z', 0.7])]) +
      wash('soft2', [['M66 104C68 70 84 56 101 56 124 56 137 74 138 104L132 104C130 76 118 66 101 65 84 66 74 78 72 106z', light ? 0.5 : 0.4]], [
        [nib(63, 84, 66, 42, 104, 41, 9), light ? 0.75 : 0.42],
        [nib(112, 42, 130, 46, 136, 66, 4), light ? 0.4 : 0.2],
        ...back([nib(54, 96, 50, 134, 54, 168, 6), light ? 0.6 : 0.3]),
      ]) + locks
  );
}

function hat(kind: NonNullable<Look['hat']>, [base, shade]: [number, number]): string {
  switch (kind) {
    case 'flat':
      return (
        shaded('M56 73C49 50 70 32 104 32 138 32 160 50 150 69 147 73 142 72 138 70 124 63 80 63 65 74 60 77 57 77 56 73z', 122) +
        stroke('M104 33C96 42 88 52 84 66M104 33C114 42 122 50 128 64', 60, 0.8) +
        shaded('M61 75C74 62 128 61 143 71 147 75 147 80 142 81 124 74 82 75 67 84 60 85 57 80 61 75z', 74)
      );
    case 'peaked':
      return (
        shaded('M48 58c6-26 98-26 104 0l-10 16H58z', base) +
        flat('M58 66h84v12H58z', shade) +
        flat('M56 77h88c0 8-20 11-44 11S56 85 56 77z', 16) +
        shaded(oval(100, 64, 6, 6), 240, 'ball')
      );
    case 'beanie':
      return (
        shaded('M58 74C54 32 146 32 142 74z', base) +
        flat('M55 68h90a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H55a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4z', shade) +
        stroke('M62 69v14M70 69v14M78 69v14M86 69v14M94 69v14M102 69v14M110 69v14M118 69v14M126 69v14M134 69v14', 0, 1.2, 'opacity="0.5"')
      );
    case 'straw':
      return (
        shaded(oval(100, 70, 66, 12), 206) +
        shaded('M62 68C62 34 138 34 138 68c-24 7-52 7-76 0z', 222) +
        flat('M62 60c24 7 52 7 76 0v8c-24 7-52 7-76 0z', shade)
      );
    case 'hard':
      return (
        shaded('M56 72C54 30 146 30 144 72z', 226) +
        shaded('M95 40Q100 37 105 40V72H95z', 250) +
        flat('M48 71h104c4 0 4 9 0 9H48c-4 0-4-9 0-9z', 120)
      );
    case 'cap':
      return (
        shaded('M57 76C51 32 147 30 143 74 118 66 82 66 57 76z', base) +
        stroke('M101 41C92 48 86 56 84 67M101 41C110 48 116 56 118 66', 0, 0.8) +
        shaded('M58 77C78 63 126 63 156 80 159 85 154 87 148 86 122 76 92 76 66 84 60 85 57 81 58 77z', shade)
      );
  }
}

function top(look: Look): string {
  const [base, shade] = CLOTH[look.colour];
  const shoulders = `M18 222c0-40 34-52 66-60q16 ${look.top === 'jumper' ? 22 : 35} 32 0c32 8 66 20 66 60v40H18z`;
  const shirt = flat('M82 158l18 21 18-21 10 8-20 56v40H92v-40l-20-56z', 248);
  const collar =
    flat('M82 157l18 23-13 10-14-24zM118 157l-18 23 13 10 14-24z', 250) +
    cutLine('M82 157l18 23-13 10-14-24M118 157l-18 23 13 10 14-24', 0.9);
  switch (look.top) {
    case 'suit':
    case 'blazer':
      return (
        flat(shoulders, base) +
        shirt +
        (look.top === 'suit' && !look.bowTie
          ? flat('M94 180h12l-3 8 6 34v40H91v-40l6-34z', 40) + stroke('M96 200l8 5M95 214l11 7', 220, 2)
          : '') +
        flat('M74 162l18 60v40H70v-40l-12-40 10-4-6-12zM126 162l-18 60v40h22v-40l12-40-10-4 6-12z', shade)
      );
    case 'jumper':
      return flat(shoulders, base) + flat('M80 160c6 14 34 14 40 0l6 4c-6 20-46 20-52 0z', shade);
    case 'shirt':
    case 'polo':
      return (
        flat(shoulders, base) +
        flat('M82 157l18 23-14 11-14-25zM118 157l-18 23 14 11 14-25z', shade) +
        stroke('M100 180v80', shade, 2.5) +
        (look.top === 'shirt' ? stroke('M104 194h.1M104 210h.1M104 226h.1', 250, 5) : '')
      );
    case 'overalls':
      return (
        flat(shoulders, 224) +
        collar +
        flat('M66 192h68v70H66z', base) +
        stroke('M61 176l13 24M139 176l-13 24', base, 13) +
        stroke('M74 198h.1M126 198h.1', 236, 8)
      );
    case 'coat':
      return (
        flat(shoulders, 246) +
        flat('M82 158l18 24 18-24 8 6-18 58v40H92v-40l-18-58z', base) +
        stroke('M74 162l18 60M126 162l-18 60M134 200h20', 90, 2.4)
      );
    case 'apron':
      return (
        flat(shoulders, 246) +
        collar +
        flat('M70 186h60l8 36v40H62v-40z', base) +
        stroke('M72 188L80 160M128 188l-8-28', shade, 6)
      );
    case 'cardigan':
      return (
        flat(shoulders, base) +
        flat('M80 159l20 44 20-44c-10 8-30 8-40 0z', 248) +
        stroke('M76 160l24 48 24-48M100 208v54', shade, 6)
      );
    case 'hivis':
      return (
        flat(shoulders, 71) +
        flat('M52 172L78 160l22 28 22-28 26 12 6 50v40H46v-40z', base) +
        stroke('M58 170l8 52M142 170l-8 52M48 204h104', 250, 8)
      );
    case 'waistcoat':
      return (
        flat(shoulders, 246) +
        collar +
        flat('M66 166l34 40 34-40 8 56v40H58v-40z', base) +
        stroke('M100 206v56', shade, 2.5) +
        stroke('M104 214h.1M104 230h.1', 240, 5)
      );
    case 'uniform':
      return (
        flat(shoulders, base) +
        collar +
        flat('M94 182h12l3 40v40H91v-40z', shade) +
        stroke('M34 184l28-14M166 184l-28-14', 236, 6) +
        flat('M126 200h18v10h-18z', 236)
      );
  }
}

/** Worn on the head, so it moves with it */
const ON_HEAD: readonly Look['extra'][] = ['headset', 'pencil', 'earrings', 'flower'];

function extra(kind: NonNullable<Look['extra']>): string {
  switch (kind) {
    case 'pencil':
      return `<g transform="translate(10 -5) rotate(-24 143 84)">${bare('M116 84l8-3h24v6h-24z')}${cutLine('M116 84l8-3h24v6h-24zM124 83h24M124 85h24M124 81v6', 0.6)}${cut('M119 82.9l-3 1.1 3 1.1z')}</g>`;
    case 'headset':
      return (
        stroke('M60 90C54 34 146 34 140 90', 24, 5) +
        flat('M54 89a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5h-3a5 5 0 0 1-5-5zM133 89a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5h-3a5 5 0 0 1-5-5z', 20) +
        stroke('M61 106c2 18 12 24 24 23', 24, 3) +
        flat(oval(87, 129, 4, 4), 10)
      );
    case 'lanyard':
      return (
        edged('M80 160l19 12 20-12', 4.6) +
        bare('M86 169h26v18H86z') +
        cutLine('M86 169h26v18H86zM102 176h7M102 181h7', 1.2) +
        cut('M90 174h8v8h-8z')
      );
    case 'neckerchief':
      return shaded('M74 156c14 14 38 14 52 0l4 12-22 12 6 22-14-14-14 14 6-22-22-12z', 70);
    case 'pearls':
      return edged('M78 160c6 18 38 18 44 0', 7.5, 'stroke-dasharray="0.1 7.6"');
    case 'pendant':
      return cutLine('M80 160Q88 172 100 174 112 172 120 160', 1.5) + shaded(oval(100, 180, 7, 7), 240, 'ball') + cutLine(oval(100, 180, 7, 7), 1.2);
    case 'earrings':
      return edged('M61.6 119h.1M136.4 116h.1', 9);
    case 'flower':
      return `<g transform="translate(138 66)">${[0, 72, 144, 216, 288]
        .map((turn) => `<g transform="rotate(${turn})">${bare(oval(0, -7, 5.5, 5.5))}${cutLine(oval(0, -7, 5.5, 5.5), 0.9)}</g>`)
        .join('')}${cut(oval(0, 0, 4.5, 4.5))}</g>`;
    case 'parrot':
      return `<g transform="translate(145 130)">${shaded('M-8 50C-20 30-16 6 2 2c18-2 24 16 18 34L12 66z', 120)}${flat('M8 24c10 4 12 20 6 34L4 44z', 60)}${flat('M-12 12c-8 0-10 8-6 14l8-6z', 14)}${bare(oval(-4, 13, 4.4, 4.4))}${cut(oval(-4.6, 13, 2.2, 2.2))}</g>`;
  }
}

/** One picture of the person. The engraved face moves by changing from one picture to the next. */
export type Pose = 'still' | 'blink' | 'talk' | 'read';

const NOD = 'translate(0 5) rotate(4 100 150)';
/** The same turn, for the lines */
const NOD_TURN = (4 * Math.PI) / 180;

/** A beard, a moustache, or the shadow of one */
function beard(kind: NonNullable<Look['beard']>, pose: Pose, l: number, r: number, foot: number, tone: number, id: string): string {
  if (kind === 'stubble') {
    return wash('soft2', [[`M${l + 1} 106C${l + 4} 130 84 ${foot} 104 ${foot} 122 ${foot} ${r - 3} 128 ${r} 104 126 116 120 121 106 119 92 120 80 118 ${l + 1} 106z`, 0.26]]);
  }
  // The lips show through a gap in it.
  const lips =
    pose === 'talk'
      ? 'M94.6 126.8C99 126 112 126 115.8 126.6 114.4 132.4 110 135.6 105.4 135.6 100.6 135.6 96.4 132.6 94.6 126.8z'
      : 'M94 126.6C98 126 101.6 125.8 105.4 126.4 109 125.8 112.6 126 116 126.4 113 131.4 109 132.6 105 132.6 100.6 132.6 97 131.6 94 126.6z';
  if (kind === 'full') {
    // The moustache lies over the beard, and throws a shadow on it.
    return (
      hairy('beard', `M${l - 0.4} 98C${l + 1} 114 ${l + 2} 132 84 ${foot + 4} 92 ${foot + 11} 114 ${foot + 11} 122 ${foot + 2} ${r - 2} ${foot - 14} ${r + 0.6} 114 ${r - 0.6} 98 ${r - 3} 112 126 121 119 120.4 114 118.4 110 117.4 106.6 119.2 103 117.4 96 118 91 121.2 84 122 ${l + 8} 118 ${l + 5} 103z${lips}`, hanging, tone, id,
        wash('soft2', [[`M118 104C124 126 122 140 112 ${foot + 12}H142V104z`, 0.5], [nib(86, 124, 106, 131, 124, 123, 5), 0.4]], [[nib(l + 7, 110, l + 9, foot - 12, 90, foot + 6, 6), tone > 140 ? 0.4 : 0.26]])
      ) +
      hairy('moustache', 'M106.4 117.8C111 115.8 118.6 118.4 123.4 125.8 117.4 127 111 126.8 106.2 124 100.6 127 93.6 127.2 87.8 126 91.4 119.4 100.6 115.8 106.4 117.8z', combed, tone, `${id}m`,
        wash('soft1', [[nib(106.3, 117, 107, 121, 106.2, 125, 1.6), 0.5], [nib(110, 124, 117, 126.6, 124, 125.6, 2), 0.35]], [[nib(91, 123, 97, 118.4, 104, 119, 2.4), 0.45]])
      )
    );
  }
  const d = {
    goatee: `M92.6 121.4C98 117.6 103 117.6 106.4 119 110 117.6 114 118 118.6 121.6 120.4 126 119.6 132 118 138 116 ${foot + 3} 111 ${foot + 6} 105 ${foot + 6} 98 ${foot + 6} 94 ${foot + 2} 92.4 138 91 132 90.6 126 92.6 121.4z${backwards(lips)}`,
    moustache: 'M106.4 117.6C112 115.6 120 118.6 124.6 126 118 127.4 111 127 106.2 124 100 127.2 92.4 127.6 86.4 126.4 90.4 119.4 100 115.6 106.4 117.6z',
  }[kind];
  return hairy(
    kind === 'moustache' ? kind : 'beard', d, kind === 'moustache' ? combed : hanging, tone, id,
    wash('soft2', [[`M116 110C120 126 120 140 110 ${foot + 12}H140V110z`, 0.5], [nib(94, 121, 106, 115, 118, 121, 2), 0.3]], [[nib(l + 6, 116, l + 12, foot, 98, foot + 4, 7), tone > 140 ? 0.5 : 0.28]])
  );
}

function spectacles(kind: NonNullable<Look['specs']>, l: number, r: number): string {
  const [frames, bridge, width] = ({
    round: [oval(88.4, 96, 12, 11.4) + oval(117.6, 96, 10.8, 11.4), 'M100.2 94Q103.6 91 107 94', 1.7],
    square: ['M79 87.4H98Q101 87.4 100.8 90.4L100 102Q99.6 105 96.6 105H81Q78 105 77.4 102L76.4 90.4Q76 87.4 79 87.4zM109 87.4H126.4Q129.4 87.4 129 90.4L128 102Q127.6 105 124.6 105H111Q108 105 107.6 102L106.4 90.4Q106 87.4 109 87.4z', 'M100.6 92.4Q103.6 90.6 106.6 92.4', 2.2],
    half: ['M76.6 99H100.4C100.4 111 77 111 76.6 99zM107 99H128.6C128.6 111 107.4 111 107 99z', 'M100.4 99.6Q103.6 97 107 99.6', 1.4],
  } as const)[kind];
  const arm = kind === 'half' ? 99.6 : 93;
  return cutLine(`${frames}${bridge}M76.8 ${arm}L${l - 1} ${arm - 1.6}M128.6 ${arm}L${r + 1.6} ${arm - 1}`, width);
}

/** The lines of an older face */
const wrinkles = (l: number) =>
  cut(
    nib(78, 71, 98, 66.6, 118, 71.4, 0.5) + nib(82, 76, 100, 72.4, 120, 77, 0.5) + nib(86, 66, 100, 62.6, 114, 66, 0.5) +
    nib(78.6, 97, 75, 97.6, l + 6, 95, 0.5) + nib(78.6, 99, 75, 101, l + 7, 101, 0.5) + nib(127.4, 97, 130, 97.6, 132, 95.4, 0.5) +
    nib(82, 102.6, 89, 107, 96.6, 102.6, 0.5) + nib(111, 102.4, 117, 106.6, 124, 102, 0.5) +
    nib(95, 113.6, 88.6, 118, 87.8, 125, 0.6) + nib(117.6, 113.4, 122.6, 118, 122.2, 125, 0.6)
  );

/** Clement answers for himself, with some help. */
function badger(pose: Pose): string {
  const y = pose === 'read' ? 93 : 90;
  const head =
    circles([[60, 58], [140, 58]], 15, 40) +
    flat('M55 86C50 40 150 40 145 86c-3 42-27 66-45 66S58 128 55 86z', 252) +
    flat('M67 48c10-6 22-6 24 4 3 26 0 52-14 74C61 112 54 72 67 48zM133 48c-10-6-22-6-24 4-3 26 0 52 14 74 16-14 23-54 10-78z', 44);
  const face =
    wash('soft5', [['M118 44C134 70 132 120 108 152H150V44z', 0.5]]) +
    wash('soft2', [['M84 128C88 140 112 140 116 128 122 140 112 152 100 152S78 140 84 128z', 0.34], ['M50 56C54 48 66 48 70 58L60 70z', 0.5]]) +
    [80, 120]
      .map((x) =>
        pose === 'blink'
          ? bare(nib(x - 6, 91, x, 96, x + 6, 91, 1.4))
          : bare(oval(x, 90, 5.2, 4.8)) + cut(oval(x + 0.6, y - 0.6, 3.4, 3.4)) + bare(oval(x - 0.6, y - 2, 1, 1))
      )
      .join('') +
    cut('M87 131C88 124 112 124 113 131 113 138 105 142 100 142S87 138 87 131z') + bare(oval(96, 129.6, 3.6, 1.5)) +
    (pose === 'talk' ? cut('M88 146q12 14 24 0q-12 4-24 0z') : cutLine('M100 142v4M89 146q5.5 5 11 0q5.5 5 11 0', 1.5));
  return (
    SOFT +
    `<g class="hair">${flat('M18 222c0-40 34-54 66-60h32c32 6 66 20 66 60v40H18z', 124)}</g>` +
    wash('soft5', [['M80 150H124L150 172 130 182H74L56 170z', 0.6], ['M140 170L182 200V262H130z', 0.5]]) +
    `<g ${pose === 'read' ? `transform="${NOD}"` : ''}><g class="hair">${head}</g>${face}</g>` +
    woven(shaded('M74 164c8 0 18 6 22 9h8c4-3 14-9 22-9v26c-8 0-18-6-22-9h-8c-4 3-14 9-22 9z', 96, 'side', 0.9)) +
    cut(nib(80, 172, 88, 174, 95, 177, 0.8) + nib(120, 172, 112, 174, 105, 177, 0.8)) + cutLine('M96 173h8v8h-8z', 0.9)
  );
}

/** How far the eyes look to the side, and whether the lids are lowered */
export type Gaze = readonly [side: number, down: boolean];

/** The near eye is at 89 95.5, and the far one, a little narrower, at 117 95.5. A deep one has the lid over the top of its iris. */
function eye(pose: Pose, [glance, down]: Gaze, id: string, far: boolean, lit: number, [open, slant]: readonly [open: number, slant: number], deep: boolean): string {
  const wide = (far ? -0.84 : 0.95) * (deep ? 0.905 : 1);
  const place = `translate(${far ? 117 : 89} 95.5) rotate(${at(far ? -slant : slant)}) scale(${wide.toFixed(3)} ${open.toFixed(3)})`;
  const look = far ? -glance / 0.88 : glance;
  const low = down || pose === 'read';
  const shape = low ? 'M-8 1.4C-5.5.2-2.6-.6.4-.5 4-.3 6.4.8 8.2 2.2 6 3.6 3 4.4 0 4.4-3.4 4.4-6 3.2-8 1.4z' : 'M-7.8.8C-6-1.6-3.4-3.2-.6-3.3 3-3.4 6-1.2 8.2 1.8 6 3 3 3.7 0 3.7-3.4 3.7-6 2.6-7.8.8z';
  const lash = (d: string) => `<g transform="${place}">${d}</g>`;
  if (pose === 'blink') {
    return lash(cut('M-8.6.6C-5 3.8 3.4 4.9 8 2 3.6 6.2-5 5.4-8.6.6z') + cut(nib(-7.4, -1.8, -1, 1.4, 6.8, -0.8, 0.5)));
  }
  if (deep && !low) {
    const lid = 'M-8 1C-6-1-3.4-2.3-.6-2.4 3-2.5 6-.6 8.2 1.8 6 3.2 3 3.9 0 3.9-3.4 3.9-6 2.8-8 1z';
    const y = 0.1;
    return lash(
      `<clipPath id="${id}${far ? 'r' : 'l'}"><path d="${lid}"/></clipPath><g clip-path="url(#${id}${far ? 'r' : 'l'})">` +
        bare(lid, 0.62) + cut(oval(look, y, 3.35, 3.35)) + bare(oval(look + (far ? -0.9 : 0.9), y + 1.5, 1.5, 0.95), 0.42) +
        cut(oval(look, y, 1.5, 1.5)) + bare(oval(look + (far ? 1.2 : -1.2), y - 1.2, 0.75, 0.75)) + '</g>' +
        cut('M-9 1.8C-6.8-1.4-3.8-3.4-.5-3.5 3.4-3.5 6.8-1.2 8.8 2.6 6.2.2 3.2-1.7-.5-1.9-3.6-2-6.2-.6-9 1.8z') +
        cut(nib(-8.6, -1.6, -2, -7.8, 6.8, -2.4, 0.8) + nib(-7, 2.6, -1, 5.8, 7.2, 2.8, 0.5) + nib(-5, 5.6, 0, 8.6, 6.4, 5.8, 0.4) + nib(6.6, 1.8, 8.4, 1.4, 9.2, 2.8, 0.7))
    );
  }
  const y = low ? 2.6 : -0.8;
  return lash(
    `<clipPath id="${id}${far ? 'r' : 'l'}"><path d="${shape}"/></clipPath><g clip-path="url(#${id}${far ? 'r' : 'l'})">` +
      bare(shape, lit) + cutLine(oval(look, y, 3.3, 3.3), 1.1) + cutLine(oval(look, y, 2.3, 2.3), 0.7) + cut(oval(look, y, 1.6, 1.6)) +
      bare(oval(look + (far ? 1.2 : -1.2), y - 1.4, 1, 1)) + '</g>' +
      (low
        ? cut('M-8.8 1.8C-6-.6-2.6-1.8.5-1.7 4.4-1.5 7 .2 8.6 2.8 6 1 3.6-.1.4-.2-2.8-.3-6 .4-8.8 1.8z')
        : cut('M-8.8 1.6C-6.6-2.2-3.6-4.1-.4-4.2 3.4-4.2 6.6-1.7 8.4 2.2 6-.6 3.2-2.6-.5-2.8-3.6-2.9-6.2-1.2-8.8 1.6z')) +
      cut(nib(-8.6, -2.6, -2, low ? -8 : -9.6, 6.4, -3.2, 0.55) + nib(-7, 2.2, -1, 6, 7.4, 2.6, 0.45) + nib(6.6, 1.8, 8.4, 1.4, 9.2, 2.8, 0.8))
  );
}

/** Many small hairs, laid in rows along the bone. Light hair has fewer. */
export const brow = (far: boolean, rows: number, w: number, arch: number, frown = 0) =>
  Array.from({ length: 12 * rows }, (_, i) => {
    const row = i % rows;
    const t = Math.floor(i / rows) / 11 + row * 0.03;
    // From the nose to the temple: up, over the bone, and down again
    const out = far ? 0.84 : -1;
    const x = (far ? 109 : 98) + out * 17 * t;
    const y = 87.8 - arch * Math.sin(Math.PI * Math.min(1, 0.06 + 0.8 * t)) - row * 1.25 * (1 - 0.5 * t) + frown * (0.8 - t);
    const lean = -1.05 + 1.35 * t + row * 0.1;
    const long = 4.4 - 1.2 * t - row * 0.4;
    const [dx, dy] = [out * Math.cos(lean) * long, Math.sin(lean) * long];
    return nib(x, y, x + dx * 0.5, y + dy * 0.5 - 0.7, x + dx, y + dy + 0.3, w);
  }).join('');

/** Light from the top left on a head that turns a little to the right. `s` is the depth of the shadows, `h` of the lights. */
function model(l: number, r: number, foot: number, s: number, h: number, lines: boolean): string {
  return (
    wash('soft5', [
      [`M121 40C133 62 125 84 128 98 131 116 121 132 109 ${foot + 2}L150 160V40z`, 0.55 * s],
      [`M${l - 6} 50H${l + 8}C${l + 5} 82 ${l + 4} 112 ${l + 22} ${foot - 4}L${l + 10} ${foot + 12} ${l - 10} 120z`, 0.36 * s],
      [`M${l} 124C${l + 14} ${foot - 6} 92 ${foot - 1} 104 ${foot - 1} 118 ${foot - 2} 126 ${foot - 12} ${r} 122L${r} ${foot + 14}H${l}z`, 0.42 * s],
      ['M62 40H138V56C126 50 112 48 98 49 84 50 74 56 66 66z', 0.25 * s],
    ], [
      ['M74 74C74 60 86 55 98 56 108 57 110 66 106 74 98 80 78 82 74 74z', 0.8 * h],
      ['M72 104C76 100 90 104 94 110 92 118 80 120 75 114z', 0.85 * h],
    ]) +
    wash('soft2', [
      // The sockets: deep beside the nose, and under the bone
      ['M101 86C102.4 92 101 97 98.4 99.6 96.6 97 95.4 92.6 92 89.4 95 88.4 98 87.6 101 86z', 0.54 * s],
      ['M106 86C106.8 92 107.6 97 110.4 101 111.4 96.6 112.4 92.6 115.4 90 112 88.6 109 87.6 106 86z', 0.68 * s],
      ['M94 90.6C89 88.4 81 88.6 76.4 95 75.4 90 80 86.6 86 86.4 90 86.4 93 88 94 90.6z', 0.3 * s],
      ['M113 91C118 88.4 126 89 129.8 96 131 90 126.6 87 121 86.4 117 86.4 114 88 113 91z', 0.46 * s],
      ['M79.6 99.6C84 104.6 93 105 98.6 100.6 95.4 108 83.6 109 79.6 99.6z', (lines ? 0.42 : 0.17) * s],
      ['M109.6 100.6C114 104.8 121 104.8 126.6 99.8 123.4 108.4 113.4 108.4 109.6 100.6z', (lines ? 0.5 : 0.25) * s],
      // The fold beside the mouth
      [nib(95.6, 113, 87, 118.4, 88.4, 128, 4.5), (lines ? 0.5 : 0.13) * s],
      [nib(117.4, 113, 122.8, 118, 121.4, 128, 4.5), (lines ? 0.6 : 0.24) * s],
      // Under the cheekbones
      [`M${l + 5} 110C${l + 11} 118 ${l + 19} 122 ${l + 24} 134 ${l + 13} 134 ${l + 6} 126 ${l + 3} 112z`, (lines ? 0.28 : 0.16) * s],
      [`M${r - 2} 109C${r - 6} 116 ${r - 11} 121 ${r - 14} 134 ${r - 4} 130 ${r} 122 ${r} 110z`, (lines ? 0.3 : 0.2) * s],
    ], [
      ['M77 83C80 79 92 78.6 97 82 92 81.6 82 81.6 77 83z', 0.6 * h],
      [oval(123, 105.6, 4, 3), 0.6 * h],
      [`M97.6 ${foot - 7}C98 ${foot - 11} 109 ${foot - 11} 110 ${foot - 7} 109.6 ${foot - 3.4} 98 ${foot - 3} 97.6 ${foot - 7}z`, h],
    ])
  );
}

/** A ridge in the light, a far side in the shadow, two wings, and the groove under it */
const nose = (s: number, h: number) =>
  wash('soft2', [
    ['M106.4 86C107.6 94 110.4 103 111.8 109.4 115 110.4 116 114.6 114.4 117.6L109.4 116.4C110 108 106.4 98 105 87z', 0.62 * s],
    ['M100.8 90C100.4 99 97.4 105 94.6 111 95 114 96 117 98 117.6L99 111.4C101 105 102.2 99 102.4 91z', 0.5 * s],
    ['M96.6 116C101 118.6 111 118.6 116 115.8 117.6 118.4 115 120.8 110.4 120.6 107 120 101 119.6 96.6 116z', 0.6 * s],
    [nib(108.4, 118.6, 109.6, 121, 108.6, 123.4, 1.6), 0.3 * s],
  ]) +
  wash('soft1', [], [
    ['M102 84C102.6 94 104 103 104 108.4A2.8 2.6 0 1 0 108.8 109C107.4 102 105.6 94 105.4 84z', 0.8 * h],
    [oval(98.8, 113.2, 1.6, 1.8), 0.6 * h],
    ['M100 122.6C102 121.6 103.6 121.6 104 122.4L103 124H98z', 0.6 * h],
  ]) +
  cut('M99.2 116.8C100.4 115 102.6 114.8 104 116.7 102.6 116.4 101 116.4 99.2 116.8zM109.4 116.9C110.6 115 112.6 115 113.6 116.6 112 116.2 110.8 116.4 109.4 116.9z') +
  cut(nib(96.8, 112.6, 95.2, 115.8, 98.6, 117.2, 0.55) + nib(114.4, 112, 116.4, 115, 113.6, 117, 0.6) + nib(103.6, 117.2, 106.8, 119.2, 109.8, 117.2, 0.6));

function mouth(pose: Pose): string {
  const under = wash('soft2', [
    ['M95.6 133C101 137 110.4 137 114.6 132.6 115 140 96.4 140.4 95.6 133z', 0.55],
    ['M89.6 126C91 125.4 93 126.6 93.4 128 93 130 91 131 90 130.4zM117 127.6C118 126 120 125.6 121 126.4L120 131C118.6 131 117.4 129.6 117 127.6z', 0.4],
  ]);
  const upper = 'M93.4 127.6C97 125 100 123.2 102.4 123 104 123 104.6 123.8 105.6 123.8 106.6 123.8 107.4 122.8 109 123 111.4 123.2 114 125 116.6 127.2 113 127.2 109.4 127 107.4 127.4 106 127.8 105 127.8 103.6 127.4 100 126.8 97 127.2 93.4 127.6z';
  if (pose === 'talk') {
    return (
      under +
      flat('M95 128C99 124 113 124 115.6 127.6 114.6 134.6 110 137.4 105.4 137.4 100.6 137.4 96.4 134.6 95 128z', 0, 'opacity="0.34"') +
      flat(upper, 0, 'opacity="0.4"') +
      cut('M94.6 127.4C98 126 101.6 125.8 105.4 126.4 109 125.8 112.6 126 115.8 127 113.4 130.4 109.8 132 105.4 132 101 132 97.2 130.6 94.6 127.4z') +
      bare('M99.6 127.4C103 126.8 108 126.8 111.4 127.2 110 128.6 101.6 128.8 99.6 127.4z') +
      wash('soft1', [], [['M99.6 133.6C102 133.2 108 133.2 110.4 133.4 109 135 101 135 99.6 133.6z', 0.6]])
    );
  }
  return (
    under +
    flat(upper, 0, 'opacity="0.34"') +
    flat('M93.8 127.8C98 127 102 127.4 105.4 127.8 109 127.4 113 127 116.2 127.4 113.6 131.4 110 134 105.2 134 100 134 96.4 131.4 93.8 127.8z', 0, 'opacity="0.3"') +
    wash('soft1', [], [['M99 130.4C102 129.8 107 129.8 109.6 130.2 108 132 101 132 99 130.4z', 0.75]]) +
    cut('M92 126.6C95.6 127.2 99.6 126.4 103 126.8 104.6 127.1 106 127.3 107.4 126.8 110.6 126.3 114 126.9 117.8 126.3 114.4 128 110.6 127.8 108 128 106 128.5 104.6 128.5 103 128.1 99.6 127.7 95.6 128.2 92 126.6z') +
    cut(nib(98.6, 133.4, 105, 135.4, 111.6, 133, 0.5))
  );
}

/**
 * A person from the waist up, on a frame of 200 by 222. `over` goes on top of the face.
 * Two people in one picture each need their own `id`. With `oneBrow`, the near eyebrow has gone.
 */
export function portraitArt(
  look: Look,
  { pose = 'still', glance, over = '', id = 'face', oneBrow = false }: { pose?: Pose; glance?: Gaze | number; over?: string; id?: string; oneBrow?: boolean } = {}
): string {
  if (look.hair === 'badger') return badger(pose);
  const skin = SKIN[look.skin];
  const ours = look.colleague && COLLEAGUES[look.colleague];
  const hair = ours?.ink ?? HAIR[look.tone ?? 'brown'];
  const [cheek, chin, foot] = ours?.shape ?? FACE[look.face ?? 'oval'].map((size, part) => size + own(look, part + 5) * [1, 2.2, 1.4][part]);
  const [l, r] = [100 - cheek, 98.5 + cheek];
  // Dark skin has less room for shadow, or the features would close up in print.
  const [s, h] = look.skin >= 5 ? [0.66, 0.74] : [1, look.skin === 1 ? 0.5 : 0.7];
  // Where they look, a little to one side. It only depends on what they wear.
  const side = glance ?? [0.9, -0.8, 1.1, -1, 0.6][(look.hair.length + look.top.length + look.skin) % 5];
  const gaze: Gaze = typeof side === 'number' ? [side, false] : side;
  const lids = ours?.lids ?? ([0.94 + 0.09 * own(look, 10), 1 + 3 * own(look, 11)] as const);
  const face = `M${l} 88C${l - 1.4} 61 77 44.6 99 44.6 122 44.6 ${r + 0.8} 60 ${r} 82 ${r + 0.4} 88 ${r - 1.6} 91 ${r - 1.4} 95.6 ${r} 100 ${r + 0.6} 106 ${r - 0.8} 112 ${r - 2.4} ${foot - 18} ${106 + chin} ${foot - 5.4} ${104 + chin * 0.55} ${foot - 1} 107 ${foot + 0.6} 101 ${foot + 0.6} ${103 - chin * 0.6} ${foot - 1.4} ${97 - chin} ${foot - 5.4} ${l + 3.6} ${foot - 15} ${l + 3} 116z`;
  const near = `M${l + 3} 95C${l} 89 ${l - 6.6} 90 ${l - 6.4} 97 ${l - 6.4} 103 ${l - 4.4} 107 ${l - 3} 111 ${l - 1} 116.6 ${l + 3} 116 ${l + 4.4} 112z`;
  const away = `M${r - 1} 97C${r + 0.6} 93 ${r + 2.8} 93 ${r + 2.6} 99 ${r + 2.2} 105 ${r + 1} 110 ${r - 1.4} 111z`;
  const neck = 'M83 122C83 146 83 154 79 161L104 190 125 161C121.6 154 121 146 121 122z';
  const hairs = ours?.brow ?? ([hair > 140 ? 2 : 3, 0.6 + 0.12 * own(look, 4), 3.2 + own(look, 9), 0] as const);
  const nod = pose === 'read' ? `transform="${NOD}"` : '';
  // Under a hat, only the hair below the brim shows.
  const under = (shapes: string) =>
    look.hat ? `<clipPath id="${id}u"><path d="M0 72H200V262H0z"/></clipPath><g clip-path="url(#${id}u)">${shapes}</g>` : shapes;
  const [back, front] = [ours ? ours.back : HAIR_BACK[look.hair], ours?.front ?? HAIR_FRONT[look.hair]];
  const run = ours?.run ?? HAIR_GRAIN[look.hair];

  const head = [
    ['bob', 'long', 'waves', 'afro'].includes(look.hair)
      ? ''
      : flat(near + away, skin, SKIN_KIND) +
        wash('soft1', [
          [`M${l + 2} 97C${l - 2} 93 ${l - 4} 96 ${l - 3.4} 101 ${l - 2} 105 ${l} 107 ${l + 1} 111L${l + 5} 112V96z`, 0.5 * s],
          [away, 0.5 * s],
        ]) +
        cut(nib(l - 5.4, 99, l - 5, 90.6, l + 1, 95, 0.5) + nib(l - 3.4, 102, l - 1.4, 96.6, l + 1.4, 100, 0.7) + nib(l - 3, 105, l + 1, 103.6, l - 0.4, 109, 0.6)),
    flat(face, skin, SKIN_KIND),
    `<clipPath id="${id}"><path d="${face}"/></clipPath><g clip-path="url(#${id})">${model(l, r, foot, s, h, Boolean(look.lines))}</g>`,
    ours ? cut(ours.marks) : look.lines ? wrinkles(l) : '',
    ours
      ? `<g transform="translate(0 ${ours.mouthAt})">${sized(105, 127, ...ours.mouthSize, (pose !== 'talk' && ours.mouth) || mouth(pose))}</g>`
      : sized(105, 127, 1 + 0.09 * own(look, 1), 1 + 0.16 * own(look, 2), mouth(pose)),
    look.beard ? beard(look.beard, pose, l, r, foot, hair, `${id}b`) : '',
    sized(105.6, 90, ...(ours?.nose ?? ([1.02 + 0.14 * own(look, 3), 1 + 0.05 * own(look, 8)] as const)), nose(s, h)),
    eye(pose, gaze, id, false, look.skin >= 5 ? 0.8 : 0.9, lids, Boolean(ours)),
    eye(pose, gaze, id, true, look.skin >= 5 ? 0.7 : 0.75, lids, Boolean(ours)),
    wash('soft1', [['M97 88.6C92 84 84 82.6 78.4 87.4 84 84.6 92 86 97.6 90z', hair > 140 ? 0.25 : 0.55], ['M109.6 88.6C114 84 120 82.8 124.6 87.4 120 84.8 114 86 109.4 90z', hair > 140 ? 0.3 : 0.6]]) +
      [false, true].slice(oneBrow ? 1 : 0).map((far) => {
        const [rows, w, high, frown] = hairs;
        // Pale hairs on pale skin need an edge.
        return ours?.paleBrow
          ? cut(brow(far, rows, w + 0.8, high, frown)) + bare(brow(far, rows, w + 0.25, high, frown))
          : cut(brow(far, rows, w, high, frown));
      }).join(''),
    look.specs ? spectacles(look.specs, l, r) : '',
    front ? under(lock(run, front, hair, `${id}h`, false, ours?.locks)) : '',
    ours?.loose ?? '',
    look.hat ? woven(hat(look.hat, CLOTH[look.colour])) : '',
    look.extra && ON_HEAD.includes(look.extra) ? woven(extra(look.extra)) : '',
  ].join('');

  return [
    SOFT,
    back ? `<g ${nod}>${under(lock(run, back, hair, `${id}k`, true, ours?.locks))}</g>` : '',
    `<clipPath id="${id}n"><path d="${neck}"/></clipPath><g clip-path="url(#${id}n)">${flat(neck, skin, SKIN_KIND)}${wash('soft2', [
      [`M80 120V138C88 ${foot + 4} 98 ${foot + 8} 106 ${foot + 7} 114 ${foot + 5} 120 ${foot} 126 138V120z`, 0.66 * s],
      ['M113 140C116 150 118 158 112 172L136 166V136z', 0.5 * s],
      ['M78 140C85 150 85 158 80 166L70 164z', 0.3 * s],
      [nib(96, 150, 98, 162, 104, 170, 2), 0.3 * s],
    ])}</g>`,
    ours
      ? ours.body
      : woven(top(look)) +
        `<path d="M18 222c0-40 34-52 66-60h32c32 8 66 20 66 60v40H18z" fill="url(#side)" opacity="0.8"/>` +
        wash('soft2', [[nib(38, 230, 42, 196, 62, 176, 5), 0.4], [nib(162, 230, 158, 196, 140, 176, 6), 0.5], [nib(30, 200, 44, 176, 74, 166, 2), 0.3]]),
    `<g ${nod}>${head}${look.hair === 'plait' ? [186, 172, 157, 141, 124].map((y, i) => lock(HAIR_GRAIN.plait, oval(143 + 5 * Math.sin(i), y, 6 + i * 0.8, 10), hair, `${id}p${i}`)).join('') : ''}</g>`,
    look.bowTie
      ? woven(flat('M100 172l-18-10v20zM100 172l18-10v20z', 30) + stroke('M100 172l-18-10v20zM100 172l18-10v20z', 230, 1))
      : '',
    look.extra && !ON_HEAD.includes(look.extra) ? woven(extra(look.extra)) : '',
    over,
  ].join('');
}

/** The wall behind an official picture. Light hair needs a dark one. */
export const portraitGround = (look: Look) =>
  look.colleague
    ? ground(look.tone === 'white' ? 74 : 92) + glow(168, 150, 120, 120, 0.5) + dim(66, 60, 120, 110, 0.5)
    : ground(look.tone === 'white' || look.tone === 'grey' || look.tone === 'blond' ? 62 : 104) + glow(96, 100, 112, 120, 0.55);

const bump = (x: number, y: number, rx: number, ry: number) => Math.exp(-((x / rx) ** 2) - (y / ry) ** 2);

/** The rows run round the head like the lines on a globe, and in rings round the chin and the eyes. */
const skinRows: Run = (x, y, fine) => {
  const u = (x - 100) / 38;
  return (
    (y - 92) * (0.7 + 0.27 * u * u) + (x - 100) * 0.12 -
    3.4 * bump(x - 104, y - 141, 13, 9) +
    fine * (3 * bump(x - 106, y - 108, 6, 11) - 3 * bump(x - 89, y - 94, 12, 8) - 2.6 * bump(x - 117, y - 94, 11, 8))
  );
};
const skinCross: Run = (x, y) => {
  const v = (y - 95) / 62;
  return (x - 100) * (0.74 + 0.16 * v * v) + (y - 95) * 0.32 + 2 * bump(x - 104, y - 140, 13, 10);
};

/** Up and away from one point */
const rays = (x: number, y: number, cx: number, cy: number, reach: number) => Math.atan2(x - cx, cy - y) * reach;

const HAIR_GRAIN: Record<Look['hair'], Run> = {
  bald: (_, y) => y,
  // Up the face from far below, and down the coat from the neck
  badger: (x, y) => (y < 154 ? rays(x, y, 100, 260, 150) : rays(x, -y, 100, -146, 62)),
  crop: (x, y) => rays(x, y, 100, 112, 54),
  fringe: (x, y) => rays(x, y, 100, 130, 50),
  short: (x, y) => arch(x, y, 90, 100, 0.9),
  side: (x, y) => arch(x, y, 84, 108, 0.95),
  bob: (x, y) => arch(x, y, 100, 92),
  long: (x, y) => arch(x + 1.6 * Math.sin(y / 17 + x / 11), y, 102, 92),
  waves: (x, y) => arch(x + 2.4 * Math.sin(y / 6.5) * Math.min(1, Math.max(0, (y - 50) / 40)), y, 100, 92),
  // Pulled up into the bun, and wound round in it
  bun: (x, y) => (y < 50 && Math.hypot((x - 101) / 17, (y - 38) / 13) < 1 ? Math.hypot(x - 96, (y - 48) * 1.2) : Math.atan2(x - 101, y - 40) * 46),
  plait: (x, y) => (x > 130 && y > 114 ? y * 0.6 - Math.abs(x - 144) : arch(x, y, 96, 94)),
  curls: (x, y) => rays(x + 2.7 * Math.sin(y / 3 + Math.sin(x / 7) * 1.6), y + 2.2 * Math.sin(x / 3.6 + Math.sin(y / 6) * 1.6), 100, 108, 52),
  afro: (x, y) => {
    const [far, turn] = [Math.hypot(x - 100, y - 82), Math.atan2(y - 82, x - 100)];
    return far + 1.5 * Math.sin(turn * 21 + far * 0.5) + 1.2 * Math.sin(turn * 34 - far * 0.7);
  },
};

/** A moustache fans out from under the nose. A beard hangs down, and spreads. */
const combed: Run = (x, y) => Math.atan2(x - 106, y - 108 + 0.2 * Math.abs(x - 106)) * 15;
const hanging: Run = (x, y) => (x - 105) / (1.02 + (y - 100) / 300);

/** Two families of wide arcs, from far above each shoulder */
const cloth = [(x, y) => Math.hypot(x - 230, y + 60) * 0.8, (x, y) => Math.hypot(x + 30, y + 60) * 0.8] satisfies [Run, Run];

/** Cloth that hangs from the shoulders */
const TAILORED = [(x, y) => Math.hypot(x - 104, (y - 330) * 0.92) * 0.95 + (x - 104) * 0.1, (x, y) => Math.hypot(x + 60, y - 120) * 0.8] satisfies [Run, Run];

/** How the lines run over this person, for each of the KINDS. The head can nod, and sit anywhere in a picture. */
export function grainsOf(look: Look, nods = false, [left, top, size]: readonly [number, number, number] = [0, 0, 1]): (Grain | null)[] {
  const [sin, cos] = [Math.sin(-NOD_TURN), Math.cos(-NOD_TURN)];
  const seat = (run: Run, moves: boolean): Run => (x, y, fine) => {
    const [a, b] = [(x - left) / size, (y - top) / size];
    if (!moves || !nods) return run(a, b, fine) * size;
    const [dx, dy] = [a - 100, b - 155];
    return run(100 + dx * cos - dy * sin, 150 + dx * sin + dy * cos, fine) * size;
  };
  return [
    null,
    [seat(skinRows, true), seat(skinCross, true)],
    [seat((look.colleague && COLLEAGUES[look.colleague].run) ?? HAIR_GRAIN[look.hair], true)],
    [seat(hanging, true)],
    [seat(combed, true)],
    look.colleague ? [seat(TAILORED[0], false), seat(TAILORED[1], false)] : [seat(cloth[0], false), seat(cloth[1], false)],
  ];
}
