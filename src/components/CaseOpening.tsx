import React, { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { caseNumber, folderColour } from '../engine/caseSelector';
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
  /** Whether the clicked card was laid out wide on the desk */
  isWide: boolean;
  /** Visual centre, unrotated width, and tilt of the clicked stamp */
  from: { cx: number; cy: number; width: number; rotate: number };
  /** Already-painted canvas copy so frame 0 never flashes blank */
  snapshot?: HTMLCanvasElement;
  /** Restores the hidden source stamp and hand if the opening ends or cancels */
  restore: () => void;
}

/** Copies an already-printed engraving canvas synchronously so the lifting stamp never flashes blank. */
function copyCanvas(source: HTMLCanvasElement | null): HTMLCanvasElement | undefined {
  if (!source || !source.width || !source.height) return undefined;
  const copy = document.createElement('canvas');
  copy.width = source.width;
  copy.height = source.height;
  copy.getContext('2d')?.drawImage(source, 0, 0);
  return copy;
}

/** Takes a stamp off the page: copies it, tucks any open hand, and leaves its place empty. */
export function liftFolder(next: CaseSummary, cases: readonly CaseSummary[] = []): OpeningFolder | null {
  const stamp = document.querySelector<HTMLElement>(`[data-case-id="${caseSlot(next.id, next.replayVersion)}"]`);
  const body = stamp?.querySelector<HTMLElement>('.case-folder__body');
  if (stamp && body) {
    const rect = body.getBoundingClientRect();
    const item = stamp.closest<HTMLElement>('li, [data-loose]');
    const style = item ? getComputedStyle(item) : undefined;
    const rotate = style ? parseFloat(style.rotate) || 0 : 0;
    const scale = style ? parseFloat(style.scale) || 1 : 1;
    const unrotatedWidth = body.offsetWidth ? body.offsetWidth * scale : rect.width;
    const isWide = body.offsetWidth > body.offsetHeight * 1.15;
    const snapshot = copyCanvas(body.querySelector<HTMLCanvasElement>('.cover-picture > canvas'));
    const hand = stamp.closest<HTMLElement>('.case-hand');
    // Not hidden, because it still has the focus.
    stamp.style.opacity = '0';
    hand?.classList.add('is-opening');
    return {
      next,
      client: next.clientOrganisation,
      value: [...body.querySelectorAll('.case-folder__value > span')].map((part) => part.textContent ?? ''),
      paper: body.className,
      isWide,
      from: {
        cx: rect.left + rect.width / 2,
        cy: rect.top + rect.height / 2,
        width: unrotatedWidth,
        rotate,
      },
      snapshot,
      restore: () => {
        stamp.style.opacity = '';
        hand?.classList.remove('is-opening');
      },
    };
  }

  // "Pick one for me" can choose a case still resting inside the pile on the desk: pull it cleanly out from beneath.
  const deskCard = document.querySelector<HTMLElement>('.office-desk__case .case-drawer--desk .case-folder__body');
  if (!deskCard) return null;
  const rect = deskCard.getBoundingClientRect();
  const num = caseNumber(cases, next) + 1;
  const label = num ? `${next.isShort ? 'Quick' : 'Case'} ${String(num).padStart(2, '0')}` : 'Friday';
  const paper = `case-folder__body color-tile--${folderColour(cases, next)}`;
  const pileNext = document.querySelector<HTMLElement>(`.folder-pile__next[data-pile-case="${next.id}"]`);
  const snapshot = copyCanvas(pileNext?.querySelector<HTMLCanvasElement>('.cover-picture > canvas') ?? null);
  return {
    next,
    client: next.clientOrganisation,
    value: [label, next.isShort ? '5 min' : '5 days'],
    paper,
    isWide: false,
    from: {
      cx: rect.left + rect.width / 2,
      cy: rect.top + rect.height / 2 + 12,
      width: Math.min(rect.width * 0.52, 240),
      rotate: 2.2,
    },
    snapshot,
    restore: () => undefined,
  };
}

/**
 * Phase 2 (after the stamp has landed level with its hole dead-centre on the viewport):
 * the aperture glides open and the stamp dissolves cleanly before any canvas pixelation shows.
 */
const DIVE_MS = 740;
const DIVE = { duration: DIVE_MS, fill: 'both' } as const;
const STEPS = Array.from({ length: 41 }, (_, i) => {
  const t = i / 40;
  // Gentle start out of rest, brisk glide through the cut-out.
  return t * t * (2.6 - 1.6 * t);
});
const APERTURE_CARD = STEPS.map((p, i) => {
  const t = i / 40;
  const scale = 1 + 9.2 * p * p;
  const opacity = t < 0.64 ? 1 : Math.max(0, 1 - (t - 0.64) / 0.26);
  return { transform: `scale(${scale.toFixed(4)})`, opacity: Number(opacity.toFixed(3)) };
});
const APERTURE_VEIL = STEPS.map((p, i) => {
  const t = i / 40;
  const scale = 1 + 9.2 * p * p;
  const opacity = t < 0.16 ? 0.86 : Math.max(0, 0.86 * (1 - (t - 0.16) / 0.66));
  return { transform: `scale(${scale.toFixed(4)})`, opacity: Number(opacity.toFixed(3)) };
});
const TO_BRIEF = [
  { transform: 'scale(0.84)' },
  { transform: 'scale(1)' },
];

/**
 * Cuts the missing piece out of the stamp, aims the lift so the hole lands dead-centre on the
 * viewport, and returns the matching viewport-space cutout polygon for the dimmed room veil.
 */
