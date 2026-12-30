import React from 'react';
import type { CaseSchedule, TimelineLogEntry } from '../engine/types';
import { planWeek } from '../engine/workday';
import { slotLabelAt } from '../engine/storage';
import { HiddenButton } from './Secrets';

interface PlannerProps {
  schedule: CaseSchedule;
  slotsSpent: number;
  log: readonly TimelineLogEntry[];
  deadline: string;
  /** How often the mug stood on the planner */
  teaRings: number;
  onReadEmail: () => void;
}

/** "Wed", with the rest of the name where there is room for it. A screen reader always gets all of it. */
const DayName: React.FC<{ name: string }> = ({ name }) => {
  const [, short, rest, more] = /^([A-Z][a-z]{2})([a-z]*day)\b(.*)$/.exec(name) ?? [];
  if (!short) return name;
  return (
    <>
      {short}
      <span className="planner__rest">{rest}</span>
      {more}
    </>
  );
};

/** The week as one long ticket: where you are, what is left, and what each day went on. */
export const Planner: React.FC<PlannerProps> = ({
  schedule,
  slotsSpent,
  log,
  deadline,
  teaRings,
  onReadEmail,
}) => {
  const columns = planWeek(schedule, slotsSpent, log);
  const nowLabel = slotLabelAt(schedule, slotsSpent);

  return (
    <section className="planner" aria-labelledby="planner-heading">
      <h2 id="planner-heading" className="visually-hidden">
        Your planner
      </h2>
      <ol
        className="planner__days"
        style={{ '--days': columns.length } as React.CSSProperties}
      >
        {columns.map(({ name, slots, entries }, i) => {
          const isNow = slots.includes('now');
          const isLast = i === columns.length - 1;
          const free = slots.filter((s) => s !== 'spent').length;
          // Everybody knows that the case is open.
          const work = entries.filter((entry) => !entry.id.startsWith('log-init-'));
          return (
            <li
              key={name}
              className={`planner__day${isNow ? ' planner__day--today' : ''}`}
              aria-current={isNow ? 'date' : undefined}
            >
              <div className="planner__stub">
                <div className="planner__head">
                  <strong className={slots.every((s) => s === 'spent') ? 'planner__done' : undefined}>
                    {isLast ? (
                      <HiddenButton secret="deadline" clicks={3}>
                        <DayName name={name} />
                      </HiddenButton>
                    ) : (
                      <DayName name={name} />
                    )}
                  </strong>
                  {isNow && <span className="planner__today">Today</span>}
                </div>
                <span
                  className="slot-marks"
                  role="img"
                  aria-label={`${slots.length - free} of ${slots.length} slots spent`}
                >
                  {slots.map((slot, n) => (
                    <i key={n} className={slot === 'spent' ? 'is-punched' : undefined} />
                  ))}
                </span>
                {/* A case can name its hours: porridge, dog watch, lamps lit. */}
                {isNow && /^\d/.test(nowLabel) && (
                  <p className="planner__now">{nowLabel.toLowerCase().replace(/(\d) /, '$1, ')}</p>
                )}
                {work.length === 0 && free > 0 && <p className="planner__free">{free} free</p>}
              </div>
              {isLast && (
                <p className="planner__deadline">
                  Due {deadline.replace(/ \([^)]*\)/, '')}
                </p>
              )}
              {work.length > 0 && (
                <ul className="planner__entries" data-day={name.replace(/^([A-Z][a-z]{2})[a-z]*day/, '$1')}>
                  {work.map((entry) => (
                    <li key={entry.id}>
                      {entry.id.startsWith('log-midweek-') ? (
                        <button type="button" className="quiet-text-btn" onClick={onReadEmail}>
                          Email: {entry.headline}
                        </button>
                      ) : (
                        entry.headline.replace(/^(Obtained|Met with) /, '')
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ol>
      <span className="planner__tea" aria-hidden="true">
        {Array.from({ length: teaRings }, (_, i) => (
          <i key={i} />
        ))}
      </span>
    </section>
  );
};
