import React, { useEffect, useId, useRef, useState } from 'react';
import { FRIDAY_CASE, PLAYABLE_CASES } from '../activeCase';
import { soundEngine } from '../engine/audio';
import { NOOR, SELWYN, WILBUR } from '../engine/career';
import { loadCompletedCaseIds, stableHash } from '../engine/caseSelector';
import type { CaseSummary } from '../engine/caseSummary';
import { pressFor } from '../engine/inkPad';
import { prefersReducedMotion } from '../engine/motion';
import {
  filedReports, hasGap, lastReportPlace, LENT_AFTER, loadOwnStamp, readLetters, saveOwnStamp, SLIP_AFTER, stampedReports, swapsReports, TWICE,
  whatNoorLeft, withDots,
  type OwnStamp,
} from '../engine/ownStamp';
import { ColleagueStamp } from './ColleagueStamp';
import { LEAF } from './InkSeal';
import { useCardDialog } from './useCardDialog';

/** The name of the first impression, which gives it its slant and its wear. */
const FIRST = 'the first strike';

/** The player's own stamp. The gap is a piece out of the rubber, so it is always in the same place. */
const OwnMark: React.FC<{ letters: string; gap: boolean; name: string }> = ({ letters, gap, name }) => {
  const id = `own${useId().replace(/\W/g, '')}`;
  return (
    <svg
      className={`own-mark ${pressFor(name)}`}
      viewBox="0 0 160 104"
      role="img"
      aria-label={`Read by ${withDots(letters)} The ring ${gap ? 'has a gap at the upper right' : 'is whole'}.`}
      style={{ rotate: `${(stableHash(name) % 13) - 6}deg` }}
    >
      <mask id={id}>
        <path d="M0 0h160v104H0z" fill="#fff" />
        {gap && <path d="M121 3L132 8L117 25L108 36L111 24L115 17Z" />}
      </mask>
      <g mask={`url(#${id})`} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="80" cy="52" rx="75" ry="47" strokeWidth="3.6" />
        <ellipse cx="80" cy="52" rx="68" ry="40.500" strokeWidth="1.2" />
        <path d="M38 72h26M96 72h26" strokeWidth="1.4" />
        {['translate(79 86) rotate(-30) scale(.56)', 'translate(81 86) rotate(30) scale(.56)'].map((place) => (
          <path key={place} transform={place} d={`${LEAF}M0 3V-30`} strokeWidth="2.2" />
        ))}
        <text x="80" y="29" className="own-mark__words">READ BY</text>
        <text x="80" y="62" className="own-mark__letters">{withDots(letters)}</text>
      </g>
    </svg>
  );
};

/** On the page of the report, where the player signs for having read it. */
export const OwnMarkOnReport: React.FC<{ caseId: string }> = ({ caseId }) => {
  const [stamp] = useState(loadOwnStamp);
  if (!stamp || ![...PLAYABLE_CASES, FRIDAY_CASE].some((c) => c.id === caseId)) return null;
  return (
    <span className="report-mark">
      <OwnMark letters={stamp.letters} gap={hasGap(stampedReports(PLAYABLE_CASES, stamp).length + 1)} name={caseId} />
    </span>
  );
};

const BookPage: React.FC<{ stamp: OwnStamp; reports: readonly CaseSummary[] }> = ({ stamp, reports }) => {
  const note = (text: string) => (
    <tr>
      <td />
      <td colSpan={2} className="stamp-book__hand">{text}</td>
    </tr>
  );
  const place = lastReportPlace(PLAYABLE_CASES, FRIDAY_CASE, stamp);
  const lastReport = place !== undefined && (
    <>
      <tr>
        <td />
        <td>{FRIDAY_CASE.title}</td>
        <td><OwnMark letters={stamp.letters} gap={hasGap(place + 1)} name={FRIDAY_CASE.id} /></td>
      </tr>
      {note('No number. There is only one of these. N.H.')}
    </>
  );
  return (
    <table className="stamp-book">
      <thead>
        <tr>
          <th scope="col">No.</th>
          <th scope="col">Report</th>
          <th scope="col">Mark</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td />
          <td className="stamp-book__hand">To know it by. N.H.</td>
          <td><OwnMark letters={stamp.letters} gap={false} name={FIRST} /></td>
        </tr>
        {reports.map(({ id, title }, i) => (
          <React.Fragment key={id}>
            {i === place && lastReport}
            <tr>
              <td>{i + 1}</td>
              <td>{title}</td>
              <td><OwnMark letters={stamp.letters} gap={hasGap(i + 1)} name={id} /></td>
            </tr>
            {i + 1 === LENT_AFTER && note('Lent to W.R., for the radiator. It did not help the radiator. N.H.')}
            {i + 1 === TWICE && stamp.answered && note('Came back as two. Ours has the gap. N.H.')}
            {i + 1 === SLIP_AFTER && stamp.counted && note('S.M. asked to borrow this one as well, to save time. He may not. N.H.')}
          </React.Fragment>
        ))}
        {place === reports.length && lastReport}
      </tbody>
    </table>
  );
};

