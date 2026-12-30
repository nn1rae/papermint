import React from 'react';
import type { EvidenceDocument } from '../engine/types';
import { bookedInBy } from '../engine/inkPad';
import { seededRandom } from '../engine/audio/variation';
import { GLOSSARY } from '../glossary';
import { band, injectStockCss, rosette, svgCssUrl } from './artKit';
import { FoilStrip, Hologram, PressableSeal, type StickerShape } from './Hologram';
import './foils';
import { InkSeal } from './InkSeal';

type Kind = EvidenceDocument['kind'];

/**
 * The sticker on each kind of paper: its shape and word, its size on the desk, and its turn.
 * It goes by the kind alone, so it says nothing about what is written there.
 */
const STICKERS: Record<
  Exclude<Kind, 'brief' | 'policy'>,
  readonly [shape: StickerShape, word: string, size: number, turn: number]
> = {
  questionnaire: ['label', 'VERIFIED', 40, -4],
  certificate: ['seal', 'CERTIFIED', 54, -3],
  log: ['label', 'SEALED', 37, 3],
  diagram: ['hexagon', 'APPROVED', 44, 6],
  email: ['round', 'SECURE', 37, -6],
  orgchart: ['hexagon', 'OFFICIAL', 40, -2],
  register: ['round', 'CHECKED', 40, 6],
  notes: ['round', 'HANDWRITTEN', 34, 4],
};

/** What makes a file look official. Our own brief has only ink, and a policy has a strip of foil. The paper sets its place. */
export const Sticker: React.FC<{ doc: EvidenceDocument; pressable?: boolean }> = ({
  doc: { kind, title },
  pressable = false,
}) => {
  if (kind === 'brief') return <InkSeal by={bookedInBy(title)} half="left" />;
  if (kind === 'policy') return <FoilStrip />;
  const [shape, word, size, turn] = STICKERS[kind];
  const Seal = pressable ? PressableSeal : Hologram;
  return (
    <span
      className="sticker"
      style={{ '--on-desk': `${size}px`, '--turn': `${turn}deg` } as React.CSSProperties}
    >
      <Seal shape={shape} word={word} />
    </span>
  );
};

/** A word in handwriting that nobody can read */
const scrawl = (x: number, y: number, loops: number) => `M${x} ${y}q3-8 5-1${'t5 0'.repeat(loops)}`;

/** Each kind of page, seen from a distance. Nothing in it can be read, or it could pass for evidence. */
const SKETCHES: Record<Kind, string> = {
  brief: 'M0 4H220M0 13H202M0 22H213M0 31H132M0 40H220',
  questionnaire:
    'M0 2h11v11H0zM1.8 7.4q2.4 1.3 3.2 4.2Q7.5 5 14.5 .8M20 8h128M0 19h11v11H0zM2.6 23.2q1.9 2 2.3 5.3Q6.8 22.5 12.2 17.4M20 25h104M0 36h11v11H0zM20 42h118',
  certificate: '',
  policy: 'M0 4h9M18 4h127M18 13h108M0 26h9M18 26h119M0 39h9M18 39h127M18 48h70',
  email: 'M0 4H220M0 13H185M0 22H211M0 31H88',
  log: [5, 16, 27, 38]
    .map((y, i) => `M0 ${y}h30M42 ${y}h${[52, 40, 52, 46][i]}M108 ${y}h${[30, 58, 24, 44][i]}`)
    .join(''),
  diagram: 'M4 6h44v20H4zM92 6h44v20H92zM92 38h44v18H92zM48 16h44M114 26v12M26 26v21h66',
  orgchart: 'M50 2h46v15H50zM4 36h42v15H4zM100 36h42v15h-42zM73 17v10M25 36v-9h96v9',
  register: 'M0 2h220M0 16h220M0 30h220M0 44h220M58 2v54M122 2v54M168 2v54',
  notes: [scrawl(0, 10, 5), scrawl(38, 10, 3), scrawl(66, 10, 7), scrawl(0, 36, 4), scrawl(32, 36, 8)].join(''),
};

