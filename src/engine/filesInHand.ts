import { soundEngine } from './audio';
import { DRAG_FROM, HELD, letGo, makeLoose, send, swallowClick, takeHold, type Loose } from './loose';

/** A finger that stays this long takes the file. One that moves sooner scrolls the page. */
const HOLD_MS = 320;
/** Near the top or the bottom of the window, the page comes along. */
const EDGE = 80;
const HOME = { x: 0, y: 0, turn: 0, size: 1 };

const idOf = (spot: HTMLElement) => spot.querySelector<HTMLElement>('[data-doc-id]')!.dataset.docId!;

/** The list with one thing taken out and put back in at another place */
export function movedTo<T>(things: readonly T[], from: number, to: number): T[] {
  const rest = things.filter((_, i) => i !== from);
  rest.splice(to, 0, things[from]);
  return rest;
}

/**
 * Lets the player put the files on the desk in another order: with a mouse, with a finger that waits first,
 * or with Shift and an arrow key. `onOrder` must have drawn the new order when it returns.
 */
export function filesInHand(list: HTMLElement, onOrder: (ids: string[]) => void): () => void {
  const known = new WeakMap<HTMLElement, Loose>();
  const looseOf = (spot: HTMLElement) => {
    const loose = known.get(spot) ?? makeLoose(spot);
    known.set(spot, loose);
    return loose;
  };
  const spotsNow = () => [...list.querySelectorAll<HTMLElement>('.paper-spot')];
  let drop: ((isCancelled: boolean) => void) | undefined;
  let isHeld = false;

  /** Every file glides from where it is now to its place in the new order. */
  const commit = (spots: HTMLElement[], from: number, to: number) => {
    const before = spots.map((spot) => ({ x: spot.offsetLeft, y: spot.offsetTop }));
    onOrder(movedTo(spots, from, to).map(idOf));
    // All of them are measured before the first one moves, or the browser lays the page out again for each file.
    const files = spots.map(looseOf);
    const after = spots.map((spot) => ({ x: spot.offsetLeft, y: spot.offsetTop }));
    files.forEach((loose, i) => {
      loose.at.x += before[i].x - after[i].x;
      loose.at.y += before[i].y - after[i].y;
      send(loose, HOME);
    });
  };

  const onDown = (e: PointerEvent) => {
    const spot = e.target instanceof Element ? e.target.closest<HTMLElement>('.paper-spot') : null;
    if (!spot || e.button !== 0 || !e.isPrimary || drop) return;
    const spots = spotsNow();
    const from = spots.indexOf(spot);
    const places = spots.map((el) => ({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight }));
    const loose = looseOf(spot);
    const start = { x: e.clientX - loose.at.x, y: e.clientY - loose.at.y + window.scrollY };
    let hand = { x: e.clientX, y: e.clientY };
    let to = from;
    let frame = 0;

    const carry = () => {
      const over = hand.y < EDGE ? hand.y - EDGE : Math.max(0, hand.y - window.innerHeight + EDGE);
      if (over) window.scrollBy({ top: over / 6, behavior: 'instant' });
      const box = list.getBoundingClientRect();
      send(loose, { x: hand.x - start.x, y: hand.y + window.scrollY - start.y, size: HELD });
      const [x, y] = [hand.x - box.left, hand.y - box.top];
      const under = places.findIndex((p) => x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h);
      if (under >= 0 && under !== to) {
        to = under;
        // The others make room, so the player sees where it will lie.
        movedTo(spots, from, to).forEach((el, i) => {
          const own = places[spots.indexOf(el)];
          if (el !== spot) send(looseOf(el), { x: places[i].x - own.x, y: places[i].y - own.y });
        });
      }
      frame = requestAnimationFrame(carry);
    };
    const take = () => {
      if (isHeld) return;
      isHeld = true;
      // The others are measured now, for the same reason.
      spots.forEach(looseOf);
      takeHold(loose, e.clientX, e.clientY);
      carry();
    };
    const timer = e.pointerType === 'mouse' ? 0 : window.setTimeout(take, HOLD_MS);

    const onMove = (move: PointerEvent) => {
      if (move.pointerId !== e.pointerId) return;
      hand = { x: move.clientX, y: move.clientY };
      if (isHeld || Math.hypot(hand.x - e.clientX, hand.y - e.clientY) < DRAG_FROM) return;
      if (e.pointerType === 'mouse') take();
      else window.clearTimeout(timer);
    };
    const onUp = (up: PointerEvent) => {
      if (up.pointerId === e.pointerId) drop?.(up.type === 'pointercancel');
    };
    drop = (isCancelled) => {
      drop = undefined;
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      if (!isHeld) return;
      isHeld = false;
      letGo(loose);
      swallowClick();
      soundEngine.playCardDrop();
      if (isCancelled || to === from) spots.forEach((el) => send(looseOf(el), HOME));
      else commit(spots, from, to);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && isHeld) return drop?.(true);
    const by = e.shiftKey && !drop ? { ArrowLeft: -1, ArrowRight: 1 }[e.key] : undefined;
    const spots = spotsNow();
    const from = spots.findIndex((spot) => spot.contains(document.activeElement));
    if (!by || from < 0) return;
    e.preventDefault();
    if (!spots[from + by]) return;
    soundEngine.playCardDrop();
    commit(spots, from, from + by);
  };
  // While a finger holds a file, the page must not scroll away under it, and no menu may open.
  const keep = (e: Event) => {
    if (isHeld && e.cancelable) e.preventDefault();
  };

  list.addEventListener('pointerdown', onDown);
  list.addEventListener('touchmove', keep, { passive: false });
  list.addEventListener('contextmenu', keep);
  window.addEventListener('keydown', onKey);
  return () => {
    drop?.(true);
    list.removeEventListener('pointerdown', onDown);
    list.removeEventListener('touchmove', keep);
    list.removeEventListener('contextmenu', keep);
    window.removeEventListener('keydown', onKey);
  };
}
