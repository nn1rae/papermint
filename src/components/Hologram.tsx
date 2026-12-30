import React, { useEffect, useId, useRef, useState } from 'react';
import { soundEngine } from '../engine/audio';
import { catchLight, tipLight } from '../engine/shine';
import { band, injectStockCss, rosette, svgCssUrl } from './artKit';

export type StickerShape = 'seal' | 'round' | 'label' | 'hexagon';

export const point = (radius: number, degrees: number) => {
  const angle = (degrees * Math.PI) / 180;
  return `${(50 + radius * Math.cos(angle)).toFixed(2)} ${(50 + radius * Math.sin(angle)).toFixed(2)}`;
};

/** How the printer cuts each sticker */
const CUTS: Record<StickerShape, string> = {
  seal: `<path d="M${Array.from({ length: 288 }, (_, i) => point(48.3 + 1.7 * Math.cos((i * Math.PI) / 4), i * 1.25)).join('L')}z"/>`,
  round: '<circle cx="50" cy="50" r="50"/>',
  label: '<rect width="100" height="100" rx="9"/>',
  hexagon:
    '<path d="M27 2.5h46q3 0 4.5 2.6L99 47.4q1.5 2.6 0 5.2L77.5 94.9q-1.5 2.6-4.5 2.6H27q-3 0-4.5-2.6L1 52.6q-1.5-2.6 0-5.2L22.5 5.1Q24 2.5 27 2.5z"/>',
};

const LEAF = 'M0 0C2.6-2.2 6.4-2.4 9 0C6.4 2.2 2.6 2 0 0zM1.5 0H7.5';
const branch = (side: 1 | -1) =>
  Array.from({ length: 9 }, (_, i) => {
    const turn = 108 - i * 21;
    const [x, y] = [50 + side * 20.5 * Math.cos((turn * Math.PI) / 180), 50 + 20.5 * Math.sin((turn * Math.PI) / 180)];
    const along = side > 0 ? turn - 90 : 270 - turn;
    return [28, -34]
      .map((open) => `<path d="${LEAF}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${along + side * open}) scale(.92)"/>`)
      .join('');
  }).join('');
const STAR = Array.from({ length: 10 }, (_, i) => point(i % 2 ? 4.4 : 11, i * 36 - 90));
const CREST = `${branch(1)}${branch(-1)}<path d="M${STAR.join('L')}z${STAR.map((corner) => `M50 50L${corner}`).join('')}"/>`;

/** One word VOID, 18 wide and 6 high, drawn because a picture cannot use the fonts of the page */
const VOID = 'M0 0l2.4 6.2l2.4-6.2M6.3 3.1a2.4 3.1 0 1 0 4.8 0a2.4 3.1 0 1 0-4.8 0zM13.3 0v6.2M15.7 0v6.2h1a2.7 3.1 0 0 0 0-6.2z';
const VOIDS = `<clipPath id="c"><circle cx="50" cy="50" r="28.5"/></clipPath><g clip-path="url(#c)"><g transform="rotate(-24 50 50)" stroke-width=".9">${Array.from(
  { length: 7 * 4 },
  (_, i) => `<path d="${VOID}" transform="translate(${2 + (i % 4) * 24 + (Math.floor(i / 4) % 2) * 12} ${19 + Math.floor(i / 4) * 9.4})"/>`
).join('')}</g></g>`;

/** An etched line catches the light on one side, and its other side is in shadow. */
export const etched = (art: string, dark = '#12173a', light = '#f6f8fc') =>
  `<g fill="none" stroke-width=".5" stroke-linejoin="round" stroke-linecap="round"><g stroke="${dark}" stroke-opacity=".42" transform="translate(.25 .32)">${art}</g><g stroke="${light}" stroke-opacity=".86" transform="translate(-.15 -.2)">${art}</g></g>`;

export const picture = (inner: string) =>
  svgCssUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none">${inner}</svg>`);

