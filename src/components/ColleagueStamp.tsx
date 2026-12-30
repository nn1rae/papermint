import React, { useId } from 'react';
import { NOOR, SELWYN, WILBUR, type Colleague } from '../engine/career';
import { strike } from '../engine/inkPad';
import { nib } from './artKit';
import { LEAF } from './InkSeal';

const repeat = (count: number, draw: (i: number) => string) => Array.from({ length: count }, (_, i) => draw(i)).join('');
const around = (rx: number, ry: number, degrees: number) => {
  const a = (degrees * Math.PI) / 180;
  return `${(rx * Math.cos(a)).toFixed(1)} ${(ry * Math.sin(a)).toFixed(1)}`;
};

const MILLING = repeat(120, (i) => `M${around(67.5, 41.5, i * 3)}L${around(71.5, 45.5, i * 3)}`);
const SPRIG = `${LEAF}M0 3V-32M0-8L-7-15M0-8L7-15M0-17L-6-23M0-17L6-23`;

/** An office manager's stamp: all of it is straight, and it says that the thing is done. */
const NoorStamp: React.FC = () => (
  <>
    <ellipse cx="75" cy="50" rx="73" ry="47" strokeWidth="2.2" />
    <path transform="translate(75 50)" d={MILLING} strokeWidth="1.1" />
    <ellipse cx="75" cy="50" rx="66" ry="40" />
    <path d="M13.5 36.5H136.5M13.5 63.5H136.5" strokeWidth="1.5" />
    <path transform="translate(31 50) rotate(-90) scale(.42)" d={SPRIG} strokeWidth="2.8" />
    <path transform="translate(119 50) rotate(90) scale(.42)" d={SPRIG} strokeWidth="2.8" />
    <text x="75" y="30.5" fontSize="13" letterSpacing="1">PAPERMINT</text>
    <text x="75" y="56.2" fontSize="17">SEEN TO</text>
    <text x="75" y="77" fontSize="11.5" letterSpacing=".6">N. HADDAD</text>
  </>
);

const SWIRL = repeat(6, (i) => `M0 0Q${around(8, 8, i * 60 - 34)} ${around(12, 12, i * 60)}A12 12 0 0 1 ${around(12, 12, i * 60 + 28)}Q${around(8, 8, i * 60 - 6)} 0 0Z`);
const WRAPPER = 'M12-5L27-12Q24.5-6 27.5 0Q24.5 6 27 12L12 5M14.5-3L24-7M15 0H24.5M14.5 3L24 7';
/** The pen that crosses out the S. It is not part of the rubber, so it is never the same cross. */
const PEN = [
  nib(118, 47, 125, 36, 138, 22, 2.8) + nib(119, 25, 127, 34, 137, 46, 2.2),
  nib(115, 41, 126, 36, 141, 29, 3) + nib(117, 45.5, 127, 40, 139, 34, 2.2),
  nib(121, 21, 125, 35, 134, 50, 2.6) + nib(138, 26, 128, 34, 115, 44, 2.8),
  nib(115, 47, 126, 34, 141, 25, 3.4),
];

/** The printer thought that we sell sweets. */
const WilburStamp: React.FC<{ cross?: number }> = ({ cross }) => (
  <>
    <rect x="2" y="10" width="146" height="80" rx="7" strokeWidth="3" />
    <rect x="7" y="15" width="136" height="70" rx="3.5" />
    <g className="ink-seal__left">
      <text x="13" y="42" fontSize="19.5" letterSpacing=".2">PAPER MINTS</text>
      <text x="13" y="62" fontSize="14">W. ROOK</text>
      <text x="13" y="76" fontSize="11.5">ANALYST</text>
    </g>
    <g transform="translate(108 64)">
      <circle r="12.5" strokeWidth="1.6" />
      <path d={SWIRL} fill="currentColor" stroke="none" />
      <path d={WRAPPER} strokeWidth="1.3" />
      <path transform="scale(-1 1)" d={WRAPPER} strokeWidth="1.3" />
    </g>
    {cross !== undefined && <path d={PEN[cross % PEN.length]} fill="var(--sheet-ink)" stroke="none" />}
  </>
);

const SHIELD = 'M50 2.5C62 8 76 10 93 9C95 45 86 78 50 97.5C14 78 5 45 7 9C24 10 38 8 50 2.5Z';
const BOW = 'M54 47C62 40 71 37.5 79 37.5C82 43 82 53 79 58.5C71 58.5 62 56 54 49Z';
const HATCHING = repeat(17, (i) => `M50 ${38 + i * 2.6}l34-14`);

/** The first one that the firm had. */
const SelwynStamp: React.FC<{ clip: string }> = ({ clip }) => (
  <>
    <path d={SHIELD} strokeWidth="2.6" />
    <path transform="translate(50 50) scale(.89) translate(-50 -50.5)" d={SHIELD} strokeWidth="1.1" />
    <text x="50" y="31" className="ink-seal__serif" fontSize="17">S. MINT</text>
    <clipPath id={clip}>
      <path d={BOW} />
    </clipPath>
    {['', 'matrix(-1 0 0 1 100 0)'].map((side) => (
      <g key={side} transform={side}>
        <path d={BOW} strokeWidth="1.9" />
        <path d={HATCHING} clipPath={`url(#${clip})`} strokeWidth=".9" />
        <path d="M55 47.2Q63 45 68 41.5M55 48.8Q63 51 68 54.5" strokeWidth="1.5" />
      </g>
    ))}
    <rect x="45.5" y="42.5" width="9" height="11" rx="2.6" fill="currentColor" stroke="none" />
    <text x="50" y="69.5" className="ink-seal__serif ink-seal__italic" fontSize="12">looked</text>
    <text x="50" y="79" className="ink-seal__serif ink-seal__italic" fontSize="12">into</text>
  </>
);

/**
 * Each colleague's own stamp, for what one of them says alone. The brief and the report get the seal of the house,
 * `InkSeal`. `on` is what they stamped: it decides how this strike came out, so the mark stays the same on its paper.
 * `hand` is who held it, if that was somebody else. `isRead` is for a place where the look of the mark matters.
 */
export const ColleagueStamp: React.FC<{ by: Colleague; on: string; hand?: Colleague; isRead?: boolean }> = ({
  by, on, hand = by, isRead = false,
}) => {
  const clip = `bow${useId().replace(/\W/g, '')}`;
  const { press, turn, cross } = strike(hand.name, on);
  // Only Wilbur minds the S.
  const pen = by.name === WILBUR.name && hand.name === WILBUR.name ? cross : undefined;
  const angle = Math.abs(turn) < 2 ? 'straight' : turn < 90 ? 'crooked' : 'upside down';
  const says = `${by.name}: ${angle}${by.name === WILBUR.name ? `, the S ${pen === undefined ? 'not ' : ''}crossed out` : ''}`;
  const isWide = by.name !== SELWYN.name;
  return (
    <svg
      className={`ink-seal ink-seal--own${isWide ? ' ink-seal--wide' : ''} press--${press}`}
      viewBox={isWide ? '0 0 150 100' : '0 0 100 100'}
      style={{ rotate: `${turn}deg` }}
      {...(isRead ? { role: 'img', 'aria-label': says } : { 'aria-hidden': true })}
    >
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {by.name === NOOR.name && <NoorStamp />}
        {by.name === WILBUR.name && <WilburStamp cross={pen} />}
        {by.name === SELWYN.name && <SelwynStamp clip={clip} />}
      </g>
    </svg>
  );
};
