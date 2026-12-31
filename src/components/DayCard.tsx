import React, { useCallback, useEffect, useRef, useState } from 'react';
import { soundEngine, type ScheduledCue } from '../engine/audio';
import { prefersReducedMotion } from '../engine/motion';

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

/** Long enough for the short news. A longer line gets time to be read. */
const shownFor = (gossip: string) => 2600 + Math.max(0, gossip.length - 80) * 60;
/** A click this soon was on its way to the desk before the card came down, so the desk gets it. */
const LET_THROUGH_MS = 400;
/** At its end the desk shows through the card, so the desk gets the clicks. day-card-out in theme.css is below half by now. */
const SEEN_THROUGH_MS = 225;
/** Must match page-tears delay in theme.css (360ms). */
const DAY_TEAR_DELAY_MS = 360;

/** A new day: yesterday tears off the planner. Any key or click goes on at once. */
export const DayCard: React.FC<DayCardProps> = ({ yesterday, today, detail, gossip, slots, onDone }) => {
  const done = useRef(onDone);
  done.current = onDone;
  const finished = useRef(false);
  const shownMs = shownFor(gossip);
  const tearHandleRef = useRef<ScheduledCue | null>(null);
  const [letsThrough, setLetsThrough] = useState(true);
  useEffect(() => {
    const timers = [window.setTimeout(() => setLetsThrough(false), LET_THROUGH_MS)];
    // With less motion the card does not fade, and hides the desk to the end.
    if (!prefersReducedMotion()) {
      timers.push(window.setTimeout(() => setLetsThrough(true), shownMs - SEEN_THROUGH_MS));
    }
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [shownMs]);

  const finish = useCallback((skipped: boolean) => {
    if (finished.current) return;
    finished.current = true;
    const tear = tearHandleRef.current;
    if (!tear?.hasStarted()) {
      tear?.cancel();
      if (skipped) soundEngine.playDayTear();
    }
    // Let a tear already in progress finish as the card leaves.
    tearHandleRef.current = null;
    done.current();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // The key would also press whatever has the focus under the card.
      e.preventDefault();
      e.stopPropagation();
      finish(true);
    };
    const timer = window.setTimeout(() => finish(false), shownMs);
    window.addEventListener('keydown', onKey, true);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey, true);
      tearHandleRef.current?.cancel();
      tearHandleRef.current = null;
    };
  }, [finish, shownMs]);

  return (
    <div
      className={`day-card${prefersReducedMotion() ? ' day-card--still' : ''}`}
      style={{ '--shown': `${shownMs}ms`, pointerEvents: letsThrough ? 'none' : undefined } as React.CSSProperties}
      onClick={() => finish(true)}
      onAnimationStart={(e) => {
        if (e.animationName !== 'day-card-in' || prefersReducedMotion()) return;
        if (tearHandleRef.current) return;
        tearHandleRef.current = soundEngine.scheduleFromAnimationEvent(
          e,
          DAY_TEAR_DELAY_MS,
          () => soundEngine.playDayTear(),
          'DayCard:page-tears'
        );
      }}
    >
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
