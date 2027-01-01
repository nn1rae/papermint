import React, { useEffect, useRef, useState } from 'react';
import { NOOR, WILBUR } from '../engine/career';
import { pressFor } from '../engine/inkPad';
import { soundEngine, type ScheduledCue } from '../engine/audio';
import {
  explainMistake,
  formatDay,
  intakeForm,
  type IntakeShift,
  loadIntakeBest,
  loadIntakeShift,
  MAX_MISTAKES,
  ruleSentence,
  rulesAfter,
  saveIntakeBest,
  saveIntakeShift,
} from '../engine/intake';
import {
  EMAIL_DROP_CONTACT_MS,
  INTAKE_PUNCH_CONTACT_MS,
  INTAKE_STAMP_CONTACT_MS,
  prefersReducedMotion,
} from '../engine/motion';
import { Autograph, Crest } from './Artwork';
import { Hologram } from './Hologram';
import { MintLogo } from './MintIcons';
import { ColleagueStamp } from './ColleagueStamp';
import { RubberStamp } from './RubberStamp';
import { emitMintBurst } from './ReactiveWorldLayer';
import { HiddenButton } from './Secrets';

/** The stamp lands, then the form slides away. Must match intake-gone in theme.css. */
const NEXT_FILE_MS = 720;
const INTAKE_GONE_DELAY_MS = 430;

function startShift(best: number, saved: IntakeShift | null = null) {
  const { seed, bestBefore, score, mistakes, wrongChoice } = saved ?? {
    seed: Math.floor(Math.random() * 0x100000000),
    bestBefore: best,
    score: 0,
    mistakes: 0,
  };
  const done = score + mistakes - (wrongChoice === undefined ? 0 : 1);
  const { today, file } = intakeForm(seed, done);
  return {
    seed,
    bestBefore,
    today,
    done,
    score,
    mistakes,
    file,
    answer: wrongChoice === undefined ? null : { choice: wrongChoice, mistake: explainMistake(file, wrongChoice) },
    over: false,
  };
}

interface IntakeTrayProps {
  onShowSettings: () => void;
  onLeave: () => void;
}

