import { useRef, useState } from 'react';
import { deliverOutstandingMail, markAftermathRead, readInbox, type InboxEmail } from '../engine/aftermath';
import { soundEngine } from '../engine/audio';
import { caseNumber } from '../engine/caseSelector';
import type { CaseSummary } from '../engine/caseSummary';
import { AftermathEmail, EmailDialog } from './AftermathEmail';
import { Envelope } from './Envelope';
import { reviewStatus } from './Remediation';

const isWaiting = ({ news: { review } }: InboxEmail) => Boolean(review && !review.progress?.filed);

/** The cards that stand between the letters in the book. One with nothing behind it is not there. */
const dividers = {
  'A to Z': () => true,
  'Sealed': (mail: InboxEmail) => !mail.read,
  'Awaiting judgement': isWaiting,
  'Drafts': (mail: InboxEmail) => isWaiting(mail) && Boolean(mail.news.review?.progress),
  'Asked for more work': ({ news: { review } }: InboxEmail) =>
    !review?.actions && !!review?.progress?.filed && review.progress.decision === 'more',
  'Replies': ({ news }: InboxEmail) => !!news.review?.progress?.filed,
  'Follow-ups': ({ news }: InboxEmail) => !!news.later,
};
type Divider = keyof typeof dividers;

/** What still needs the player, with the sealed letters on top. The rest has gone into the letter book. */
export const lettersOnTop = (inbox: readonly InboxEmail[]) => [
  ...inbox.filter((mail) => !mail.read),
  ...inbox.filter((mail) => mail.read && isWaiting(mail)),
];

/** The tray holds this many side by side. */
const IN_TRAY = 3;
const count = (n: number) => `${n} letter${n === 1 ? '' : 's'}`;
const filedUnder = ({ caseDef }: InboxEmail) => caseDef.clientOrganisation.replace(/^The /, '');

interface Props {
  cases: readonly CaseSummary[];
  inbox: InboxEmail[];
  setInbox: (mail: InboxEmail[]) => void;
}

export function ClientRegister({ cases, inbox, setInbox }: Props) {
  const [bookOpen, setBookOpen] = useState(() => lettersOnTop(inbox).length === 0);
  const [divider, setDivider] = useState<Divider>('A to Z');
  const [reading, setReading] = useState<InboxEmail>();
  const heading = useRef<HTMLHeadingElement>(null);
  const top = lettersOnTop(inbox);
  const tray = top.slice(0, IN_TRAY);
  const sealed = inbox.filter(dividers.Sealed).length;
  const waiting = inbox.filter(isWaiting).length;
  // The last draft can be filed while its divider is open.
  const shown = inbox.some(dividers[divider]) ? divider : 'A to Z';
  const letters = inbox.filter(dividers[shown]).sort((a, b) => filedUnder(a).localeCompare(filedUnder(b), 'en-GB'));

  const read = ({ caseDef }: InboxEmail) => {
    markAftermathRead(caseDef.id);
    setReading(readInbox(cases).find((mail) => mail.caseDef.id === caseDef.id));
  };

  return (
    <section aria-labelledby="inbox-heading" className="client-register">
      <h2 id="inbox-heading" ref={heading} tabIndex={-1} className="section-title">The post</h2>
      <p className="section-subtitle">
        {sealed} sealed · {waiting} awaiting judgement ·{' '}
        <button
          type="button"
          className="client-register__open"
          aria-expanded={bookOpen}
          onClick={() => {
            if (bookOpen) soundEngine.playSheetClose();
            else soundEngine.playPageTurn();
            setBookOpen(!bookOpen);
          }}
        >
          {bookOpen ? 'Close the letter book' : `Open the letter book (${inbox.length})`}
        </button>
      </p>
      {!bookOpen && (tray.length > 0 ? (
        <ul className="post-tray">
          {tray.map((mail) => (
            <li key={mail.caseDef.id}>
              <button type="button" onClick={() => read(mail)}>
                <Envelope
                  cases={cases}
                  mail={mail}
                  state={mail.read ? reviewStatus(mail.news.review?.progress, mail.news.review?.actions) : 'Sealed'}
                />
              </button>
            </li>
          ))}
        </ul>
      ) : <p className="post-tray post-tray--empty">Nothing here needs you. The letters are in the book.</p>)}
      {bookOpen && (
        <div className="letter-book">
          <div className="letter-book__dividers" role="group" aria-label="Dividers in the letter book">
            {(Object.keys(dividers) as Divider[]).map((name) => {
              const n = inbox.filter(dividers[name]).length;
              return n > 0 && (
                <button
                  key={name}
                  type="button"
                  aria-pressed={shown === name}
                  onClick={() => {
                    soundEngine.playPageTurn();
                    setDivider(name);
                  }}
                >
                  {name}<span className="visually-hidden">, {count(n)}</span>
                </button>
              );
            })}
          </div>
          <ul className="inbox-list paper-surface">
            {letters.map((mail) => {
              const { caseDef, news } = mail;
              return (
                <li key={caseDef.id}>
                  <button type="button" onClick={() => read(mail)}>
                    <span className="inbox-list__client">
                      <strong>{caseDef.clientOrganisation}</strong>
                      {caseDef.managerName}
                    </span>
                    <span>
                      <span className="inbox-list__folder">
                        {caseDef.isShort ? 'Quick' : 'Case'} {String(caseNumber(cases, caseDef) + 1).padStart(2, '0')} · {caseDef.title}
                      </span>
                      <strong>{news.later ? news.later.subject : news.subject}</strong>
                    </span>
                    <span className="inbox-list__state">
                      <span>{mail.read ? 'Opened' : 'Sealed'}</span>
                      {news.review && (
                        <span>
                          {reviewStatus(news.review.progress, news.review.actions)}
                          {news.later && ' · Later update'}
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
      {reading && (
        <EmailDialog labelledBy="aftermath-subject" note="A copy is kept with its debrief."
          onClose={() => {
            soundEngine.playSheetClose();
            deliverOutstandingMail(cases);
            const updated = readInbox(cases);
            const isThere = (list: InboxEmail[]) => list.some((mail) => mail.caseDef.id === reading.caseDef.id);
            // The letter can leave the tray, or the part of the book that is open, while it is read.
            if (!isThere(bookOpen ? updated.filter(dividers[shown]) : lettersOnTop(updated).slice(0, IN_TRAY))) {
              heading.current?.focus({ preventScroll: true });
            }
            setReading(undefined);
            setInbox(updated);
          }}>
          <AftermathEmail
            caseDef={reading.caseDef}
            verdict={reading.verdict}
            news={reading.news}
            showComparison
          />
        </EmailDialog>
      )}
    </section>
  );
}