const UNWRAP_SOUND = {
  open: () => soundEngine.playStampUnwrap(),
  close: () => soundEngine.playCardSlide(false),
};
const ENVELOPE_SOUND = {
  open: () => soundEngine.playThickEnvelopeOpen(prefersReducedMotion()),
  close: () => soundEngine.playSheetClose(),
};
const SLIP_SOUND = {
  open: () => soundEngine.playSheetOpen('sheet'),
  close: () => soundEngine.playSheetClose(),
};
const BOOK_SOUND = {
  open: () => soundEngine.playBookOpen(),
  close: () => soundEngine.playBookClose(),
};

/**
 * `foot` says what still waits. The way out is the plain button for as long as something does.
 * `startsAtTitle` is for a card with nothing to answer, where the way out would take the focus and scroll to the end.
 */
const Card: React.FC<{
  title: string;
  onClose: () => void;
  foot?: string;
  startsAtTitle?: boolean;
  sound?: { open: () => void; close: () => void };
  children: React.ReactNode;
}> = ({ title, onClose, foot, startsAtTitle = false, sound, children }) => {
  const ref = useCardDialog(sound);
  const titleRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!startsAtTitle) return;
    ref.current?.scrollTo(0, 0);
    titleRef.current?.focus({ preventScroll: true });
  }, [ref, startsAtTitle]);
  return (
    <dialog
      ref={ref}
      className="aftermath-dialog paper-surface"
      aria-labelledby="own-stamp-title"
      onClose={onClose}
      onKeyDown={(e) => e.stopPropagation()}
    >
      <div className="aftermath-dialog__body">
        <h2 id="own-stamp-title" ref={titleRef} tabIndex={startsAtTitle ? -1 : undefined}>{title}</h2>
        {children}
      </div>
      <div className="aftermath-dialog__footer">
        <button type="button" className={foot ? 'btn-slate' : 'btn-mint'} onClick={() => ref.current?.close()}>
          Back to work
        </button>
        {foot && <span>{foot}</span>}
      </div>
    </dialog>
  );
};

const FirstStrike: React.FC<{ after: number; onClose: () => void }> = ({ after, onClose }) => {
  const [typed, setTyped] = useState('');
  const [struck, setStruck] = useState<string>();
  const [says, setSays] = useState('');
  const [isKept, setKept] = useState(false);
  const next = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => next.current?.focus(), [struck, isKept]);
  return (
    <Card
      title="A stamp of your own"
      onClose={onClose}
      sound={UNWRAP_SOUND}
      foot={isKept ? undefined : struck ? 'It is not in the book yet.' : 'It keeps until you have a minute.'}
    >
      <p className="tea-break__said">
        “This one is yours. It goes on what you have read, and on nothing else. There is room for two letters. Strike it
        once in the book, so that we know it when we see it.”
      </p>
      {struck ? (
        <div className="first-strike">
          <OwnMark letters={struck} gap={false} name={FIRST} />
          {!isKept && (
            <div className="first-strike__row">
              <button
                ref={next}
                type="button"
                className="btn-mint"
                onClick={() => {
                  soundEngine.playPenSignature('short');
                  saveOwnStamp({ letters: struck, after, ...(loadCompletedCaseIds().includes(FRIDAY_CASE.id) && { late: true }) });
                  setKept(true);
                  setSays('It is in the book. From now on it goes on every report that you file.');
                }}
              >
                Keep it
              </button>
              <button
                type="button"
                className="btn-slate"
                onClick={() => {
                  soundEngine.playControlTap();
                  setStruck(undefined);
                  setSays('');
                  requestAnimationFrame(() => field.current?.focus());
                }}
              >
                Change the letters
              </button>
            </div>
          )}
        </div>
      ) : (
        <form
          className="first-strike__row"
          onSubmit={(e) => {
            e.preventDefault();
            const read = readLetters(typed);
            if ('refusal' in read) return setSays(read.refusal);
            soundEngine.playOwnStampStrike();
            setStruck(read.letters);
            setSays('That will do. It does not have to be straight.');
          }}
        >
          <label htmlFor="own-letters">Your two letters</label>
          <input
            ref={field}
            id="own-letters"
            type="text"
            className="dd-input"
            maxLength={4}
            autoComplete="off"
            autoCapitalize="characters"
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
          />
          <button type="submit" className="btn-mint">Strike it</button>
        </form>
      )}
      <p role="status" className="tea-break__said">{says && `“${says}”`}</p>
    </Card>
  );
};

