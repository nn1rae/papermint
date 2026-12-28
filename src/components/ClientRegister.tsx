import { useRef, useState } from 'react';
import { deliverOutstandingMail, markAftermathRead, readInbox, type InboxEmail } from '../engine/aftermath';
import { soundEngine } from '../engine/audio';
import { caseNumber } from '../engine/caseSelector';
import type { CaseSummary } from '../engine/caseSummary';
import { AftermathEmail, EmailDialog } from './AftermathEmail';
import { reviewStatus } from './Remediation';

const views = {
  'All letters': () => true,
  'Unread': (mail: InboxEmail) => !mail.read,
  'Awaiting judgement': ({ news }: InboxEmail) => !!news.review && !news.review.progress?.filed,
  'Drafts': ({ news }: InboxEmail) => !!news.review?.progress && !news.review.progress.filed,
  'Asked for more work': ({ news: { review } }: InboxEmail) =>
    !review?.actions && !!review?.progress?.filed && review.progress.decision === 'more',
  'Replies': ({ news }: InboxEmail) => !!news.review?.progress?.filed,
  'Follow-ups': ({ news }: InboxEmail) => !!news.later,
};

interface Props {
  cases: readonly CaseSummary[];
  inbox: InboxEmail[];
  setInbox: (mail: InboxEmail[]) => void;
  drawerId?: string;
}

export function ClientRegister({ cases, inbox, setInbox, drawerId }: Props) {
  const [query, setQuery] = useState('');
  const [view, setView] = useState<keyof typeof views>('All letters');
  const [reading, setReading] = useState<InboxEmail>();
  const filter = useRef<HTMLSelectElement>(null);
  const rows = inbox.map(mail => {
    const c = mail.caseDef;
    const number = String(caseNumber(cases, c) + 1).padStart(2, '0');
    const folder = `${c.isShort ? 'Quick' : 'Case'} ${number} · ${c.title}`;
    const index = [folder, c.managerName, c.clientOrganisation, c.supplierName, mail.news.subject, mail.news.later?.subject ?? ''].join(' ').toLowerCase();
    return { mail, folder, index };
  });
  const words = query.toLowerCase().trim().split(/\s+/);
  const matches = rows.filter(row => words.every(word => row.index.includes(word)));
  const visible = matches.filter(({ mail }) => views[view](mail));

  return (
    <section aria-labelledby="inbox-heading" className="client-register">
      <h2 id="inbox-heading" className="section-title">Emails from past clients</h2>
      <p className="section-subtitle">
        Risk register · {inbox.filter(views.Unread).length} unread · {inbox.filter(views['Awaiting judgement']).length} awaiting judgement
        {drawerId && <> · <a href={drawerId}>Skip to cases</a></>}
      </p>
      <div className="client-register__tools">
        <input type="search" aria-label="Search past clients" placeholder="Case, client or supplier"
          value={query} onChange={event => setQuery(event.target.value)} />
        <select ref={filter} aria-label="Filter risk register" value={view}
          onChange={event => setView(event.target.value as keyof typeof views)}>
          {Object.entries(views).map(([name, match]) => (
            <option key={name} value={name}>{name} ({matches.filter(({ mail }) => match(mail)).length})</option>
          ))}
        </select>
      </div>
      <p role="status" className={visible.length ? 'visually-hidden' : 'section-subtitle'}>
        {visible.length ? countLetters(visible.length) : 'No letters match. Try another search or filter.'}
      </p>
      {visible.length > 0 && (
        <ul className="inbox-list paper-surface kind--email">
          {visible.map(({ mail, folder }) => {
            const { caseDef, news, read } = mail;
            return (
              <li key={caseDef.id}>
                <button type="button" onClick={() => {
                  markAftermathRead(caseDef.id);
                  setReading(readInbox(cases).find(item => item.caseDef.id === caseDef.id));
                }}>
                  <span className={read ? 'inbox-list__state' : 'inbox-list__state inbox-list__state--new'}>
                    {read ? 'Opened' : 'Unread'}
                  </span>
                  <strong>
                    <span className="inbox-list__folder">{folder}</span>
                    {news.later ? news.later.subject : news.subject}
                    {news.review && (
                      <span className="inbox-list__review">
                        {reviewStatus(news.review.progress, news.review.actions)}
                        {news.later && ' · Later update'}
                      </span>
                    )}
                  </strong>
                  <span>{caseDef.managerName}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {reading && (
        <EmailDialog labelledBy="aftermath-subject" note="A copy is kept with its debrief."
          onClose={() => {
            soundEngine.playSheetClose();
            deliverOutstandingMail(cases);
            const updated = readInbox(cases);
            // The opener can disappear from Unread or Drafts while the letter is open.
            if (!updated.some(mail => mail.caseDef.id === reading.caseDef.id && views[view](mail))) {
              filter.current?.focus();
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

function countLetters(n: number) {
  return n === 1 ? '1 letter' : `${n} letters`;
}
