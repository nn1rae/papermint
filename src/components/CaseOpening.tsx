import React, { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { caseNumber, folderColour } from '../engine/caseSelector';
import { caseSlot } from '../engine/storage';
import type { CaseSummary } from '../engine/caseSummary';
import { soundEngine, type ScheduledCue } from '../engine/audio';
import { combPerforationPath } from '../engine/perforation';
import { CoverPicture } from './CoverPicture';

export interface OpeningFolder {
  next: CaseSummary;
  /** What stands along the top of the stamp */
  value: string[];
  /** The class with the paper of the case */
  paper: string;
  /** A copy of the chosen stamp as it looks there. Without one the stamp comes out from under the pile. */
  card?: HTMLElement;
  /** Where the middle of the stamp is, and how it lies */
  from: { cx: number; cy: number; size: number; turn: number };
  /** Leaves the place of the stamp empty, or puts the stamp back */
  setTaken: (isTaken: boolean) => void;
}

/** The browser does not copy what is drawn on a canvas. */
function copyDrawings(from: HTMLElement, to: HTMLElement) {
  const copies = to.querySelectorAll('canvas');
  from.querySelectorAll('canvas').forEach((canvas, i) => {
    if (canvas.width && canvas.height) copies[i].getContext('2d')?.drawImage(canvas, 0, 0);
  });
}

/** A copy that looks the same wherever it is put, so that no word of it wraps anew. */
function copyStamp(body: HTMLElement): HTMLElement {
  const copy = body.cloneNode(true) as HTMLElement;
  const copies = [copy, ...copy.querySelectorAll<HTMLElement>('*')];
  [body, ...body.querySelectorAll<HTMLElement>('*')].forEach((el, i) => {
    const style = getComputedStyle(el);
    for (const name of style) copies[i].style.setProperty(name, style.getPropertyValue(name));
    copies[i].style.transition = 'none';
  });
  copy.style.setProperty('--perforation', getComputedStyle(body).getPropertyValue('--perforation'));
  copyDrawings(body, copy);
  return copy;
}

/** The page as it is now, to lie under the letter after the real one has gone. */
function copyPage(): HTMLElement | undefined {
  const page = document.querySelector<HTMLElement>('#root > main');
  if (!page) return;
  const { left, top, width } = page.getBoundingClientRect();
  const copy = page.cloneNode(true) as HTMLElement;
  copyDrawings(page, copy);
  // A drawing finds its own colours by their ids.
  copy.querySelectorAll('[id]:not(svg *)').forEach((el) => el.removeAttribute('id'));
  copy.querySelectorAll('[data-case-id]').forEach((el) => el.removeAttribute('data-case-id'));
  Object.assign(copy.style, { position: 'absolute', left: `${left}px`, top: `${top}px`, width: `${width}px`, margin: '0' });
  return copy;
}

/** Takes a stamp off the page: copies it, and leaves its place empty. */
export function liftFolder(next: CaseSummary, cases: readonly CaseSummary[] = []): OpeningFolder | null {
  const stamp = document.querySelector<HTMLElement>(`[data-case-id="${caseSlot(next.id, next.replayVersion)}"]`);
  const body = stamp?.querySelector<HTMLElement>('.case-folder__body');
  if (stamp && body) {
    const rect = body.getBoundingClientRect();
    const item = stamp.closest<HTMLElement>('li, [data-loose]');
    const style = item ? getComputedStyle(item) : undefined;
    return {
      next,
      value: [],
      paper: '',
      card: copyStamp(body),
      from: {
        cx: rect.left + rect.width / 2,
        cy: rect.top + rect.height / 2,
        size: parseFloat(style?.scale ?? '') || 1,
        turn: parseFloat(style?.rotate ?? '') || 0,
      },
      // Not hidden, because it still has the focus.
      setTaken: (isTaken) => {
        stamp.style.opacity = isTaken ? '0' : '';
      },
    };
  }

  // "Pick one for me" can choose a case that still lies in the pile on the desk.
  const deskCard = document.querySelector<HTMLElement>('.office-desk__case .case-drawer--desk .case-folder__body');
  if (!deskCard) return null;
  const rect = deskCard.getBoundingClientRect();
  const num = caseNumber(cases, next) + 1;
  return {
    next,
    value: [num ? `${next.isShort ? 'Quick' : 'Case'} ${String(num).padStart(2, '0')}` : 'Friday', next.isShort ? '5 min' : '5 days'],
    paper: `case-folder__body color-tile--${folderColour(cases, next)}`,
    from: { cx: rect.left + rect.width / 2, cy: rect.top + rect.height / 2 + 12, size: 1, turn: 2.2 },
    setTaken: () => undefined,
  };
}

/** The stamp comes up off the desk. Then the page changes, while the stamp hangs in the hand. */
const LIFT_MS = 170;
const CHANGE_AT = 110;
/** From here on the letter and the stamp move. theme.css has the same length for case-opening-camera. */
const FLIGHT_MS = 730;
const DOWN_AT = 510;
const PRESSED_AT = 610;
const FRAMES = 48;

interface Pose {
  x: number;
  y: number;
  turn: number;
  size: number;
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** How far the time is between two moments, from 0 to 1 */
const between = (ms: number, from: number, to: number) => Math.min(1, Math.max(0, (ms - from) / (to - from)));
const easeBoth = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const over = (frame: (ms: number) => Keyframe): Keyframe[] =>
  Array.from({ length: FRAMES + 1 }, (_, i) => frame((i / FRAMES) * FLIGHT_MS));
const at = (ms: number) => ms / FLIGHT_MS;
const poseOf = ({ x, y, turn, size }: Pose, width: number, height: number) =>
  `translate(${(x - width / 2).toFixed(2)}px, ${(y - height / 2).toFixed(2)}px) rotate(${turn.toFixed(3)}deg) scale(${size.toFixed(4)})`;

/** The picture on a stamp, measured on the stamp itself */
function pictureOn(body: HTMLElement) {
  const picture = body.querySelector<HTMLElement>('.cover-picture')!;
  const { offsetWidth: width, offsetHeight: height } = picture;
  return { width, x: picture.offsetLeft + width / 2, y: picture.offsetTop + height / 2 };
}

export interface OpeningProps {
  /** The case is on the page, out of sight, and its pictures are printed. */
  isReady: boolean;
  /** A copy of the page lies over it, so the page can change unseen. */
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
 * The chosen stamp comes off the desk or out of the hand, the letter slides in under it, and the stamp
 * is pressed down in its own place on the letter. Any click or key skips it.
 */
export const CaseOpening: React.FC<OpeningProps & { folder: OpeningFolder }> = ({ folder, isReady, onDark, onDone }) => {
  const room = useRef<HTMLDivElement>(null);
  const desk = useRef<HTMLDivElement>(null);
  const cues = useRef<ScheduledCue[]>([]);
  const doneRef = useRef(false);
  const latest = useRef({ onDark, onDone });
  latest.current = { onDark, onDone };

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    latest.current.onDone();
  }, []);
  const skip = useCallback(() => {
    if (doneRef.current) return;
    cues.current.forEach((cue) => cue.cancel());
    soundEngine.playSheetOpen('card');
    finish();
  }, [finish]);
  useSkip(skip);
  useEffect(() => () => {
    cues.current.forEach((cue) => cue.cancel());
    cues.current = [];
  }, []);

  const find = (name: string) => room.current!.querySelector<HTMLElement>(`.case-opening__${name}`)!;
  const held = ({ from }: OpeningFolder): Pose => ({ x: from.cx, y: from.cy - 9, turn: from.turn - 1.6, size: from.size * 1.075 });

  useLayoutEffect(() => {
    const [flight, face, hand] = ['flight', 'face', 'hand'].map(find);
    const under = desk.current!;
    folder.setTaken(true);
    if (folder.card) face.append(folder.card);
    const { offsetWidth: width, offsetHeight: height } = face;
    const { cx, cy, turn, size } = folder.from;
    const moves = [
      flight.animate(
        [
          { transform: poseOf({ x: cx, y: cy, turn, size }, width, height), opacity: folder.card ? 1 : 0 },
          { transform: poseOf(held(folder), width, height), opacity: 1 },
        ],
        { duration: LIFT_MS, easing: 'cubic-bezier(0.2, 0.8, 0.3, 1)', fill: 'both' }
      ),
      // No hand is quite still, so a slow download does not look like a stop.
      hand.animate(
        [{ rotate: '0deg' }, { rotate: '0.6deg' }, { rotate: '0deg' }, { rotate: '-0.6deg' }, { rotate: '0deg' }],
        { delay: LIFT_MS, duration: 2600, easing: 'ease-in-out', iterations: Infinity }
      ),
    ];
    cues.current.push(soundEngine.schedule(0, () => soundEngine.playCaseLift(), { label: 'CaseOpening:lift' }));
    const change = window.setTimeout(() => {
      const copy = copyPage();
      if (copy) under.prepend(copy);
      latest.current.onDark();
    }, CHANGE_AT);
    return () => {
      window.clearTimeout(change);
      moves.forEach((move) => move.cancel());
      folder.card?.remove();
      folder.setTaken(false);
    };
  }, [folder]);

  useLayoutEffect(() => {
    if (!isReady || doneRef.current) return;
    const main = document.querySelector<HTMLElement>('#root > main');
    if (!main) return;
    const [flight, face, hinged, hand] = ['flight', 'face', 'hinged', 'hand'].map(find);
    const moves: Animation[] = [];
    const move = (el: Element | null | undefined, frames: Keyframe[], duration = FLIGHT_MS) => {
      if (el) moves.push(el.animate(frames, { duration, fill: 'both' }));
    };
    const { offsetWidth: width, offsetHeight: height } = face;
    const start = held(folder);
    const letter = main.querySelector<HTMLElement>('.dossier');
    const place = letter?.querySelector<HTMLElement>('.brief__stamp');
    const own = place?.querySelector<HTMLElement>('.case-folder__body');

    move(hand, [{ rotate: getComputedStyle(hand).rotate }, { rotate: '0deg' }], 200);
    const fadeOut = (el: HTMLElement | null, from: number, to: number) =>
      move(el, [{ opacity: 1 }, { opacity: 1, offset: at(from) }, { opacity: 0, offset: at(to) }, { opacity: 0 }]);
    move(desk.current!.querySelector('.case-opening-desk__shade'), [{ opacity: 0 }, { opacity: 0.55, offset: at(320) }, { opacity: 0.55 }]);
    cues.current.push(soundEngine.schedule(0, () => soundEngine.playFolderOpen(), { label: 'CaseOpening:letter' }));

    const slide = over((ms) => {
      const way = easeOut(between(ms, 20, 550));
      const give = Math.sin(Math.PI * between(ms, PRESSED_AT - 10, FLIGHT_MS)) * 3;
      return { transform: `translateY(${((1 - way) * window.innerHeight + give).toFixed(2)}px) rotate(${((1 - way) * 3).toFixed(3)}deg)` };
    });
    if (!letter || !place || !own) {
      // A case under way has no letter. Its papers come over the stamp, onto a desk that is clear by then.
      room.current!.classList.add('case-opening--under');
      move(main, slide);
      fadeOut(flight, 40, 260);
      fadeOut(desk.current, 40, 260);
      return () => moves.forEach((animation) => animation.cancel());
    }

    fadeOut(desk.current, 260, 560);
    // It rises a little when it comes by itself, and that would put the measure out.
    letter.getAnimations().forEach((animation) => animation.finish());
    const rect = own.getBoundingClientRect();
    const turn = parseFloat(getComputedStyle(place).rotate) || 0;
    const body = face.querySelector<HTMLElement>('.case-folder__body')!;
    const [mine, theirs] = [pictureOn(body), pictureOn(own)];
    const size = theirs.width / mine.width;
    // The edge of the small stamp, measured on the large one, when the two pictures lie on each other
    const edge = {
      left: mine.x - theirs.x / size,
      top: mine.y - theirs.y / size,
      width: own.offsetWidth / size,
      height: own.offsetHeight / size,
    };
    const teethOf = (el: HTMLElement) => parseFloat(getComputedStyle(el).getPropertyValue('--perforation')) || 13;
    const [teeth, smallTeeth] = [teethOf(body), teethOf(own) / size];
    // From here on the face has the teeth, and keeps them while it gets smaller.
    Object.assign(body.style, { clipPath: 'none', mask: 'none' });
    const copy = copyStamp(own);
    hinged.append(copy);
    Object.assign(hinged.style, {
      left: `${edge.left}px`, top: `${edge.top}px`, width: `${own.offsetWidth}px`, height: `${own.offsetHeight}px`, scale: String(1 / size),
    });
    // Its own picture can still be in the press, and the one on the card is the same.
    const [print, sheet] = [folder.card, copy].map((el) => el?.querySelector<HTMLCanvasElement>('.cover-picture > canvas'));
    if (print?.width && sheet && !sheet.classList.contains('is-printed')) {
      Object.assign(sheet, { width: print.width, height: print.height });
      sheet.getContext('2d')?.drawImage(print, 0, 0);
      sheet.style.opacity = '1';
    }

    const [cos, sin] = [Math.cos((turn * Math.PI) / 180), Math.sin((turn * Math.PI) / 180)];
    const dx = (edge.left + edge.width / 2 - width / 2) * size;
    const dy = (edge.top + edge.height / 2 - height / 2) * size;
    const end = { x: rect.left + rect.width / 2 - (dx * cos - dy * sin), y: rect.top + rect.height / 2 - (dx * sin + dy * cos) };
    const wayAt = (ms: number) => easeBoth(between(ms, 0, DOWN_AT));
    /** How much of the card is tucked away, until only the small stamp is left */
    const tuckedAt = (ms: number) => between(wayAt(ms), 0.25, 0.92);

    move(letter, slide);
    move(flight, over((ms) => {
      const way = wayAt(ms);
      const press = between(ms, DOWN_AT, PRESSED_AT) ** 2;
      const swing = Math.sin(Math.PI * way);
      return {
        transform: poseOf({
          x: mix(start.x, end.x, way),
          y: mix(start.y, end.y, way) - swing * 34,
          turn: mix(start.turn, turn, way) + swing * 5,
          size: mix(start.size, size * 1.1, way) * mix(1, 1 / 1.1, press),
        }, width, height),
        // The real one takes over, and is there first.
        opacity: ms < PRESSED_AT + 20 ? 1 : 0,
      };
    }));
    move(face, over((ms) => {
      const tucked = tuckedAt(ms);
      const [w, h] = [mix(width, edge.width, tucked), mix(height, edge.height, tucked)];
      return {
        clipPath: combPerforationPath(w, h, mix(teeth, smallTeeth, tucked), undefined, [edge.left * tucked, edge.top * tucked]),
        opacity: tucked < 1 ? 1 : 0,
      };
    }));
    // The words go first, so that the edge never cuts through them.
    body.querySelectorAll('.case-folder__value, .case-folder__words').forEach((el) =>
      move(el, over((ms) => ({ opacity: 1 - between(wayAt(ms), 0.02, 0.25) })))
    );
    move(hinged, over((ms) => ({ opacity: between(tuckedAt(ms), 0.55, 1) })));
    // It stays under the card, or its light middle looks like a second, white card.
    move(find('shade'), over((ms) => {
      const tucked = tuckedAt(ms);
      const inset = [edge.top, width - edge.left - edge.width, height - edge.top - edge.height, edge.left];
      return { inset: inset.map((side) => `${(7 + side * tucked).toFixed(2)}px`).join(' '), opacity: 1 - tucked };
    }));
    move(place.querySelector('.case-folder'), over((ms) => ({ opacity: ms < PRESSED_AT ? 0 : 1 })));
    // The hinges and the note come last, and hold it.
    place.querySelectorAll('.brief__hinge, figcaption').forEach((el) =>
      move(el, [{ opacity: 0, translate: '0 -5px' }, { opacity: 0, translate: '0 -5px', offset: at(DOWN_AT) }, { opacity: 1, translate: '0 0', offset: at(680) }, { opacity: 1, translate: '0 0' }])
    );
    move(main.querySelector('.home__head'), [{ opacity: 0 }, { opacity: 0, offset: at(240) }, { opacity: 1, offset: at(540) }, { opacity: 1 }]);
    return () => {
      moves.forEach((animation) => animation.cancel());
      copy.remove();
    };
  }, [isReady, folder]);

  return (
    <>
      <div
        ref={room}
        className={`case-opening ${isReady ? 'is-ready' : ''}`}
        aria-hidden="true"
        onClick={skip}
        onAnimationEnd={(e) => {
          if (e.animationName === 'case-opening-camera') finish();
        }}
      >
        <div className="case-opening__flight case-opening__cover">
          <div className="case-opening__hand">
            <div className="case-opening__shade" />
            <div className="case-opening__face">
              {!folder.card && (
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
                    <span className="case-folder__client">{folder.next.clientOrganisation}</span>
                  </span>
                </span>
              )}
            </div>
            <div className="case-opening__hinged" />
          </div>
        </div>
      </div>
      <div ref={desk} className="case-opening-desk" aria-hidden="true" inert>
        <div className="case-opening-desk__shade" />
      </div>
    </>
  );
};