const TwoReports: React.FC<{ stamp: OwnStamp; reports: readonly CaseSummary[]; onClose: () => void }> = ({
  stamp, reports, onClose,
}) => {
  const report = reports[TWICE - 1];
  const [chosen, setChosen] = useState<number>();
  const answer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // The buttons have gone, and would take the focus with them.
    if (chosen !== undefined) answer.current?.focus();
  }, [chosen]);
  const pages = swapsReports(stamp) ? [3, 2] : [2, 3];
  return (
    <Card
      title="Two reports in one envelope"
      onClose={onClose}
      sound={ENVELOPE_SOUND}
      foot={chosen === undefined ? 'Noor will wait.' : undefined}
    >
      <p className="tea-break__said">
        “These came back together. Both of them say that they are your number {TWICE}, and they are not the same length.
        The client would like to know which one is ours. So would I.”
      </p>
      <div className="two-reports">
        {pages.map((length, i) => (
          <section key={length} aria-label={`The report on the ${i ? 'right' : 'left'}`}>
            <p className="mono-timestamp">Number {TWICE}</p>
            <h3>Our advice on {report.supplierName}</h3>
            <p>Page 1 of {length}</p>
            <OwnMark letters={stamp.letters} gap={length === 3} name={report.id} />
            {chosen === undefined ? (
              <button
                type="button"
                className="btn-slate"
                onClick={() => {
                  soundEngine.playPenSignature('short');
                  saveOwnStamp({ ...stamp, answered: true });
                  setChosen(length);
                }}
              >
                This one is ours
              </button>
            ) : (
              chosen === length && <p className="two-reports__chosen">Your answer</p>
            )}
          </section>
        ))}
      </div>
      {chosen !== undefined && (
        <div ref={answer} tabIndex={-1} className="two-reports__answer">
          <p className="tea-break__said">
            {chosen === 3
              ? '“Yes. I had filled in the form to get you a new stamp. I have torn up the form.”'
              : `“It is the better looking of the two. I have sent them the other one. Have a look at number ${TWICE} in the book.”`}
          </p>
          <p className="tea-break__said">
            “They have a new scanner, and it tidies up. It mends a line if there is a gap in it. It leaves out a page if
            there is hardly anything on it, and then it numbers the rest again. There was one line on your last page. It was
            your advice.”
          </p>
        </div>
      )}
      <details
        className="fold"
        onToggle={(e) => {
          if (e.currentTarget.open) soundEngine.playBookOpen();
          else soundEngine.playBookClose();
        }}
      >
        <summary>The stamp book</summary>
        <BookPage stamp={chosen === undefined ? stamp : { ...stamp, answered: true }} reports={reports} />
      </details>
    </Card>
  );
};

const COLLEAGUES = [NOOR, WILBUR, SELWYN];
const COUNTS = ['One', 'Two', 'Three'] as const;
const REPLIES: Record<(typeof COUNTS)[number], string> = {
  One: 'One. It is the right number, and I wish that it were not.',
  Two: 'I have asked Wilbur, and I have asked myself. Have a look at which way up they are.',
  Three: 'It does say three. Have a look at which way up they are.',
};

