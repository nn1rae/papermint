import { soundEngine } from './audio';
import { prefersReducedMotion } from './motion';
import { rollPencil } from './pencilRoll';
import { paperMoved } from './shine';

/** How far a thing is from its own place, and how it is held */
export interface Pose {
  x: number;
  y: number;
  turn: number;
  size: number;
}

/** A thing that moves as if it has a weight. It always goes to its aim, and never past the hand for long. */
export interface Loose {
  el: HTMLElement;
  at: Pose;
  speed: Pose;
  aim: Pose;
  /** Where the hand holds it, from its middle. Nobody holds it without one. */
  grip?: { x: number; y: number };
  /** The turn that the style sheet gives it */
  lies: number;
  /** Seconds before it starts to move */
  wait: number;
  onFrame?: (at: Pose) => void;
}

const STILL: Pose = { x: 0, y: 0, turn: 0, size: 0 };
const HOME: Pose = { x: 0, y: 0, turn: 0, size: 1 };
const PARTS = Object.keys(HOME) as (keyof Pose)[];
/** The size of a thing in the hand, which is nearer to the eye than the desk */
export const HELD = 1.045;

const moving = new Set<Loose>();
let frame = 0;
let last = 0;

export const isHome = (pose: Pose) => PARTS.every((part) => pose[part] === HOME[part]);

export function makeLoose(el: HTMLElement, from: Partial<Pose> = {}): Loose {
  return { el, at: { ...HOME, ...from }, speed: { ...STILL }, aim: { ...HOME }, lies: parseFloat(getComputedStyle(el).rotate) || 0, wait: 0 };
}

/** Moves a thing by this many seconds. True while it has not come to rest. */
export function moveOn(loose: Loose, seconds: number): boolean {
  const { at, speed, aim, grip } = loose;
  if (loose.wait > 0) {
    loose.wait -= seconds;
    return true;
  }
  // A paper swings from the corner that the hand holds.
  const swing = grip ? Math.min(16, Math.max(-16, speed.x * 0.011 + (grip.x * speed.y - grip.y * speed.x) * 0.00007)) : 0;
  const pull = (part: keyof Pose, to: number, stiff: number, damp: number) => {
    speed[part] += ((to - at[part]) * stiff - speed[part] * damp) * seconds;
    at[part] += speed[part] * seconds;
  };
  const [stiff, damp] = grip ? [520, 34] : [230, 20];
  pull('x', aim.x, stiff, damp);
  pull('y', aim.y, stiff, damp);
  pull('turn', aim.turn + swing, 210, 13);
  pull('size', aim.size, 300, 18);
  const left = PARTS.reduce((sum, part) => sum + (Math.abs(aim[part] - at[part]) + Math.abs(speed[part]) * 0.1) * (part === 'size' ? 100 : 1), 0);
  return Boolean(grip) || left > 0.3;
}

function draw(loose: Loose) {
  const { el, at, lies } = loose;
  el.style.translate = `${at.x.toFixed(1)}px ${at.y.toFixed(1)}px`;
  el.style.rotate = `${(lies + at.turn).toFixed(2)}deg`;
  el.style.scale = at.size.toFixed(3);
  loose.onFrame?.(at);
}

function rest(loose: Loose) {
  moving.delete(loose);
  loose.at = { ...loose.aim };
  loose.speed = { ...STILL };
  draw(loose);
  if (!isHome(loose.aim)) return;
  // At home the style sheet has it back.
  for (const name of ['translate', 'rotate', 'scale']) loose.el.style.removeProperty(name);
  loose.el.classList.remove('is-loose');
}

function step(now: number) {
  // A frame can carry a time from before `send`, and time that runs back throws things away.
  const seconds = Math.min(0.032, Math.max(0, now - last) / 1000);
  last = now;
  for (const loose of moving) {
    if (!loose.el.isConnected) moving.delete(loose);
    else if (moveOn(loose, seconds)) draw(loose);
    else rest(loose);
  }
  paperMoved();
  frame = moving.size > 0 ? requestAnimationFrame(step) : 0;
}

/** Sends a thing to its aim. With reduced motion it is there at once. */
export function send(loose: Loose, aim: Partial<Pose> = {}) {
  Object.assign(loose.aim, aim);
  loose.el.classList.add('is-loose');
  if (prefersReducedMotion()) {
    loose.wait = 0;
    rest(loose);
    paperMoved();
    return;
  }
  moving.add(loose);
  if (frame) return;
  last = performance.now();
  frame = requestAnimationFrame(step);
}

const sharpenedOf = (el: HTMLElement): number => Number(el.dataset.sharpened) || 0;

export function takeHold(loose: Loose, clientX: number, clientY: number) {
  const box = loose.el.getBoundingClientRect();
  loose.grip = { x: clientX - box.left - box.width / 2, y: clientY - box.top - box.height / 2 };
  loose.wait = 0;
  loose.el.classList.add('is-held');
  if (loose.el.dataset.loose === 'pencil') soundEngine.playPencilLift(sharpenedOf(loose.el));
  else soundEngine.playCardPickup();
}

