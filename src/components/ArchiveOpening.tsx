import React, { useCallback, useLayoutEffect, useRef } from 'react';
import { soundEngine, type ScheduledCue } from '../engine/audio';
import type { CaseSummary } from '../engine/caseSummary';
import { prefersLowGraphics } from '../engine/motion';
import { caseSlot } from '../engine/storage';
import { useSkip, type OpeningProps } from './CaseOpening';
import { OutCard } from './OutCard';

export interface OpeningBox {
  next: CaseSummary;
  /** The tin, or the card of a box that is out already */
  place: HTMLElement;
  isOut: boolean;
}

/** Takes a box off its shelf, or goes back to the one that left this card. */
export function liftBox(next: CaseSummary, card?: HTMLElement): OpeningBox | null {
  const label = document.querySelector(`.deed-box[data-case-id="${caseSlot(next.id, next.replayVersion)}"]`);
  const place = card ?? label?.closest<HTMLElement>('.deed-tin');
  if (!place) return null;
  // A draw from the top of the page can pick a box that is far below.
  const { top, height } = place.getBoundingClientRect();
  const middle = top + height / 2;
  if (middle < 0 || middle > window.innerHeight) place.scrollIntoView({ block: 'center', behavior: 'instant' });
  return { next, place, isOut: Boolean(card) };
}

/** A copy that looks the same. The browser does not copy what is drawn on a canvas. */
function copyTin(tin: HTMLElement): HTMLElement {
  const copy = tin.cloneNode(true) as HTMLElement;
  const drawn = tin.querySelectorAll('canvas');
  copy.querySelectorAll('canvas').forEach((canvas, i) => {
    if (drawn[i].width) canvas.getContext('2d')?.drawImage(drawn[i], 0, 0);
  });
  copy.querySelectorAll('[data-case-id]').forEach((el) => el.removeAttribute('data-case-id'));
  // The slope of a label goes by its place on the shelf.
  const [from, to] = [tin, copy].map((el) => el.querySelector<HTMLElement>('.deed-tin__label')!);
  to.style.rotate = getComputedStyle(from).rotate;
  return copy;
}

/** When each thing happens, in ms. A box that is out already starts at the last step. */
const CARD_AT = 400;
const PEN_AT = 690;
const SIGNED_AT = 1000;
const THROUGH_AT = 1190;
const THROUGH_MS = 640;
/** How far above its tin the empty space starts, as .out-gap has it */
const HEADROOM = 18;

/**
 * The box leaves the shelf and a signed card takes its place. Then the camera goes through the gap, to the
 * case on the other side. Any click or key skips it.
 */
