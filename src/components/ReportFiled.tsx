import React, { useCallback, useEffect, useRef, useState } from 'react';
import { pressFor } from '../engine/inkPad';
import { soundEngine, type ScheduledCue } from '../engine/audio';
import type { FolderColour } from '../engine/caseSelector';
import { prefersReducedMotion } from '../engine/motion';
import type { VerdictChoice } from '../engine/types';
import { InkSeal } from './InkSeal';
import { RubberStamp } from './RubberStamp';
import { useTeaOffer } from './useTeaOffer';
import { VerdictStamp } from './VerdictStamp';

/** Contact offsets from each animation's own animationstart. Must match filing-* in theme.css. */
const SHEET_SETTLE_MS = 110; // filing-drop 300ms cubic-bezier(0.16, 1, 0.3, 1) 90-95% settle
const FOLDER_SHUT_MS = 270; // filing-shut 270ms cubic-bezier(0.7, 0, 1, 0.4)
const STAMP_CONTACT_MS = 540; // filing-stamp 1400ms delay 1300ms, contact at 38.6% = 540.4ms (1840ms total)

/** Ink runs to the lower edge of the rubber, so that is where it flies from: x, y, size and direction. */
const DROPS = [
  [152, 86, 7, 40], [166, 99, 2.6, 40], [172, 92, 1.5, 30], [139, 103, 1.8, 60],
  [-196, 58, 4.6, 165], [-209, 63, 1.8, 165], [-204, 49, 1.2, 170],
  [60, 101, 2.2, 80], [64, 110, 1.2, 85], [205, -38, 2.4, -15], [215, -43, 1.2, -15], [-120, 97, 1.4, 120],
];

interface ReportFiledProps {
  colour: FolderColour;
  verdict: VerdictChoice;
  supplier: string;
  /** The case and its number, for the tab */
  label: string;
  /** Who stamped the brief and the report */
  sealedBy: string;
  /** Who and what was filed, in one line. */
  summary: string;
  /** The words from the hall that the player saw on no day card. */
  gossip?: readonly string[];
  /** The tea that this case has earned. Whoever makes it does not know the score either. */
  tea?: number;
  /** Noor stamped it, straight, before the player got here. */
  byNoor?: boolean;
  /** Her slip about who does the stamping. It waits while there is a tea. */
  slip?: React.ReactNode;
  onReveal: (sawSlip: boolean) => void;
}

/** The player's verdict is stamped on the case folder. It never hints whether the verdict was right. */
export const ReportFiled: React.FC<ReportFiledProps> = ({
  colour,
  verdict,
  supplier,
  label,
  sealedBy,
  summary,
  gossip = [],
  tea = 0,
  byNoor = false,
  slip,
  onReveal,
}) => {
  const [skipped, setSkipped] = useState(() => byNoor || prefersReducedMotion());
  const { offer, wayOn } = useTeaOffer(tea, true);
  const skippedRef = useRef(skipped);
  const pendingRef = useRef<ScheduledCue[]>([]);
  const stampRef = useRef<ScheduledCue | null>(null);

  const cancelPending = useCallback(() => {
    for (const h of pendingRef.current) h.cancel();
    pendingRef.current = [];
    const stamped = stampRef.current?.hasStarted();
    if (!stamped) stampRef.current?.cancel();
    stampRef.current = null;
    return stamped;
  }, []);

  const skipSequence = useCallback(() => {
    if (skippedRef.current) return;
    skippedRef.current = true;
    const stamped = cancelPending();
    if (!stamped) soundEngine.playVerdictStamp();
    setSkipped(true);
  }, [cancelPending]);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (byNoor) soundEngine.playFilingPaper();
    else if (prefersReducedMotion()) soundEngine.playVerdictStamp();
    return () => { cancelPending(); };
  }, [cancelPending, byNoor]);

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
    } else if (e.animationName === 'filing-stamp' && !stampRef.current) {
      stampRef.current = soundEngine.scheduleFromAnimationEvent(
        e,
        STAMP_CONTACT_MS,
        () => soundEngine.playVerdictStamp(),
        'ReportFiled:filing-stamp'
      );
    }
  };

  return (
    <main
      className={`filing${skipped ? ' filing--skipped' : ''}${byNoor ? ' filing--by-noor' : ''}`}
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
            <span className="filing__tab">
              <b>{label}</b>
            </span>
          </div>
          <span className="filing__sheet" />
          {/* The brief and the report come from under one stamp, so their halves meet whatever the verdict is. */}
          <span className="filing__sheet filing__sheet--brief">
            <InkSeal by={sealedBy} half="left" />
          </span>
          <span className="filing__sheet filing__sheet--report">
            <InkSeal by={sealedBy} half="right" />
          </span>
          <div className="filing__front" />
          <svg className="filing__ink" viewBox="-300 -200 600 400">
            {DROPS.map(([x, y, size, turn]) => (
              <path
                key={x}
                d="M-1.6 0C-.8-.6-.2-.9.3-.8C1.1-.6 1.1.6.3.8C-.3.8-.9.4-1.6 0z"
                transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}
              />
            ))}
          </svg>
          <div className="filing__mark">
            <span className={pressFor(summary)}>
              <VerdictStamp verdict={verdict} supplier={supplier} />
            </span>
          </div>
          <div className="filing__stamp">
            <RubberStamp />
          </div>
        </div>
        <div className="filing__words">
          <h1 id="filed-title" className="display-hero">
            Report filed
          </h1>
          <p>{summary}</p>
          {gossip.map((line) => <p key={line}>{line}</p>)}
          {offer}
          <button
            ref={wayOn}
            type="button"
            className={offer ? 'btn-slate' : 'btn-mint'}
            onClick={(e) => {
              e.stopPropagation();
              cancelPending();
              onReveal(Boolean(slip && !offer));
            }}
          >
            Hear what the committee says
          </button>
          {!offer && slip}
        </div>
      </div>
    </main>
  );
};
