import React, { useEffect, useId, useRef, useState } from 'react';
import { PLAYABLE_CASES } from '../activeCase';
import { soundEngine } from '../engine/audio';
import { stableHash } from '../engine/caseSelector';
import type { CaseSummary } from '../engine/caseSummary';
import { pressFor } from '../engine/inkPad';
import { prefersReducedMotion } from '../engine/motion';
import {
  filedReports, hasGap, LENT_AFTER, loadOwnStamp, readLetters, saveOwnStamp, stampedReports, swapsReports, TWICE, withDots,
  type OwnStamp,
} from '../engine/ownStamp';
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
  if (!stamp || !PLAYABLE_CASES.some((c) => c.id === caseId)) return null;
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
            <tr>
              <td>{i + 1}</td>
              <td>{title}</td>
              <td><OwnMark letters={stamp.letters} gap={hasGap(i + 1)} name={id} /></td>
            </tr>
            {i + 1 === LENT_AFTER && note('Lent to W.R., for the radiator. It did not help the radiator. N.H.')}
            {i + 1 === TWICE && stamp.answered && note('Came back as two. Ours has the gap. N.H.')}
          </React.Fragment>
        ))}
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
const BOOK_SOUND = {
  open: () => soundEngine.playBookOpen(),
  close: () => soundEngine.playBookClose(),
};

/** `foot` says what still waits. The way out is the plain button for as long as something does. */
const Card: React.FC<{
  title: string;
  onClose: () => void;
  foot?: string;
  sound?: { open: () => void; close: () => void };
  children: React.ReactNode;
}> = ({ title, onClose, foot, sound, children }) => {
  const ref = useCardDialog(sound);
  return (
    <dialog
      ref={ref}
      className="aftermath-dialog paper-surface"
      aria-labelledby="own-stamp-title"
      onClose={onClose}
      onKeyDown={(e) => e.stopPropagation()}
    >
      <div className="aftermath-dialog__body">
        <h2 id="own-stamp-title">{title}</h2>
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
                  saveOwnStamp({ letters: struck, after });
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

/** What Noor has left for the player: first the stamp, and much later an envelope. */
export const NoorLeft: React.FC<{ cases: readonly CaseSummary[]; stamp?: OwnStamp; onChange: () => void }> = ({
  cases, stamp, onChange,
}) => {
  const [isOpen, setOpen] = useState(false);
  const reports = stamp ? stampedReports(cases, stamp) : [];
  // While a card is open, it stays what it was when it was opened.
  const [held, setHeld] = useState(stamp);
  const waits = stamp ? !stamp.answered && reports.length >= TWICE : filedReports(cases).length > 0;
  if (!waits && !isOpen) return null;
  const close = () => {
    setOpen(false);
    onChange();
    // Whatever was opened is no longer there to take the focus back.
    requestAnimationFrame(() => {
      if (!document.getElementById('noor-left-title')) document.getElementById('stamp-book-button')?.focus({ preventScroll: true });
    });
  };
  return (
    <section className="intake-door paper-surface" aria-labelledby="noor-left-title">
      <div>
        <h2 id="noor-left-title" className="section-title">Noor has left you something</h2>
        <p>{stamp ? 'It is one envelope, and it is rather thick.' : 'It is small, and it is wrapped in a form.'}</p>
      </div>
      <button
        type="button"
        className="btn-slate"
        onClick={() => {
          setHeld(stamp);
          setOpen(true);
        }}
      >
        {stamp ? 'Open the envelope' : 'Unwrap it'}
      </button>
      {isOpen &&
        (held ? (
          <TwoReports stamp={held} reports={reports} onClose={close} />
        ) : (
          <FirstStrike after={filedReports(cases).length} onClose={close} />
        ))}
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
        <Card title="Stamps" onClose={() => setOpen(false)} sound={BOOK_SOUND}>
          <p className="stamp-book__hand">Not to be lent. N.H.</p>
          <BookPage stamp={stamp} reports={reports} />
        </Card>
      )}
    </>
  );
};
