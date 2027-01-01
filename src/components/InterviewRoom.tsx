import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { pressFor } from '../engine/inkPad';
import type { BoardPin, CaseDefinition, GameState } from '../engine/types';
import { deriveCaseVoiceProfiles, deriveVoiceProfile, soundEngine, type ScheduledCue } from '../engine/audio';
import { hasSeenObject, objectToShow } from '../engine/deskObject';
import { sipsLeft, TEA_SIPS } from '../engine/interview';
import { getDeparture } from '../engine/midweek';
import { flyContactMs, flyFrom, prefersReducedMotion } from '../engine/motion';
import { buildPinRegistry } from '../engine/pinRegistry';
import { findLine, goToSpot, type Places } from '../engine/places';
import { stationery } from '../engine/stationery';
import { getDayIndex, getTotalSlots } from '../engine/storage';
import { readable } from '../engine/workday';
import { Hologram } from './Hologram';
import { LineCard } from './LineCard';
import { Pinnable } from './Pinnable';
import { Portrait, Sitter } from './Portrait';
import { Tray, usePinStrips, type TrayPlace } from './Tray';
import { TypedText } from './TypedText';

/** Everybody takes this long to read a paper. Must match the reading face in Portrait.tsx. */
const READ_MS = 900;
/** The words count from render, but animationstart follows the 700ms room-hush delay. */
const HUSH_DELAY_MS = 700;
const HUSH_MS = 1500;

const slotCount = (n: number) => `${n} slot${n === 1 ? '' : 's'}`;

/** A glass of tea, drawn in ink like the table that it stands on */
const TeaGlass: React.FC<{ sips: number }> = ({ sips }) => (
  <svg className="tea" viewBox="0 0 58 64" role="img" aria-label={`Tea: ${sips} of ${TEA_SIPS} sips left`}>
    {sips > 0 && <path className="tea__steam" d="M20 14q-5-5 0-11M31 14q-5-5 0-11" />}
    <clipPath id="tea-glass">
      <path d="M12 20h29l-4 36a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4z" />
    </clipPath>
    <path className="tea__handle" d="M40 29h7a5.5 5.5 0 0 1 0 13h-8" />
    <path className="tea__handle tea__handle--light" d="M40 29h7a5.5 5.5 0 0 1 0 13h-8" />
    <g clipPath="url(#tea-glass)">
      <path className="tea__glass" d="M0 0h58v64H0z" />
      <g className="tea__level" style={{ transform: `translateY(${(TEA_SIPS - sips) * 7.4}px)` }}>
        <path d="M0 24h58v44H0z" fill="#8d95b3" />
        <path d="M0 25h58M0 28h58M0 31h58M0 34h58M0 37h58M0 40h58M0 43h58M0 46h58M0 49h58M0 52h58M0 55h58M0 58h58" />
      </g>
    </g>
    <path className="tea__rim" d="M12 20h29l-4 36a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4z" />
  </svg>
);

/** A napkin, flat at first. By the third fold it is a boat. */
const NAPKIN = [
  ['M4 40l30-9 34 6-30 11z', 'M12 40l30-8M20 42l30-8M29 44l29-8'],
  ['M8 45l26-18 32 14-28 7zM34 27l4 21', 'M16 43l22-13M24 45l24-11M33 46l22-7'],
  ['M10 46L36 14l28 30-26 5zM36 14l2 35', 'M17 44l18-21M24 46l13-14M42 45l-4-20M50 44L39 26M57 44L40 26'],
  [
    'M22 34L37 8l15 26zM2 28l20 6h30l20-6-14 20H17zM37 8v26',
    'M27 32l9-17M32 33l5-9M8 32l10 13M15 34l9 12M23 36l8 11M31 36l8 11M40 36l7 11M48 36l5 10',
  ],
];

/** Everybody folds it once for each paper that they are shown, honest or not, so it is no hint. */
const Napkin: React.FC<{ papers: number }> = ({ papers }) => {
  const folds = Math.min(papers, NAPKIN.length - 1);
  return (
    <svg className="napkin" data-folds={folds} viewBox="0 0 74 52" aria-hidden="true">
      <path d={NAPKIN[folds][0]} />
      <path className="napkin__shade" d={NAPKIN[folds][1]} />
    </svg>
  );
};

