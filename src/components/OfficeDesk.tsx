import React, { useEffect, useRef } from 'react';
import type { InboxEmail } from '../engine/aftermath';
import { formatPounds, type readCareer } from '../engine/career';
import type { CaseSummary } from '../engine/caseSummary';
import { deskInHand } from '../engine/loose';
import { CASES_A_DAY, WEEK } from '../engine/week';
import { lettersOnTop } from './ClientRegister';
import { Envelope } from './Envelope';
import { Pencil, STUB } from './Pencil';

/** What the player can pick up from the desk. The intake tray is a room of its own. */
export type DeskThing = 'folders' | 'post' | 'pass' | 'week' | 'archive';

interface OfficeDeskProps {
  cases: readonly CaseSummary[];
  career: ReturnType<typeof readCareer>;
  inbox: readonly InboxEmail[];
  /** Finished cases, with and without the archive */
  filed: number;
  finishedMain: number;
  fridayDone: boolean;
  /** Missing while there is no archive to stand in front of. */
  archive?: 'open' | 'locked';
  intakeBest: number;
  shiftInProgress: boolean;
  inHand: DeskThing | null;
  onPickUp: (thing: DeskThing) => void;
  onOpenIntake: () => void;
  /** A case is open, and lies on top of the other papers. */
  covered: boolean;
  /** The case that lies in front of the player */
  children: React.ReactNode;
}

/** The case list as a desk. Only what still needs doing is out, and what the player picks up is gone from it. */
export const OfficeDesk: React.FC<OfficeDeskProps> = ({
  cases,
  career,
  inbox,
  filed,
  finishedMain,
  fridayDone,
  archive,
  intakeBest,
  shiftInProgress,
  inHand,
  onPickUp,
  onOpenIntake,
  covered,
  children,
}) => {
  const desk = useRef<HTMLElement>(null);
  useEffect(() => deskInHand(desk.current!), []);
  const post = lettersOnTop(inbox);
  const sealed = post.filter((mail) => !mail.read).length;
  const today = career.mainLeft === 0 ? WEEK.length : Math.floor(finishedMain / CASES_A_DAY);
  const pickUp = (thing: DeskThing) => ({
    type: 'button' as const,
    id: `desk-${thing}`,
    'aria-expanded': inHand === thing,
    onClick: () => onPickUp(thing),
  });
  const postState = sealed ? `${sealed} sealed` : post.length ? `${post.length} awaiting judgement` : 'All answered';

  return (
    <section
      ref={desk}
      className={`office-desk${covered ? ' office-desk--covered' : ''}${inHand === 'folders' ? ' office-desk--shaded' : ''}`}
      aria-label="Your desk"
    >
      <div className="office-desk__case">{children}</div>

      <div className="office-desk__side">
        {inbox.length > 0 ? (
          <button {...pickUp('post')} data-loose="post" className="desk-pile" aria-label={`The post: ${postState.toLowerCase()}`}>
            {post.slice(1, 5).map((mail) => (
              <span key={mail.caseDef.id} className="post-envelope desk-pile__under" />
            ))}
            {post.length > 0 ? <Envelope cases={cases} mail={post[0]} state={postState} /> : <NoPost />}
          </button>
        ) : (
          <div className="desk-pile"><NoPost /></div>
        )}
        {filed > 0 && (
          <div className="desk-pass-spot">
            <button
              {...pickUp('pass')}
              data-loose="pass"
              className="desk-pass paper-surface"
              aria-label={`Your staff pass: ${career.title}, ${formatPounds(career.salary)}. ${filed} filed`}
            >
              <span className="desk-pass__slot" />
              <strong>{career.title}</strong>
              <span>{formatPounds(career.salary)}</span>
              <span className="desk-pass__filed">{filed} filed</span>
            </button>
            {/* It lies on the pass, so a click on it is for the pass. */}
            <span
              className="desk-pencil"
              data-loose="pencil"
              data-sharpened={fridayDone ? STUB : career.sharpened}
              onClick={() => onPickUp('pass')}
            >
              <Pencil sharpened={fridayDone ? STUB : career.sharpened} blunt={career.blunt} />
            </span>
          </div>
        )}
      </div>

      {finishedMain > 0 && (
        <button
          {...pickUp('week')}
          data-loose="week"
          className="desk-week"
          aria-label={`Your week: ${fridayDone ? 'over' : `today is ${[...WEEK, 'Friday'][today]}`}`}
        >
          {[...WEEK, 'Friday'].map((name, day) => {
            const isFriday = day === WEEK.length;
            const done = Math.min(CASES_A_DAY, Math.max(0, finishedMain - day * CASES_A_DAY));
            const isOver = isFriday ? fridayDone : done === CASES_A_DAY;
            return (
              <span key={name} className={day === today && !fridayDone ? 'desk-week__today' : undefined}>
                <strong className={isOver ? 'planner__done' : undefined}>{name.slice(0, 3)}</strong>
                {isFriday ? (
                  <small>{fridayDone ? 'It is read' : career.mainLeft === 0 ? 'Noor would like a word' : 'Nothing booked'}</small>
                ) : (
                  <span className="desk-week__marks">
                    {Array.from({ length: CASES_A_DAY }, (_, i) => <i key={i} className={i < done ? 'is-done' : undefined} />)}
                  </span>
                )}
              </span>
            );
          })}
        </button>
      )}

      <button type="button" data-loose="intake" className="desk-intake paper-surface" onClick={onOpenIntake}>
        <strong>The intake tray</strong>
        <span>{shiftInProgress ? 'Unfinished shift' : intakeBest > 0 ? `Your best: ${intakeBest}` : 'A pile of forms that never ends'}</span>
        <span className="visually-hidden">{shiftInProgress ? '. Open the tray' : '. Start a shift'}</span>
      </button>

      {archive && (
        <button {...pickUp('archive')} data-loose="screwed" className="desk-plate">
          <strong>Company Archive</strong>
          <span>
            {archive === 'open' ? 'Open' : `Locked. ${career.mainLeft} more case${career.mainLeft === 1 ? '' : 's'}`}
          </span>
        </button>
      )}
    </section>
  );
};

const NoPost = () => (
  <span className="desk-pile__empty">
    This tray is for post. It is not a shelf.
    <span className="signature">Noor</span>
  </span>
);
