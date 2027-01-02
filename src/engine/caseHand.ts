import { soundEngine } from './audio';
import { DRAG_FROM, letGo, makeLoose, send, swallowClick, takeHold, type Loose } from './loose';

/** Every card keeps at least this much of itself in sight. */
const EDGE = 11;
/** The pile comes out as one stack, and opens like a fan when it is in the hand. */
const FAN_AT = 190;
/** The stack is clear of the case on top, which goes back behind the cards. */
const CLEAR_AT = 330;
/** To put it back, the fan closes first. Then the stack goes under as one. */
const UNDER_AT = 150;
const GATHER_MS = 520;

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

/** The nearest of the places in the hand, for a card that is carried along it */
export function placeAt(x: number, places: readonly number[]): number {
  const off = places.map((place) => Math.abs(place - x));
  return off.indexOf(Math.min(...off));
}

/**
 * The card under a finger that slides. It starts from the card that the finger came down on, and the first
 * and the last card come up a little before the edges, so the card that is up stays under the finger.
 */
export function slideTo(x: number, from: { x: number; i: number }, last: number, width: number, card: number): number {
  const edge = card / 4;
  const to =
    x < from.x
      ? from.i - (from.i * (from.x - x)) / Math.max(1, from.x - edge)
      : from.i + ((last - from.i) * (x - from.x)) / Math.max(1, width - edge - from.x);
  return Math.round(clamp(to, 0, last));
}

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

export interface Hand {
  /** Puts the cards on the pile again. The result says how many milliseconds that takes. */
  gather: () => number;
  drop: () => void;
}

