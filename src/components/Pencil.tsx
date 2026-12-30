import React from 'react';

const NEW = 200;
const STUB = 34;

/** The player's own pencil. It is as long as their career still is. */
export const Pencil: React.FC<{ wear: number }> = ({ wear }) => {
  const end = Math.round(NEW - (NEW - STUB) * wear);
  return (
    <svg className="pencil" viewBox={`0 0 ${end + 28} 20`} width={end + 28} height="20" aria-hidden="true">
      <defs>
        <linearGradient id="pencil-body" x2="0" y2="1">
          <stop stopColor="#5b48c9" />
          <stop offset=".34" stopColor="#4534b0" />
          <stop offset=".35" stopColor="#36279a" />
          <stop offset=".68" stopColor="#2c1f88" />
          <stop offset=".69" stopColor="#20166a" />
          <stop offset="1" stopColor="#1a1158" />
        </linearGradient>
        <linearGradient id="pencil-cap" x2="0" y2="1">
          <stop stopColor="#f3dfa6" />
          <stop offset=".5" stopColor="#c9a24e" />
          <stop offset="1" stopColor="#7d5d20" />
        </linearGradient>
      </defs>
      <rect y="3" width="10" height="14" rx="1.5" fill="url(#pencil-cap)" />
      <path d="M3 3v14M6.5 3v14" stroke="#7d5d20" strokeWidth=".8" />
      <path d={`M10 3H${end}q3 2.3 0 4.6q3.5 2.4 0 4.800q3 2.3 0 4.600H10z`} fill="url(#pencil-body)" />
      <path d={`M${end} 3q3 2.3 0 4.600q3.5 2.4 0 4.800q3 2.3 0 4.600l18-4.800V7.800z`} fill="#e0c08c" />
      <path d={`M${end + 4} 6l13 2.500M${end + 4} 11h13`} stroke="#b98f55" strokeWidth=".7" />
      <path d={`M${end + 18} 7.800q6 1 9 2.200q-3 1.2-9 2.200z`} fill="#2c1f88" />
      {/* The name on it goes with the first half. */}
      {end > 100 && (
        <text x="18" y="12.6">
          PAPERMINT
        </text>
      )}
    </svg>
  );
};
