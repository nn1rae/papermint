import React from 'react';
import { ARCHIVE_INDEX, type ArchiveStamp } from '../../case/archiveIndex';
import { soundEngine } from '../engine/audio';
import { NOOR, SELWYN, WILBUR, type ColleagueNote } from '../engine/career';
import type { CaseTile } from './CaseSelect';
import { Portrait } from './Portrait';

const stamps = {
  biscuits: {
    minutes: 'Quality control of the top shelf.',
    label: 'The Good Biscuits', meaning: 'Office favourites', from: NOOR,
    text: 'I keep these for visitors. You count.',
  },
  laugh: {
    minutes: 'Investigation into a recurring noise at Wilbur’s desk.',
    label: 'For a Laugh', meaning: 'Funny cases', from: WILBUR,
    text: 'I’ve been asked to stop reading these aloud. You haven’t.',
  },
  flask: {
    minutes: 'Assessment of the load-bearing capacity of the desk.',
    label: 'Bring a Flask', meaning: 'Extra paperwork', from: NOOR,
    text: 'The last time I lent one of these out, it came back in two boxes.',
  },
  headache: {
    minutes: 'A second opinion on the first six opinions.',
    label: 'Proper Headaches', meaning: 'Difficult cases', from: SELWYN,
    text: 'Quite straightforward once you’ve had a little walk. I got as far as the coast.',
  },
  record: {
    minutes: 'Confirmation that the documents still exist.',
    label: 'For the Record', meaning: 'Leave these till last', from: NOOR,
    text: 'We did apply to have these shredded. They’ve asked us to keep a copy.',
  },
} satisfies Record<ArchiveStamp, ColleagueNote & { label: string; meaning: string; minutes: string }>;
const stampIds = Object.keys(stamps) as ArchiveStamp[];

/** The five dies, in the same ink as the lettering on each impression. */
const dies: Record<ArchiveStamp | 'browse', string> = {
  browse: 'M3 19a5.5 5.5 0 1 0 11 0 5.5 5.5 0 1 0-11 0ZM18 19a5.5 5.5 0 1 0 11 0 5.5 5.5 0 1 0-11 0ZM14 18q2-2 4 0M3 18l3-11h3M29 18 26 7h-3',
  biscuits: 'M17 4a4 4 0 0 0 5 5 4 4 0 0 0 5 5A12 12 0 1 1 17 4ZM10 12h1m4 5h1m-6 4h1m9 1h1M22 3h1m4 4h1',
  laugh: 'M3 7q8 4 13 0t13 0l-2 12q-3 9-11 10Q7 28 5 19ZM8 15q3-5 6-1m4-1q3-5 6-1M11 20q6 1 11-3-4 12-11 3Z',
  flask: 'M10 4h12v6H10zM12 10v2l-3 3v13h14V15l-3-3v-2M9 17h14M9 24h14M23 17h4v6h-4',
  headache: 'M17 3 9 16h7l-3 13 11-17h-8zM4 6l4 4m16 12 4 4M4 23l4-2m16-14 4-2',
  record: 'M3 6h26v6H3zM5 12v15h22V12M11 16h10v5H11z',
};

const Stamp: React.FC<{ id?: ArchiveStamp }> = ({ id }) => (
  <span className="archive-stamp">
    <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.2"
      strokeLinecap="round" strokeLinejoin="round">
      <path d={dies[id ?? 'browse']} />
    </svg>
    {id ? stamps[id].label : 'Just browsing'}
  </span>
);

const lengths = {
  any: {
    label: 'Either', cases: 'All cases',
    text: 'I’ve lent you to the Archive. I put ‘good’ under ‘condition’. You can amend that.',
  },
  quick: {
    label: 'One day', cases: 'Quick cases',
    text: 'You’re due back at five. If you’re running late, ring me and I’ll renew you.',
  },
  full: {
    label: 'Five days', cases: 'Full cases',
    text: 'Due back on Friday. Please don’t put yourself through the returns slot.',
  },
};

export interface ArchiveFilter {
  length: keyof typeof lengths;
  unfinished: boolean;
  stamp?: ArchiveStamp;
}

export const allBoxes: ArchiveFilter = { length: 'any', unfinished: false };

export function matchesBox({ caseDef, done }: CaseTile, { length, unfinished, stamp }: ArchiveFilter) {
  if (unfinished && done) return false;
  if (length !== 'any' && Boolean(caseDef.isShort) !== (length === 'quick')) return false;
  return !stamp || Boolean(ARCHIVE_INDEX[caseDef.id]?.stamps.includes(stamp));
}

interface IndexProps {
  tiles: CaseTile[];
  count: number;
  filter: ArchiveFilter;
  onChange: (filter: ArchiveFilter) => void;
}