/** Deals the cards of a list out of the pile, and lets the player run along them, lift one, and carry it to the lamp or to another place. */
export function holdHand(list: HTMLElement, lamp: HTMLElement | null, isStill: boolean, onOrder: (caseIds: string[]) => void): Hand {
  const cards = [...list.children].filter((li): li is HTMLElement => li instanceof HTMLElement);
  const last = cards.length - 1;
  // A finger needs no wide gap beside the card that is up, and the gap would push that card away from it.
  const isEven = window.matchMedia('(hover: none)').matches;
  const leftsFor = (i: number) => spread(cards.length, width, card, isEven ? -1 : i);
  let loose: Loose[] = [];
  let fan = 0;
  let lefts: number[] = [];
  let width = 0;
  let card = 0;
  let up = -1;
  let isLeaving = false;
  let carried: Loose | undefined;
  let press: { x: number; y: number; aimX: number; aimY: number; touch: boolean; from: number; slidAt: number; hasSlid?: boolean } | undefined;

  const measure = () => {
    width = list.clientWidth;
    card = Math.round(clamp(Math.min(width * (width < 600 ? 0.42 : 0.27), window.innerHeight * 0.26), 143, 224) / 13) * 13;
    list.style.setProperty('--card', `${card}px`);
    // The one that is up shows all of its words.
    list.style.height = `${Math.max(0, ...cards.map((li) => li.offsetHeight)) - 14}px`;
  };
  const lay = () => {
    window.clearTimeout(fan);
    lefts = leftsFor(up);
    loose.forEach((it, i) => {
      // Without the gap, the cards on both sides lie lower the further away they are, so each one shows an edge.
      const under = isEven && i > up && up >= 0 ? 2 * up - i + cards.length : i + 1;
      cards[i].style.zIndex = `${i === up ? cards.length * 2 : under}`;
      if (it === carried) return;
      const off = i - last / 2;
      // Held in one hand, so the outer cards lie lower.
      const fall = (off / Math.max(1, last / 2)) ** 2 * (width < 600 ? 12 : 24);
      const isUp = i === up;
      send(it, { x: lefts[i], y: fall - (isUp ? 30 : 0), turn: isUp ? 0 : (off / Math.max(1, last)) * 10, size: isUp ? 1.05 : 1 });
    });
  };
  const raise = (i: number) => {
    if (i === up || isLeaving) return;
    up = i;
    if (i >= 0) soundEngine.playHandRiffle(last > 0 ? ((i / last) * 2 - 1) * 0.5 : 0);
    lay();
  };
  /** The card that is up goes to another place, and the others make room. */
  const moveTo = (to: number) => {
    if (to === up) return;
    cards.splice(to, 0, ...cards.splice(up, 1));
    loose.splice(to, 0, ...loose.splice(up, 1));
    raise(to);
  };
  const tellOrder = () => onOrder(cards.map((li) => li.querySelector<HTMLElement>('[data-case-id]')!.dataset.caseId!));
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
  /** No hand squares a stack up quite straight. */
  const askew = (i: number) => ((i * 37) % 5) - 2;
  const stack = () =>
    loose.forEach((it, i) => send(it, { x: (width - card) / 2 + askew(i) * 1.5, y: -8 - i * 0.7, turn: askew(i) * 0.6, size: 1 }));
  let lifting: Animation | undefined;
  /** The case on top is held up at its edge while the stack goes past below it. */
  const liftTop = (from: number, until: number, ms: number) => {
    lifting = lamp?.querySelector('.desk-case__top')?.animate(
      [
        { translate: '0 0', rotate: '0deg', easing: 'ease-out' },
        { translate: '0 -9px', rotate: '-1.1deg', offset: from / ms, easing: 'linear' },
        { translate: '0 -9px', rotate: '-1.1deg', offset: until / ms, easing: 'cubic-bezier(0.5, 0, 0.9, 0.6)' },
        { translate: '0 0', rotate: '0deg' },
      ],
      ms
    );
  };

  measure();
  const places = cards.map(pilePlace);
  loose = cards.map((li, i) => makeLoose(li, places[i]));
  let outside = 0;
  if (isStill) lay();
  else {
    slideUnder(true);
    liftTop(70, 230, 340);
    stack();
    fan = window.setTimeout(lay, FAN_AT);
    outside = window.setTimeout(() => slideUnder(false), CLEAR_AT);
  }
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
    press = { x: e.clientX, y: e.clientY, aimX: lefts[i], aimY: loose[i].aim.y, touch, from: i, slidAt: along(e) };
    if (shows) window.addEventListener('pointerup', swallowClick, { once: true });
  };
  const onMove = (e: PointerEvent) => {
    if (carried && press) {
      send(carried, { x: press.aimX + e.clientX - press.x, y: press.aimY + e.clientY - press.y });
      lamp?.classList.toggle('is-lit', overLamp(e));
      // Above the hand or below it, the card has its old place.
      const box = list.getBoundingClientRect();
      const isIn = !overLamp(e) && e.clientY > box.top && e.clientY < box.bottom;
      moveTo(isIn ? placeAt(carried.aim.x, cards.map((_, i) => leftsFor(i)[i])) : press.from);
      return;
    }
    if (!press) {
      if (e.pointerType === 'mouse' && indexOf(e.target) >= 0) raise(cardAt(along(e), lefts, card, up));
      return;
    }
    const [dx, dy] = [e.clientX - press.x, e.clientY - press.y];
    if (up >= 0 && (press.touch ? -dy > DRAG_FROM * 2 && -dy > Math.abs(dx) : Math.hypot(dx, dy) > DRAG_FROM)) {
      carried = loose[up];
      // It may have come here under a finger that slid, so the hand takes it where the finger is now.
      if (press.touch) Object.assign(press, { x: e.clientX, y: e.clientY });
      Object.assign(press, { aimX: carried.aim.x, aimY: carried.aim.y, from: up });
      takeHold(carried, press.x, press.y);
      send(carried, { size: 1.09 });
    } else if (press.touch && Math.abs(dx) > DRAG_FROM) {
      press.hasSlid = true;
      const to = slideTo(along(e), { x: press.slidAt, i: press.from }, last, width, card);
      // From each card the finger can go up as well, and lift it.
      if (to !== up) Object.assign(press, { x: e.clientX, y: e.clientY });
      raise(to);
    }
  };
  const onUp = (e: PointerEvent) => {
    const from = press?.from;
    const hasSlid = press?.hasSlid;
    press = undefined;
    if (!carried) {
      if (hasSlid) swallowClick();
      return;
    }
    const it = carried;
    carried = undefined;
    letGo(it);
    lamp?.classList.remove('is-lit');
    if (e.type === 'pointerup' && overLamp(e)) it.el.querySelector('button')?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    else {
      soundEngine.playCardDrop();
      if (e.type !== 'pointerup') moveTo(from!);
      lay();
      if (up !== from) tellOrder();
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
    if (e.shiftKey && up >= 0) {
      moveTo(clamp(to, 0, last));
      return tellOrder();
    }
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
      if (isStill) return 0;
      isLeaving = true;
      [fan, outside].forEach(window.clearTimeout, window);
      stack();
      liftTop(UNDER_AT + 40, GATHER_MS - 110, GATHER_MS);
      fan = window.setTimeout(() => {
        slideUnder(true);
        list.closest('.case-hand')?.classList.add('is-leaving');
        loose.forEach((it, i) => send(it, { ...pilePlace(cards[i]), turn: askew(i) * 0.3 }));
      }, UNDER_AT);
      return GATHER_MS;
    },
    drop: () => {
      [fan, outside].forEach(window.clearTimeout, window);
      lifting?.cancel();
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
