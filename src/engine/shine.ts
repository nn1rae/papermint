import { prefersLowGraphics, prefersReducedMotion } from './motion';

/** The light would redraw every hologram on each frame, which is too much for a slow device. */
const isStill = () => prefersReducedMotion() || prefersLowGraphics();

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

/**
 * Every hologram has its own light, and it follows the pointer only over the paper that the hologram
 * is on. x and y are parts of that paper, depth is how many windows a finger scrolled down, and turn
 * counts the times that somebody tipped the light by hand: those two are the same for all of them.
 */
const REST = { x: 0.5, y: 0.3 };
const shared = { depth: 0, turn: 0 };
type Light = typeof REST & typeof shared;
interface Lit {
  /** The paper that the hologram is on, or the hologram itself */
  paper: Element;
  light: Light;
  aim: typeof REST;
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
    let left = 0;
    const aim: Light = { ...lit.aim, ...shared };
    for (const part of Object.keys(aim) as (keyof Light)[]) {
      const step = aim[part] - lit.light[part];
      lit.light[part] += step * 0.13;
      left = Math.max(left, Math.abs(step));
    }
    if (left > 0.002) moved.push([sticker, lit]);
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

/** A finger has no way to point without pressing, so there the scroll moves the light. */
const onScroll = (event: Event) => {
  if (!window.matchMedia('(hover: none)').matches) return;
  const page = event.target instanceof Element ? event.target.scrollTop : window.scrollY;
  shared.depth = page / window.innerHeight;
  follow();
};

/** Puts a hologram under the light. The result takes it away again. */
export function catchLight(sticker: HTMLElement): () => void {
  if (stickers.size === 0) {
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('pointerdown', onPointer, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
  }
  const lit = { paper: sticker.closest(PAPERS) ?? sticker, light: { ...REST, ...shared }, aim: REST };
  stickers.set(sticker, lit);
  shine([[sticker, lit]]);
  return () => {
    stickers.delete(sticker);
    if (stickers.size > 0) return;
    window.removeEventListener('pointermove', onPointer);
    window.removeEventListener('pointerdown', onPointer);
    window.removeEventListener('scroll', onScroll, { capture: true });
  };
}
