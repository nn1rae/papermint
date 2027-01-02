import { soundEngine } from './audio';
import { DRAG_FROM, letGo, makeLoose, send, swallowClick, takeHold, type Loose } from './loose';

/** Every card keeps at least this much of itself in sight. */
const EDGE = 11;
/** How long the cards take to come out from under the case on top, and to go back */
const DEAL_MS = 620;
const GATHER_MS = 380;

/** How far each card starts from the left. The one that is up has the room to show all of itself. */
export function spread(count: number, width: number, card: number, up: number): number[] {
  const room = Math.max(0, width - card);
  if (count < 2) return [room / 2];
  const even = room / (count - 1);
  const wide = up >= 0 && up < count - 1 && count > 2;
  const gap = wide ? Math.max(even, Math.min(card * 0.97, room - EDGE * (count - 2))) : even;
  const rest = wide ? (room - gap) / (count - 2) : even;
  let left = 0;
  return Array.from({ length: count }, (_, i) => {
    const here = left;
    left += i === up ? gap : rest;
    return here;
  });
}

/** The card under a mouse. The one that is up stays up until the mouse has left it, so nothing flickers. */
export function cardAt(x: number, lefts: readonly number[], card: number, up: number): number {
  if (up >= 0 && x >= lefts[up] && x <= lefts[up] + card) return up;
  return Math.max(0, lefts.filter((left) => x >= left).length - 1);
}

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

export interface Hand {
  /** Puts the cards on the pile again. The result says how many milliseconds that takes. */
  gather: () => number;
  drop: () => void;
}

