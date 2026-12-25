import React, { useEffect, useRef } from 'react';

interface DayCardProps {
  /** The day that is over. Its page tears off. */
  yesterday: string;
  today: string;
  detail: string;
  gossip: string;
  onDone: () => void;
}

const SHOWN_MS = 2600;

/** A new day: the calendar page tears off. Any key or click goes on at once. */
export const DayCard: React.FC<DayCardProps> = ({ yesterday, today, detail, gossip, onDone }) => {
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => {
    const end = () => done.current();
    const onKey = (e: KeyboardEvent) => {
      // The key would also press whatever has the focus under the card.
      e.preventDefault();
      e.stopPropagation();
      end();
    };
    const timer = window.setTimeout(end, SHOWN_MS);
    window.addEventListener('keydown', onKey, true);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey, true);
    };
  }, []);

  return (
    <div className="day-card" onClick={onDone}>
      <div className="day-card__calendar" aria-hidden="true">
        <div className="day-card__page">{today}</div>
        <div className="day-card__page day-card__page--torn">{yesterday}</div>
      </div>
      <p role="status" className="day-card__detail">
        <span className="visually-hidden">{today}. </span>
        {detail}
      </p>
      <p className="day-card__gossip">{gossip}</p>
    </div>
  );
};
