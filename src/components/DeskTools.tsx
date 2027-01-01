import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { soundEngine } from '../engine/audio';
import { DESK_TOOLS, type DeskTool } from '../engine/career';
import { listDates, searchFiles } from '../engine/deskTools';
import type { Places } from '../engine/places';
import type { RegisteredPinMeta } from '../engine/pinRegistry';
import { findSecret } from '../engine/secrets';
import type { EvidenceDocument } from '../engine/types';

const MAX_RESULTS = 40;

interface DeskToolsProps {
  place?: Places['fileSearch'];
  tools: readonly DeskTool[];
  /** Only files that the player has opened, so the tools cannot point at an unread one. */
  docs: readonly EvidenceDocument[];
  onOpenLine: (line: RegisteredPinMeta) => void;
}

const formatDay = (day: string) =>
  new Date(day).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });

/** The search and the timeline that promotions bring. */
export const DeskTools: React.FC<DeskToolsProps> = ({ place, tools, docs, onOpenLine }) => {
  const [query, setQuery] = useState(place?.query ?? '');
  const results = useRef<HTMLUListElement>(null);
  useLayoutEffect(() => {
    if (results.current) results.current.scrollTop = place?.top ?? 0;
  }, [place, query]);
  const found = useMemo(() => searchFiles(docs, query), [docs, query]);
  const dates = useMemo(() => (tools.includes('timeline') ? listDates(docs) : []), [tools, docs]);

  return (
    <section className="desk-tools" aria-label="Desk tools">
      {tools.includes('search') && (
        <div>
          <label htmlFor="file-search">
            {DESK_TOOLS.search.name}
          </label>
          <input
            id="file-search"
            type="search"
            className="dd-input"
            placeholder="Search the files you have opened"
            value={query}
            onFocus={(e) => {
              // WebKit can scroll a focused input under the sticky header when the phone keyboard opens.
              const el = e.currentTarget;
              requestAnimationFrame(() => {
                const headerBottom = document.querySelector('.app-header')?.getBoundingClientRect().bottom ?? 0;
                const clearance = headerBottom + 12;
                const delta = el.getBoundingClientRect().top - clearance;
                if (delta < 0) window.scrollBy({ top: delta, behavior: 'instant' });
              });
            }}
            onChange={(e) => {
              if (place) {
                place.query = e.target.value;
                place.top = 0;
              }
              setQuery(e.target.value);
              if (e.target.value.trim().toLowerCase() === 'biscuit') findSecret('biscuit');
            }}
          />
          {query.trim().length > 1 && (
            <>
              <p className="desk-tools__count" role="status">
                {found.length === 0
                  ? 'No line in your opened files says that.'
                  : `${found.length} line${found.length === 1 ? '' : 's'} found${
                      found.length > MAX_RESULTS ? `. These are the first ${MAX_RESULTS}` : ''
                    }.`}
              </p>
              <ul
                className="desk-tools__lines paper-surface"
                ref={results}
                onScroll={(e) => { if (place) place.top = e.currentTarget.scrollTop; }}
              >
                {found.slice(0, MAX_RESULTS).map((line) => (
                  <li key={line.pinId}>
                    <button type="button" onClick={() => onOpenLine(line)}>
                      <span className="mono-timestamp">{line.sourceCode}</span>
                      <span>{line.text}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}

      {tools.includes('timeline') && (
        <details onToggle={(e) => soundEngine.playCardSlide(e.currentTarget.open)}>
          <summary>
            {DESK_TOOLS.timeline.name}: {dates.length} date{dates.length === 1 ? '' : 's'}
          </summary>
          <ul className="desk-tools__lines paper-surface">
            {dates.map(({ day, yearAssumed, line }) => (
              <li key={`${day}:${line.pinId}`}>
                <button type="button" onClick={() => onOpenLine(line)}>
                  <span className="mono-timestamp">
                    {formatDay(day)}
                    {yearAssumed && <small> (year not given)</small>}
                    <br />
                    {line.sourceCode}
                  </span>
                  <span>{line.text}</span>
                </button>
              </li>
            ))}
          </ul>
        </details>
      )}
    </section>
  );
};
