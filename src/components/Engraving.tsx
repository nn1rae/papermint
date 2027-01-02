import React, { useEffect, useRef } from 'react';
import { engrave, engraveForm, KIND_STEP, type Grain } from '../engine/engrave';
import { engraveFormGpu } from '../engine/engraveGpu';
import { prefersLowGraphics } from '../engine/motion';
import { KINDS, readDrawing, SHADES, type Drawing } from './artKit';

interface EngravingProps {
  /** SVG shapes in greys. SHADES has the gradients they can use. */
  art: Drawing;
  /** The part of the drawing that always shows. A wider or taller frame shows more around it. */
  viewBox: string;
  /** The slope of the lines, in degrees. The grains of a head have their own. */
  turn?: number;
  /** Print the light parts, for gold on dark */
  foil?: boolean;
  /** For a head: how the lines run over each of the KINDS. A plain picture has one straight family. */
  grains?: readonly (Grain | null)[];
  className?: string;
}

/** The parts of a head that are cut solid, in blue, or stay bare, in red */
const CUTS = '[fill="#00f"],[stroke="#00f"],[fill="#f00"],[stroke="#f00"]';
const TONES = `<style>${CUTS}{display:none}</style>`;
/** The plan of a head, in the colours that engraveForm reads. It has no soft shapes, which are slow to draw. */
const PLAN = `<style>:is(path,ellipse,circle,text):not([class],[class] *,clipPath>*,${CUTS}){display:none}${KINDS.map((kind, i) => {
  const paint = `rgb(0,${i * KIND_STEP},0)`;
  return `.${kind},.${kind} :not(${CUTS}){fill:${paint};opacity:1;shape-rendering:crispEdges}.${kind} [fill=none]:not(${CUTS}){fill:none;stroke:${paint}}`;
}).join('')}</style><path class="ground" d="M-999-999H1999V1999H-999z"/>`;

/** Dots of the print per CSS pixel. A slow device cuts no more than one. */
const getSharpness = () =>
  prefersLowGraphics() ? Math.min(1, window.devicePixelRatio) : window.devicePixelRatio;

let workbench: CanvasRenderingContext2D | null = null;

type CachedPrint = ImageData | HTMLCanvasElement;

/** Finished prints in LRU order, bounded by both count and pixel budget so Home never thrashes and Safari frees evicted backing stores. */
const prints = new Map<string, CachedPrint>();
const MOST_PRINTS = 120;
const MAX_CACHE_PIXELS = 24_000_000;
let cachedPixels = 0;

function rememberPrint(key: string, picture: CachedPrint) {
  const existing = prints.get(key);
  if (existing) {
    cachedPixels -= existing.width * existing.height;
    prints.delete(key);
  }
  prints.set(key, picture);
  cachedPixels += picture.width * picture.height;
  while (prints.size > MOST_PRINTS || (cachedPixels > MAX_CACHE_PIXELS && prints.size > 1)) {
    const oldestKey = prints.keys().next().value!;
    const oldest = prints.get(oldestKey)!;
    prints.delete(oldestKey);
    cachedPixels -= oldest.width * oldest.height;
    if (typeof HTMLCanvasElement !== 'undefined' && oldest instanceof HTMLCanvasElement) {
      oldest.width = 0;
      oldest.height = 0;
    }
  }
}

function recallPrint(key: string): CachedPrint | undefined {
  const hit = prints.get(key);
  if (!hit) return undefined;
  prints.delete(key);
  prints.set(key, hit);
  return hit;
}

function show(canvas: HTMLCanvasElement, picture: CachedPrint) {
  canvas.width = picture.width;
  canvas.height = picture.height;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    if (typeof HTMLCanvasElement !== 'undefined' && picture instanceof HTMLCanvasElement) {
      ctx.drawImage(picture, 0, 0);
    } else {
      ctx.putImageData(picture as ImageData, 0, 0);
    }
  }
  canvas.classList.add('is-printed');
}

/** What a print shows, without its size */
const subjectOf = (canvas: HTMLCanvasElement, { art, viewBox, turn = 4, foil = false }: EngravingProps) =>
  [turn, foil, getComputedStyle(canvas).color, viewBox, readDrawing(art)].join('|');

/** The same picture from another size, until its own is ready, so that a stamp is never blank twice. */
function standIn(canvas: HTMLCanvasElement, props: EngravingProps) {
  const subject = `|${subjectOf(canvas, props)}`;
  const key = [...prints.keys()].reverse().find((k) => k.endsWith(subject));
  if (!key) return;
  // It was there before, so it does not fade in.
  canvas.style.transition = 'none';
  show(canvas, prints.get(key)!);
}

