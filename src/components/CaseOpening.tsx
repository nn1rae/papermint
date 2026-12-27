import React, { useCallback, useEffect, useRef } from 'react';
import { soundEngine, type ScheduledCue } from '../engine/audio';
import { prefersReducedMotion } from '../engine/motion';
import { CoverPicture } from './CoverPicture';
import { InkSeal } from './Postmark';

export interface OpeningFolder {
  caseId: string;
  title: string;
  client: string;
  /** What stands along the top of the stamp */
  value: string[];
  /** The class with the paper of the case */
  paper: string;
  solved: boolean;
  /** Where the clicked stamp was on the screen. */
  rect: { left: number; top: number; width: number; height: number };
}

/** Copies a stamp of the case list before that page goes away. */
export function readFolder(caseId: string, title: string): OpeningFolder | null {
  const body = document.querySelector(`[data-case-id="${caseId}"] .case-folder__body`);
  if (!body) return null;
  const { left, top, width, height } = body.getBoundingClientRect();
  return {
    caseId,
    title,
    client: body.querySelector('.case-folder__client')?.textContent ?? '',
    value: [...body.querySelectorAll('.case-folder__value > span')].map((part) => part.textContent ?? ''),
    paper: body.className,
    solved: Boolean(body.querySelector('.cover-picture__piece')),
    rect: { left, top, width, height },
  };
}

/** Must match case-opening-cover delay in theme.css (960ms). */
const CASE_COVER_DELAY_MS = 960;

/** The chosen stamp lifts off the page and turns over onto the brief. Any click or key skips it. */
export const CaseOpening: React.FC<{ folder: OpeningFolder; onDone: () => void }> = ({
  folder,
  onDone,
}) => {
  const folderHandleRef = useRef<ScheduledCue | null>(null);
  const doneRef = useRef(false);

  const skipOpening = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    folderHandleRef.current?.cancel();
    folderHandleRef.current = null;
    soundEngine.playSheetOpen('card');
    onDone();
  }, [onDone]);

  useEffect(() => {
    // A held Enter key repeats after it picks the case, so repeats do not skip.
    const skip = (e: KeyboardEvent) => {
      if (!e.repeat) skipOpening();
    };
    window.addEventListener('keydown', skip);
    return () => {
      window.removeEventListener('keydown', skip);
      folderHandleRef.current?.cancel();
      folderHandleRef.current = null;
    };
  }, [skipOpening]);

  const width = Math.min(440, window.innerWidth * 0.8, window.innerHeight * 0.58);

  return (
    <div
      className="case-opening"
      aria-hidden="true"
      onClick={skipOpening}
      onAnimationStart={(e) => {
        if (e.animationName !== 'case-opening-lift' || prefersReducedMotion()) return;
        folderHandleRef.current?.cancel();
        folderHandleRef.current = soundEngine.scheduleFromAnimationEvent(
          e,
          CASE_COVER_DELAY_MS,
          () => soundEngine.playFolderOpen(),
          'CaseOpening:cover'
        );
      }}
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget && !doneRef.current) {
          doneRef.current = true;
          onDone();
        }
      }}
      style={
        {
          '--from-x': `${folder.rect.left + folder.rect.width / 2 - window.innerWidth / 2}px`,
          '--from-y': `${folder.rect.top + folder.rect.height / 2 - window.innerHeight / 2}px`,
          '--from-scale': Math.min(folder.rect.width / width, folder.rect.height / (width * 1.1)),
          '--width': `${width}px`,
        } as React.CSSProperties
      }
    >
      <div className="case-opening__folder">
        <div className="case-opening__sheet paper-surface">
          <InkSeal />
        </div>
        <div className="case-opening__cover case-folder">
          <span className={folder.paper}>
            <span className="case-folder__value">
              {folder.value.map((part) => (
                <span key={part}>{part}</span>
              ))}
            </span>
            <CoverPicture caseId={folder.caseId} solved={folder.solved} />
            <span className="case-folder__title">{folder.title}</span>
            <span className="case-folder__client">{folder.client}</span>
          </span>
        </div>
      </div>
    </div>
  );
};