/** Three stamps, and one hand. The player has seen all of them before, on the papers of whoever they belong to. */
const Slip: React.FC<{ stamp: OwnStamp; onClose: () => void }> = ({ stamp, onClose }) => {
  const [count, setCount] = useState<(typeof COUNTS)[number]>();
  const answer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // The buttons have gone, and would take the focus with them.
    if (count) answer.current?.focus();
  }, [count]);
  return (
    <Card title="A slip with three stamps" onClose={onClose} sound={SLIP_SOUND} foot={count ? undefined : 'Noor will wait.'}>
      <p className="tea-break__said">
        “This has been round the office. It came back with every stamp on it, so I filed it. Then I took it out again.”
      </p>
      <section className="office-slip" aria-label="The slip">
        <h3>If the bell rings</h3>
        <p>We no longer meet at the front gate. We meet at the bus stop.</p>
        <p>Stamp this when you have read it, and pass it on.</p>
        <div className="office-slip__stamps">
          {COLLEAGUES.map((by) => (
            <ColleagueStamp key={by.name} by={by} hand={SELWYN} on={`slip ${by.name}`} isRead />
          ))}
        </div>
      </section>
      {count ? (
        <div ref={answer} tabIndex={-1} className="two-reports__answer">
          <p className="two-reports__chosen">Your answer: {count.toLowerCase()}</p>
          <p className="tea-break__said">“{REPLIES[count]}”</p>
          <p className="tea-break__said">
            “Selwyn stamped it for all of us, to save time. He says that he read it three times, so that it would be fair.
            Then the bell rang. Wilbur and I stood at the front gate. Selwyn stood at the bus stop, and a bus stopped.”
          </p>
          <p className="tea-break__said">“It is going round again. This time I am walking behind it.”</p>
        </div>
      ) : (
        <>
          <p id="slip-question" className="tea-break__said">“How many people have read it?”</p>
          <div className="first-strike__row" role="group" aria-labelledby="slip-question">
            {COUNTS.map((n) => (
              <button
                key={n}
                type="button"
                className="btn-slate"
                onClick={() => {
                  soundEngine.playPenSignature('short');
                  saveOwnStamp({ ...stamp, counted: true });
                  setCount(n);
                }}
              >
                {n}
              </button>
            ))}
          </div>
        </>
      )}
      <details
        className="fold"
        onToggle={(e) => {
          if (e.currentTarget.open) soundEngine.playSheetOpen('sheet');
          else soundEngine.playSheetClose();
        }}
      >
        <summary>The same stamps on other papers</summary>
        <div className="other-strikes">
          {COLLEAGUES.flatMap((by) =>
            ['the kettle', 'the post', 'the good chairs'].map((on) => <ColleagueStamp key={`${by.name} ${on}`} by={by} on={on} isRead />)
          )}
        </div>
      </details>
    </Card>
  );
};

const LEFT = {
  stamp: { says: 'It is small, and it is wrapped in a form.', button: 'Unwrap it' },
  envelope: { says: 'It is one envelope, and it is rather thick.', button: 'Open the envelope' },
  slip: { says: 'It is one sheet, and everybody has had it before you.', button: 'Read the slip' },
};

/** What Noor has left for the player: first the stamp, much later an envelope, and then a slip. */
export const NoorLeft: React.FC<{ cases: readonly CaseSummary[]; stamp?: OwnStamp; onChange: () => void }> = ({
  cases, stamp, onChange,
}) => {
  const waiting = whatNoorLeft(cases, stamp);
  // While a card is open, it stays what it was when it was opened.
  const [open, setOpen] = useState<typeof waiting>();
  const left = open ?? waiting;
  if (!left) return null;
  const close = () => {
    setOpen(undefined);
    onChange();
    // Whatever was opened is no longer there to take the focus back.
    requestAnimationFrame(() => {
      if (!document.getElementById('noor-left-title')) (document.getElementById('stamp-book-button') ?? document.getElementById('desk-pass'))?.focus({ preventScroll: true });
    });
  };
  return (
    <section className="intake-door noor-parcel paper-surface" aria-labelledby="noor-left-title">
      <div>
        <h2 id="noor-left-title" className="section-title">Noor has left you something</h2>
        <p>{LEFT[left].says}</p>
      </div>
      <button
        type="button"
        className="btn-slate"
        onClick={() => setOpen(left)}
      >
        {LEFT[left].button}
      </button>
      {open === 'stamp' && <FirstStrike after={filedReports(cases).length} onClose={close} />}
      {open === 'envelope' && stamp && <TwoReports stamp={stamp} reports={stampedReports(cases, stamp)} onClose={close} />}
      {open === 'slip' && stamp && <Slip stamp={stamp} onClose={close} />}
    </section>
  );
};

/** On the track record. It opens the book. */
export const StampButton: React.FC<{ cases: readonly CaseSummary[]; stamp: OwnStamp }> = ({ cases, stamp }) => {
  const [isOpen, setOpen] = useState(false);
  const reports = stampedReports(cases, stamp);
  return (
    <>
      <button type="button" id="stamp-book-button" className="quiet-text-btn" onClick={() => setOpen(true)}>
        Your stamp book
      </button>
      {isOpen && (
        <Card title="Stamps" onClose={() => setOpen(false)} sound={BOOK_SOUND} startsAtTitle>
          <p className="stamp-book__hand">Not to be lent. N.H.</p>
          <BookPage stamp={stamp} reports={reports} />
        </Card>
      )}
    </>
  );
};