export const Sketch: React.FC<{ kind: Kind }> = ({ kind }) =>
  SKETCHES[kind] ? (
    <svg className="paper__sketch" viewBox="0 0 220 58" aria-hidden="true">
      <path d={SKETCHES[kind]} />
    </svg>
  ) : null;

const ACRONYMS = new Set(
  GLOSSARY.flatMap(({ term, also = [] }) => [term, ...also].join(' ').match(/\b[A-Z]{2,}\b/g) ?? [])
);

/** Cases write the label of a file in capitals. Only words such as SOC and HR keep them. */
export function kindLabel({ categoryLabel }: EvidenceDocument): string {
  const label = categoryLabel.replace(/[A-Z]{2,}/g, (word) =>
    ACRONYMS.has(word) || !/[AEIOUY]/.test(word) ? word : word.toLowerCase()
  );
  return label.charAt(0).toUpperCase() + label.slice(1);
}

/* ---------- What is printed on a certificate and on a form ---------- */
const PETROL = 'fill="none" stroke="#2c6a78" stroke-width=".75"';
const GOLD = 'fill="none" stroke="#8a6224" stroke-width=".65"';

const print = (width: number, height: number, inner: string) =>
  svgCssUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${inner}</svg>`);

/**
 * The border of a certificate, to be cut in nine for a `border-image`: a rosette in each corner, and
 * a side of 204 on which both waves end as they began, so that it fits a paper of any length.
 */
function frame(thickness: number, corner: number, dark = PETROL, light = GOLD) {
  const size = 204 + corner * 2;
  const middle = corner / 2;
  const places = [middle, size - middle].flatMap((x) => [middle, size - middle].map((y) => [x, y]));
  const wave = `<g transform="translate(0 ${middle - thickness / 2})">${band(size, thickness, 6, size / 34, dark)}${band(size, thickness, 4, size / 20.4, light)}</g>`;
  return print(
    size,
    size,
    `<defs><g id="w">${wave}</g><g id="r">${rosette(middle * 0.88, 6, 8, 0.3, dark, 110)}${rosette(middle * 0.52, 4, 6, 0.3, light, 70)}</g>
