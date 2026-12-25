import React, { useRef, useState } from 'react';
import type { BoardPin, CaseDefinition, CasePerson, GameState } from '../engine/types';
import { getDeparture } from '../engine/midweek';
import { prefersReducedMotion } from '../engine/motion';
import { pinLabel } from '../engine/pinRegistry';
import { getTotalSlots } from '../engine/storage';
import { PersonPortraitSvg } from './Artwork';
import { Pinnable } from './Pinnable';
import { PixelMintLeaf } from './PixelMintIcons';
import { TypedText } from './TypedText';

/** The line starts as the room comes back. Must match room-hush in theme.css. */
const HUSH_MS = 700;

const dayName = (day: string) => day.charAt(0) + day.slice(1).toLowerCase();

interface InterviewRoomProps {
  caseDef: CaseDefinition;
  state: GameState;
  activePersonId: string | null;
  onSelectPerson: (personId: string) => void;
  onBookInterview: (personId: string) => void;
  onAskQuestion: (personId: string, questionId: string) => void;
  onPresentPin: (personId: string, pin: BoardPin) => void;
  onTogglePin: (pinId: string) => void;
}

export const InterviewRoom: React.FC<InterviewRoomProps> = ({
  caseDef,
  state,
  activePersonId,
  onSelectPerson,
  onBookInterview,
  onAskQuestion,
  onPresentPin,
  onTogglePin,
}) => {
  const totalSlots = getTotalSlots(caseDef.schedule);
  const remainingSlots = Math.max(0, totalSlots - state.slotsSpent);
  const unlockedPeople = new Set(state.unlockedPersonIds);
  const askedSet = new Set(state.askedQuestionIds);
  const pinnedSet = new Set(state.pins.map((p) => p.pinId));

  const selectedPerson: CasePerson | undefined =
    caseDef.people.find((p) => p.id === activePersonId) ?? caseDef.people[0];

  // Only what is said while this screen is open types out.
  const [heardBefore] = useState(
    () =>
      new Set([
        ...state.unlockedPersonIds,
        ...Object.values(state.transcripts).flatMap((entries) => entries.map((e) => e.id)),
      ])
  );

  const [selectedPinToPresent, setSelectedPinToPresent] = useState<string>('');

  const roomRef = useRef<HTMLElement>(null);
  const roomTitleRef = useRef<HTMLHeadingElement>(null);
  // The room sits below the whole roster. Wait a frame so the newly opened room has rendered.
  const jumpToRoom = () => {
    requestAnimationFrame(() => {
      roomTitleRef.current?.focus({ preventScroll: true });
      const room = roomRef.current;
      if (!room) return;
      room.scrollIntoView({ block: 'start' });
      // Keep the room clear of the sticky header.
      const headerBottom = document.querySelector('.app-header')?.getBoundingClientRect().bottom ?? 0;
      const covered = Math.max(0, headerBottom) - room.getBoundingClientRect().top;
      if (covered > 0) window.scrollBy(0, -covered);
    });
  };

  const lastEntryRef = useRef<HTMLDivElement>(null);
  // On a phone the reply lands below the questions, out of sight.
  const showReply = () => {
    requestAnimationFrame(() => {
      lastEntryRef.current?.scrollIntoView({
        block: 'nearest',
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
    });
  };

  const isPersonUnlocked = selectedPerson ? unlockedPeople.has(selectedPerson.id) : false;
  const selectedHasLeft =
    selectedPerson && getDeparture(caseDef, state, selectedPerson.id) === 'left';
  const personTranscript = selectedPerson ? state.transcripts[selectedPerson.id] ?? [] : [];

  // The room goes quiet for every statement that evidence brings out, whether or not it matters.
  const [hushedId, setHushedId] = useState<string>();
  const lastEntry = personTranscript.at(-1);
  const hush =
    lastEntry?.presentedPinId &&
    lastEntry.responsePinId &&
    !heardBefore.has(lastEntry.id) &&
    lastEntry.id !== hushedId
      ? lastEntry
      : undefined;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {hush && (
        <div
          key={hush.id}
          className="room-hush"
          aria-hidden="true"
          onAnimationEnd={() => setHushedId(hush.id)}
        />
      )}
      <section aria-labelledby="people-roster-heading">
        <div className="section-header-row">
          <div>
            <h2 id="people-roster-heading" className="section-title">
              Interviews
            </h2>
            <p className="section-subtitle">
              Select a stakeholder to view their profile. Booking a session costs working slots.
            </p>
          </div>
          <span className="quiet-meta-pill">
            {remainingSlots} slot{remainingSlots === 1 ? '' : 's'} remaining
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
            gap: '18px',
          }}
        >
          {caseDef.people.map((person) => {
            const unlocked = unlockedPeople.has(person.id);
            const departure = getDeparture(caseDef, state, person.id);
            const isSelected = selectedPerson?.id === person.id;
            const invertedAvatar = !isSelected || person.tileAccent === 'ultraviolet';

            return (
              <div
                key={person.id}
                className={
                  isSelected
                    ? `color-tile color-tile--${person.tileAccent}`
                    : 'color-tile color-tile--roster-calm'
                }
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '16px',
                  cursor: 'pointer',
                }}
                onClick={() => {
                  onSelectPerson(person.id);
                  if (unlocked) jumpToRoom();
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: '12px',
                      marginBottom: '12px',
                    }}
                  >
                    <PersonPortraitSvg
                      variant={person.portraitVariant}
                      inverted={invertedAvatar}
                    />
                    <span
                      className={
                        unlocked ? 'pill-tag pill-tag--white' : 'pill-tag pill-tag--mint'
                      }
                    >
                      {unlocked
                        ? 'INTERVIEW OPEN'
                        : `${person.slotCost} SLOT${person.slotCost === 1 ? '' : 'S'}`}
                    </span>
                  </div>

                  <div className="mono-timestamp">
                    {person.organisation} · {person.location}
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '1.45rem',
                      fontWeight: 700,
                      lineHeight: 1.08,
                      margin: '4px 0',
                    }}
                  >
                    {person.name}
                  </h3>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem', marginBottom: '8px' }}>
                    {person.role}
                  </div>
                  <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.42 }}>{person.bio}</p>
                  {departure && (
                    <p style={{ margin: '10px 0 0', fontSize: '0.88rem', fontWeight: 700 }}>
                      {departure === 'leaving'
                        ? `Can be booked until the end of ${dayName(caseDef.schedule.days[2])}.`
                        : 'Has left for the week.'}
                    </p>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {unlocked ? (
                    <button
                      type="button"
                      className="btn-slate"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectPerson(person.id);
                        jumpToRoom();
                      }}
                    >
                      {isSelected ? 'ACTIVE ROOM ↓' : 'OPEN TRANSCRIPT'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn-slate"
                      disabled={
                        departure === 'left' ||
                        remainingSlots < person.slotCost ||
                        Boolean(state.submission)
                      }
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectPerson(person.id);
                        onBookInterview(person.id);
                        jumpToRoom();
                      }}
                    >
                      {departure === 'left'
                        ? 'NOT AVAILABLE'
                        : remainingSlots >= person.slotCost
                          ? `BOOK INTERVIEW (-${person.slotCost} SLOT${person.slotCost === 1 ? '' : 'S'})`
                          : 'INSUFFICIENT SLOTS'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Active Interview Session Panel */}
      {selectedPerson && (
        <section
          ref={roomRef}
          aria-labelledby="active-interview-heading"
          className="liquid-glass"
          style={{
            borderRadius: 'var(--radius-feature)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              padding: '18px 24px',
              borderBottom: '1px solid var(--border-quiet)',
              backgroundColor: 'var(--bg-canvas)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '12px',
              flexWrap: 'wrap',
            }}
          >
            {isPersonUnlocked && (
              <div key={selectedPerson.id} className="interview-portrait">
                <div className={hush && 'portrait-shift'}>
                  <PersonPortraitSvg variant={selectedPerson.portraitVariant} />
                </div>
              </div>
            )}
            <div style={{ flex: '1 1 220px' }}>
              <div className="mono-kicker" style={{ color: 'var(--accent-mint)' }}>
                INTERVIEW SESSION · {selectedPerson.organisation}
              </div>
              <h3
                id="active-interview-heading"
                ref={roomTitleRef}
                tabIndex={-1}
                style={{ margin: '4px 0 0', fontSize: '1.4rem' }}
              >
                {selectedPerson.name} — {selectedPerson.role}
              </h3>
            </div>

            {!isPersonUnlocked && !selectedHasLeft && (
              <button
                type="button"
                className="btn-mint"
                disabled={remainingSlots < selectedPerson.slotCost || Boolean(state.submission)}
                onClick={() => {
                  onBookInterview(selectedPerson.id);
                  // This button is gone once the session is booked.
                  roomTitleRef.current?.focus({ preventScroll: true });
                }}
              >
                {remainingSlots >= selectedPerson.slotCost
                  ? 'BOOK INTERVIEW'
                  : 'INSUFFICIENT SLOTS'}
              </button>
            )}
          </div>

          {!isPersonUnlocked ? (
            <div style={{ padding: '36px 24px', color: 'var(--text-secondary)' }}>
              {selectedHasLeft ? (
                <>
                  <strong>{selectedPerson.name}</strong> has left for the week and can no longer be
                  interviewed.
                </>
              ) : (
                <>
                  Book an interview session ({selectedPerson.slotCost} slot
                  {selectedPerson.slotCost === 1 ? '' : 's'}) with{' '}
                  <strong>{selectedPerson.name}</strong> to ask questions or put pinned evidence in
                  front of them.
                </>
              )}
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              }}
            >
              {/* Controls: Questions + Put Pin in Front */}
              <div
                style={{
                  padding: '24px',
                  borderRight: '1px solid var(--border-quiet)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '24px',
                }}
              >
                <div>
                  <div
                    className="mono-kicker"
                    style={{ color: 'var(--accent-mint)', marginBottom: '12px' }}
                  >
                    PREPARED LINES OF QUESTIONING
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {selectedPerson.questions.map((q) => {
                      const alreadyAsked = askedSet.has(q.id);
                      return (
                        <button
                          key={q.id}
                          type="button"
                          className="btn-slate"
                          disabled={Boolean(state.submission)}
                          // Not `disabled`, which would drop the focus of the player who just asked.
                          aria-disabled={alreadyAsked}
                          onClick={() => {
                            if (alreadyAsked) return;
                            onAskQuestion(selectedPerson.id, q.id);
                            showReply();
                          }}
                          style={{
                            justifyContent: 'flex-start',
                            textAlign: 'left',
                            textTransform: 'none',
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.92rem',
                            letterSpacing: '0',
                            fontWeight: 500,
                            padding: '12px 16px',
                          }}
                        >
                          <span>
                            {alreadyAsked ? '✓ ' : '→ '}
                            {q.prompt}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div
                  style={{
                    paddingTop: '18px',
                    borderTop: '1px solid var(--border-quiet)',
                  }}
                >
                  <div
                    className="mono-kicker"
                    style={{ color: 'var(--accent-amber)', marginBottom: '8px' }}
                  >
                    PUT PINNED EVIDENCE IN FRONT OF {selectedPerson.name.split(' ')[0].toUpperCase()}
                  </div>
                  <p
                    style={{
                      margin: '0 0 10px',
                      fontSize: '0.88rem',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    What you show someone can change what they say next. They will not answer the
                    same evidence twice.
                  </p>
                  {state.pins.length === 0 ? (
                    <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                      Pin items from documents onto your Evidence Board first, then bring them here
                      to test how {selectedPerson.name} reacts.
                    </p>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <select
                        aria-label="Choose a pinned item to present"
                        className="dd-select"
                        value={selectedPinToPresent}
                        onChange={(e) => setSelectedPinToPresent(e.target.value)}
                      >
                        <option value="">Select a pin from your board...</option>
                        {state.pins.map((p) => (
                          <option key={p.pinId} value={p.pinId}>
                            {pinLabel(p)} — {p.text.slice(0, 58)}...
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        className="btn-outline-mint"
                        disabled={!selectedPinToPresent || Boolean(state.submission)}
                        onClick={() => {
                          const found = state.pins.find((p) => p.pinId === selectedPinToPresent);
                          if (found) {
                            onPresentPin(selectedPerson.id, found);
                            showReply();
                          }
                        }}
                      >
                        SHOW PINNED EVIDENCE →
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Warm Paper Transcript Reading Sheet */}
              <div
                className="paper-surface"
                style={{
                  padding: '24px 28px',
                  maxHeight: '600px',
                  overflowY: 'auto',
                }}
              >
                <div
                  className="mono-kicker"
                  style={{
                    color: 'var(--sheet-ink-secondary)',
                    borderBottom: '2px solid var(--sheet-ink)',
                    paddingBottom: '10px',
                    marginBottom: '16px',
                  }}
                >
                  <PixelMintLeaf size={12} /> VERBATIM INTERVIEW RECORD · SELECT ANY STATEMENT TO PIN IT
                </div>

                <div
                  style={{
                    padding: '12px 14px',
                    backgroundColor: 'var(--sheet-paper-alt)',
                    borderLeft: '3px solid var(--sheet-ink)',
                    marginBottom: '16px',
                    fontFamily: 'var(--font-serif)',
                  }}
                >
                  <strong>{selectedPerson.name}:</strong> “
                  <TypedText
                    key={selectedPerson.id}
                    text={selectedPerson.openingLine}
                    typed={!heardBefore.has(selectedPerson.id)}
                  />
                  ”
                </div>

                {/* A log reads out each reply. The key keeps it quiet when the person changes. */}
                <div
                  key={selectedPerson.id}
                  role="log"
                  aria-label={`Interview with ${selectedPerson.name}`}
                  style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
                >
                  {personTranscript.map((entry) => (
                    <div
                      key={entry.id}
                      ref={entry === lastEntry ? lastEntryRef : undefined}
                      className="interview-entry"
                      style={{
                        borderBottom: '1px solid var(--sheet-rule)',
                        paddingBottom: '14px',
                      }}
                    >
                      <div
                        style={{
                          fontSize: '0.86rem',
                          color: 'var(--sheet-ink-secondary)',
                          marginBottom: '6px',
                          fontWeight: 600,
                        }}
                      >
                        ANALYST: {entry.speakerPrompt}
                        {entry.presentedPinExcerpt && (
                          <div
                            style={{
                              marginTop: '4px',
                              padding: '6px 10px',
                              backgroundColor: 'var(--sheet-paper-alt)',
                              border: '1px solid var(--sheet-rule)',
                              fontWeight: 400,
                              fontSize: '0.8rem',
                            }}
                          >
                            Shown pin: {entry.presentedPinExcerpt}
                          </div>
                        )}
                      </div>

                      {entry.responsePinId ? (
                        <Pinnable
                          pinId={entry.responsePinId}
                          isPinned={pinnedSet.has(entry.responsePinId)}
                          onTogglePin={onTogglePin}
                          className="doc-serif-prose"
                        >
                          <strong>{selectedPerson.name}:</strong> “
                          <TypedText
                            text={entry.response}
                            typed={!heardBefore.has(entry.id)}
                            delayMs={entry.id === hush?.id ? HUSH_MS : 0}
                          />
                          ”
                        </Pinnable>
                      ) : (
                        <div className="doc-serif-prose" style={{ padding: '4px 2px' }}>
                          <strong>{selectedPerson.name}:</strong> “
                          <TypedText text={entry.response} typed={!heardBefore.has(entry.id)} />”
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
