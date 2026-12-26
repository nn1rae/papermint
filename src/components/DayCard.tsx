import React, { useEffect, useRef } from 'react';

interface DayCardProps {
  /** The day that is over. Its stub tears off. */
  yesterday: string;
  today: string;
  detail: string;
  gossip: string;
  /** How many slots a day has */
  slots: number;
  onDone: () => void;
}

const SHOWN_MS = 2600;

/** A new day: yesterday tears off the planner. Any key or click goes on at once. */
export const DayCard: React.FC<DayCardProps> = ({ yesterday, today, detail, gossip, slots, onDone }) => {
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
      <div className="day-card__ticket" aria-hidden="true">
        {[yesterday, today].map((day, i) => (
          <div key={day} className={`day-card__page day-card__page--${i ? 'today' : 'torn'}`}>
            <div className="day-card__face">
              {day}
              <span className="slot-marks">
                {Array.from({ length: slots }, (_, n) => (
                  <i key={n} className={i ? undefined : 'is-punched'} />
                ))}
              </span>
            </div>
          </div>
        ))}
      </div>
      <p role="status" className="day-card__detail">
        <span className="visually-hidden">{today}. </span>
        {detail}
      </p>
      <p className="day-card__gossip">{gossip}</p>
    </div>
  );
};
