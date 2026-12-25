import React from 'react';

/** The clock on the bar. The words beside it say the time as well. */
export const DeskClock: React.FC<{ hours: number; minutes: number }> = ({ hours, minutes }) => (
  <svg className="desk-clock" viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
    <circle cx="16" cy="16" r="14.5" fill="#fdf8ec" stroke="#f0b63a" strokeWidth="3" />
    {[0, 90, 180, 270].map((turn) => (
      <path key={turn} d="M16 5.5v2.6" stroke="#46564d" strokeWidth="1.6" transform={`rotate(${turn} 16 16)`} />
    ))}
    <path
      className="desk-clock__hands"
      d="M16 17.5V10"
      stroke="#14261f"
      strokeWidth="2.6"
      strokeLinecap="round"
      style={{ transform: `rotate(${hours * 30 + minutes / 2}deg)`, transformOrigin: '16px 16px' }}
    />
    <path
      className="desk-clock__hands"
      d="M16 18V7"
      stroke="#b3202c"
      strokeWidth="1.7"
      strokeLinecap="round"
      style={{ transform: `rotate(${minutes * 6}deg)`, transformOrigin: '16px 16px' }}
    />
  </svg>
);
