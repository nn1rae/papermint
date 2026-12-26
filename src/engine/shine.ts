import { prefersLowGraphics, prefersReducedMotion } from './motion';

/** The light would redraw every hologram on each frame, which is too much for a slow device. */
const isStill = () => prefersReducedMotion() || prefersLowGraphics();

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

/**
 * One light shines on every hologram, and they all change at the same moment. A sticker that
 * changed on its own would look like a hint about its paper.
 *
 * x and y are parts of the window, depth is how many windows the player scrolled down, and turn
 * counts the times that somebody tipped the light by hand.
 */
const light = { x: 0.5, y: 0.3, depth: 0, turn: 0 };
const aim = { ...light };
const stickers = new Set<HTMLElement>();
let frame = 0;

/** 0 is the side that looks genuine, and 1 is the side that says VOID. It starts on 0. */
export function flipAt({ x, y, depth, turn }: typeof light): number {
  const lean = (x - 0.5) * 2.4 + (y - 0.3) * 1.2 + depth * 0.84 + turn;
  return clamp(0.5 - 7 * Math.cos(lean * Math.PI), 0, 1);
}

/** Writes only what changed, because each write makes the browser work out the styles again. */
function write({ style }: HTMLElement, name: string, value: string) {
  if (style.getPropertyValue(name) !== value) style.setProperty(name, value);
}

function shine() {
  const { innerWidth: width, innerHeight: height } = window;
  const flip = flipAt(light).toFixed(2);
  // Read every place first and write after that, or the browser lays out the page once per sticker.
  const places = [...stickers].map((sticker) => [sticker, sticker.getBoundingClientRect()] as const);
  for (const [sticker, box] of places) {
    // Also off the screen: with reduced motion nothing runs again when a sticker scrolls into view.
    write(sticker, '--flip', flip);
    if (!box.width || box.bottom < 0 || box.top > height) continue;
    const dx = light.x - (box.left + box.width / 2) / width;
    const dy = light.y - (box.top + box.height / 2) / height;
    const shine = (dx * 230 + dy * 170 + light.turn * 130 + 20).toFixed(0);
    // Only the layers that move. On the whole sticker, every layer would read its pictures again.
    const layers = sticker.querySelectorAll<HTMLElement>('.holo__foil, .holo__ring, .holo__glare');
    for (const layer of layers.length ? layers : [sticker]) write(layer, '--shine', shine);
    const glare = sticker.querySelector<HTMLElement>('.holo__glare');
    if (!glare) continue;
    write(glare, '--glare-x', `${clamp(50 + dx * 160, -10, 110).toFixed(0)}%`);
    write(glare, '--glare-y', `${clamp(50 + dy * 160, -10, 110).toFixed(0)}%`);
  }
}

function glide() {
  let left = 0;
  for (const part of Object.keys(light) as (keyof typeof light)[]) {
    const step = aim[part] - light[part];
    light[part] += step * 0.13;
    left = Math.max(left, Math.abs(step));
  }
  shine();
  frame = left > 0.002 ? requestAnimationFrame(glide) : 0;
}

function follow() {
  if (frame || stickers.size === 0) return;
  // With reduced motion or simpler graphics the light stays where it is, until somebody tips it.
  if (!isStill()) frame = requestAnimationFrame(glide);
}

/** Half a turn shows the other side. A whole turn only passes over it. */
export function tipLight(turns: 1 | 2 = 1) {
  aim.turn += turns;
  if (isStill()) {
    light.turn = aim.turn;
    shine();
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
  aim.x = event.clientX / window.innerWidth;
  aim.y = event.clientY / window.innerHeight;
  follow();
  lean(event);
};

const onScroll = (event: Event) => {
  const page = event.target instanceof Element ? event.target.scrollTop : window.scrollY;
  aim.depth = page / window.innerHeight;
  follow();
};

/** Puts a hologram under the light. The result takes it away again. */
export function catchLight(sticker: HTMLElement): () => void {
  if (stickers.size === 0) {
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('pointerdown', onPointer, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
  }
  stickers.add(sticker);
  shine();
  return () => {
    stickers.delete(sticker);
    if (stickers.size > 0) return;
    window.removeEventListener('pointermove', onPointer);
    window.removeEventListener('pointerdown', onPointer);
    window.removeEventListener('scroll', onScroll, { capture: true });
  };
}