<mask id="m"><path fill="#fff" d="M0 0H${size}V${size}H0z"/>${places.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${middle * 0.96}"/>`).join('')}</mask></defs>
<g mask="url(#m)">${['', `translate(0 ${size}) scale(1 -1)`, 'matrix(0 1 1 0 0 0)', `matrix(0 1 -1 0 ${size} 0)`].map((side) => `<use href="#w" transform="${side}"/>`).join('')}</g>
${places.map(([x, y]) => `<use href="#r" x="${x}" y="${y}"/>`).join('')}`
  );
}

/** The large rosette behind the words of a certificate */
const background = (dark: string) =>
  print(
    600,
    600,
    `<g transform="translate(300 300)" opacity=".17">${rosette(268, 14, 12, 0.24, dark)}${rosette(186, 10, 9, 0.3, GOLD)}</g>`
  );

/** Marbled paper: drops of colour that float on ink. It repeats without a seam. */
function marble() {
  const random = seededRandom(7);
  const drops = Array.from({ length: 46 }, (_, i) => {
    const [x, y, wide] = [random() * 28, random() * 120, 3 + random() * 6];
    const colour = ['#7c2f3a', '#cdbb8c', '#2c4a6a', '#35564c', '#1d2850'][i % 5];
    return [-120, 0, 120]
      .map((dy) => `<ellipse cx="${x.toFixed(1)}" cy="${(y + dy).toFixed(1)}" rx="${wide.toFixed(1)}" ry="${(wide * 0.7).toFixed(1)}" fill="${colour}"/>`)
      .join('');
  });
  return print(28, 120, `<path fill="#22305a" d="M0 0H28V120H0z"/><g stroke="#e0d3ae" stroke-opacity=".55" stroke-width=".6">${drops.join('')}</g>`);
}

const ink = (colour: string, width: number, strength = 1) =>
  `fill="none" stroke="${colour}" stroke-width="${width}" stroke-opacity="${strength}"`;
const WINE = ink('#7c2436', 0.75);
const GREEN = [ink('#1f5a40', 0.8), ink('#1b2040', 0.55)] as const;

// Every certificate and every form uses the same prints, so they are made once as static stylesheet rules.
const PRINTS = {
  '--frame': frame(38, 74),
  '--frame-small': frame(15, 28),
  '--rosette': background(PETROL),
  '--form-band': print(420, 34, band(420, 34, 8, 8, 'fill="none" stroke="#1b2040" stroke-opacity=".5" stroke-width=".7"')),
};
injectStockCss(
  'papermint-artwork-stock',
  `
.paper--certificate::before{border-image-source:${PRINTS['--frame-small']};}
.sheet--certificate .white-sheet__body::before,.intake__pile::before,.intake__pile::after,.intake__paper{border-image-source:${PRINTS['--frame']};}
.sheet--certificate{background-image:${PRINTS['--rosette']},var(--paper-light),var(--paper-grain-light);}
.kind--brief.look--1{--print:${print(420, 26, band(420, 26, 8, 8, ink('#1b2040', 0.7, 0.6)))};}
:is(.kind--questionnaire,.kind--certificate).look--3{--print:${print(180, 46, band(180, 46, 7, 3, ink('#2c5a4a', 0.6, 0.3)))};}
.kind--certificate.look--1{--print:${background(WINE)};--frame:${frame(38, 74, WINE)};--frame-small:${frame(15, 28, WINE)};}
.kind--certificate.look--2{--print:${print(56, 56, `<g transform="translate(28 28)">${rosette(25, 7, 8, 0.3, ink('#26356e', 0.7), 110)}</g>`)};}
.kind--certificate.look--3{--frame:${frame(38, 74, ...GREEN)};--frame-small:${frame(15, 28, ...GREEN)};}
.kind--register.look--3{--print:${marble()};}
.intake__paper{background-image:linear-gradient(115deg,rgba(255,255,255,0.32),transparent 34%,rgba(20,24,60,0.09)),${PRINTS['--rosette']};}
.sheet--questionnaire .sheet-head{background-image:linear-gradient(rgba(27,32,64,0.72),rgba(27,32,64,0.72)),${PRINTS['--form-band']};}
`
);

const LAUREL = [
  [48, 64, -150], [39, 60, -135], [31, 53, -118], [26, 44, -102], [24, 34, -86], [26, 24, -70],
]
  .map(([x, y, turn]) =>
    [turn - 34, turn + 34]
      .map((lean) => `<path d="M0 0Q5-4.500 11 0Q5 4.500 0 0z" transform="translate(${x} ${y}) rotate(${lean})"/>`)
      .join('')
  )
  .join('');
const CREST = `<path d="M54 67C36 64 25 50 25 26"/>${LAUREL}`;

/** An engraved crest that suits any issuer: the whole world, and laurels for being so good. */
export const Crest: React.FC = () => (
  <svg className="certificate__crest" viewBox="0 0 120 72" aria-hidden="true">
    <path d="M60 10a23 23 0 1 0 0 46a23 23 0 1 0 0-46zM60 10v46M37 33h46M60 10c-16 11-16 35 0 46M60 10c16 11 16 35 0 46M42 19c10 5 26 5 36 0M42 47c10-5 26-5 36 0" />
    <g dangerouslySetInnerHTML={{ __html: CREST }} />
    <g transform="matrix(-1 0 0 1 120 0)" dangerouslySetInnerHTML={{ __html: CREST }} />
  </svg>
);

/** A signature in a hurry */
export const Autograph: React.FC = () => (
  <svg className="certificate__autograph" viewBox="0 0 170 50" aria-hidden="true">
    <path d="M8 38C14 14 22 8 24 14C27 24 18 40 24 40C32 40 34 14 42 13C48 14 38 40 46 39C54 38 58 26 64 27C70 29 60 40 68 39C78 37 78 24 86 26C92 28 82 40 92 38C102 36 104 8 112 8C116 12 102 38 112 38C122 37 124 25 132 27C136 30 128 40 138 38C148 35 152 30 164 24" />
  </svg>
);
