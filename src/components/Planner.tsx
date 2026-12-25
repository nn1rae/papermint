import React from 'react';
import type { CaseSchedule, TimelineLogEntry } from '../engine/types';
import { planWeek } from '../engine/workday';
import { HiddenButton } from './Secrets';

interface PlannerProps {
  schedule: CaseSchedule;
  slotsSpent: number;
  log: readonly TimelineLogEntry[];
  deadline: string;
  onReadEmail: () => void;
}

/** The week at a glance: where you are, what is left, and what each day went on. */
export const Planner: React.FC<PlannerProps> = ({
  schedule,
  slotsSpent,
  log,
  deadline,
  onReadEmail,
}) => {
  const columns = planWeek(schedule, slotsSpent, log);
  const nowLabel = schedule.slotLabels[slotsSpent % schedule.slotsPerDay] ?? '';

  return (
    <section className="planner paper-surface" aria-labelledby="planner-heading">
      <h2 id="planner-heading" className="visually-hidden">
        Your planner
      </h2>
      <ol className="planner__days">
        {columns.map(({ name, slots, entries }, i) => {
          const isNow = slots.includes('now');
          const isLast = i === columns.length - 1;
          return (
            <li
              key={name}
              className={`planner__day${isNow ? ' planner__day--today' : ''}`}
              aria-current={isNow ? 'date' : undefined}
            >
              <div className="planner__head">
                <strong>
                  {isLast ? (
                    <HiddenButton secret="deadline" clicks={3}>
                      {name}
                    </HiddenButton>
                  ) : (
                    name
                  )}
                </strong>
                <span
                  className="planner__slots"
                  role="img"
                  aria-label={`${slots.filter((s) => s === 'spent').length} of ${slots.length} slots spent`}
                >
                  {slots.map((slot, n) => (
                    <span key={n} className={`planner__slot planner__slot--${slot}`} />
                  ))}
                </span>
              </div>
              {/* A case can name its hours: porridge, dog watch, lamps lit. */}
              {isNow && /^\d/.test(nowLabel) && (
                <p className="planner__now">
                  {nowLabel.toLowerCase().replace(/(\d) /, '$1, ')}
                </p>
              )}
              <ul className="planner__entries">
                {entries
                  // Everybody knows that the case is open.
                  .filter((entry) => !entry.id.startsWith('log-init-'))
                  .map((entry) => (
                    <li key={entry.id}>
                      {entry.id.startsWith('log-midweek-') ? (
                        <button type="button" className="quiet-text-btn" onClick={onReadEmail}>
                          Email: {entry.headline}
                        </button>
                      ) : (
                        entry.headline.replace(/^Obtained /, '')
                      )}
                    </li>
                  ))}
              </ul>
              {isLast && (
                <p className="planner__deadline">Due {deadline.replace(/ \([^)]*\)$/, '')}</p>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
};