/** Rasterizes an SVG fragment into a decoded Image without blocking on a shared canvas. */
async function decodeSvg(art: string, view: number[], width: number, height: number, rough = 1) {
  const [w, h] = [Math.ceil(width / rough), Math.ceil(height / rough)];
  const image = new Image();
  image.src = `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" preserveAspectRatio="none" viewBox="${view.join(' ')}">${SHADES}${art}</svg>`
  )}`;
  await image.decode();
  return { image, w, h };
}

function imageToData(image: HTMLImageElement, w: number, h: number, width: number, height: number, rough: number) {
  workbench ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
  workbench.canvas.width = width;
  workbench.canvas.height = height;
  workbench.drawImage(image, 0, 0, w, h);
  if (rough > 1) workbench.drawImage(workbench.canvas, 0, 0, w, h, 0, 0, width, height);
  return workbench.getImageData(0, 0, width, height);
}

/** Bitmask of KINDS that can appear in `PLAN + art` (kind 0 `ground` is always injected by PLAN). */
function presentKindsMask(art: string, grains: readonly (Grain | null)[]): number {
  let mask = 0;
  for (let i = 0; i < grains.length && i < KINDS.length; i++) {
    if (grains[i] && (i === 0 || art.includes(KINDS[i]))) mask |= 1 << i;
  }
  return mask;
}

/** Bounded concurrency pool for parallel SVG image decodes so multiple engravings decode off the critical path. */
const MAX_CONCURRENT_DECODES = 6;
let activeDecodes = 0;
const decodeWaiters: Array<() => void> = [];

function acquireDecodeSlot(): Promise<void> {
  if (activeDecodes < MAX_CONCURRENT_DECODES) {
    activeDecodes++;
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    decodeWaiters.push(() => {
      activeDecodes++;
      resolve();
    });
  });
}

function releaseDecodeSlot() {
  activeDecodes--;
  const next = decodeWaiters.shift();
  if (next) next();
}

const PRINT_BUDGET_MS = 10;
const nextTask = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

/** Yield before the next print even if a single engraving used the whole budget. */
let renderTail = Promise.resolve();
let burstStart = 0;

function scheduleRender(fn: () => void): Promise<void> {
  renderTail = renderTail.then(async () => {
    if (burstStart && performance.now() - burstStart > PRINT_BUDGET_MS) {
      await nextTask();
      burstStart = 0;
    }
    if (!burstStart) burstStart = performance.now();
    fn();
  }).catch(() => {});
  return renderTail;
}

async function print(
  canvas: HTMLCanvasElement,
  { art: drawing, viewBox, turn = 4, foil = false, grains }: EngravingProps,
  width: number,
  height: number,
  sharpness: number,
  isGone: () => boolean
) {
  if (!width || !height) return;
  const art = readDrawing(drawing);
  const colour = getComputedStyle(canvas).color;
  const key = [width, height, sharpness, subjectOf(canvas, { art: drawing, viewBox, turn, foil })].join('|');
  const ready = recallPrint(key);
  if (ready) {
    show(canvas, ready);
    return;
  }

  const [x, y, w, h] = viewBox.split(' ').map(Number);
  const scale = Math.min(width / w, height / h);
  const view = [x + (w - width / scale) / 2, y + (h - height / scale) / 2, width / scale, height / scale];
  // The solid cuts of a face get thicker in a small picture, or they would be lost.
  const bold = grains ? Math.max(0, 1.7 / scale - 0.55) : 1.1;
  const cuts = `<style>[fill="#00f"]{stroke:#00f;stroke-width:${bold}}</style>${art}`;
  const rough = grains ? Math.max(1, sharpness) : 1;

  await acquireDecodeSlot();
  let tonesDecoded: { image: HTMLImageElement; w: number; h: number };
  let planDecoded: { image: HTMLImageElement; w: number; h: number } | null = null;
  try {
    if (isGone()) return;
    const hitAfterWait = recallPrint(key);
    if (hitAfterWait) {
      show(canvas, hitAfterWait);
      return;
    }
    if (grains) {
      [tonesDecoded, planDecoded] = await Promise.all([
        decodeSvg(TONES + art, view, width, height, rough),
        decodeSvg(PLAN + cuts, view, width, height, 1),
      ]);
    } else {
      tonesDecoded = await decodeSvg(cuts, view, width, height, 1);
    }
  } finally {
    releaseDecodeSlot();
  }

  if (isGone()) return;

  await scheduleRender(() => {
    if (isGone()) return;
    const hitBeforeRender = recallPrint(key);
    if (hitBeforeRender) {
      show(canvas, hitBeforeRender);
      return;
    }
    const cut = {
      // A line needs three dots of the screen, or the picture breaks up into false bands.
      pitch: Math.max(3, 1.85 * sharpness),
      ink: colour.match(/[\d.]+/g)!.map(Number),
      foil,
    };

    let result: CachedPrint | null = null;
    if (grains && planDecoded) {
      // A small face needs finer lines, and a large one shows how they run.
      const pitch = Math.max(2.7, Math.min(scale, 1.65 * sharpness));
      const formCut = { ...cut, pitch, place: [view[0], view[1], scale] as const, grains };
      const presentMask = presentKindsMask(art, grains);
      result = engraveFormGpu(tonesDecoded.image, planDecoded.image, width, height, formCut, presentMask);
      if (!result) {
        const picture = imageToData(tonesDecoded.image, tonesDecoded.w, tonesDecoded.h, width, height, rough);
        const plan = imageToData(planDecoded.image, planDecoded.w, planDecoded.h, width, height, 1);
        engraveForm(picture.data, plan.data, width, height, formCut);
        result = picture;
      }
    } else {
      const picture = imageToData(tonesDecoded.image, tonesDecoded.w, tonesDecoded.h, width, height, 1);
      engrave(picture.data, width, height, { ...cut, turn, scale });
      result = picture;
    }
    rememberPrint(key, result);
    show(canvas, result);
  });
}

