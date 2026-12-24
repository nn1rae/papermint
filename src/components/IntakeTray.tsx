import React, { useEffect, useRef, useState } from 'react';
import { soundEngine } from '../engine/audio';
import {
  explainMistake,
  formatDay,
  loadIntakeBest,
  makeFile,
  MAX_MISTAKES,
  pickToday,
  rulesAfter,
  saveIntakeBest,
} from '../engine/intake';
import { emitFloatingChip, emitMintBurst } from './ReactiveWorldLayer';
import { HiddenButton } from './Secrets';

const NEXT_FILE_MS = 650;

function startShift() {
  const today = pickToday();
  return {
    today,
    done: 0,
    score: 0,
    mistakes: 0,
    file: makeFile(0, today),
    /** What the player chose for this file, once they have. */
    answer: null as null | { choice: string | null; mistake: string | null },
    over: false,
  };
}

interface IntakeTrayProps {
  onShowSettings: () => void;
  onLeave: () => void;
}

/** An endless pile of one-page forms. A new rule arrives every few files. */
export const IntakeTray: React.FC<IntakeTrayProps> = ({ onShowSettings, onLeave }) => {
  const [shift, setShift] = useState(startShift);
  const [best, setBest] = useState(loadIntakeBest);
  const [bestBefore, setBestBefore] = useState(best);
  const passRef = useRef<HTMLButtonElement>(null);
  const { today, done, score, mistakes, file, answer, over } = shift;
  const rules = rulesAfter(done);
  const newRule = done > 0 && rules.length > rulesAfter(done - 1).length ? rules.at(-1) : undefined;

  // Braces, because scrollTo returns a promise in new browsers and React would call it to clean up.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const nextFile = () => {
    setShift((prev) => {
      const nextDone = prev.done + 1;
      if (prev.mistakes === MAX_MISTAKES) return { ...prev, done: nextDone, over: true };
      return { ...prev, done: nextDone, file: makeFile(nextDone, prev.today), answer: null };
    });
    if (mistakes < MAX_MISTAKES && rulesAfter(done + 1).length > rules.length) {
      soundEngine.playSheetOpen();
    }
    passRef.current?.focus({ preventScroll: true });
  };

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
    setShift((prev) => ({
      ...prev,
      answer: { choice, mistake },
      score: prev.score + (mistake ? 0 : 1),
      mistakes: prev.mistakes + (mistake ? 1 : 0),
    }));
    if (mistake) {
      soundEngine.playSealReport();
      return;
    }
    soundEngine.playScoreEscalationTick(score % 15);
    const { left, top, width } = target.getBoundingClientRect();
    emitMintBurst(left + width / 2, top, 'spark');
    emitFloatingChip(left + width / 2, top - 10, choice ? 'GOOD CATCH' : 'FILED', 'mint');
    if (score + 1 > best) {
      setBest(score + 1);
      saveIntakeBest(score + 1);
    }
  };

  const startAgain = () => {
    soundEngine.playSheetOpen();
    setBestBefore(best);
    setShift(startShift());
    window.scrollTo(0, 0);
  };

  return (
    <main className="opening-curtain intake" aria-labelledby="intake-title">
      <header className="opening-topbar">
        <h1 id="intake-title" className="section-title">
          The Intake Tray
        </h1>
        <div className="opening-topbar__actions">
          <button type="button" className="btn-slate" onClick={onShowSettings}>
            SETTINGS
          </button>
          <button type="button" className="btn-slate" onClick={onLeave}>
            ALL CASES →
          </button>
        </div>
      </header>

      {over ? (
        <section className="intake__end" role="status">
          <p className="mono-kicker">SHIFT OVER</p>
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
            START ANOTHER SHIFT
          </button>
        </section>
      ) : (
        <>
          <div className="intake__status">
            <span className="pill-tag pill-tag--mint">SORTED: {score}</span>
            <span className="pill-tag pill-tag--outline">BEST: {best}</span>
            <span className="pill-tag pill-tag--coral">
              MISTAKES: {mistakes} OF {MAX_MISTAKES}
            </span>
          </div>

          <div className="intake__desk">
            <section className="intake__rules" aria-labelledby="intake-rules-title">
              <h2 id="intake-rules-title" className="mono-kicker">
                HOUSE RULES
              </h2>
              <ol>
                {rules.map((rule) => (
                  <li key={rule.id} className={rule === newRule ? 'intake__rule--new' : undefined}>
                    {rule === newRule && <strong className="mono-timestamp">NEW RULE </strong>}
                    {rule.text}
                  </li>
                ))}
              </ol>
              <p>
                If a line breaks a rule, select that line. If nothing does, pass the file. A file never
                has more than one bad line. {MAX_MISTAKES} mistakes end the shift.
              </p>
              <span className="visually-hidden" role="status">
                {newRule && `New rule. ${newRule.text}`}
              </span>
            </section>

            <article key={done} className="intake__form paper-surface">
              <p className="mono-timestamp">TODAY IS {formatDay(today)}</p>
              <h2>{file.supplier}</h2>
              <p>{file.service}</p>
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
              <button
                ref={passRef}
                type="button"
                className="btn-mint"
                aria-disabled={Boolean(answer)}
                onClick={(e) => choose(null, e.currentTarget)}
              >
                PASS THIS FILE
              </button>
              {answer?.mistake && (
                <div className="intake__mistake" role="alert">
                  <p>{answer.mistake}</p>
                  <button type="button" className="btn-slate" autoFocus onClick={nextFile}>
                    {mistakes === MAX_MISTAKES ? 'END OF SHIFT →' : 'NEXT FILE →'}
                  </button>
                </div>
              )}
              <HiddenButton
                secret="doodle"
                label="A folded corner"
                className="intake__corner"
              />
            </article>
          </div>
        </>
      )}
    </main>
  );
};
