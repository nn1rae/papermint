import React, { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { caseSlot } from '../engine/storage';
import type { CaseSummary } from '../engine/caseSummary';
import { soundEngine, type ScheduledCue } from '../engine/audio';
import { prefersReducedMotion } from '../engine/motion';
import { CoverPicture } from './CoverPicture';

export interface OpeningFolder {
  next: CaseSummary;
  client: string;
  /** What stands along the top of the stamp */
  value: string[];
  /** The class with the paper of the case */
  paper: string;
  /** Where the clicked stamp was on the screen. */
  rect: { left: number; top: number; width: number; height: number };
}

/** Takes a stamp off the page: copies it, and leaves its place empty. */
export function liftFolder(next: CaseSummary): OpeningFolder | null {
  const stamp = document.querySelector<HTMLElement>(`[data-case-id="${caseSlot(next.id, next.replayVersion)}"]`);
  // On a tin the opening button and the optional note share one paper label.
  const label = stamp?.closest<HTMLElement>('.case-folder__body');
  const body = label ?? stamp?.querySelector('.case-folder__body');
  if (!stamp || !body) return null;
  const { left, top, width, height } = body.getBoundingClientRect();
  // Not hidden, because it still has the focus.
  (label ?? stamp).style.opacity = '0';
  return {
    next,
    client: next.clientOrganisation,
    value: [...body.querySelectorAll('.case-folder__value > span')].map((part) => part.textContent ?? ''),
    paper: body.className,
    rect: { left, top, width, height },
  };
}

/**
 * One camera moves past the stamp to the brief behind it. Both only grow, and what is near grows
 * faster, because Safari does not keep to a 3D camera here. The stamp stands 1 away, the brief 2.7.
 */
const CAMERA = { duration: 1450, delay: 50, fill: 'both' } as const;
const STEPS = Array.from({ length: 61 }, (_, i) => {
  // It starts gently, and takes longer to come to rest.
  const time = 1 - (1 - i / 60) ** 1.35;
  return 1.7 * time * time * (3 - 2 * time);
});
const PAST_STAMP = STEPS.map((camera) => {
  const isBehind = camera > 0.98;
  return { transform: `scale(${isBehind ? 50 : 1 / (1 - camera)})`, opacity: isBehind ? 0 : 1 };
});
const TO_BRIEF = STEPS.map((camera) => ({ transform: `scale(${1 / (2.7 - camera)})` }));

/** Cuts the missing piece out of the stamp for real, and aims the camera at the middle of it. */
function aimAtHole(room: HTMLElement) {
  const body = room.querySelector<HTMLElement>('.case-folder__body')!;
  const hole = room.querySelector<HTMLElement>('.cover-picture__hole')!;
  const { offsetWidth: width, offsetHeight: height } = hole;
  // Offsets, because the stamp is already in flight. They count from inside the border of the picture.
  const picture = hole.offsetParent as HTMLElement;
  const x = picture.offsetLeft + picture.clientLeft + hole.offsetLeft + width / 2;
  const y = picture.offsetTop + picture.clientTop + hole.offsetTop + height / 2;
  const angle = (parseFloat(hole.style.rotate) * Math.PI) / 180;
  const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]].map(([across, down]) => {
    const [dx, dy] = [(across * width) / 2, (down * height) / 2];
    return `${x + dx * Math.cos(angle) - dy * Math.sin(angle)}px ${y + dx * Math.sin(angle) + dy * Math.cos(angle)}px`;
  });
  body.style.clipPath = `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${corners.join(', ')})`;
  (body.parentElement as HTMLElement).style.transformOrigin = `${x}px ${y}px`;
}

interface CaseOpeningProps {
  folder: OpeningFolder;
  /** The case is on the page, behind the dark. */
  isReady: boolean;
  /** It is dark, so the page can change unseen. */
  onDark: () => void;
  onDone: () => void;
}

/**
 * The chosen stamp lifts off the page while the room goes dark. Then the camera glides through its
 * missing piece, and comes to rest at the brief behind it. Any click or key skips it.
 */
export const CaseOpening: React.FC<CaseOpeningProps> = ({ folder, isReady, onDark, onDone }) => {
  const liftHandleRef = useRef<ScheduledCue | null>(null);
  const folderHandleRef = useRef<ScheduledCue | null>(null);
  const doneRef = useRef(false);

  const cancelAudio = useCallback(() => {
    liftHandleRef.current?.cancel();
    liftHandleRef.current = null;
    folderHandleRef.current?.cancel();
    folderHandleRef.current = null;
  }, []);

  const skipOpening = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    cancelAudio();
    soundEngine.playSheetOpen('card');
    onDone();
  }, [cancelAudio, onDone]);

  // Loading the brief changes onDone while the same stamp is still in flight.
  useEffect(() => cancelAudio, [cancelAudio]);
  useEffect(() => {
    // A held Enter key repeats after it picks the case, so repeats do not skip.
    const skip = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') e.preventDefault();
      e.stopPropagation();
      if (!e.repeat) skipOpening();
    };
    window.addEventListener('keydown', skip, true);
    return () => window.removeEventListener('keydown', skip, true);
  }, [skipOpening]);

  const room = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (room.current) aimAtHole(room.current);
  }, []);

  useLayoutEffect(() => {
    if (!isReady) return;
    const moves = [
      room.current?.querySelector('.case-opening__cover')?.animate(PAST_STAMP, CAMERA),
      document.querySelector('.brief')?.animate(TO_BRIEF, CAMERA),
    ];
    return () => moves.forEach((move) => move?.cancel());
  }, [isReady]);

  const width = Math.min(440, window.innerWidth * 0.8, window.innerHeight * 0.58);

  return (
    <div
      ref={room}
      className={`case-opening ${isReady ? 'is-ready' : ''}`}
      aria-hidden="true"
      onClick={skipOpening}
      onAnimationStart={(e) => {
        if (doneRef.current || prefersReducedMotion()) return;
        if (e.animationName === 'case-opening-lift' && !liftHandleRef.current) {
          liftHandleRef.current = soundEngine.scheduleFromAnimationEvent(
            e, 0, () => soundEngine.playCaseLift(), 'CaseOpening:lift'
          );
        }
        if (e.animationName !== 'case-opening-camera' || folderHandleRef.current) return;
        folderHandleRef.current = soundEngine.scheduleFromAnimationEvent(
          e,
          0,
          () => soundEngine.playFolderOpen(),
          'CaseOpening:camera'
        );
      }}
      onAnimationEnd={(e) => {
        if (e.animationName === 'case-opening-dark') onDark();
        if (e.animationName === 'case-opening-camera' && !doneRef.current) {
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
      <div className="case-opening__dark" />
      <div className="case-opening__folder">
        <div className="case-opening__cover case-folder">
          <span className={folder.paper}>
            <span className="case-folder__value">
              {folder.value.map((part) => (
                <span key={part}>{part}</span>
              ))}
            </span>
            {/* Also a solved case has its hole again, because the hunt starts again. */}
            <CoverPicture caseId={folder.next.id} solved={false} />
            <span className="case-folder__title">{folder.next.title}</span>
            <span className="case-folder__client">{folder.client}</span>
          </span>
        </div>
      </div>
    </div>
  );
};
