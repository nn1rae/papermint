import { prefersLowGraphics, prefersReducedMotion } from './motion';

/** The light would redraw every hologram on each frame, which is too much for a slow device. */
const isStill = () => prefersReducedMotion() || prefersLowGraphics();

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

/**
 * Every hologram has its own light, and it follows the pointer only over the paper that the hologram
 * is on. x and y are parts of that paper, depth is how many windows the player scrolled down, and turn
 * counts the times that somebody tipped the light by hand. Turn, and the depth of a finger, are the same
 * for all of them. With a mouse, papers that lean ignore the scroll, and the rest follow their own page.
 * A phone that turns in the hand moves x and y of all of them, by tilt.
 */
const REST = { x: 0.5, y: 0.3 };
const shared = { depth: 0, turn: 0 };
const tilt = { x: 0, y: 0 };
type Light = typeof REST & typeof shared;
interface Lit {
  /** The paper that the hologram is on, or the hologram itself */
  paper: Element;
  light: Light;
  aim: typeof REST;
  /** How many windows a mouse scrolled the page under this hologram */
  scrolled: number;
  layers: HTMLElement[];
  glare: HTMLElement | null;
  genuine: HTMLElement[];
  voids: HTMLElement[];
  box: DOMRect | null;
  around: DOMRect | null;
  boxEpoch: number;
  lastFlip: string;
  lastShine: string;
  lastGlareX: string;
  lastGlareY: string;
}
const PAPERS = '[data-lean], .white-sheet, .claim, .visitor, .intake__paper';
const stickers = new Map<HTMLElement, Lit>();
const paperRects = new WeakMap<Element, { epoch: number; rect: DOMRect }>();
let rectEpoch = 1;
let frame = 0;

function invalidateRects() {
  rectEpoch++;
}

/** A paper that the player moves has to be measured again. */
export const paperMoved = invalidateRects;

function getPaperRect(paper: Element): DOMRect {
  const cached = paperRects.get(paper);
  if (cached && cached.epoch === rectEpoch) return cached.rect;
  const rect = paper.getBoundingClientRect();
  paperRects.set(paper, { epoch: rectEpoch, rect });
  return rect;
}

/** 0 is the side that looks genuine, and 1 is the side that says VOID. It starts on 0. */
export function flipAt({ x, y, depth, turn }: Light): number {
  const lean = (x - 0.5) * 2.4 + (y - 0.3) * 1.2 + depth * 0.84 + turn;
  return clamp(0.5 - 7 * Math.cos(lean * Math.PI), 0, 1);
}

function shine(moved: Iterable<[HTMLElement, Lit]>) {
  const list = [...moved];
  // Refresh any stale rects in one read pass before writing any styles, avoiding forced synchronous layouts.
  for (const [sticker, lit] of list) {
    if (lit.boxEpoch !== rectEpoch || !lit.box || !lit.around) {
      lit.box = sticker.getBoundingClientRect();
      lit.around = lit.paper === sticker ? lit.box : getPaperRect(lit.paper);
      lit.boxEpoch = rectEpoch;
    }
  }

  for (const [sticker, lit] of list) {
    const { light, box, around } = lit;
    const flip = flipAt(light);
    const flipStr = flip.toFixed(2);
    // Also off the screen: with reduced motion nothing runs again when a sticker scrolls into view.
    if (lit.lastFlip !== flipStr) {
      lit.lastFlip = flipStr;
      sticker.style.setProperty('--flip', flipStr);
      const genuineOpacity = (1 - flip).toFixed(2);
      for (const el of lit.genuine) el.style.opacity = genuineOpacity;
      for (const el of lit.voids) el.style.opacity = flipStr;
    }
    if (!box || !around || !box.width || box.bottom < 0 || box.top > window.innerHeight) continue;
    const dx = light.x - (box.left + box.width / 2 - around.left) / around.width;
    const dy = light.y - (box.top + box.height / 2 - around.top) / around.height;
    const shineVal = (dx * 230 + dy * 170 + light.depth * 170 + light.turn * 130 + 20).toFixed(0);
    if (lit.lastShine !== shineVal) {
      lit.lastShine = shineVal;
      for (const layer of lit.layers) layer.style.setProperty('--shine', shineVal);
    }
    if (!lit.glare) continue;
    const gx = `${clamp(50 + dx * 160, -10, 110).toFixed(0)}%`;
    const gy = `${clamp(50 + dy * 160, -10, 110).toFixed(0)}%`;
    if (lit.lastGlareX !== gx) {
      lit.lastGlareX = gx;
      lit.glare.style.setProperty('--glare-x', gx);
    }
    if (lit.lastGlareY !== gy) {
      lit.lastGlareY = gy;
      lit.glare.style.setProperty('--glare-y', gy);
    }
  }
}

