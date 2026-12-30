import React, { useId } from 'react';

/** One leaf of the mint mark, as it is cut in rubber: an outline, veins, and hatching on the side in shadow. */
export const LEAF =
  'M0-37C-2-33.2-4.2-29.6-5.4-26.2C-7.6-24-9.4-20.6-9.6-16.8C-11.6-14.2-12.4-10.2-11.4-6.6C-12.2-3.4-10.6.4-6.8 2C-4 3-1.6 2.2 0 .2C1.6 2.2 4 3 6.8 2C10.6.4 12.2-3.4 11.4-6.6C12.4-10.2 11.6-14.2 9.6-16.8C9.4-20.6 7.6-24 5.4-26.2C4.2-29.6 2-33.2 0-37Z';
const SHADOW =
  'M0-37C2-33.2 4.2-29.6 5.4-26.2C7.6-24 9.4-20.6 9.6-16.8C11.6-14.2 12.4-10.2 11.4-6.6C12.2-3.4 10.6.4 6.8 2C4 3 1.6 2.2 0 .2Z';
const VEINS = 'M0 3V-34M0-6C-4-8-7-11-8.6-14M0-14.4C-3.8-16.4-6-19-7.4-22M0-23C-2-24.6-3.6-26.4-4.4-28';
const HATCHING = Array.from({ length: 22 }, (_, i) => `M0 ${(4 - i * 2.2).toFixed(1)}l14-9`).join('');

/** The edge of a coin */
const MILLING = Array.from({ length: 90 }, (_, i) => {
  const [x, y] = [Math.cos((i * Math.PI) / 45), Math.sin((i * Math.PI) / 45)];
  return `M${(50 + 45 * x).toFixed(2)} ${(50 + 45 * y).toFixed(2)}L${(50 + 48.5 * x).toFixed(2)} ${(50 + 48.5 * y).toFixed(2)}`;
}).join('');

const TOP = 'M17 50a33 33 0 0 1 66 0';
const BOTTOM = 'M10 50a40 40 0 0 0 80 0';
/** The left half names what we were told, and the right half what we do about it. */
const WORDS = [
  { word: 'PAPER', arc: TOP, at: '25%' },
  { word: 'MINT', arc: TOP, at: '74%' },
  { word: 'CLAIM', arc: BOTTOM, at: '26%' },
  { word: 'PROOF', arc: BOTTOM, at: '74%' },
];

interface InkSealProps {
  by: string;
  /** The office stamps once, over two papers. The brief keeps the left half, and the report the right one. */
  half?: 'left' | 'right';
}

/** Our own papers get plain violet ink. We have no hologram machine. Each colleague has their own hand. */
export const InkSeal: React.FC<InkSealProps> = ({ by, half }) => {
  const id = `seal${useId().replace(/\W/g, '')}`;
  const seal = (
    <svg className={`ink-seal ink-seal--${by.split(' ')[0].toLowerCase()}`} viewBox="0 0 100 100" aria-hidden="true">
      <clipPath id={`${id}leaf`}>
        <path d={SHADOW} />
      </clipPath>
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d={MILLING} strokeWidth="1.1" />
        <circle cx="50" cy="50" r="44" strokeWidth="1.6" />
        <circle cx="50" cy="50" r="29.5" />
        <path d="M50 63v10" strokeWidth="2.2" />
        {['translate(48.4 64) rotate(-28) scale(.72)', 'translate(51.6 64) rotate(28) scale(.72)'].map((place) => (
          <g key={place} transform={place}>
            <path d={LEAF} strokeWidth="1.9" />
            <path d={VEINS} strokeWidth="1.3" />
            <path d={HATCHING} strokeWidth="1.15" clipPath={`url(#${id}leaf)`} />
          </g>
        ))}
      </g>
      {WORDS.map(({ word, arc, at }, i) => (
        <React.Fragment key={word}>
          <path id={`${id}${i}`} d={arc} fill="none" />
          <text className="ink-seal__words">
            <textPath href={`#${id}${i}`} startOffset={at} textAnchor="middle">
              {word}
            </textPath>
          </text>
        </React.Fragment>
      ))}
    </svg>
  );
  return half ? <span className={`half-seal half-seal--${half}`}>{seal}</span> : seal;
};