function prepareAperture(room: HTMLElement, folder: OpeningFolder): string {
  const body = room.querySelector<HTMLElement>('.case-folder__body')!;
  const hole = room.querySelector<HTMLElement>('.cover-picture__hole')!;
  const { offsetWidth: width, offsetHeight: height } = hole;
  const picture = hole.offsetParent as HTMLElement;
  const x = picture.offsetLeft + picture.clientLeft + hole.offsetLeft + width / 2;
  const y = picture.offsetTop + picture.clientTop + hole.offsetTop + height / 2;
  const angle = (parseFloat(hole.style.rotate) * Math.PI) / 180;
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];

  const cornersAt = (cx: number, cy: number) =>
    [[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]].map(([across, down]) => {
      const [dx, dy] = [(across * width) / 2, (down * height) / 2];
      return `${(cx + dx * cos - dy * sin).toFixed(2)}px ${(cy + dx * sin + dy * cos).toFixed(2)}px`;
    });

  body.style.clipPath = `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${cornersAt(x, y).join(', ')})`;
  (body.parentElement as HTMLElement).style.transformOrigin = `${x}px ${y}px`;

  // Shift the resting card so the hole itself lands at viewport (50vw, 50vh).
  const shiftX = body.offsetWidth / 2 - x;
  const shiftY = body.offsetHeight / 2 - y;
  const fromScale = body.offsetWidth ? folder.from.width / body.offsetWidth : 1;
  room.style.setProperty('--from-x', `${folder.from.cx - window.innerWidth / 2}px`);
  room.style.setProperty('--from-y', `${folder.from.cy - window.innerHeight / 2}px`);
  room.style.setProperty('--from-scale', String(fromScale));
  room.style.setProperty('--from-rotate', `${folder.from.rotate}deg`);
  room.style.setProperty('--to-x', `${shiftX}px`);
  room.style.setProperty('--to-y', `${shiftY}px`);

  // Paint the live snapshot immediately onto the new engraving canvas so frame 0 is never blank.
  if (folder.snapshot) {
    const canvas = body.querySelector<HTMLCanvasElement>('.cover-picture > canvas');
    if (canvas) {
      canvas.width = folder.snapshot.width;
      canvas.height = folder.snapshot.height;
      canvas.getContext('2d')?.drawImage(folder.snapshot, 0, 0);
      canvas.classList.add('is-printed');
    }
  }

  const vw = window.innerWidth / 2;
  const vh = window.innerHeight / 2;
  return `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${cornersAt(vw, vh).join(', ')})`;
}

export interface OpeningProps {
  /** The case is on the page, behind the dimmed room. */
  isReady: boolean;
  /** The stamp has centred and dimmed the room, so the page can change unseen. */
  onDark: () => void;
  onDone: () => void;
}

/** Any key skips an opening. */
export function useSkip(onSkip: () => void) {
  useEffect(() => {
    // A held Enter key repeats after it picks the case, so repeats do not skip.
    const skip = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') e.preventDefault();
      e.stopPropagation();
      if (!e.repeat) onSkip();
    };
    window.addEventListener('keydown', skip, true);
    return () => window.removeEventListener('keydown', skip, true);
  }, [onSkip]);
}

/**
 * The chosen stamp lifts off the desk or hand, centres its missing piece dead-on the screen while the
 * room softens behind it, reveals the live brief strictly inside the cutout, and glides cleanly past.
 * Any click or key skips it.
 */
export const CaseOpening: React.FC<OpeningProps & { folder: OpeningFolder }> = ({ folder, isReady, onDark, onDone }) => {
  const liftHandleRef = useRef<ScheduledCue | null>(null);
  const folderHandleRef = useRef<ScheduledCue | null>(null);
  const veilCutRef = useRef<string>('');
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
  useEffect(() => () => folder.restore(), [folder]);
  useSkip(skipOpening);

  const room = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (room.current) veilCutRef.current = prepareAperture(room.current, folder);
  }, [folder]);

  useLayoutEffect(() => {
    if (!isReady || !room.current) return;
    const dark = room.current.querySelector<HTMLElement>('.case-opening__dark');
    const cover = room.current.querySelector<HTMLElement>('.case-opening__cover');
    const target = document.querySelector<HTMLElement>('.brief, main');
    if (dark && veilCutRef.current) dark.style.clipPath = veilCutRef.current;
    const moves = [
      cover?.animate(APERTURE_CARD, DIVE),
      dark?.animate(APERTURE_VEIL, DIVE),
      target?.animate(TO_BRIEF, { duration: 660, easing: 'cubic-bezier(0.2, 0.8, 0.25, 1)', fill: 'both' }),
    ];
    return () => moves.forEach((move) => move?.cancel());
  }, [isReady]);

  const width = folder.isWide
    ? Math.min(620, window.innerWidth * 0.88, window.innerHeight * 0.92)
    : Math.min(420, window.innerWidth * 0.78, window.innerHeight * 0.54);

  return (
    <div
      ref={room}
      className={`case-opening ${isReady ? 'is-ready' : ''}${folder.snapshot ? '' : ' case-opening--emerging'}`}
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
      style={{ '--width': `${width}px` } as React.CSSProperties}
    >
      <div className="case-opening__dark" />
      <div className="case-opening__folder">
        <div className={`case-opening__cover case-folder${folder.isWide ? ' case-opening__cover--desk' : ''}`}>
          <span className={folder.paper}>
            <span className="case-folder__value">
              {folder.value.map((part) => (
                <span key={part}>{part}</span>
              ))}
            </span>
            {/* Also a solved case has its hole again, because the hunt starts again. */}
            <CoverPicture caseId={folder.next.id} solved={false} />
            <span className="case-folder__words">
              <span className="case-folder__title">{folder.next.title}</span>
              <span className="case-folder__client">{folder.client}</span>
            </span>
          </span>
        </div>
      </div>
    </div>
  );
};
