import React from 'react';
import type { CaseSchedule, TimelineLogEntry } from '../engine/types';
import { pawDay, planWeek } from '../engine/workday';
import { slotLabelAt } from '../engine/storage';
import { HiddenButton } from './Secrets';

/** One pad and four toes */
const PAW =
  'M0 5c5 0 9 4 9 8s-4 5-9 4c-5 1-9 0-9-4s4-8 9-8zM-13 2a3 4.4 0 1 1 6-2a3 4.4 0 1 1-6 2zM-7-4a3 4.8 0 1 1 6-.6a3 4.8 0 1 1-6 .6zM1-4.6a3 4.8 0 1 1 6 .6a3 4.8 0 1 1-6-.6zM7 0a3 4.4 0 1 1 6 2a3 4.4 0 1 1-6-2z';
const STEPS = 4;

/** The cat stepped in the ink pad. Each paw leaves less ink than the one before. */
const Paws: React.FC<{ from: number }> = ({ from }) => (
  <svg className="paws press--wet" viewBox="0 0 160 46" aria-hidden="true">
    {Array.from({ length: STEPS }, (_, i) => (
      <path
        key={i}
        d={PAW}
        opacity={0.8 - (from + i) * 0.09}
        transform={`translate(${24 + i * 39} ${i % 2 ? 23 - from : 34}) rotate(${i % 2 ? 71 : 82}) scale(0.66)`}
      />
    ))}
  </svg>
);

interface PlannerProps {
  caseId: string;
  schedule: CaseSchedule;
  slotsSpent: number;
  log: readonly TimelineLogEntry[];
  deadline: string;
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
  caseId,
  schedule,
  slotsSpent,
  log,
  deadline,
  onReadEmail,
}) => {
  const columns = planWeek(schedule, slotsSpent, log);
  const paws = pawDay(schedule, slotsSpent, caseId);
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
                {paws !== null && (i === paws || i === paws + 1) && <Paws from={(i - paws) * STEPS} />}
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
    </section>
  );
};