// A jump down the drawer can bring a dozen stamps into printing distance at
// once. Queue the drawing and SVG decode too, so the first stamp can paint
// before we start the next. The moving folder and portraits never wait here.
const drawer = new Map<Element, () => Promise<void>>();
let printing = false;

async function printDrawer() {
  printing = true;
  let start = 0;
  while (drawer.size) {
    // Cached stamps can share a turn. A fresh engraving usually needs its own.
    if (!start || performance.now() - start > PRINT_BUDGET_MS) {
      await nextTask();
      start = performance.now();
    }
    // Recheck after yielding: the player may already have scrolled elsewhere.
    let next: Element | undefined;
    let nearest = Infinity;
    for (const canvas of drawer.keys()) {
      const { top, bottom } = canvas.getBoundingClientRect();
      const distance = Math.max(0, top - window.innerHeight, -bottom);
      if (distance < nearest) {
        next = canvas;
        nearest = distance;
      }
      if (!distance) break;
    }
    if (!next) break;
    const draw = drawer.get(next)!;
    drawer.delete(next);
    await draw();
  }
  printing = false;
}

// The drawer can have two canvases per stamp. Share the observers and watch
// for size changes only within printing distance.
const updates = new Map<Element, () => void>();
const nearby = new Set<Element>();
let approach: IntersectionObserver | undefined;
let resize: ResizeObserver | undefined;

function refreshNearby() {
  for (const canvas of nearby) updates.get(canvas)?.();
}

function watch(canvas: HTMLCanvasElement, update: () => void) {
  resize ??= new ResizeObserver((entries) => {
    for (const { target } of entries) updates.get(target)?.();
  });
  approach ??= new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!updates.has(target)) continue;
      if (isIntersecting) {
        nearby.add(target);
        resize?.observe(target);
        updates.get(target)?.();
      } else {
        drawer.delete(target);
        nearby.delete(target);
        resize?.unobserve(target);
      }
    }
  }, { rootMargin: '700px' });
  // Zooming can change the sharpness without changing the CSS size.
  if (!updates.size) window.addEventListener('resize', refreshNearby);
  updates.set(canvas, update);
  approach.observe(canvas);
  return () => {
    approach?.unobserve(canvas);
    resize?.unobserve(canvas);
    drawer.delete(canvas);
    nearby.delete(canvas);
    updates.delete(canvas);
    if (!updates.size) window.removeEventListener('resize', refreshNearby);
  };
}

/** A picture cut in lines, like the ones on a banknote. It prints in its own text colour. */
export const Engraving: React.FC<EngravingProps> = ({ art, viewBox, turn, foil, grains, className = '' }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || typeof IntersectionObserver === 'undefined') return;
    let gone = false;
    const inDrawer = canvas.closest('.case-drawer');
    let wanted = '';
    let started = false;
    const stop = watch(canvas, () => {
      const sharpness = getSharpness();
      const width = Math.round(canvas.clientWidth * sharpness);
      const height = Math.round(canvas.clientHeight * sharpness);
      const size = `${width} ${height} ${sharpness}`;
      // Leaving the margin drops a queued stamp. It still needs a turn on return.
      if (size === wanted && (started || drawer.has(canvas))) return;
      wanted = size;
      started = false;
      if (width && height && !canvas.classList.contains('is-printed')) standIn(canvas, { art, viewBox, turn, foil });
      const draw = () => {
        started = true;
        const stale = () => gone || wanted !== size;
        return print(canvas, { art, viewBox, turn, foil, grains }, width, height, sharpness, stale).catch(() => {});
      };
      if (!inDrawer) return void draw();
      drawer.set(canvas, draw);
      if (!printing) void printDrawer();
    });
    return () => {
      gone = true;
      stop();
    };
  }, [art, viewBox, turn, foil, grains]);

  return <canvas ref={ref} className={`engraving ${className}`} aria-hidden="true" />;
};
