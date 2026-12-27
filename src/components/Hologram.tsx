import React, { useEffect, useId, useRef, useState } from 'react';
import { soundEngine } from '../engine/audio';
import { catchLight, tipLight } from '../engine/shine';
import { band, rosette } from './artKit';

export type StickerShape = 'seal' | 'round' | 'label' | 'hexagon';

const point = (radius: number, degrees: number) => {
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
const VOIDS = `<clipPath id="c"><circle cx="50" cy="50" r="28.5"/></clipPath><g clip-path="url(#c)"><g transform="rotate(-24 50 50)" stroke-width="1.5">${Array.from(
  { length: 7 * 4 },
  (_, i) => `<path d="${VOID}" transform="translate(${2 + (i % 4) * 24 + (Math.floor(i / 4) % 2) * 12} ${19 + Math.floor(i / 4) * 9.4})"/>`
).join('')}</g></g>`;

/** An etched line catches the light on one side, and its other side is in shadow. */
const etched = (art: string) =>
  `<g fill="none" stroke-width=".85" stroke-linejoin="round" stroke-linecap="round"><g stroke="#12173a" stroke-opacity=".62" transform="translate(.4 .5)">${art}</g><g stroke="#eef2f9" transform="translate(-.25 -.3)">${art}</g></g>`;

const picture = (inner: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none">${inner}</svg>`)}")`;

// Every sticker uses the same few pictures, so they are made once and kept on the page itself.
const stock: Record<string, string> = {
  '--holo-crest': picture(etched(CREST)),
  '--holo-void': picture(etched(VOIDS)),
  '--holo-net': picture(
    `<g transform="translate(50 50)">${rosette(28, 7, 12, 0.2, 'fill="none" stroke="#fff" stroke-width=".35"', 110)}${rosette(49, 5, 28, 0.05, 'fill="none" stroke="#fff" stroke-width=".3"', 170)}</g>`
  ),
};
for (const [shape, cut] of Object.entries(CUTS)) stock[`--cut-${shape}`] = picture(cut);
const sheet = (width: number, height: number, inner: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${inner}</svg>`)}")`;
// The gold paper of a claim, and what is left of it when somebody proves it false
stock['--waves'] = sheet(420, 74, band(420, 74, 9, 6, 'fill="none" stroke="#a37d3e" stroke-width=".7"'));
stock['--voids'] = sheet(
  264,
  104,
  `<g fill="none" stroke="#4a1626" stroke-width="1.7" opacity=".26">${[[8, 22], [140, 22], [-58, 74], [74, 74], [206, 74]]
    .map(([x, y]) => `<path d="${VOID}" transform="translate(${x} ${y}) rotate(-14) scale(4.6)"/>`)
    .join('')}</g>`
);
for (const [name, value] of Object.entries(stock)) document.documentElement.style.setProperty(name, value);

const useLight = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);
  useEffect(() => (ref.current ? catchLight(ref.current) : undefined), []);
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
      className={`holo ${className}`}
      style={{ '--cut': `var(--cut-${shape})` } as React.CSSProperties}
      aria-hidden="true"
    >
      <span className="holo__body">
        <i className="holo__foil" />
        <i className="holo__crest holo__genuine" />
        <i className="holo__crest holo__crest--void holo__void" />
        <i className="holo__ring" />
        <i className="holo__ring" />
        <i className="holo__ring" />
        <i className="holo__net" />
        <RingWords id={`${id}a`} side="genuine">{`${word} • GENUINE • `.repeat(2)}</RingWords>
        <RingWords id={`${id}b`} side="void">
          {'SAYS WHO? • PROVE IT • '.repeat(2)}
        </RingWords>
        <i className="holo__glare" />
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

/** A band of foil down the side of a paper, as on a banknote */
export const FoilStrip: React.FC<{ isVoid?: boolean }> = ({ isVoid = false }) => {
  const ref = useLight<HTMLSpanElement>();
  return (
    <span ref={ref} className="foil-strip" aria-hidden="true">
      {isVoid ? (
        <i>{'VOID • '.repeat(20)}</i>
      ) : (
        <>
          <i className="holo__genuine">{'GENUINE • '.repeat(12)}</i>
          <i className="holo__void">{'SAYS WHO? • PROVE IT • '.repeat(6)}</i>
        </>
      )}
    </span>
  );
};
