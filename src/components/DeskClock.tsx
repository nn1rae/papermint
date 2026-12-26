import React from 'react';

/** The clock on the bar. The words beside it say the time as well. */
export const DeskClock: React.FC<{ hours: number; minutes: number }> = ({ hours, minutes }) => (
  <svg
    className="desk-clock"
    viewBox="0 0 40 40"
    width="30"
    height="30"
    fill="none"
    stroke="var(--foil)"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <circle cx="20" cy="20" r="18.5" strokeWidth="2" />
    {Array.from({ length: 12 }, (_, i) => (
      <path key={i} d={`M20 5v${i % 3 ? 1.6 : 4}`} strokeWidth="1.7" transform={`rotate(${i * 30} 20 20)`} />
    ))}
    <path
      className="desk-clock__hands"
      d="M20 20V12.5"
      stroke="var(--bar-ink)"
      strokeWidth="3"
      style={{ transform: `rotate(${hours * 30 + minutes / 2}deg)`, transformOrigin: '20px 20px' }}
    />
    <path
      className="desk-clock__hands"
      d="M20 20V8"
      stroke="var(--bar-ink)"
      strokeWidth="2"
      style={{ transform: `rotate(${minutes * 6}deg)`, transformOrigin: '20px 20px' }}
    />
  </svg>
);
