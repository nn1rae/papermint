import React, { useCallback, useEffect, useRef, useState } from 'react';
import { soundEngine, type ScheduledCue } from '../engine/audio';
import type { FolderColour } from '../engine/caseSelector';
import { prefersReducedMotion } from '../engine/motion';

/** Contact offsets from each animation's own animationstart. Must match filing-* in theme.css. */
const SHEET_SETTLE_MS = 110; // filing-drop 300ms cubic-bezier(0.16, 1, 0.3, 1) 90-95% settle
const FOLDER_SHUT_MS = 270; // filing-shut 270ms cubic-bezier(0.7, 0, 1, 0.4)
const STAMP_CONTACT_MS = 540; // filing-stamp 1400ms delay 1300ms, contact at 38.6% = 540.4ms (1840ms total)

const INK = Array.from({ length: 16 }, (_, i) => {
  const reach = 212 + ((i * 37) % 50);
  return {
    x: Math.round(Math.cos(i * 0.4) * reach),
    y: Math.round(Math.sin(i * 0.4) * reach * 0.62),
    size: 6 + (i % 4) * 4,
  };
});

interface ReportFiledProps {
  colour: FolderColour;
  verdict: string;
  /** Who and what was filed, in one line. */
  summary: string;
  onReveal: () => void;
}

/** The player's verdict is stamped on the case folder. It never hints whether the verdict was right. */
export const ReportFiled: React.FC<ReportFiledProps> = ({
  colour,
  verdict,
  summary,
  onReveal,
}) => {
  const [skipped, setSkipped] = useState(prefersReducedMotion);
  const skippedRef = useRef(prefersReducedMotion());
  const pendingRef = useRef<ScheduledCue[]>([]);
  const stampExpectedAtRef = useRef<number>(Infinity);
  const stampPlayedOnSkipRef = useRef(false);

  const cancelPending = useCallback(() => {
    for (const h of pendingRef.current) h.cancel();
    pendingRef.current = [];
  }, []);

  const skipSequence = useCallback(() => {
    if (skippedRef.current) return;
    skippedRef.current = true;
    cancelPending();
    const stampAlreadyHit =
      stampPlayedOnSkipRef.current || performance.now() >= stampExpectedAtRef.current;
    if (!stampAlreadyHit) {
      stampPlayedOnSkipRef.current = true;
      soundEngine.playVerdictStamp();
    }
    setSkipped(true);
  }, [cancelPending]);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (prefersReducedMotion()) {
      stampPlayedOnSkipRef.current = true;
      soundEngine.playVerdictStamp();
    }
    return cancelPending;
  }, [cancelPending]);

  useEffect(() => {
    if (skipped) return;
    window.addEventListener('keydown', skipSequence);
    return () => {
      window.removeEventListener('keydown', skipSequence);
    };
  }, [skipped, skipSequence]);

  const handleAnimationStart = (e: React.AnimationEvent<HTMLDivElement>) => {
    if (skipped || prefersReducedMotion()) return;
    if (e.animationName === 'filing-drop') {
      pendingRef.current.push(
        soundEngine.scheduleFromAnimationEvent(
          e,
          SHEET_SETTLE_MS,
          () => soundEngine.playFilingPaper(),
          'ReportFiled:filing-drop'
        )
      );
    } else if (e.animationName === 'filing-shut') {
      pendingRef.current.push(
        soundEngine.scheduleFromAnimationEvent(
          e,
          FOLDER_SHUT_MS,
          () => soundEngine.playFolderShut(),
          'ReportFiled:filing-shut'
        )
      );
    } else if (e.animationName === 'filing-stamp') {
      stampExpectedAtRef.current = performance.now() + STAMP_CONTACT_MS;
      pendingRef.current.push(
        soundEngine.scheduleFromAnimationEvent(
          e,
          STAMP_CONTACT_MS,
          () => soundEngine.playVerdictStamp(),
          'ReportFiled:filing-stamp'
        )
      );
    }
  };

  return (
    <main
      className={`filing${skipped ? ' filing--skipped' : ''}`}
      aria-labelledby="filed-title"
      onClick={skipSequence}
    >
      <div className="filing__scene">
        <div
          className={`filing__folder filing__folder--${colour}`}
          aria-hidden="true"
          onAnimationStart={handleAnimationStart}
        >
          <div className="filing__back">
            <span className="filing__tab" />
          </div>
          <span className="filing__sheet" />
          <span className="filing__sheet" />
          <span className="filing__sheet" />
          <div className="filing__front" />
          {INK.map(({ x, y, size }, i) => (
            <span
              key={i}
              className="filing__ink"
              style={{ '--x': x, '--y': y, '--size': size } as React.CSSProperties}
            />
          ))}
          <div className={`filing__mark${verdict.length > 8 ? ' filing__mark--long' : ''}`}>
            <span>{verdict}</span>
          </div>
          <div className="filing__stamp" />
        </div>
        <div className="filing__words">
          <h1 id="filed-title" className="display-hero">
            Report filed
          </h1>
          <p>{summary}</p>
          <button
            type="button"
            className="btn-mint"
            onClick={(e) => {
              e.stopPropagation();
              cancelPending();
              onReveal();
            }}
          >
            Hear what the committee says
          </button>
        </div>
      </div>
    </main>
  );
};
