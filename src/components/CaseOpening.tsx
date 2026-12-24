import React, { useEffect } from 'react';
import { soundEngine } from '../engine/audio';

export interface OpeningFolder {
  caseId: string;
  title: string;
  background: string;
  color: string;
  /** Where the clicked folder was on the screen. */
  rect: { left: number; top: number; width: number; height: number };
}

/** Copies the look of a folder in the drawer before that page goes away. */
export function readFolder(caseId: string, title: string): OpeningFolder | null {
  const body = document.querySelector(`[data-case-id="${caseId}"] .case-folder__body`);
  if (!body) return null;
  const { left, top, width, height } = body.getBoundingClientRect();
  const { backgroundColor, color } = getComputedStyle(body);
  return { caseId, title, background: backgroundColor, color, rect: { left, top, width, height } };
}

/** The chosen folder lifts out of the drawer and opens over the case. Any click or key skips it. */
export const CaseOpening: React.FC<{ folder: OpeningFolder; onDone: () => void }> = ({
  folder,
  onDone,
}) => {
  useEffect(() => {
    // A held Enter key repeats after it picks the case, so repeats do not skip.
    const skip = (e: KeyboardEvent) => {
      if (!e.repeat) onDone();
    };
    window.addEventListener('keydown', skip);
    return () => window.removeEventListener('keydown', skip);
  }, [onDone]);

  return (
    <div
      className="case-opening"
      aria-hidden="true"
      onClick={onDone}
      onAnimationStart={(e) => {
        if (e.animationName === 'case-opening-cover') soundEngine.playEnvelopeOpen();
      }}
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) onDone();
      }}
      style={
        {
          '--from-x': `${folder.rect.left + folder.rect.width / 2 - window.innerWidth / 2}px`,
          '--from-y': `${folder.rect.top + folder.rect.height / 2 - window.innerHeight / 2}px`,
          '--folder': folder.background,
          color: folder.color,
        } as React.CSSProperties
      }
    >
      <div className="case-opening__folder">
        <span className="case-opening__sheet" />
        <span className="case-opening__sheet" />
        <div className="case-opening__cover">{folder.title}</div>
      </div>
    </div>
  );
};