export const ArchiveIndex: React.FC<IndexProps> = ({ tiles, count, filter, onChange }) => {
  const { length, unfinished, stamp } = filter;
  const [showKey, setShowKey] = React.useState(false);
  const either = React.useRef<HTMLButtonElement>(null);
  const available = stampIds.filter(id => tiles.some(tile => ARCHIVE_INDEX[tile.caseDef.id]?.stamps.includes(id)));
  const note = !count
    ? { from: NOOR, text: 'I’ve checked twice. The second time was for the form.' }
    : stamp ? stamps[stamp] : { from: NOOR, text: lengths[length].text };
  const reasons = [undefined, ...available];
  const filtered = stamp || unfinished || length !== 'any';

  function tick(next: ArchiveFilter) {
    soundEngine.playPencil(1);
    onChange(next);
  }

  function reset() {
    soundEngine.playPageTurn();
    onChange(allBoxes);
    either.current?.focus({ preventScroll: true });
  }

  return (
    <div className="archive-index" role="group" aria-labelledby="archive-index-title">
      <div className="archive-index__card">
        <figure className="archive-index__memo paper-surface">
          <span className="oval"><Portrait look={note.from.look} /></span>
          <figcaption>
            <h3 id="archive-index-title">Noor’s unofficial index</h3>
            <blockquote>{note.text}</blockquote>
            <span className="signature">{note.from.name}</span>
          </figcaption>
        </figure>
        <div className="staff-loan paper-surface">
          <div className="staff-loan__stub" aria-hidden="true">Archive copy</div>
          <div className="staff-loan__sheet">
            <div className="staff-loan__heading"><strong>Staff loan slip</strong><span>Form 9–5</span></div>
            <h4 id="loan-question">How long can we borrow you?</h4>
            <div className="staff-loan__choices" role="group" aria-labelledby="loan-question">
              {(Object.keys(lengths) as (keyof typeof lengths)[]).map(id => (
                <button key={id} type="button" ref={id === 'any' ? either : undefined}
                  aria-label={`${lengths[id].label} — ${lengths[id].cases}`}
                  aria-pressed={length === id} onClick={() => tick({ ...filter, length: id })}>
                  <span className="loan-box" aria-hidden="true" />
                  {lengths[id].label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="box-request paper-surface">
          {available.length > 0 && (
            <>
              <div className="box-request__heading">
                <h4>Reason for access</h4>
                <i>Stamp one. I’ll word it for the minutes. — Noor</i>
              </div>
              <div className="box-request__stamps" role="group" aria-label="Office stamps">
                {reasons.map(id => (
                  <button key={id ?? 'browse'} type="button" aria-pressed={stamp === id}
                    aria-label={id ? `${stamps[id].label} — ${stamps[id].meaning}` : 'Just browsing — Any category'}
                    onClick={() => {
                      soundEngine.playArchiveStamp();
                      onChange({ ...filter, stamp: id });
                    }}>
                    <Stamp id={id} />
                  </button>
                ))}
              </div>
              <p className="box-request__minutes" aria-live="polite">
                <strong>For the minutes</strong>
                <i>{stamp ? stamps[stamp].minutes : 'Familiarisation with the premises.'}</i>
              </p>
            </>
          )}
          <div className="box-request__stub">
            <label>
              <input type="checkbox" checked={unfinished} onChange={() => tick({ ...filter, unfinished: !unfinished })} />
              <span className="loan-box" aria-hidden="true" />
              Unfinished only
            </label>
            <span role="status">
              {count ? `${count} of ${tiles.length} ${tiles.length === 1 ? 'box' : 'boxes'}` : 'No boxes match.'}
            </span>
            {filtered && <button type="button" className="quiet-text-btn" onClick={reset}>Show all boxes</button>}
            <button type="button" className="quiet-text-btn" aria-expanded={showKey}
              aria-controls="archive-stamp-key" onClick={() => {
                soundEngine.playCardSlide(!showKey);
                setShowKey(!showKey);
              }}>
              {showKey ? 'Fold away stamp key' : 'Stamp key'}
            </button>
          </div>
          {showKey && (
            <div id="archive-stamp-key" className="archive-index__key">
              <dl>
                {stampIds.map(id => (
                  <div key={id}>
                    <dt><Stamp id={id} /></dt>
                    <dd>{stamps[id].meaning}</dd>
                  </div>
                ))}
              </dl>
              {!available.length && <p>“The stamps have arrived. I’m still waiting for the ink.” — Noor</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const BoxMarks: React.FC<{ id: string }> = ({ id }) => {
  const entry = ARCHIVE_INDEX[id];
  const [turned, setTurned] = React.useState(false);
  if (!entry?.stamps.length && !entry?.note) return null;
  const { note, reply } = entry;
  const faces = note && (
    <>
      <span aria-hidden={turned}>{note} <span className="signature">— Noor</span></span>
      {reply && <span aria-hidden={!turned}>{reply.text} <span className="signature">— {reply.from}</span></span>}
    </>
  );
  return (
    <div className="deed-box__margin">
      {entry.stamps.length > 0 && (
        <span className="deed-box__marks">
          {entry.stamps.map(stamp => (
            <svg key={stamp} role="img" aria-label={stamps[stamp].label} className={`impression impression--${stamp}`}
              viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.3"
              strokeLinecap="round" strokeLinejoin="round">
              <title>{`${stamps[stamp].label} · ${stamps[stamp].meaning}`}</title>
              <circle cx="24" cy="24" r="21" />
              <path d={dies[stamp]} transform="translate(8,8)" />
            </svg>
          ))}
        </span>
      )}
      {note && (reply ? (
        <button type="button" className="deed-box__note" aria-pressed={turned}
          title={turned ? 'Turn back to Noor’s note' : `Turn over for ${reply.from}’s reply`}
          onClick={() => {
            soundEngine.playNoteFlip();
            setTurned(!turned);
          }}>
          {faces}
        </button>
      ) : <span className="deed-box__note">{faces}</span>)}
    </div>
  );
};