export function letGo(loose: Loose) {
  loose.grip = undefined;
  loose.el.classList.remove('is-held');
}

/** The click at the end of a drag is not a choice. */
export function swallowClick() {
  const swallow = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };
  window.addEventListener('click', swallow, { capture: true, once: true });
  setTimeout(() => window.removeEventListener('click', swallow, true), 50);
}

/** Below this, a hand that moves a little only clicks. */
export const DRAG_FROM = 6;

/**
 * Everything on the desk with data-loose can be picked up, and goes back to its place when the hand lets
 * go. A click still opens it. The plate of the archive is screwed down. The result takes the hands away.
 */
export function deskInHand(desk: HTMLElement): () => void {
  const known = new WeakMap<Element, Loose>();
  const looseOf = (target: EventTarget | null) => {
    const el = target instanceof Element ? target.closest<HTMLElement>('[data-loose]') : null;
    if (!el) return;
    const loose = known.get(el) ?? makeLoose(el);
    known.set(el, loose);
    // An open case changes how the papers lie.
    if (!moving.has(loose)) loose.lies = parseFloat(getComputedStyle(el).rotate) || 0;
    if (el.dataset.loose === 'pencil') loose.onFrame ??= pencilRoller(el, loose);
    return loose;
  };
  const pencil = () => looseOf(desk.querySelector('[data-loose="pencil"]'));
  let end: (() => void) | undefined;

  const onDown = (e: PointerEvent) => {
    const loose = e.button === 0 && e.isPrimary ? looseOf(e.target) : undefined;
    if (!loose || end) return;
    const kind = loose.el.dataset.loose;
    if (kind === 'screwed') {
      soundEngine.playSignRattle();
      if (prefersReducedMotion()) return;
      loose.speed.turn += 30;
      loose.speed.y += 45;
      return send(loose);
    }
    const from = { x: e.clientX - loose.at.x, y: e.clientY - loose.at.y };
    const start = { x: e.clientX, y: e.clientY };
    const onMove = (move: PointerEvent) => {
      if (move.pointerId !== e.pointerId) return;
      if (!loose.grip) {
        if (Math.hypot(move.clientX - start.x, move.clientY - start.y) < DRAG_FROM) return;
        takeHold(loose, start.x, start.y);
      }
      const aim = { x: move.clientX - from.x, y: move.clientY - from.y, size: HELD };
      send(loose, aim);
      // The pencil only lies on the pass, so the pass slides away under it.
      const rider = kind === 'pass' ? pencil() : undefined;
      if (rider) send(rider, { x: aim.x * 0.3, y: aim.y * 0.3 });
    };
    const onUp = (up: PointerEvent) => {
      if (up.pointerId === e.pointerId) end?.();
    };
    end = () => {
      end = undefined;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      if (!loose.grip) return;
      letGo(loose);
      swallowClick();
      if (kind === 'pencil') soundEngine.playPencilSettle(sharpenedOf(loose.el));
      else soundEngine.playCardDrop();
      send(loose, HOME);
      const rider = kind === 'pass' ? pencil() : undefined;
      if (rider) send(rider, HOME);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };

  // It gives a little when the mouse comes to it.
  const onOver = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || e.buttons || prefersReducedMotion()) return;
    const loose = looseOf(e.target);
    if (!loose || loose.el.dataset.loose === 'screwed') return;
    if (e.relatedTarget instanceof Node && loose.el.contains(e.relatedTarget)) return;
    if (loose.el.dataset.loose === 'pencil') loose.speed.y += 70;
    else loose.speed.turn += 11;
    send(loose, { size: 1.015 });
  };
  const onOut = (e: PointerEvent) => {
    const loose = e.pointerType === 'mouse' ? looseOf(e.target) : undefined;
    if (!loose || loose.grip || (e.relatedTarget instanceof Node && loose.el.contains(e.relatedTarget))) return;
    if (!isHome(loose.aim)) send(loose, HOME);
  };

  desk.addEventListener('pointerdown', onDown);
  desk.addEventListener('pointerover', onOver);
  desk.addEventListener('pointerout', onOut);
  return () => {
    end?.();
    desk.removeEventListener('pointerdown', onDown);
    desk.removeEventListener('pointerover', onOver);
    desk.removeEventListener('pointerout', onOut);
  };
}

/** A pencil has six sides, so it rolls from one to the next on the desk, and clicks softly on each. */
function pencilRoller(el: HTMLElement, loose: Loose) {
  let side = 0;
  let held = false;
  return ({ x, y }: Pose) => {
    if (loose.grip) {
      held = true;
      return;
    }
    const lies = (loose.lies * Math.PI) / 180;
    const now = rollPencil(el, y * Math.cos(lies) - x * Math.sin(lies));
    if (!held && now !== side) soundEngine.playPencilRoll(sharpenedOf(el));
    held = false;
    side = now;
  };
}