/* ---------- Papers lean a little under the mouse ---------- */
let leaningTarget: HTMLElement | null = null;
let pendingLean: { paper: HTMLElement | null; clientX: number; clientY: number } | null = null;

function flushLean() {
  if (!pendingLean) return;
  const { paper, clientX, clientY } = pendingLean;
  pendingLean = null;
  const target = paper?.firstElementChild instanceof HTMLElement ? paper.firstElementChild : null;
  if (leaningTarget && leaningTarget !== target) {
    leaningTarget.style.removeProperty('transform');
  }
  leaningTarget = target;
  if (!paper || !target) return;
  const box = getPaperRect(paper);
  if (!box.width || !box.height) return;
  const most = Number(paper.dataset.lean);
  const ry = (((clientX - box.left) / box.width - 0.5) * most).toFixed(2);
  const rx = ((0.5 - (clientY - box.top) / box.height) * most).toFixed(2);
  target.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
}

function glide() {
  frame = 0;
  const moved: [HTMLElement, Lit][] = [];
  for (const [sticker, lit] of stickers) {
    const aim: Light = { x: lit.aim.x + tilt.x, y: lit.aim.y + tilt.y, depth: shared.depth + lit.scrolled, turn: shared.turn };
    const parts = Object.keys(aim) as (keyof Light)[];
    // A step too small to draw waits, or a slow light would move unseen and then jump.
    if (parts.every((part) => Math.abs(aim[part] - lit.light[part]) <= 0.002)) continue;
    for (const part of parts) lit.light[part] += (aim[part] - lit.light[part]) * 0.13;
    moved.push([sticker, lit]);
  }
  // Read phase: ensure pending lean paper rect is cached before any DOM writes occur.
  if (pendingLean?.paper) getPaperRect(pendingLean.paper);
  if (moved.length) shine(moved);
  flushLean();
  if (moved.length) frame = requestAnimationFrame(glide);
}

function follow() {
  if (frame || (stickers.size === 0 && !pendingLean)) return;
  // With reduced motion or simpler graphics the light stays where it is, until somebody tips it.
  if (!isStill()) frame = requestAnimationFrame(glide);
}

/** Half a turn shows the other side. A whole turn only passes over it. */
export function tipLight(turns: 1 | 2 = 1) {
  shared.turn += turns;
  if (isStill()) {
    for (const { light } of stickers.values()) light.turn = shared.turn;
    shine(stickers);
  } else {
    follow();
  }
}

const onPointer = (event: PointerEvent) => {
  // A paper also moves when its page slides in or a row comes above it, and an old place would bend it far too much.
  invalidateRects();
  const target = event.target instanceof Node ? event.target : null;
  for (const lit of stickers.values()) {
    if (!target || !lit.paper.contains(target)) {
      lit.aim = REST;
      continue;
    }
    const box = lit.boxEpoch === rectEpoch && lit.around ? lit.around : getPaperRect(lit.paper);
    if (box.width && box.height) {
      lit.aim = { x: (event.clientX - box.left) / box.width, y: (event.clientY - box.top) / box.height };
    }
  }
  const paper =
    event.pointerType === 'mouse' && event.target instanceof Element && !isStill()
      ? event.target.closest<HTMLElement>('[data-lean]')
      : null;
  if (paper || leaningTarget) {
    pendingLean = { paper, clientX: event.clientX, clientY: event.clientY };
  }
  follow();
};

const isTouch = () => window.matchMedia('(hover: none)').matches;