/** An endless pile of one-page forms. A new rule arrives every few files. */
export const IntakeTray: React.FC<IntakeTrayProps> = ({ onShowSettings, onLeave }) => {
  const [best, setBest] = useState(loadIntakeBest);
  const [pending, setPending] = useState(loadIntakeShift);
  const [shift, setShift] = useState(() => startShift(best, pending));
  const [saveFailed, setSaveFailed] = useState(false);
  const oldPunches = useRef(shift.mistakes);
  const supplierRef = useRef<HTMLHeadingElement>(null);
  const focusedFile = useRef(pending ? null : shift.file);
  const pendingRef = useRef<ScheduledCue[]>([]);
  const cancelPending = () => {
    for (const h of pendingRef.current) h.cancel();
    pendingRef.current = [];
  };
  const { seed, bestBefore, today, done, score, mistakes, file, answer, over } = shift;
  const rules = rulesAfter(done);
  const newRule = done > 0 && rules.length > rulesAfter(done - 1).length ? rules.at(-1) : undefined;

  // Braces, because scrollTo returns a promise in new browsers and React would call it to clean up.
  useEffect(() => {
    window.scrollTo(0, 0);
    return cancelPending;
  }, []);

  const nextFile = () => {
    cancelPending();
    if (mistakes === MAX_MISTAKES) {
      setShift({ ...shift, over: true });
      return;
    }
    if (answer?.mistake) {
      setSaveFailed(!saveIntakeShift({ seed, bestBefore, score, mistakes }));
    }
    setShift({ ...shift, done: done + 1, ...intakeForm(seed, done + 1), answer: null });
    if (prefersReducedMotion() && rulesAfter(done + 1).length > rules.length) {
      soundEngine.playIntakeRule();
    }
  };

  // The heading, not a button: a second Enter must not answer a file that nobody has read.
  useEffect(() => {
    if (pending || focusedFile.current === file) return;
    focusedFile.current = file;
    if (!answer) supplierRef.current?.focus({ preventScroll: true });
  }, [file, pending, answer]);

  const answeredRight = Boolean(answer && !answer.mistake);
  useEffect(() => {
    if (!answeredRight) return;
    const timer = window.setTimeout(nextFile, NEXT_FILE_MS);
    return () => window.clearTimeout(timer);
    // One timer for each right answer. `nextFile` changes on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answeredRight, done]);

  const choose = (choice: string | null, target: HTMLElement) => {
    if (answer) return;
    const mistake = explainMistake(file, choice);
    // A correct decision counts even if the player leaves before the stamp lands.
    const progress = {
      seed,
      bestBefore,
      score: score + (mistake ? 0 : 1),
      mistakes: mistakes + (mistake ? 1 : 0),
    };
    setShift({ ...shift, ...progress, answer: { choice, mistake } });
    const saved = mistake ? { ...progress, wrongChoice: choice } : progress;
    setSaveFailed(!saveIntakeShift(progress.mistakes === MAX_MISTAKES ? null : saved));
    if (mistake) {
      if (prefersReducedMotion()) soundEngine.playIntakePunch();
      return;
    }
    if (prefersReducedMotion()) soundEngine.playIntakeStamp();
    const { left, top, width } = target.getBoundingClientRect();
    emitMintBurst(left + width / 2, top, 'spark');
    if (score + 1 > best) {
      setBest(score + 1);
      saveIntakeBest(score + 1);
    }
  };

  const startAgain = () => {
    cancelPending();
    soundEngine.playSheetOpen('stack');
    setSaveFailed(!saveIntakeShift(null));
    oldPunches.current = 0;
    setPending(null);
    setShift(startShift(best));
    window.scrollTo(0, 0);
  };

  return (
    <main
      className="home intake"
      aria-labelledby="intake-title"
      onKeyDown={(e) => {
        // A held Enter would press each button that takes the focus next.
        if (e.key === 'Enter' && e.repeat) e.preventDefault();
      }}
    >
      <header className="home__head home__head--small">
        <div className="home__sign">
          <MintLogo size={34} />
          <span className="home__name">PaperMint</span>
        </div>
        <div className="home__actions">
          <button type="button" className="btn-slate" onClick={onLeave}>
            All cases
          </button>
          <button type="button" className="btn-slate" onClick={onShowSettings}>
            Settings
          </button>
        </div>
      </header>

      <div className="intake__top">
        <h1 id="intake-title" className="section-title">
          The intake tray
        </h1>
        {!over && (
          <div className="intake__ticket paper-surface">
            <p id="intake-score">
              Sorted <strong>{score}</strong>, best {best}. Mistakes: {mistakes} of {MAX_MISTAKES}.
            </p>
            {/* A mistake punches a hole in the ticket. */}
            <span className="intake__marks" aria-hidden="true">
              {Array.from({ length: MAX_MISTAKES }, (_, i) => (
                <i
                  key={i}
                  className={i < mistakes ? 'intake__punched' : undefined}
                  style={i < oldPunches.current ? { animation: 'none' } : undefined}
                  onAnimationStart={(e) => {
                    if (e.animationName !== 'intake-punch' || prefersReducedMotion()) return;
                    pendingRef.current.push(
                      soundEngine.scheduleFromAnimationEvent(
                        e,
                        INTAKE_PUNCH_CONTACT_MS,
                        () => soundEngine.playIntakePunch(),
                        'IntakeTray:intake-punch'
                      )
                    );
                  }}
                />
              ))}
            </span>
          </div>
        )}
      </div>

      {saveFailed && <p role="alert">This browser couldn’t save your shift. Keep the tray open to finish it.</p>}
      {pending ? (
        <section className="intake__end paper-surface" aria-labelledby="intake-resume">
          <h2 id="intake-resume">Unfinished shift</h2>
          <p>File {done + 1} is still on the tray. Starting fresh clears this shift and keeps your best score.</p>
          <div className="intake__actions">
            <button
              type="button"
              className="btn-mint"
              autoFocus
              aria-describedby="intake-score"
              onClick={() => {
                soundEngine.playSheetOpen('sheet');
                setPending(null);
              }}
            >
              Resume shift
            </button>
            <button type="button" className="btn-slate" onClick={startAgain}>
              Start fresh
            </button>
          </div>
        </section>
      ) : over ? (
        <section className="intake__end paper-surface" role="status">
          <ColleagueStamp by={WILBUR} on={`shift ${score} ${file.supplier}`} />
          <h2>Shift over</h2>
          <p className="display-hero">{score}</p>
          <p>
            file{score === 1 ? '' : 's'} sorted correctly.{' '}
            {score > bestBefore
              ? bestBefore > 0
                ? `That is a new best. The old one was ${bestBefore}.`
                : 'That is your first best score.'
              : score === bestBefore
                ? 'That equals your best.'
                : `Your best is ${bestBefore}.`}
          </p>
          <button type="button" className="btn-mint" autoFocus onClick={startAgain}>
            Start another shift
          </button>
        </section>
      ) : (
        <>
          <div className="intake__desk">
            <section className="intake__rules paper-surface" aria-labelledby="intake-rules-title">
              <ColleagueStamp by={NOOR} on="house rules" />
              <h2 id="intake-rules-title">House rules</h2>
              <ol>
                {rules.map((rule) => (
                  <li
                    key={rule.id}
                    className={rule === newRule ? 'intake__rule--new' : undefined}
                    onAnimationStart={
                      rule === newRule
                        ? (e) => {
                            if (e.animationName !== 'email-drop' || prefersReducedMotion()) return;
                            pendingRef.current.push(
                              soundEngine.scheduleFromAnimationEvent(
                                e,
                                EMAIL_DROP_CONTACT_MS,
                                () => soundEngine.playIntakeRule(),
                                'IntakeTray:intake-rule'
                              )
                            );
                          }
                        : undefined
                    }
                  >
                    {rule === newRule && <strong>New rule: </strong>}
                    {rule.law && (
                      <>
                        <span className="intake__law">
                          <span className="visually-hidden">The law: </span>
                          {rule.law}
                        </span>{' '}
                        <span className="visually-hidden">Ours: </span>
                      </>
                    )}
                    {rule.text}
                  </li>
                ))}
              </ol>
              <p className="intake__key">
                <span className="intake__law">Printed: UK data protection law, in short.</span>
                <span>
                  <strong>Typed: ours.</strong> It binds a supplier once it is in the contract.
                </span>
              </p>
              <p>
                If a line breaks a rule, select that line. If nothing does, pass the file. A file never
                has more than one bad line. {MAX_MISTAKES} mistakes end the shift.
              </p>
              <span className="visually-hidden" role="status">
                {newRule && `New rule. ${ruleSentence(newRule)}`}
              </span>
            </section>

            <article className="intake__form">
              <div className="intake__pile">
                <div
                  key={done}
                  className={`intake__paper${answeredRight ? ' intake__paper--gone' : ''}${
                    answer?.choice ? ' intake__paper--back' : ''
                  }`}
                >
                  <Crest />
                  <h2 ref={supplierRef} tabIndex={-1}>
                    {file.supplier}
                  </h2>
                  <p className="intake__service">{file.service}</p>
                  <p className="ink">Today is {formatDay(today)}</p>
                  <ul>
                    {file.lines.map((line) => {
                      const mark =
                        answer &&
                        (line.ruleId === file.brokenRuleId
                          ? 'broken'
                          : line.ruleId === answer.choice
                            ? 'fine'
                            : undefined);
                      return (
                        <li key={line.ruleId}>
                          <button
                            type="button"
                            className={mark ? `intake__line--${mark}` : undefined}
                            aria-disabled={Boolean(answer)}
                            onClick={(e) => choose(line.ruleId, e.currentTarget)}
                          >
                            <span>{line.label}</span>
                            <strong>{line.value}</strong>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                  {/* Good or bad, every form wears the same sticker. */}
                  <Hologram shape="seal" word="CERTIFIED" />
                  <Autograph />
                  {answeredRight && (
                    <>
                      <span className={`ink intake__stamp ${pressFor(`${file.supplier} ${done}`)}`} aria-hidden="true">
                        {answer?.choice ? 'Sent back' : 'Passed'}
                      </span>
                      <RubberStamp
                        className="intake__tool"
                        onAnimationStart={(e) => {
                          if (e.animationName !== 'intake-tool' || prefersReducedMotion()) return;
                          pendingRef.current.push(
                            soundEngine.scheduleFromAnimationEvent(
                              e,
                              INTAKE_STAMP_CONTACT_MS,
                              () => soundEngine.playIntakeStamp(),
                              'IntakeTray:intake-stamp'
                            ),
                            soundEngine.scheduleFromAnimationEvent(
                              e,
                              INTAKE_STAMP_CONTACT_MS + 20,
                              () => soundEngine.playIntakeClick(),
                              'IntakeTray:intake-click'
                            ),
                            soundEngine.scheduleFromAnimationEvent(
                              e,
                              INTAKE_GONE_DELAY_MS,
                              () => soundEngine.playIntakeSlideAway(),
                              'IntakeTray:intake-gone'
                            )
                          );
                        }}
                      />
                    </>
                  )}
                  <HiddenButton
                    secret="doodle"
                    label="A folded corner"
                    className="intake__corner"
                  />
                </div>
              </div>
              <button
                type="button"
                className="btn-mint"
                aria-disabled={Boolean(answer)}
                onClick={(e) => choose(null, e.currentTarget)}
              >
                <RubberStamp className="intake__tool" />
                Pass this file
              </button>
              {answer?.mistake && (
                <div className="intake__mistake" role="alert">
                  <p>{answer.mistake}</p>
                  <button type="button" className="btn-mint" autoFocus onClick={nextFile}>
                    {mistakes === MAX_MISTAKES ? 'End the shift' : 'Next file'}
                  </button>
                </div>
              )}
            </article>
          </div>
        </>
      )}
    </main>
  );
};
