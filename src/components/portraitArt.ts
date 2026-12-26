import type { Look } from '../engine/types';
import { dim, flat, glow, ground, shaded, stroke } from './artKit';

/** All in greys, from 0 to 255: the base and its shadow side. */
const SKIN: Record<Look['skin'], [base: number, shade: number]> = {
  1: [222, 191],
  2: [199, 167],
  3: [167, 136],
  4: [135, 106],
  5: [101, 76],
  6: [71, 49],
};

const HAIR: Record<NonNullable<Look['tone']>, number> = {
  black: 34,
  brown: 68,
  auburn: 95,
  blond: 142,
  grey: 85,
  white: 240,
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
const FACE = { oval: [37, 19, 143], round: [41, 25, 140], long: [34, 17, 149], square: [38, 29, 143] };

const circles = (at: [x: number, y: number][], r: number, tone: number) =>
  at.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="rgb(${tone},${tone},${tone})"/>`).join('');

/** What lies behind the head */
const hairBack: Partial<Record<Look['hair'], (tone: number) => string>> = {
  afro: (t) => circles([[100, 78]], 57, t),
  curls: (t) =>
    circles([[58, 88], [56, 70], [66, 52], [84, 42], [102, 39], [120, 43], [135, 54], [144, 71], [142, 89]], 14, t),
  bob: (t) => flat('M52 92C44 34 156 34 148 92l3 40c-12 9-24 6-26-6H75c-2 12-14 15-26 6z', t),
  long: (t) => flat('M50 92C42 32 158 32 150 92l8 82c-16 12-30 6-32-14H74c-2 20-16 26-32 14z', t),
  waves: (t) =>
    flat('M50 92C42 32 158 32 150 92c12 12 0 22 8 32 6 14-6 26-18 24-10-2-14-10-14-20H74c0 10-4 18-14 20-12 2-24-10-18-24 8-10-4-20 8-32z', t),
  bun: (t) => circles([[100, 43]], 18, t),
  plait: (t) => flat('M56 92C48 38 152 38 144 92l2 30H54z', t),
};

/** What falls over the forehead */
const hairFront: Partial<Record<Look['hair'], (tone: number) => string>> = {
  crop: (t) => flat('M61 88C56 42 144 42 139 88c-3-17-10-25-20-28H81c-10 3-17 11-20 28z', t),
  short: (t) =>
    flat('M59 90C49 42 80 33 104 37c34-3 47 22 37 53-2-13-7-21-15-26-18 6-38 5-53-2-8 6-12 14-14 28z', t),
  side: (t) =>
    flat('M60 90C50 46 86 31 112 37c30 4 38 27 29 53-2-12-6-19-13-23-18 0-37-5-48-16-8 9-17 18-20 39z', t),
  curls: (t) => circles([[70, 60], [86, 53], [103, 51], [119, 54], [131, 62]], 12, t),
  afro: (t) => flat('M62 84C60 48 140 48 138 84c-4-16-16-23-38-23s-34 7-38 23z', t),
  bob: (t) => flat('M61 88C56 44 144 44 139 88c-6-14-16-22-34-25-8 6-26 7-32 6-6 5-10 11-12 19z', t),
  long: (t) => flat('M61 96C54 46 144 44 139 96c-3-20-16-32-36-38-20 6-39 18-42 38z', t),
  waves: (t) => flat('M60 94C54 44 146 42 140 94c-4-22-24-28-50-37-10 12-26 18-30 37z', t),
  bun: (t) => flat('M61 88C57 44 143 44 139 88c-5-17-18-27-39-27S66 71 61 88z', t),
  plait: (t) =>
    flat('M61 92C54 44 146 44 139 92c-4-20-18-29-38-34-22 5-36 14-40 34z', t) +
    [118, 134, 150, 166, 181].map((y, i) => shaded(oval(147 + i, y, 10 - i, 9.5), t, 'ball', 0.7)).join(''),
  fringe: (t) =>
    flat('M60 100c-8-12-6-28 4-34 0 10 3 22 2 34zM140 100c8-12 6-28-4-34 0 10-3 22-2 34z', t),
};

const oval = (x: number, y: number, rx: number, ry: number) =>
  `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0z`;

/** A strand of light over the hair, so that it does not print as one block. */
const sheen = (hat: boolean) =>
  hat ? '' : stroke('M74 60Q86 46 104 44M70 70Q76 58 86 52', 255, 2, 'opacity="0.24"');

function hat(kind: NonNullable<Look['hat']>, [base, shade]: [number, number]): string {
  switch (kind) {
    case 'flat':
      return (
        shaded('M53 72C50 42 88 30 116 34c26 4 38 20 36 36-34-9-66-8-99 2z', 122) +
        flat('M52 74c33-13 68-13 100-3l6 8c-34-9-72-9-108 3z', 60)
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
        stroke('M62 70v12M72 70v12M82 70v12M92 70v12M102 70v12M112 70v12M122 70v12M132 70v12', 230, 1.4, 'opacity="0.5"')
      );
    case 'straw':
      return (
        shaded(oval(100, 70, 72, 13), 206) +
        shaded('M62 68C62 34 138 34 138 68c-24 7-52 7-76 0z', 222) +
        flat('M62 60c24 7 52 7 76 0v8c-24 7-52 7-76 0z', shade)
      );
    case 'hard':
      return (
        shaded('M56 72C54 30 146 30 144 72z', 232, 'ball', 0.9) +
        flat('M94 35h12v37H94z', 196) +
        flat('M48 71h104c4 0 4 9 0 9H48c-4 0-4-9 0-9z', 120)
      );
    case 'cap':
      return (
        shaded('M58 74C54 34 146 34 142 74z', base) +
        flat('M58 70h84c10 1 24 5 26 13-32-6-78-6-110-5z', shade)
      );
  }
}

function top(look: Look): string {
  const [base, shade] = CLOTH[look.colour];
  const shoulders = 'M18 222c0-40 34-52 66-60h32c32 8 66 20 66 60v40H18z';
  const shirt = flat('M82 158l18 24 18-24 10 8-20 56v40H92v-40l-20-56z', 248);
  const collar =
    flat('M82 157l18 23-13 10-14-24zM118 157l-18 23 13 10 14-24z', 250) +
    stroke('M82 157l18 23-13 10-14-24M118 157l-18 23 13 10 14-24', 70, 1.4);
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
        stroke('M60 164l14 34M140 164l-14 34', base, 13) +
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
      return `<g transform="rotate(-24 143 84)">${flat('M124 81h32v6h-32z', 236)}${flat('M124 81l-8 3 8 3z', 0)}</g>`;
    case 'headset':
      return (
        stroke('M60 90C54 34 146 34 140 90', 24, 5) +
        flat('M54 89a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5h-3a5 5 0 0 1-5-5zM133 89a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5h-3a5 5 0 0 1-5-5z', 20) +
        stroke('M61 106c2 18 12 24 24 23', 24, 3) +
        flat(oval(87, 129, 4, 4), 10)
      );
    case 'lanyard':
      return (
        stroke('M80 160l19 42 20-42', 236, 4) +
        flat('M86 200h26v20H86z', 252) +
        stroke('M86 200h26v20H86zM102 208h7M102 213h7', 20, 1.4) +
        flat('M90 206h8v8h-8z', 60)
      );
    case 'neckerchief':
      return shaded('M74 156c14 14 38 14 52 0l4 12-22 12 6 22-14-14-14 14 6-22-22-12z', 70);
    case 'pearls':
      return (
        stroke('M78 160c6 18 38 18 44 0', 20, 7.4, 'stroke-dasharray="0.1 7.6"') +
        stroke('M78 160c6 18 38 18 44 0', 255, 5.6, 'stroke-dasharray="0.1 7.6"')
      );
    case 'pendant':
      return stroke('M80 160l20 38 20-38', 60, 2.5) + shaded(oval(100, 202, 8, 8), 240, 'ball') + stroke(oval(100, 202, 8, 8), 20, 1.6);
    case 'earrings':
      return circles([[60, 114], [140, 114]], 5.2, 20) + circles([[60, 114], [140, 114]], 4, 250);
    case 'flower':
      return `<g transform="translate(138 66)">${[0, 72, 144, 216, 288]
        .map((turn) => `<g transform="rotate(${turn})">${flat(oval(0, -7, 5.5, 5.5), 252)}${stroke(oval(0, -7, 5.5, 5.5), 60, 1)}</g>`)
        .join('')}${flat(oval(0, 0, 4.5, 4.5), 40)}</g>`;
    case 'parrot':
      return `<g transform="translate(150 130)">${shaded('M-8 50C-20 30-16 6 2 2c18-2 24 16 18 34L12 66z', 120)}${flat('M8 24c10 4 12 20 6 34L4 44z', 60)}${flat('M-12 12c-8 0-10 8-6 14l8-6z', 14)}${flat(oval(-4, 13, 4.4, 4.4), 250)}${flat(oval(-4.6, 13, 2.4, 2.4), 0)}</g>`;
  }
}

/** One picture of the person. The engraved face moves by changing from one picture to the next. */
export type Pose = 'still' | 'blink' | 'talk' | 'read';

const NOD = 'translate(0 5) rotate(4 100 150)';

/** A straight look, a little to one side. Nobody smiles for an official picture. */
function features(pose: Pose, glance: number, brows: number): string {
  const eye = (x: number) => {
    if (pose === 'blink') return stroke(`M${x - 9} 94Q${x} 99 ${x + 9} 94`, 0, 2.2);
    if (pose === 'read') {
      return (
        flat(`M${x - 8} 95Q${x} 91.5 ${x + 8} 95Q${x} 99 ${x - 8} 95z`, 255) +
        flat(oval(x, 96, 3, 2.2), 0) +
        stroke(`M${x - 9} 94.6Q${x} 90 ${x + 9} 94.6`, 0, 2.3)
      );
    }
    return (
      flat(`M${x - 8.5} 93.5Q${x} 86.5 ${x + 8.5} 93.5Q${x} 98 ${x - 8.5} 93.5z`, 255) +
      flat(oval(x + glance, 92.3, 3.6, 3.6), 0) +
      flat(oval(x + glance - 1.2, 91.1, 1, 1), 255) +
      stroke(`M${x - 9} 93.4Q${x} 85.4 ${x + 9} 93.4`, 0, 2.1) +
      stroke(`M${x - 6} 98.6Q${x} 101 ${x + 6} 98.4`, 0, 1, 'opacity="0.5"')
    );
  };
  const mouth =
    pose === 'talk'
      ? flat('M89.5 124.5Q100 121 110.5 124.5Q109.5 131.5 100 132Q90.5 131.5 89.5 124.5z', 0) +
        flat('M92 124.8Q100 122.8 108 124.8L107 126.8Q100 125.4 93 126.8z', 240) +
        stroke('M93 135.5Q100 138 107 135.5', 0, 1.4, 'opacity="0.5"')
      : flat('M88 124.4Q95 122.2 100 123.6Q106 122 113 123.8Q106 127 100 126.4Q94 127.2 88 124.4z', 0, 'opacity="0.85"') +
        stroke('M93 129.5Q100 132 107 129.2', 0, 1.4, 'opacity="0.5"');
  return (
    flat('M73.5 82.5Q82 77.5 93 81.5L92.5 84.5Q82 81 74 84.5zM107.5 81Q118 76 127 81L126.4 83.5Q118 79.4 108 84.4z', brows) +
    eye(84) +
    eye(116.5) +
    mouth
  );
}

/** Clement answers for himself, with some help. */
function badger(pose: Pose): string {
  const head =
    circles([[60, 56], [140, 56]], 15, 24) +
    shaded('M56 86C50 40 150 40 144 86c-2 40-26 66-44 66S58 126 56 86z', 250, 'side', 0.5) +
    flat('M66 50c10-6 22-6 24 2 4 26 0 52-14 74C62 112 54 74 66 50zM134 50c-10-6-22-6-24 2-4 26 0 52 14 74 14-14 22-52 10-76z', 26) +
    stroke('M96 56v34M100 54v38M104 56v34', 150, 1.4, 'opacity="0.6"') +
    (pose === 'blink'
      ? stroke('M75 89q5 3 10 0M115 89q5 3 10 0', 255, 2)
      : circles(pose === 'read' ? [[80, 91], [120, 91]] : [[80, 88], [120, 88]], 5, 255) +
        circles(pose === 'read' ? [[80, 93], [120, 93]] : [[81, 88], [121, 88]], 2.6, 0)) +
    shaded(oval(100, 134, 13, 9), 20, 'ball', 0.5) +
    flat(oval(96, 131, 3, 2), 230) +
    (pose === 'talk' ? flat('M89 146q11 13 22 0q-11 3-22 0z', 0) : stroke('M90 148q10 5 20 0', 10, 2.6));
  return (
    shaded('M18 222c0-40 34-54 66-60h32c32 6 66 20 66 60v40H18z', 120) +
    stroke('M40 206q8-16 24-22M160 206q-8-16-24-22M54 222q8-16 22-22M146 222q-8-16-22-22', 220, 2, 'opacity="0.5"') +
    `<g ${pose === 'read' ? `transform="${NOD}"` : ''}>${head}</g>` +
    flat('M76 166l24 10 24-10v20l-24-10-24 10z', 40)
  );
}

/**
 * A person from the waist up, on a frame of 200 by 222. `over` goes on top of the face.
 * Two people in one picture each need their own `id`.
 */
export function portraitArt(
  look: Look,
  { pose = 'still', glance, over = '', id = 'face' }: { pose?: Pose; glance?: number; over?: string; id?: string } = {}
): string {
  if (look.hair === 'badger') return badger(pose);
  const [skin, skinShade] = SKIN[look.skin];
  const hair = HAIR[look.tone ?? 'brown'];
  const [cheek, chin, foot] = FACE[look.face ?? 'oval'];
  const [left, right] = [100 - cheek, 100 + cheek];
  const face = `M${left} 86C${left} 44 ${right} 44 ${right} 86L${right - 1} 106C${right - 3} ${foot - 11} ${100 + chin} ${foot} 100 ${foot}C${100 - chin} ${foot} ${left + 3} ${foot - 11} ${left + 1} 106z`;
  // Dark skin takes more light, or the features would close up in print.
  const dark = look.skin >= 5;
  // Where they look, a little to one side. It only depends on what they wear.
  const gaze = glance ?? [1.6, -1.4, 2, -1.8, 1.2][(look.hair.length + look.top.length + look.skin) % 5];

  const model = `<clipPath id="${id}"><path d="${face}"/></clipPath><g clip-path="url(#${id})">${
    dark ? '<path d="M50 30h100v120H50z" fill="#fff" opacity="0.24"/>' : ''
  }<path d="M56 36h90v114H56z" fill="url(#side)" opacity="${dark ? 0.75 : 1}"/>${dim(84, 90, 15, 9, 0.62)}${dim(117, 90, 15, 9, 0.7)}${glow(79, 108, 13, 9, dark ? 0.85 : 0.5)}${glow(121, 108, 10, 7, dark ? 0.5 : 0.25)}${glow(98, 66, 25, 11, dark ? 0.8 : 0.45)}<path d="M101 84C103 96 108 104 108.5 108.5C107 112.5 102 113 98 112C102 109 102 96 99.5 84z" fill="#000" opacity="0.42"/><path d="M97.5 84L95.5 106L99 110L100 84z" fill="#fff" opacity="${dark ? 0.6 : 0.5}"/>${stroke('M91 109q2-3 4.5-.5M109 109q-1.5-3-4-.5', 0, 1.6, 'opacity="0.6"')}${dim(100, 134.5, 14, 5, 0.6)}${stroke('M83 113q-3 7 1.5 12M118 113q3 7-1.5 12', 0, 1.3, 'opacity="0.34"')}</g>`;

  const beard =
    look.beard === 'full' || look.beard === 'stubble'
      ? `<g opacity="${look.beard === 'stubble' ? 0.3 : 1}">${shaded(
          `M${left} 98C${left + 2} ${foot} 80 ${foot + 9} 100 ${foot + 9}S${right - 2} ${foot} ${right} 98C${right - 6} 113 124 116 112 113 104 110 96 110 88 113 76 116 ${left + 6} 113 ${left} 98z`,
          look.beard === 'stubble' ? 20 : hair,
          'side',
          0.6
        )}</g>`
      : look.beard === 'goatee'
        ? shaded(`M89 131C93 127 107 127 111 131C113 141 109 ${foot + 5} 100 ${foot + 7}C91 ${foot + 5} 87 141 89 131z`, hair, 'side', 0.5) +
          stroke('M87 121Q92 115.5 100 116.5Q108 115.5 113 121', hair, 2.6)
        : '';
  // A mouth in a beard needs light around it.
  const lips =
    look.beard === 'full'
      ? pose === 'talk'
        ? flat('M88.5 123Q100 119 111.5 123Q110.5 132.5 100 133Q89.5 132.5 88.5 123z', 225) + flat('M90.5 124.5Q100 121.5 109.5 124.5Q108.5 130.5 100 131Q91.5 130.5 90.5 124.5z', 0)
        : flat('M88 123Q100 118.5 112 123Q100 130 88 123z', hair > 140 ? 40 : 225) + stroke('M89 123.4Q100 121.4 111 123.4', hair > 140 ? 230 : 0, 1.6)
      : '';
  const moustache =
    look.beard === 'moustache'
      ? shaded('M100 111c8-5 20-2 25 7-9 2-18 2-25-2-7 4-16 4-25 2 5-9 17-12 25-7z', hair, 'side', 0.5) +
        stroke('M100 111c8-5 20-2 25 7-9 2-18 2-25-2-7 4-16 4-25 2 5-9 17-12 25-7z', hair > 140 ? 70 : 10, 1)
      : '';
  const lens = (d: string, bridge: string, width: number) =>
    `<path d="${d}" fill="#fff" opacity="0.2"/>${stroke(`${d}${bridge}`, 14, width)}`;
  const specs = {
    round: lens(`${oval(83, 94, 13, 13)}${oval(117, 94, 13, 13)}`, 'M96 92q4-3 8 0', 2.8),
    square: lens('M73 84h19q4 0 4 4v12q0 4-4 4H73q-4 0-4-4V88q0-4 4-4zM108 84h19q4 0 4 4v12q0 4-4 4h-19q-4 0-4-4V88q0-4 4-4z', 'M96 92h8', 3),
    half: lens('M71 98h24c0 14-24 14-24 0zM105 98h24c0 14-24 14-24 0z', 'M95 99q5-3 10 0', 2.2),
  };

  const head = [
    flat(`${oval(left, 98, 7, 10)}${oval(right, 98, 7, 10)}`, dark ? skinShade + 40 : skinShade),
    flat(face, skin),
    model,
    features(pose, gaze, look.hair === 'bald' || hair > 140 || look.tone === 'grey' ? 90 : 0),
    look.lines
      ? stroke('M84 70q16-5 32 0M88 63q12-3 24 0M72 101l-6 3M128 101l6 3M82 116q-3 6 0 11M118 116q3 6 0 11', 0, 1.5, 'opacity="0.42"')
      : '',
    beard,
    lips,
    moustache,
    look.specs ? specs[look.specs] : '',
    !look.hat || look.hair === 'plait' || look.hair === 'fringe' ? (hairFront[look.hair]?.(hair) ?? '') : '',
    look.hair === 'bald' || look.hair === 'fringe' ? '' : sheen(Boolean(look.hat)),
    look.hat ? hat(look.hat, CLOTH[look.colour]) : '',
    look.extra && ON_HEAD.includes(look.extra) ? extra(look.extra) : '',
  ].join('');

  return [
    hairBack[look.hair]?.(hair) ?? '',
    flat('M84 124h32v38c-8 12-24 12-32 0z', dark ? skinShade + 30 : skinShade),
    top(look),
    `<path d="M84 126h32v20q-16 14-32 2z" fill="url(#down)"/><path d="M18 222c0-40 34-52 66-60h32c32 8 66 20 66 60v40H18z" fill="url(#side)" opacity="0.8"/>`,
    `<g ${pose === 'read' ? `transform="${NOD}"` : ''}>${head}</g>`,
    look.bowTie
      ? flat('M100 172l-18-10v20zM100 172l18-10v20z', 30) + stroke('M100 172l-18-10v20zM100 172l18-10v20z', 230, 1)
      : '',
    look.extra && !ON_HEAD.includes(look.extra) ? extra(look.extra) : '',
    over,
  ].join('');
}

/** The wall behind an official picture. Light hair needs a dark one. */
export const portraitGround = (look: Look) =>
  ground(look.tone === 'white' || look.tone === 'grey' || look.tone === 'blond' ? 64 : 118) + glow(96, 100, 112, 120, 0.85);
