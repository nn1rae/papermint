import React, { useState } from 'react';
import type { CaseSummary } from '../engine/caseSummary';
import { CASES_A_DAY, loadTeas, WEEK } from '../engine/week';
import { TeaButton } from './TeaButton';

/** The career as one week. Friday stays empty for as long as there is anything else to do. */
export const OfficeWeek: React.FC<{ finished: readonly CaseSummary[]; mainLeft: number; fridayDone: boolean }> = ({
  finished,
  mainLeft,
  fridayDone,
}) => {
  const [teas, setTeas] = useState(loadTeas);
  const today = mainLeft === 0 ? WEEK.length : Math.floor(finished.length / CASES_A_DAY);
  return (
    <section aria-labelledby="office-week-heading">
      <h2 id="office-week-heading" tabIndex={-1} className="section-title">
        Your week
      </h2>
      <p className="section-subtitle">Three cases make a day. There is tea after each of them, if you want to stay.</p>
      <div className="planner office-week">
        <ol className="planner__days" style={{ '--days': WEEK.length + 1 } as React.CSSProperties}>
          {[...WEEK, 'Friday'].map((name, day) => {
            const isFriday = day === WEEK.length;
            const filed = finished.slice(day * CASES_A_DAY, (day + 1) * CASES_A_DAY);
            const isToday = day === today && !fridayDone;
            const over = isFriday ? fridayDone : filed.length === CASES_A_DAY;
            return (
              <li key={name} className={`planner__day${isToday ? ' planner__day--today' : ''}`} aria-current={isToday ? 'date' : undefined}>
                <div className="planner__stub">
                  <div className="planner__head">
                    <strong className={over ? 'planner__done' : undefined}>
                      {name.slice(0, 3)}
                      <span className="planner__rest">{name.slice(3)}</span>
                    </strong>
                    {isToday && <span className="planner__today">Today</span>}
                  </div>
                  {!isFriday && (
                    <span className="slot-marks" role="img" aria-label={`${filed.length} of ${CASES_A_DAY} cases finished`}>
                      {Array.from({ length: CASES_A_DAY }, (_, i) => (
                        <i key={i} className={i < filed.length ? 'is-punched' : undefined} />
                      ))}
                    </span>
                  )}
                </div>
                {isFriday && (
                  <p className="planner__deadline">
                    {fridayDone ? 'The committee has sat down' : mainLeft === 0 ? 'Noor would like a word' : 'Nothing booked'}
                  </p>
                )}
                {filed.length > 0 && (
                  <ul className="planner__entries" data-day={name.slice(0, 3)}>
                    {filed.map((c, i) => {
                      const n = day * CASES_A_DAY + i + 1;
                      return (
                        <li key={c.id}>
                          {c.title}
                          <TeaButton
                            n={n}
                            className={`quiet-text-btn office-week__tea${teas.includes(n) ? ' office-week__tea--had' : ''}`}
                            onHad={() => setTeas(loadTeas())}
                          />
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};