/** On a phone the whole page scrolls instead. */
const scrollsItself = (pages: Element) => ['auto', 'scroll'].includes(getComputedStyle(pages).overflowY);

interface InterviewRoomProps {
  caseDef: CaseDefinition;
  state: GameState;
  activePersonId: string | null;
  highlightPinId?: string | null;
  /** Where the player was in the record of this person */
  place?: Places['sources'][string];
  onSelectPerson: (personId: string) => void;
  onBookInterview: (personId: string) => void;
  onAskQuestion: (personId: string, questionId: string) => void;
  onPresentPin: (personId: string, pin: BoardPin) => void;
  onShowObject: (personId: string) => void;
  onTogglePin: (pinId: string) => void;
  /** The pages of the report that the last pin can go on, under the record */
  pinToPage?: React.ReactNode;
}

export const InterviewRoom: React.FC<InterviewRoomProps> = ({
  caseDef,
  state,
  activePersonId,
  highlightPinId,
  place,
  onSelectPerson,
  onBookInterview,
  onAskQuestion,
  onPresentPin,
  onShowObject,
  onTogglePin,
  pinToPage,
}) => {
  const { schedule } = caseDef;
  const slotsLeft = Math.max(0, getTotalSlots(schedule) - state.slotsSpent);
  const pinned = new Set(state.pins.map((p) => p.pinId));
  const pinStrips = usePinStrips(caseDef, state.pins);
  // A paper keeps its look on the table, also after the player unpins it.
  const paperOf = useMemo(() => {
    const registry = buildPinRegistry(caseDef);
    return (pinId = '') => stationery(caseDef, registry.get(pinId)?.sourceId);
  }, [caseDef]);

  const person = caseDef.people.find((p) => p.id === activePersonId) ?? caseDef.people[0];
  const caseVoices = useMemo(() => deriveCaseVoiceProfiles(caseDef.people), [caseDef.people]);
  const voiceProfile = useMemo(
    () =>
      caseVoices.get(person.id) ??
      deriveVoiceProfile(person.id, person.name, person.look, {
        role: person.role,
        bio: person.bio,
        organisation: person.organisation,
      }),
    [caseVoices, person.id, person.name, person.look, person.role, person.bio, person.organisation]
  );
  const firstName = person.name.replace(/^(Dr|Miss) /, '').split(/[ ,]/)[0];
  const isBooked = state.unlockedPersonIds.includes(person.id);
  const departure = getDeparture(caseDef, state, person.id);
  const transcript = state.transcripts[person.id] ?? [];
  const lastEntry = transcript.at(-1);
  const onTable = transcript.filter((e) => e.presentedPinId).at(-1);
  const sips = sipsLeft(schedule, state, person.id);

  // Only what is said while this screen is open types out.
  const [heardBefore, setHeardBefore] = useState(
    () =>
      new Set([
        ...state.unlockedPersonIds,
        ...Object.values(state.transcripts).flatMap((entries) => entries.map((e) => e.id)),
      ])
  );
  const isFresh = lastEntry ? !heardBefore.has(lastEntry.id) : !heardBefore.has(person.id);
  const mood = !isFresh ? undefined : lastEntry?.presentedPinId ? 'reading' : 'talking';

  const roomRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const recordPagesRef = useRef<HTMLDivElement>(null);
  const trayPlace = useRef<TrayPlace>({});
  const placeRef = useRef(place);
  placeRef.current = place;
  useLayoutEffect(() => {
    const pages = recordPagesRef.current;
    if (pages && scrollsItself(pages)) goToSpot(placeRef.current?.spot, pages, pages);
  }, [person.id]);
  // Wait a frame, so that the newly opened room has rendered.
  const jumpToRoom = () => {
    requestAnimationFrame(() => {
      titleRef.current?.focus({ preventScroll: true });
      const room = roomRef.current;
      if (!room) return;
      room.scrollIntoView({ block: 'start' });
      // Keep the room clear of the sticky header.
      const headerBottom = document.querySelector('.app-header')?.getBoundingClientRect().bottom ?? 0;
      const covered = Math.max(0, headerBottom) - room.getBoundingClientRect().top;
      if (covered > 0) window.scrollBy(0, -covered);
      // On a phone the record lies far below the photos.
      const pages = recordPagesRef.current;
      if (pages && !scrollsItself(pages)) findLine(pages, placeRef.current?.touched)?.scrollIntoView({ block: 'center' });
    });
  };

  // Scroll to and focus a cited interview pin when jumping from the Board.
  useEffect(() => {
    if (!highlightPinId) return;
    const frame = requestAnimationFrame(() => {
      const target = roomRef.current?.querySelector<HTMLElement>(
        `[data-pin-id="${CSS.escape(highlightPinId)}"]`
      );
      if (!target) {
        window.scrollTo({ top: 0 });
        return;
      }
      target.scrollIntoView({
        block: 'center',
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
      target.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [highlightPinId, person.id]);

  const lastEntryRef = useRef<HTMLDivElement>(null);
  // The record scrolls by itself on wide screens; on phones it lies below the papers.
  const showReply = (byPointer = false) => {
    requestAnimationFrame(() => {
      const pages = recordPagesRef.current;
      const entry = lastEntryRef.current;
      if (!entry) return;
      const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';
      if (pages && scrollsItself(pages)) {
        entry.scrollIntoView({ block: 'nearest', behavior });
        return;
      }
      // On narrow stacked layouts, keep keyboard focus in view; for pointer/touch taps, move focus with the scroll.
      if (!byPointer) return;
      entry.scrollIntoView({ block: 'nearest', behavior });
      entry.tabIndex = -1;
      entry.focus({ preventScroll: true });
    });
  };

  const tableRef = useRef<HTMLDivElement>(null);
  const flight = useRef<DOMRect>(undefined);
  const replyHandlesRef = useRef<ScheduledCue[]>([]);
  const cancelReplyAudio = () => {
    for (const h of replyHandlesRef.current) h.cancel();
    replyHandlesRef.current = [];
  };
  const present = (pinId: string, strip?: HTMLElement, byPointer = false) => {
    const pin = state.pins.find((p) => p.pinId === pinId);
    if (!pin || !isBooked || sips === 0 || state.submission) return;
    if (strip && !prefersReducedMotion()) {
      soundEngine.playStripTakeoff();
      flight.current = strip.getBoundingClientRect();
    } else {
      flight.current = undefined;
      soundEngine.playTablePaperLand();
    }
    onPresentPin(person.id, pin);
    showReply(byPointer);
  };
  useLayoutEffect(() => {
    const from = flight.current;
    flight.current = undefined;
    if (!from || !tableRef.current) return;
    const anim = flyFrom(tableRef.current, from);
    if (!anim) {
      soundEngine.playTablePaperLand();
      return;
    }
    const landing = soundEngine.scheduleOnAnimation(
      anim,
      flyContactMs(),
      () => soundEngine.playTablePaperLand(),
      'InterviewRoom:table-paper'
    );
    return () => {
      landing.cancel();
      anim.cancel();
    };
  }, [person.id, onTable?.id]);

  // Reply & voice sounds (synced to openingLine, question reply, READ_MS, or HUSH_MS; cancelled on switch/leave).
  const { id: replyId, response, presentedPinId, responsePinId } = lastEntry ?? {};
  useEffect(() => {
    if (!isBooked || !isFresh) return;
    const reduced = prefersReducedMotion();
    const speak = (text: string) =>
      soundEngine.playInterviewVoice({
        profile: voiceProfile,
        style: 'brushed-wood',
        text,
      });

    // Opening line when a meeting is first booked (TypedText delayMs = 400).
    if (response === undefined) {
      replyHandlesRef.current.push(
        soundEngine.schedule(reduced ? 0 : 400, () => speak(person.openingLine), {
          label: 'InterviewRoom:voice-opening',
        })
      );
      return cancelReplyAudio;
    }

    // Paper on table that brings out a new pinnable statement (room-hush -> HUSH_MS).
    if (presentedPinId && responsePinId) {
      if (reduced) {
        replyHandlesRef.current.push(
          soundEngine.schedule(0, () => {
            soundEngine.playNewStatement();
            speak(response);
          }, { label: 'InterviewRoom:statement' })
        );
      }
      return cancelReplyAudio;
    }

    // A question gets an immediate reply. A paper takes a moment to read.
    const reading = presentedPinId && !reduced;
    replyHandlesRef.current.push(
      soundEngine.schedule(reading ? READ_MS : 0, () => {
        soundEngine.playNoteTaking();
        speak(response);
      }, {
        label: 'InterviewRoom:note-taking',
      })
    );
    if (state.hasTea && reading) {
      replyHandlesRef.current.push(
        soundEngine.schedule(READ_MS, () => soundEngine.playTeaClink(), {
          label: 'InterviewRoom:tea-sip',
        })
      );
    }
    return cancelReplyAudio;
  }, [
    isBooked,
    isFresh,
    person.id,
    person.openingLine,
    voiceProfile,
    replyId,
    presentedPinId,
    responsePinId,
    response,
    state.hasTea,
  ]);

  // The papers leave with the last sip, and would take the player's place on the page with them.
  const sipsBefore = useRef({ id: person.id, sips });
  useEffect(() => {
    const before = sipsBefore.current;
    if (before.id === person.id && before.sips && sips === 0) titleRef.current?.focus({ preventScroll: true });
    sipsBefore.current = { id: person.id, sips };
  }, [person.id, sips]);

  // The room goes quiet for every statement that evidence brings out, whether or not it matters.
  const [hushedId, setHushedId] = useState<string>();
  const hush =
    isFresh && lastEntry?.presentedPinId && lastEntry.responsePinId && lastEntry.id !== hushedId
      ? lastEntry
      : undefined;

  const shown = new Set(transcript.map((e) => e.presentedPinId));
  const object = caseDef.deskObject?.replies && caseDef.deskObject;
  const hasSeen = hasSeenObject(caseDef, state, person.id);
  const isLastDay = getDayIndex(schedule, state.slotsSpent) === schedule.days.length - 1;

  const title = (
    <h3 id="active-interview-heading" ref={titleRef} tabIndex={-1}>
      {person.name}
    </h3>
  );

  return (
    <div>
      {hush && (
        <div
          key={hush.id}
          className="room-hush"
          aria-hidden="true"
          onAnimationStart={(e) => {
            if (e.animationName !== 'room-hush' || prefersReducedMotion()) return;
            cancelReplyAudio();
            replyHandlesRef.current.push(
              soundEngine.scheduleFromAnimationEvent(
                e,
                0,
                () => soundEngine.playNewStatement(),
                'InterviewRoom:room-hush'
              ),
              soundEngine.scheduleFromAnimationEvent(
                e,
                HUSH_MS - HUSH_DELAY_MS,
                () =>
                  soundEngine.playInterviewVoice({
                    profile: voiceProfile,
                    style: 'brushed-wood',
                    text: hush.response,
                  }),
                'InterviewRoom:voice-hush'
              )
            );
          }}
          onAnimationEnd={() => setHushedId(hush.id)}
        />
      )}
      <section aria-labelledby="people-roster-heading">
        <div className="section-header-row">
          <h2 id="people-roster-heading" className="section-title">
            Interviews
          </h2>
          <span className="quiet-meta-pill">{slotCount(slotsLeft)} left</span>
        </div>
        {caseDef.people.length > 1 && (
          <ul className="visitors">
            {caseDef.people.map((p) => {
              const leaves = getDeparture(caseDef, state, p.id);
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    className="visitor"
                    aria-pressed={p.id === person.id}
                    onClick={() => {
                      if (p.id !== person.id) {
                        // Returning to the record should not type or voice old replies again.
                        if (isBooked && isFresh) {
                          setHeardBefore(new Set([...heardBefore, person.id, ...transcript.map((e) => e.id)]));
                        }
                        soundEngine.playVisitorSelect();
                      }
                      onSelectPerson(p.id);
                      jumpToRoom();
                    }}
                  >
                    <span className="visitor__photo">
                      <Portrait look={p.look} />
                      <Hologram shape="round" word="VISITOR" />
                    </span>
                    <span className="visitor__word" aria-hidden="true">
                      VISITOR
                    </span>
                    <span className="visitor__name">{p.name}</span>
                    <span className="visitor__role">{p.role}</span>
                    <span className={`visitor__state ${leaves === 'leaving' ? 'visitor__state--leaving' : ''}`}>
                      {state.unlockedPersonIds.includes(p.id) ? (
                        <span className={`ink ${pressFor(p.id)}`}>Met</span>
                      ) : leaves === 'left' ? (
                        <span className={`ink ink--dull ${pressFor(p.id)}`}>Has left</span>
                      ) : (
                        <>
                          {leaves === 'leaving' && `Leaves ${readable(schedule.days[2])}, `}
                          <span className="visitor__cost">{slotCount(p.slotCost)}</span>
                        </>
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {!isBooked ? (
        <section
          // A print takes the colour of its text at once, so it must not start in a room that is on its way out.
          key="invite"
          ref={roomRef}
          aria-labelledby="active-interview-heading"
          className="invite paper-surface"
        >
          <div className="invite__photo">
            <Portrait look={person.look} />
          </div>
          <div className="invite__text">
            {title}
            <p className="invite__role">{person.role}</p>
            <p className="mono-timestamp">
              {person.organisation} · {person.location}
            </p>
            <p>{person.bio}</p>
            {departure === 'left' ? (
              <p>
                <strong>{person.name}</strong> has left for the week, and can no longer be interviewed.
              </p>
            ) : (
              <>
                <p>
                  In a meeting you can ask questions, and put the lines you have pinned on the table.
                  {departure === 'leaving' && (
                    <strong> Can be booked until the end of {readable(schedule.days[2])}.</strong>
                  )}
                </p>
                <button
                  type="button"
                  className="btn-mint"
                  disabled={slotsLeft < person.slotCost || Boolean(state.submission)}
                  onClick={() => {
                    onSelectPerson(person.id);
                    onBookInterview(person.id);
                    jumpToRoom();
                  }}
                >
                  {slotsLeft >= person.slotCost
                    ? `Book a meeting (${slotCount(person.slotCost)})`
                    : 'Not enough slots'}
                </button>
              </>
            )}
          </div>
        </section>
      ) : (
        <section
          key="meeting"
          ref={roomRef}
          aria-labelledby="active-interview-heading"
          className="meeting"
        >
          <div
            className="scene"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              present(e.dataTransfer.getData('text/plain'));
            }}
          >
            <div key={person.id} className="scene__person">
              <Sitter look={person.look} mood={mood} said={lastEntry?.id ?? person.id} />
            </div>
            <div className="scene__plate">
              {title}
              <p>{person.role}</p>
            </div>
            {sips !== undefined && <TeaGlass sips={sips} />}
            <Napkin papers={transcript.filter((entry) => entry.presentedPinId).length} />
            {onTable && (
              <div
                ref={tableRef}
                className={`scene__paper clipping ${paperOf(onTable.presentedPinId)}`}
                aria-hidden="true"
              >
                <span>{onTable.presentedPinExcerpt}</span>
              </div>
            )}
          </div>

          {!state.submission && (
            <div className="hand">
              <div className="ask paper-surface">
                <h4>Ask</h4>
                {person.questions.map((q) => {
                  const isAsked = state.askedQuestionIds.includes(q.id);
                  return (
                    <button
                      key={q.id}
                      type="button"
                      className="ask__question"
                      // Not `disabled`, which would drop the focus of the player who just asked.
                      aria-disabled={isAsked}
                      onClick={(e) => {
                        if (isAsked) return;
                        onAskQuestion(person.id, q.id);
                        showReply(e.detail > 0);
                      }}
                    >
                      {isAsked && <span className={`ink ask__done ${pressFor(q.id)}`}>Asked</span>}
                      <span>{q.prompt}</span>
                    </button>
                  );
                })}
                {object && (hasSeen || objectToShow(caseDef, state)) && (
                  <button
                    type="button"
                    className="ask__question"
                    aria-disabled={hasSeen}
                    onClick={(e) => {
                      if (hasSeen) return;
                      soundEngine.playDeskObjectPutDown(object.art, 'table');
                      onShowObject(person.id);
                      showReply(e.detail > 0);
                    }}
                  >
                    {hasSeen && <span className={`ink ask__done ${pressFor(object.id)}`}>Shown</span>}
                    <span>Put the {object.name} on the table.</span>
                  </button>
                )}
              </div>
              <div className="show">
                {sips === 0 ? (
                  <>
                    <h4>The tea is finished</h4>
                    <p>
                      {firstName} will look at no more papers {isLastDay ? 'in this case' : 'today'}.
                      {isLastDay ? '' : ' There will be a fresh cup tomorrow.'} Questions are still
                      welcome.
                    </p>
                  </>
                ) : state.pins.length === 0 ? (
                  <>
                    <h4>Put a paper on the table</h4>
                    <p>
                      Pin some lines in your files first. Then show them here, and see what{' '}
                      {firstName} says.
                    </p>
                  </>
                ) : (
                  <>
                    <Tray
                      title="Put a paper on the table"
                      place={trayPlace.current}
                      strips={pinStrips}
                      usedIn={(id) => shown.has(id) && 'Already shown'}
                      onChoose={(id, strip) => present(id, strip, !strip.matches(':focus-visible'))}
                    />
                    <p className="show__rule">
                      What you show can change what they say next.
                      {sips !== undefined &&
                        ` A paper that brings out nothing new costs a sip of tea: ${sips} left.`}
                    </p>
                  </>
                )}
              </div>
            </div>
          )}

          <div className="record paper-surface">
            <div ref={recordPagesRef} className="record__pages">
              <h4>Interview record</h4>
              <p className="record__about">
                {person.organisation}, {person.location}. {person.bio}
              </p>
              <p className="record__hint">Select a statement to pin it.</p>
              <p className="said said--opening">
                <strong>{firstName}</strong> “
                <TypedText
                  key={person.id}
                  text={person.openingLine}
                  typed={!heardBefore.has(person.id)}
                  delayMs={400}
                />
                ”
              </p>

              {/* A log reads out each reply. The key keeps it quiet when the person changes. */}
              <div key={person.id} role="log" aria-label={`Interview with ${person.name}`}>
                {transcript.map((entry, index) => {
                  // A later dodge is in other words than the pin, so only the first can be pinned.
                  const pinId =
                    transcript.findIndex((e) => e.responsePinId === entry.responsePinId) === index
                      ? entry.responsePinId
                      : undefined;
                  const words = (
                    <>
                      <strong>{firstName}</strong> “
                      <TypedText
                        text={entry.response}
                        typed={!heardBefore.has(entry.id)}
                        delayMs={!entry.presentedPinId ? 0 : entry.responsePinId ? HUSH_MS : READ_MS}
                      />
                      ”
                    </>
                  );
                  return (
                    <div
                      key={entry.id}
                      ref={entry === lastEntry ? lastEntryRef : undefined}
                      className="interview-entry"
                    >
                      <p className="record__you">
                        <strong>You</strong> {entry.speakerPrompt}
                      </p>
                      {entry.presentedPinExcerpt && (
                        <p className={`record__shown clipping ${paperOf(entry.presentedPinId)}`}>
                          {entry.presentedPinExcerpt}
                        </p>
                      )}
                      {pinId ? (
                        <Pinnable
                          pinId={pinId}
                          isPinned={pinned.has(pinId)}
                          isJumpTarget={highlightPinId === pinId}
                          onTogglePin={onTogglePin}
                          className="said"
                        >
                          {words}
                        </Pinnable>
                      ) : (
                        <div className="said said--plain">{words}</div>
                      )}
                    </div>
                  );
                })}
              </div>
              <LineCard key={`card-${person.id}`} pinId={highlightPinId ? undefined : place?.touched} page={recordPagesRef} />
            </div>
            {transcript.some((entry) => entry.responsePinId) && pinToPage}
          </div>
        </section>
      )}
    </div>
  );
};