// Every sticker uses the same few pictures, so they are made once as static stylesheet rules (not :root custom properties).
const stock: Record<string, string> = {
  '--holo-crest': picture(etched(CREST)),
  '--holo-void': picture(etched(VOIDS)),
  '--holo-net': picture(
    `<g transform="translate(50 50)">${rosette(28, 7, 12, 0.2, 'fill="none" stroke="#fff" stroke-width=".35"', 110)}${rosette(49, 5, 28, 0.05, 'fill="none" stroke="#fff" stroke-width=".3"', 170)}</g>`
  ),
};
for (const [shape, cut] of Object.entries(CUTS)) stock[`--cut-${shape}`] = picture(cut);
const sheet = (width: number, height: number, inner: string) =>
  svgCssUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${inner}</svg>`);
// The gold paper of a claim, and what is left of it when somebody proves it false
stock['--waves'] = sheet(420, 74, band(420, 74, 9, 6, 'fill="none" stroke="#a37d3e" stroke-width=".7"'));
stock['--voids'] = sheet(
  264,
  104,
  `<g fill="none" stroke="#4a1626" stroke-width="1.7" opacity=".26">${[[8, 22], [140, 22], [-58, 74], [74, 74], [206, 74]]
    .map(([x, y]) => `<path d="${VOID}" transform="translate(${x} ${y}) rotate(-14) scale(4.6)"/>`)
    .join('')}</g>`
);

/* The security ribbon: one length of 40 by 160, which repeats down the paper. */
const FINE = 'stroke-width=".42"';
const down = (art: string) => `<g transform="translate(40 0) rotate(90)">${art}</g>`;
/** Tiny words along both edges, as on a banknote */
const edges = (words: string) =>
  `<path d="M5.4 0V160M34.6 0V160" ${FINE}/>${[1.5, 36.3]
    .map((y) => down(`<text y="${y + 2}" font-family="Arial,sans-serif" font-weight="700" font-size="2.9" textLength="160" fill="#161a3a" stroke="none">${words}</text>`))
    .join('')}`;
const wave = band(160, 27, 5, 4, FINE);
const WAVES = down(`<g transform="translate(0 6.5)">${wave}<g transform="matrix(1 0 0 -1 0 27)">${wave}</g></g>`);
/** What lies between the medallions, with a clear place for each medallion */
const around = (art: string) =>
  `<mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="40" height="160"><path fill="#fff" stroke="none" d="M0 0H40V160H0z"/><g fill="#000" stroke="none"><circle cx="20" cy="80" r="14.5"/><circle cx="20" cy="0" r="9"/><circle cx="20" cy="160" r="9"/></g></mask><g mask="url(#m)">${art}</g>`;
/** The small rosette on the joint is drawn on both ends, so that the lengths meet. */
const JOINTS = [0, 160]
  .map((y) => `<g transform="translate(20 ${y})">${rosette(7.6, 6, 8, 0.32, FINE, 110)}<circle r="8.8" ${FINE}/><circle r="1.6"/></g>`)
  .join('');
const medallion = (inner: string) =>
  `<g transform="translate(20 80)">${rosette(13.1, 3, 24, 0.06, FINE, 170)}<circle r="14.3" ${FINE}/></g>${inner}`;
const ribbon = (art: string) => sheet(40, 160, etched(art));
stock['--strip-genuine'] = ribbon(
  edges('GENUINE • SECURE • ORIGINAL • GENUINE • SECURE • ORIGINAL • GENUINE • SECURE •') +
    around(WAVES) + JOINTS + medallion(`<g transform="translate(-2.5 57.5) scale(.45)">${CREST}</g>`)
);
stock['--strip-void'] = ribbon(
  edges('SAYS WHO? • PROVE IT • SAYS WHO? • PROVE IT • SAYS WHO? • PROVE IT • SAYS WHO? •') +
    around(
      `<clipPath id="i"><path d="M6 0H34V160H6z"/></clipPath><g clip-path="url(#i)" stroke-width=".7">${Array.from(
        { length: 18 * 3 },
        (_, i) => `<path d="${VOID}" transform="translate(${(i % 3) * 16 - 2 - (Math.floor(i / 3) % 2) * 8} ${Math.floor(i / 3) * 10 - 4}) rotate(-24) scale(.7)"/>`
      ).join('')}</g>`
    ) +
    JOINTS +
    medallion('<path stroke-width=".9" d="M15.8 76a4.3 4.3 0 1 1 6.3 3.8q-2.1 1.2-2.1 3.6M20 87.2v.2"/>')
);
/**
 * Where the foil may show colour: soft bands that bend and flow, like oil on water. It repeats on
 * all sides. Wide faint strokes under narrow ones make the soft edge, because blur is slow in Safari.
 */
const FLOW = Array.from({ length: 8 }, (_, i) => {
  const phase = (i % 6) * 1.05;
  const line = Array.from({ length: 41 }, (_, step) => {
    const t = (step / 40) * Math.PI * 2;
    const y = (i - 1) * 16.67 + 8 + 9 * Math.sin(t + phase) + 4 * Math.sin(2 * t - phase * 2);
    return `${(step * 2.5).toFixed(1)} ${y.toFixed(1)}`;
  }).join('L');
  return [13, 10, 7, 4].map((width) => `<path d="M${line}" stroke-width="${width}"/>`).join('');
}).join('');
stock['--holo-flow'] = picture(`<g fill="none" stroke="#fff" stroke-opacity=".34">${FLOW}</g>`);
// Its colours move one way in the medallions, and the other way around them.
stock['--strip-spots'] = sheet(40, 160, '<circle cx="20" cy="80" r="14.5"/><circle cx="20" cy="0" r="9"/><circle cx="20" cy="160" r="9"/>');
injectStockCss(
  'papermint-holo-stock',
  `