export const ArchiveOpening: React.FC<OpeningProps & { box: OpeningBox }> = ({ box, isReady, onDark, onDone }) => {
  const room = useRef<HTMLDivElement>(null);
  const cues = useRef<ScheduledCue[]>([]);
  const done = useRef(false);
  const latest = useRef({ onDark, onDone });
  latest.current = { onDark, onDone };

  const finish = useCallback(() => {
    if (done.current) return;
    done.current = true;
    latest.current.onDone();
  }, []);
  const skip = useCallback(() => {
    if (done.current) return;
    cues.current.forEach((cue) => cue.cancel());
    soundEngine.playArchiveArrive();
    finish();
  }, [finish]);
  useSkip(skip);

  useLayoutEffect(() => {
    const { place, isOut } = box;
    const find = (name: string) => room.current!.querySelector<HTMLElement>(`.archive-opening__${name}`)!;
    const [gap, tin, dark] = ['gap', 'tin', 'dark'].map(find);
    const card = gap.querySelector<HTMLElement>('.out-card')!;
    const archive = place.closest<HTMLElement>('.archive')!;
    const page = archive.closest<HTMLElement>('#root');
    const [width, height] = [window.innerWidth, window.innerHeight];

    const rect = place.getBoundingClientRect();
    const headroom = isOut ? 0 : HEADROOM;
    const from = { left: rect.left, top: rect.top - headroom, width: rect.width, height: rect.height + headroom };
    const put = (el: HTMLElement, { left, top, width: w, height: h }: typeof from) =>
      Object.assign(el.style, { left: `${left}px`, top: `${top}px`, width: `${w}px`, height: `${h}px` });
    put(gap, from);

    const moves: Animation[] = [];
    const move = (el: Element, frames: Keyframe[], delay: number, duration: number, easing = 'linear') => {
      const animation = el.animate(frames, { delay, duration, easing, fill: 'both' });
      moves.push(animation);
      return animation;
    };
    const say = (at: number, play: () => void, label: string) =>
      cues.current.push(soundEngine.schedule(at, play, { label: `ArchiveOpening:${label}` }));

    const copy = isOut ? null : copyTin(place);
    if (copy) {
      const lid = tin.querySelector('.archive-opening__lid')!;
      put(tin, rect);
      tin.insertBefore(copy, lid);
      const side = rect.left + rect.width / 2 < width / 2 ? 1 : -1;
      move(tin, [
        { transform: 'none', easing: 'cubic-bezier(0.6, 0, 0.3, 1)' },
        { transform: 'scale(1.13) rotateX(-9deg)', offset: 0.36, easing: 'cubic-bezier(0.5, 0, 0.9, 0.5)' },
        { transform: `translate(${side * width * 0.12}px, ${height - rect.top + rect.height * 2}px) scale(2.1) rotateX(-34deg) rotateZ(${side * 5}deg)` },
      ], 0, 650);
      move(card, [
        { transform: `translateY(${-from.height * 1.1}px) rotate(4deg)` },
        { transform: 'translateY(3px) rotate(-1deg)', offset: 0.82 },
        { transform: 'none' },
      ], CARD_AT, 320, 'cubic-bezier(0.4, 0, 0.6, 1)');
      move(card.querySelector('path')!, [
        { strokeDasharray: '1 1', strokeDashoffset: 1 },
        { strokeDasharray: '1 1', strokeDashoffset: 0 },
      ], PEN_AT, SIGNED_AT - PEN_AT, 'cubic-bezier(0.4, 0.1, 0.5, 1)');
      say(0, () => soundEngine.playTinPull(), 'tin');
      say(CARD_AT + 215, () => soundEngine.playOutCardDrop(), 'card');
      say(PEN_AT, () => soundEngine.playPenSignature('short'), 'sign');
    }

    // Not hidden, because it still has the focus.
    place.style.opacity = '0';

    const start = isOut ? 0 : THROUGH_AT;
    say(start, () => soundEngine.playArchiveDive(isOut), 'dive');
    move(card, [{ translate: '0 0' }, { translate: `0 ${from.height}px` }], start, 260, 'cubic-bezier(0.5, 0, 0.9, 0.5)');

    // The shelf and the gap grow around the same point, until the gap is wider than the screen.
    const x = from.left + from.width / 2;
    const y = from.top + from.height / 2;
    const scale = 1.15 * Math.max(width / from.width, height / from.height);
    const through = [
      { transform: 'none' },
      { transform: `translate(${width / 2 - x}px, ${height / 2 - y}px) scale(${scale})` },
    ];
    const easing = 'cubic-bezier(0.6, 0, 0.75, 0.6)';
    const at = archive.getBoundingClientRect();
    // To draw the whole shelf for this takes a moment, so it waits until the pen is down and nothing moves.
    const grow = window.setTimeout(() => {
      if (prefersLowGraphics()) return;
      Object.assign(archive.style, { transformOrigin: `${x - at.left}px ${y - at.top}px`, willChange: 'transform', zIndex: '1' });
      // The large shelf would make the page longer and wider.
      if (page) page.style.overflow = 'clip';
      const shelf = move(archive, through, start + 60, THROUGH_MS, easing);
      // Empty when neither has started yet.
      if (growth.startTime !== null) shelf.startTime = growth.startTime;
    }, isOut ? 0 : SIGNED_AT);
    const growth = move(gap, through, start + 60, THROUGH_MS, easing);
    // The page changes as soon as nobody can see it, so that the dark is short.
    move(dark, [{ opacity: 0 }, { opacity: 1 }], start + 60 + THROUGH_MS * 0.5, THROUGH_MS * 0.3).onfinish = () => latest.current.onDark();

    return () => {
      window.clearTimeout(grow);
      moves.forEach((animation) => animation.cancel());
      cues.current.forEach((cue) => cue.cancel());
      cues.current = [];
      copy?.remove();
      place.style.opacity = '';
      if (page) page.style.overflow = '';
      Object.assign(archive.style, { transformOrigin: '', willChange: '', zIndex: '' });
    };
  }, [box]);

  // The brief, or the desk of a case that is under way, comes from far away at the speed that the camera already has.
  useLayoutEffect(() => {
    if (!isReady || done.current) return;
    soundEngine.playArchiveArrive();
    const light = room.current!
      .querySelector('.archive-opening__dark')!
      .animate([{ opacity: 1 }, { opacity: 0 }], { delay: 120, duration: 380, easing: 'ease-in-out', fill: 'both' });
    const arrival = document.querySelector('main')?.animate(
      [
        { transform: 'scale(0.4)', opacity: 0 },
        { opacity: 1, offset: 0.2 },
        { transform: 'none', opacity: 1 },
      ],
      { duration: 620, easing: 'cubic-bezier(0.2, 0.6, 0.2, 1)' }
    );
    return () => {
      light.cancel();
      arrival?.cancel();
    };
  }, [isReady]);

  return (
    <div
      ref={room}
      className={`case-opening archive-opening ${isReady ? 'is-ready' : ''}`}
      aria-hidden="true"
      onClick={skip}
      onAnimationEnd={(e) => {
        if (e.animationName === 'case-opening-camera') finish();
      }}
    >
      <div className="archive-opening__gap out-gap">
        <OutCard caseDef={box.next} />
      </div>
      {!box.isOut && (
        <div className="archive-opening__tin">
          <div className="archive-opening__lid" />
        </div>
      )}
      <div className="archive-opening__dark" />
    </div>
  );
};