/** Deals the cards of a list out of the pile, and lets the player run along them, lift one and carry it. */
export function holdHand(list: HTMLElement, lamp: HTMLElement | null, isStill: boolean): Hand {
  const cards = [...list.children].filter((li): li is HTMLElement => li instanceof HTMLElement);
  const last = cards.length - 1;
  let loose: Loose[] = [];
  let lefts: number[] = [];
  let width = 0;
  let card = 0;
  let up = -1;
  let carried: Loose | undefined;
  let press: { x: number; y: number; aimX: number; aimY: number; touch: boolean } | undefined;

  const measure = () => {
    width = list.clientWidth;
    card = Math.round(clamp(Math.min(width * (width < 600 ? 0.42 : 0.27), window.innerHeight * 0.26), 143, 224) / 13) * 13;
    list.style.setProperty('--card', `${card}px`);
    // The one that is up shows all of its words.
    list.style.height = `${Math.max(0, ...cards.map((li) => li.offsetHeight)) - 14}px`;
  };
  const lay = () => {
    lefts = spread(cards.length, width, card, up);
    loose.forEach((it, i) => {
      cards[i].style.zIndex = `${i === up ? cards.length + 1 : i + 1}`;
      if (it === carried) return;
      const off = i - last / 2;
      // Held in one hand, so the outer cards lie lower.
      const fall = (off / Math.max(1, last / 2)) ** 2 * (width < 600 ? 12 : 24);
      const isUp = i === up;
      send(it, { x: lefts[i], y: fall - (isUp ? 30 : 0), turn: isUp ? 0 : (off / Math.max(1, last)) * 10, size: isUp ? 1.05 : 1 });
    });
  };
  const raise = (i: number) => {
    if (i === up) return;
    up = i;
    if (i >= 0) soundEngine.playHandRiffle(last > 0 ? ((i / last) * 2 - 1) * 0.5 : 0);
    lay();
  };
  /** Under the case on top, and no larger than it, so that nothing sticks out */
  const pilePlace = (li: HTMLElement) => {
    const [pile, here] = [lamp?.getBoundingClientRect(), list.getBoundingClientRect()];
    if (!pile) return { x: (width - card) / 2, y: 0, size: 1 };
    return {
      x: pile.left - here.left + (pile.width - card) / 2,
      y: pile.top - here.top + (pile.height - li.offsetHeight) / 2,
      size: Math.min(1, (pile.height * 0.94) / li.offsetHeight, (pile.width * 0.94) / card),
    };
  };
  const desk = lamp?.closest('.office-desk__case');
  const slideUnder = (isUnder: boolean) => desk?.classList.toggle('is-over-hand', isUnder);

  measure();
  const places = cards.map(pilePlace);
  loose = cards.map((li, i) => Object.assign(makeLoose(li, places[i]), { wait: i * 0.026 }));
  slideUnder(!isStill);
  const outside = window.setTimeout(() => slideUnder(false), DEAL_MS);
  lay();
  soundEngine.playCardsTidy();

  const overLamp = (e: PointerEvent) => {
    const box = lamp?.getBoundingClientRect();
    return Boolean(box && e.clientX > box.left && e.clientX < box.right && e.clientY > box.top && e.clientY < box.bottom);
  };
  const indexOf = (target: EventTarget | null) => cards.findIndex((li) => target instanceof Node && li.contains(target));
  const along = (e: PointerEvent) => e.clientX - list.getBoundingClientRect().left;

  const onDown = (e: PointerEvent) => {
    const i = indexOf(e.target);
    if (e.button !== 0 || !e.isPrimary || i < 0) return;
    const touch = e.pointerType !== 'mouse';
    // The first tap shows what a card is, and the second opens it.
    const shows = touch && i !== up;
    raise(i);
    press = { x: e.clientX, y: e.clientY, aimX: lefts[i], aimY: loose[i].aim.y, touch };
    if (shows) window.addEventListener('pointerup', swallowClick, { once: true });
  };
  const onMove = (e: PointerEvent) => {
    if (carried && press) {
      send(carried, { x: press.aimX + e.clientX - press.x, y: press.aimY + e.clientY - press.y });
      lamp?.classList.toggle('is-lit', overLamp(e));
      return;
    }
    if (!press) {
      if (e.pointerType === 'mouse' && indexOf(e.target) >= 0) raise(cardAt(along(e), lefts, card, up));
      return;
    }
    const [dx, dy] = [e.clientX - press.x, e.clientY - press.y];
    if (up >= 0 && -dy > DRAG_FROM * 2 && -dy > Math.abs(dx)) {
      carried = loose[up];
      Object.assign(press, { aimX: carried.aim.x, aimY: carried.aim.y });
      takeHold(carried, press.x, press.y);
      send(carried, { size: 1.09 });
    } else if (Math.abs(dx) > DRAG_FROM) {
      // A finger goes along the cards at an even pace, however close they are.
      raise(press.touch ? clamp(Math.floor((along(e) / width) * cards.length), 0, last) : cardAt(along(e), lefts, card, up));
      press.x = press.touch ? press.x : e.clientX;
    }
  };
  const onUp = (e: PointerEvent) => {
    const wasTouch = press?.touch && Math.abs(e.clientX - press.x) > DRAG_FROM;
    press = undefined;
    if (!carried) {
      if (wasTouch) swallowClick();
      return;
    }
    const it = carried;
    carried = undefined;
    letGo(it);
    lamp?.classList.remove('is-lit');
    if (e.type === 'pointerup' && overLamp(e)) it.el.querySelector('button')?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    else {
      soundEngine.playCardDrop();
      lay();
    }
    // After the click above, which has to get through.
    swallowClick();
  };
  const onLeave = (e: PointerEvent) => {
    if (e.pointerType === 'mouse' && !press && !list.contains(document.activeElement)) raise(-1);
  };
  const onFocus = (e: FocusEvent) => raise(indexOf(e.target));
  const onKey = (e: KeyboardEvent) => {
    const to = { ArrowRight: up + 1, ArrowLeft: up - 1, Home: 0, End: last }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    cards[clamp(to, 0, last)].querySelector('button')?.focus({ preventScroll: true });
  };
  const onResize = () => {
    measure();
    lay();
  };

  list.addEventListener('pointerdown', onDown);
  list.addEventListener('pointerleave', onLeave);
  list.addEventListener('focusin', onFocus);
  list.addEventListener('keydown', onKey);
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onUp);
  window.addEventListener('resize', onResize);

  return {
    gather: () => {
      soundEngine.playHandGather(isStill);
      window.clearTimeout(outside);
      slideUnder(!isStill);
      loose.forEach((it, i) => {
        it.wait = i * 0.014;
        send(it, { ...pilePlace(cards[i]), turn: 0 });
      });
      return isStill ? 0 : GATHER_MS;
    },
    drop: () => {
      window.clearTimeout(outside);
      slideUnder(false);
      lamp?.classList.remove('is-lit');
      list.removeEventListener('pointerdown', onDown);
      list.removeEventListener('pointerleave', onLeave);
      list.removeEventListener('focusin', onFocus);
      list.removeEventListener('keydown', onKey);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      window.removeEventListener('resize', onResize);
    },
  };
}
