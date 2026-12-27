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
}
const PAPERS = '[data-lean], .white-sheet, .claim, .visitor, .intake__paper';
const stickers = new Map<HTMLElement, Lit>();
let frame = 0;

/** 0 is the side that looks genuine, and 1 is the side that says VOID. It starts on 0. */
export function flipAt({ x, y, depth, turn }: Light): number {
  const lean = (x - 0.5) * 2.4 + (y - 0.3) * 1.2 + depth * 0.84 + turn;
  return clamp(0.5 - 7 * Math.cos(lean * Math.PI), 0, 1);
}

/** Writes only what changed, because each write makes the browser work out the styles again. */
function write({ style }: HTMLElement, name: string, value: string) {
  if (style.getPropertyValue(name) !== value) style.setProperty(name, value);
}

function shine(moved: Iterable<[HTMLElement, Lit]>) {
  // Read every place first and write after that, or the browser lays out the page once per sticker.
  const places = [...moved].map(
    ([sticker, { paper, light }]) =>
      [sticker, light, sticker.getBoundingClientRect(), paper.getBoundingClientRect()] as const
  );
  for (const [sticker, light, box, around] of places) {
    // Also off the screen: with reduced motion nothing runs again when a sticker scrolls into view.
    write(sticker, '--flip', flipAt(light).toFixed(2));
    if (!box.width || box.bottom < 0 || box.top > window.innerHeight) continue;
    const dx = light.x - (box.left + box.width / 2 - around.left) / around.width;
    const dy = light.y - (box.top + box.height / 2 - around.top) / around.height;
    const shine = (dx * 230 + dy * 170 + light.depth * 170 + light.turn * 130 + 20).toFixed(0);
    // Only the layers that move. On the whole sticker, every layer would read its pictures again.
    for (const layer of sticker.querySelectorAll<HTMLElement>('[data-shine]')) write(layer, '--shine', shine);
    const glare = sticker.querySelector<HTMLElement>('.holo__glare');
    if (!glare) continue;
    write(glare, '--glare-x', `${clamp(50 + dx * 160, -10, 110).toFixed(0)}%`);
    write(glare, '--glare-y', `${clamp(50 + dy * 160, -10, 110).toFixed(0)}%`);
  }
}

function glide() {
  const moved: [HTMLElement, Lit][] = [];
  for (const [sticker, lit] of stickers) {
    const aim: Light = { x: lit.aim.x + tilt.x, y: lit.aim.y + tilt.y, depth: shared.depth + lit.scrolled, turn: shared.turn };
    const parts = Object.keys(aim) as (keyof Light)[];
    // A step too small to draw waits, or a slow light would move unseen and then jump.
    if (parts.every((part) => Math.abs(aim[part] - lit.light[part]) <= 0.002)) continue;
    for (const part of parts) lit.light[part] += (aim[part] - lit.light[part]) * 0.13;
    moved.push([sticker, lit]);
  }
  shine(moved);
  frame = moved.length ? requestAnimationFrame(glide) : 0;
}

function follow() {
  if (frame || stickers.size === 0) return;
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

/* ---------- Papers lean a little under the mouse ---------- */
let leaning: HTMLElement | null = null;

function lean(event: PointerEvent) {
  const paper =
    event.pointerType === 'mouse' && event.target instanceof Element && !isStill()
      ? event.target.closest<HTMLElement>('[data-lean]')
      : null;
  if (leaning && leaning !== paper) {
    leaning.style.removeProperty('--lean-x');
    leaning.style.removeProperty('--lean-y');
  }
  leaning = paper;
  if (!paper) return;
  const box = paper.getBoundingClientRect();
  const most = Number(paper.dataset.lean);
  paper.style.setProperty('--lean-y', `${(((event.clientX - box.left) / box.width - 0.5) * most).toFixed(2)}deg`);
  paper.style.setProperty('--lean-x', `${((0.5 - (event.clientY - box.top) / box.height) * most).toFixed(2)}deg`);
}

const onPointer = (event: PointerEvent) => {
  for (const lit of stickers.values()) {
    if (!lit.paper.contains(event.target as Node)) {
      lit.aim = REST;
      continue;
    }
    const box = lit.paper.getBoundingClientRect();
    lit.aim = { x: (event.clientX - box.left) / box.width, y: (event.clientY - box.top) / box.height };
  }
  follow();
  lean(event);
};

const isTouch = () => window.matchMedia('(hover: none)').matches;

/** The scroll moves the light too, unless a gyroscope does it. Papers that lean have the mouse for that. */
const onScroll = (event: Event) => {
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
    // Safari remembers the answer, so a second time it does not show the question again.
    if (askSafari()) window.addEventListener('click', onTap);
    else window.addEventListener('devicemotion', onMotion);
  }
  const lit = { paper: sticker.closest(PAPERS) ?? sticker, light: { ...REST, ...shared }, aim: REST, scrolled: 0 };
  stickers.set(sticker, lit);
  shine([[sticker, lit]]);
  return () => {
    stickers.delete(sticker);
    if (stickers.size > 0) return;
    window.removeEventListener('pointermove', onPointer);
    window.removeEventListener('pointerdown', onPointer);
    window.removeEventListener('scroll', onScroll, { capture: true });
    window.removeEventListener('click', onTap);
    window.removeEventListener('devicemotion', onMotion);
  };
}