/** The scroll moves the light too, unless a gyroscope does it. Papers that lean have the mouse for that. */
const onScroll = (event: Event) => {
  invalidateRects();
  if (lastTurn || isStill()) return;
  const page = event.target instanceof Element ? event.target.scrollTop : window.scrollY;
  const depth = page / window.innerHeight;
  if (isTouch()) shared.depth = depth;
  else
    for (const [sticker, lit] of stickers)
      if (!lit.paper.matches('[data-lean]') && (event.target as Node).contains(sticker)) lit.scrolled = depth;
  follow();
};

/* ---------- The light stays in the room when the phone turns, as on a card in a wallet ---------- */
/** When the gyroscope last spoke, or 0 if this device has none that we may read */
let lastTurn = 0;
/** After a turn the light comes back to rest slowly, so every way to hold the phone is a good one. */
const SETTLE_MS = 4000;

const onMotion = ({ rotationRate, timeStamp }: DeviceMotionEvent) => {
  // The browser gives degrees per second: alpha is around the width of the phone, beta around its height.
  const { alpha, beta } = rotationRate ?? {};
  if (alpha == null || beta == null || !isTouch()) return;
  // The gyroscope stops while the page is hidden, and that gap is not a turn.
  const ms = lastTurn ? clamp(timeStamp - lastTurn, 0, 100) : 0;
  lastTurn = timeStamp;
  shared.depth = 0;
  const kept = Math.exp(-ms / SETTLE_MS);
  const radians = (ms / 1000) * (Math.PI / 180);
  // Light runs to the edge that comes up.
  tilt.x = tilt.x * kept - beta * radians;
  tilt.y = tilt.y * kept - alpha * radians;
  follow();
};

// Only Safari on iPhone and iPad has this, and it may ask only after a tap.
const askSafari = () =>
  (window.DeviceMotionEvent as unknown as { requestPermission?: () => Promise<string> } | undefined)?.requestPermission;

const onTap = () => {
  if (isStill()) return;
  window.removeEventListener('click', onTap);
  askSafari()?.call(DeviceMotionEvent)
    .then((answer) => {
      if (answer === 'granted' && stickers.size > 0) window.addEventListener('devicemotion', onMotion);
    })
    .catch(() => {}); // Without the gyroscope, the scroll still moves the light.
};

/** Puts a hologram under the light. The result takes it away again. */
export function catchLight(sticker: HTMLElement): () => void {
  if (stickers.size === 0) {
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('pointerdown', onPointer, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    window.addEventListener('resize', invalidateRects, { passive: true });
    // Safari remembers the answer, so a second time it does not show the question again.
    if (askSafari()) window.addEventListener('click', onTap);
    else window.addEventListener('devicemotion', onMotion);
  }
  const lit: Lit = {
    paper: sticker.closest(PAPERS) ?? sticker,
    light: { ...REST, ...shared },
    aim: REST,
    scrolled: 0,
    layers: [...sticker.querySelectorAll<HTMLElement>('[data-shine]')],
    glare: sticker.querySelector<HTMLElement>('.holo__glare'),
    genuine: [...sticker.querySelectorAll<HTMLElement>('.holo__genuine')],
    voids: [...sticker.querySelectorAll<HTMLElement>('.holo__void')],
    box: null,
    around: null,
    boxEpoch: 0,
    lastFlip: '',
    lastShine: '',
    lastGlareX: '',
    lastGlareY: '',
  };
  stickers.set(sticker, lit);
  shine([[sticker, lit]]);
  return () => {
    stickers.delete(sticker);
    if (stickers.size > 0) return;
    if (frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
    if (leaningTarget) {
      leaningTarget.style.removeProperty('transform');
      leaningTarget = null;
    }
    pendingLean = null;
    window.removeEventListener('pointermove', onPointer);
    window.removeEventListener('pointerdown', onPointer);
    window.removeEventListener('scroll', onScroll, { capture: true });
    window.removeEventListener('resize', invalidateRects);
    window.removeEventListener('click', onTap);
    window.removeEventListener('devicemotion', onMotion);
  };
}
