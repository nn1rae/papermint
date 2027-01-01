import React, { useId } from 'react';
import { pencilSides } from '../engine/pencilRoll';

/** The painted part after each sharpening: one length for each job, then the stub that Friday leaves. */
const LENGTHS = [232, 208, 184, 157, 146, 135, 124, 113, 70];
export const STUB = LENGTHS.length - 1;
/** The house rule, and where each word starts on a new pencil. Sharpening takes it from the front. */
const RULE: readonly [word: string, x: number][] = [['READ', 36], ['TO', 88], ['THE', 122], ['END', 166]];
/** Room for the wood and the lead, also when they are worn down. */
const POINT = 34;

const SHARP = {
  wood: 'M34 4q-4 3 0 6q-4.500 3 0 6q-4 3 0 6L12 15.600V10.400z',
  grain: 'M29 8L14 11M29 14H13',
  lead: 'M12 10.400Q4 11 1 13Q4 15 12 15.600z',
};
const BLUNT = {
  wood: 'M34 4q-4 3 0 6q-4.500 3 0 6q-4 3 0 6L17 16.600V9.400z',
  grain: 'M29 8L19 10.500M29 14H18',
  lead: 'M17 9.400Q13 10 11.500 13Q13 16 17 16.600z',
};

/** The player's own pencil. A promotion sharpens it, and the cases in between wear down the point. */
export const Pencil: React.FC<{ sharpened: number; blunt?: boolean; label?: string }> = ({
  sharpened,
  blunt = false,
  label = 'Your pencil',
}) => {
  const id = `pencil${useId().replace(/\W/g, '')}`;
  const length = LENGTHS[sharpened];
  const width = POINT + length;
  const gone = LENGTHS[0] - length;
  const point = blunt ? BLUNT : SHARP;
  const left = RULE.flatMap(([word, x]) => (x >= gone ? [word] : [])).join(' ');
  return (
    <svg
      className="pencil"
      viewBox={`0 0 ${width} 26`}
      width={width}
      height="26"
      role="img"
      aria-label={`${label}${blunt ? ', a little blunt' : ''}. The lettering on it says “${left}”.`}
    >
      <defs>
        {/* It rolls over on the desk, so the paint comes from the side that is up. */}
        <linearGradient id={`${id}-body`} x2="0" y2="1" data-sides="">
          {pencilSides(0).map(({ offset, color }, i) => (
            <stop key={i} offset={offset} stopColor={color} />
          ))}
        </linearGradient>
        <linearGradient id={`${id}-cap`} x2="0" y2="1">
          <stop stopColor="#f3dfa6" />
          <stop offset=".5" stopColor="#c9a24e" />
          <stop offset="1" stopColor="#7d5d20" />
        </linearGradient>
      </defs>
      <path d={`M${width - 12} 4H34q-4 3 0 6q-4.500 3 0 6q-4 3 0 6H${width - 12}z`} fill={`url(#${id}-body)`} />
      <rect x={width - 12} y="4" width="12" height="18" rx="1.5" fill={`url(#${id}-cap)`} />
      <path d={`M${width - 3.5} 4v18M${width - 8} 4v18`} stroke="#7d5d20" strokeWidth=".9" />
      <path d={point.wood} fill="#e0c08c" />
      <path d={point.grain} stroke="#b98f55" strokeWidth=".8" />
      <path d={point.lead} fill="#2c1f88" />
      {/* The inner frame cuts a letter where the paint stops. */}
      <svg x={POINT} width={length} height="26">
        <g data-lettering="">
          {RULE.map(([word, x]) => (
            <text key={word} x={x - gone} y="16.200">
              {word}
            </text>
          ))}
        </g>
      </svg>
    </svg>
  );
};