${(Object.keys(CUTS) as StickerShape[])
  .map(
    (shape) =>
      `.holo--${shape}::before,.holo--${shape} .holo__body{-webkit-mask-image:${stock[`--cut-${shape}`]};mask-image:${stock[`--cut-${shape}`]};}`
  )
  .join('\n')}
.holo__ring{-webkit-mask-image:radial-gradient(closest-side,transparent calc(82% - 0.5px),#000 82% 100%,transparent calc(100% + 0.5px)),${stock['--holo-flow']};mask-image:radial-gradient(closest-side,transparent calc(82% - 0.5px),#000 82% 100%,transparent calc(100% + 0.5px)),${stock['--holo-flow']};}
.holo__ring + .holo__ring{-webkit-mask-image:radial-gradient(closest-side,transparent calc(58% - 0.5px),#000 58% 82%,transparent calc(82% + 0.5px)),${stock['--holo-flow']};mask-image:radial-gradient(closest-side,transparent calc(58% - 0.5px),#000 58% 82%,transparent calc(82% + 0.5px)),${stock['--holo-flow']};}
.holo__ring + .holo__ring + .holo__ring{-webkit-mask-image:radial-gradient(closest-side,transparent -0.5px,#000 0% 58%,transparent calc(58% + 0.5px)),${stock['--holo-flow']};mask-image:radial-gradient(closest-side,transparent -0.5px,#000 0% 58%,transparent calc(58% + 0.5px)),${stock['--holo-flow']};}
.holo__crest{background-image:${stock['--holo-crest']};}
.holo__crest--void{background-image:${stock['--holo-void']};}
.holo__net{background-image:${stock['--holo-net']};}
.foil-strip__colour{-webkit-mask-image:${stock['--holo-flow']};mask-image:${stock['--holo-flow']};}
.foil-strip__colour--spots{-webkit-mask-image:${stock['--strip-spots']};mask-image:${stock['--strip-spots']};}
.foil-strip__art{background-image:${stock['--strip-genuine']};}
.foil-strip__art--void{background-image:${stock['--strip-void']};}
.claim{background-image:${stock['--waves']},linear-gradient(100deg,#dcc58b,#efe2b6 45%,#d5b977);}
.claim--void{background-image:${stock['--voids']},linear-gradient(100deg,#cdc5b2,#dad4c4 45%,#c9c0aa);}
`
);

const useLight = <T extends HTMLElement>(active = true) => {
  const ref = useRef<T>(null);
  useEffect(() => (active && ref.current ? catchLight(ref.current) : undefined), [active]);
  return ref;
};

/** The words around the edge. Both sides of the hologram have their own. */
const RingWords: React.FC<{ id: string; side: 'genuine' | 'void'; children: string }> = ({ id, side, children }) => (
  <svg viewBox="0 0 100 100" className={`holo__words holo__${side}`}>
    <path id={id} d="M12.5 50a37.5 37.5 0 1 1 75 0a37.5 37.5 0 1 1-75 0" fill="none" />
    <text>
      <textPath href={`#${id}`} textLength={234}>
        {children}
      </textPath>
    </text>
  </svg>
);

/**
 * A security hologram. It looks genuine, until the light moves: then it says VOID, and the ring
 * asks SAYS WHO? It is on the paper for its looks, and says nothing about what is written there.
 */
export const Hologram: React.FC<{ shape: StickerShape; word: string; className?: string }> = ({
  shape,
  word,
  className = '',
}) => {
  const ref = useLight<HTMLSpanElement>();
  const id = `ring${useId().replace(/\W/g, '')}`;
  return (
    <span
      ref={ref}
      className={`holo holo--${shape} ${className}`}
      aria-hidden="true"
    >
      <span className="holo__body">
        <i className="holo__foil" data-shine />
        <i className="holo__crest holo__genuine" />
        <i className="holo__crest holo__crest--void holo__void" />
        <i className="holo__ring" data-shine />
        <i className="holo__ring" data-shine />
        <i className="holo__ring" data-shine />
        <i className="holo__net" />
        <RingWords id={`${id}a`} side="genuine">{`${word} • GENUINE • `.repeat(2)}</RingWords>
        <RingWords id={`${id}b`} side="void">
          {'SAYS WHO? • PROVE IT • '.repeat(2)}
        </RingWords>
        <i className="holo__glare" data-shine />
      </span>
    </span>
  );
};

/** A hologram to press: the light tips, and a note says what the sticker is worth. */
export const PressableSeal: React.FC<{ shape: StickerShape; word: string; className?: string }> = ({
  shape,
  word,
  className = '',
}) => {
  const [isRead, setIsRead] = useState(false);
  return (
    <span className={`seal ${className}`}>
      <button
        type="button"
        className="seal__press"
        aria-label="Tip the hologram to the light"
        aria-pressed={isRead}
        onClick={() => {
          soundEngine.playHologramTip();
          tipLight(1);
          setIsRead(!isRead);
        }}
      >
        <Hologram shape={shape} word={word} />
      </button>
      <span role="status">
        {isRead && (
          <span className="seal__note">This proves one thing: somebody owns a hologram machine.</span>
        )}
      </span>
    </span>
  );
};

/** A ribbon of foil down the side of a paper, as on a banknote. It turns over like a hologram. */
export const FoilStrip: React.FC<{ isVoid?: boolean; style?: React.CSSProperties }> = ({
  isVoid = false,
  style,
}) => {
  const ref = useLight<HTMLSpanElement>(!isVoid);
  return (
    <span ref={ref} className="foil-strip" style={style} aria-hidden="true">
      <i className="foil-strip__foil" data-shine />
      <i className="foil-strip__colour" data-shine />
      <i className="foil-strip__colour foil-strip__colour--spots" data-shine />
      {!isVoid && <i className="foil-strip__art holo__genuine" />}
      <i className={`foil-strip__art foil-strip__art--void${isVoid ? '' : ' holo__void'}`} />
    </span>
  );
};
