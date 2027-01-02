/**
 * Comb-perforated stamp outline, computed from each stamp's own unscaled layout box so every side
 * holds a whole number of holes and all four corners share one clean quarter-circle cutout.
 */

const STAMP_SELECTOR =
  '.case-folder__body:not(.case-opening__cover .case-folder__body), .folder-pile > i:not(.folder-pile__next)';
const DEFAULT_PITCH = 13;
/** Hole radius as a share of pitch (~55% hole diameter, ~45% tooth bridge, like comb-perforated stamps). */
const HOLE_RATIO = 0.275;

const fmt = (n: number): string => (Math.round(n * 100) / 100).toString();

/** Signed double area in screen coordinates (+x right, +y down): positive is clockwise, negative counter-clockwise. */
function signedArea2(points: readonly (readonly [number, number])[]): number {
  let sum = 0;
  for (let i = 0; i < points.length; i++) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[(i + 1) % points.length];
    sum += x1 * y2 - x2 * y1;
  }
  return sum;
}

/**
 * Returns a CSS `path('...')` value tracing a comb-perforated rectangle of `width` × `height`.
 * Adapts pitch by at most half a tooth so an exact integer count spans both axes, with shared
 * quarter-circle holes at every corner. When `hole` is passed, punches that polygon out using
 * counter-clockwise winding so even default `nonzero` fill leaves a clean aperture.
 * `[left, top]` moves the whole outline.
 */
export function combPerforationPath(
  width: number,
  height: number,
  pitch = DEFAULT_PITCH,
  hole?: readonly (readonly [number, number])[],
  [left, top]: readonly [number, number] = [0, 0]
): string {
  const safePitch = pitch > 0 ? pitch : DEFAULT_PITCH;
  const nx = Math.max(2, Math.round(width / safePitch));
  const ny = Math.max(2, Math.round(height / safePitch));
  const px = width / nx;
  const py = height / ny;
  const r = Math.min(px, py) * HOLE_RATIO;
  const rf = fmt(r);
  const wf = fmt(width);
  const hf = fmt(height);

  const parts: string[] = [`M${rf} 0`];

  // Top edge (left to right)
  for (let i = 0; i < nx; i++) {
    parts.push(`L${fmt((i + 1) * px - r)} 0`);
    if (i < nx - 1) parts.push(`A${rf} ${rf} 0 0 0 ${fmt((i + 1) * px + r)} 0`);
  }
  parts.push(`A${rf} ${rf} 0 0 0 ${wf} ${rf}`);

  // Right edge (top to bottom)
  for (let i = 0; i < ny; i++) {
    parts.push(`L${wf} ${fmt((i + 1) * py - r)}`);
    if (i < ny - 1) parts.push(`A${rf} ${rf} 0 0 0 ${wf} ${fmt((i + 1) * py + r)}`);
  }
  parts.push(`A${rf} ${rf} 0 0 0 ${fmt(width - r)} ${hf}`);

  // Bottom edge (right to left)
  for (let i = 0; i < nx; i++) {
    parts.push(`L${fmt(width - ((i + 1) * px - r))} ${hf}`);
    if (i < nx - 1) parts.push(`A${rf} ${rf} 0 0 0 ${fmt(width - ((i + 1) * px + r))} ${hf}`);
  }
  parts.push(`A${rf} ${rf} 0 0 0 0 ${fmt(height - r)}`);

  // Left edge (bottom to top)
  for (let i = 0; i < ny; i++) {
    parts.push(`L0 ${fmt(height - ((i + 1) * py - r))}`);
    if (i < ny - 1) parts.push(`A${rf} ${rf} 0 0 0 0 ${fmt(height - ((i + 1) * py + r))}`);
  }
  parts.push(`A${rf} ${rf} 0 0 0 ${rf} 0 Z`);

  if (hole && hole.length >= 3) {
    // Outer loop is clockwise in screen space, so wind the inner aperture counter-clockwise.
    const ring = signedArea2(hole) > 0 ? [...hole].reverse() : hole;
    parts.push(
      `M${fmt(ring[0][0])} ${fmt(ring[0][1])}`,
      ...ring.slice(1).map(([x, y]) => `L${fmt(x)} ${fmt(y)}`),
      'Z'
    );
  }

  const moved = left || top
    ? parts.map((part) => part.replace(/([ML]|A\S+ \S+ 0 0 0 )(\S+) (\S+)/g, (_, draw, x, y) => `${draw}${fmt(+x + left)} ${fmt(+y + top)}`))
    : parts;
  return `path('${moved.join(' ')}')`;
}

let started = false;
const tracked = new WeakMap<HTMLElement, string>();

/** Measures an element's unscaled layout box and writes its comb clip path when dimensions change. */
export function updateStampPerforation(el: HTMLElement): void {
  const width = el.offsetWidth;
  const height = el.offsetHeight;
  if (width < 12 || height < 12) return;
  const pitch = parseFloat(getComputedStyle(el).getPropertyValue('--perforation')) || DEFAULT_PITCH;
  const key = `${width}x${height}@${pitch}`;
  if (tracked.get(el) === key) return;
  tracked.set(el, key);
  el.style.setProperty('--comb-clip', combPerforationPath(width, height, pitch));
  el.setAttribute('data-comb', '');
}

/** Keeps every stamp on the page clipped to an exact comb-perforation outline across resizes and route changes. */
export function ensureStampPerforations(): void {
  if (started || typeof window === 'undefined' || typeof ResizeObserver === 'undefined') return;
  started = true;

  const observed = new Set<HTMLElement>();
  const resizeObserver = new ResizeObserver((entries) => {
    for (const entry of entries) {
      if (entry.target instanceof HTMLElement) updateStampPerforation(entry.target);
    }
  });

  const attach = (root: ParentNode) => {
    if (root instanceof HTMLElement && root.matches(STAMP_SELECTOR) && !observed.has(root)) {
      observed.add(root);
      resizeObserver.observe(root);
      updateStampPerforation(root);
    }
    root.querySelectorAll<HTMLElement>(STAMP_SELECTOR).forEach((el) => {
      if (observed.has(el)) return;
      observed.add(el);
      resizeObserver.observe(el);
      updateStampPerforation(el);
    });
  };

  const detach = (node: Node) => {
    if (!(node instanceof Element)) return;
    if (node instanceof HTMLElement && observed.has(node)) {
      observed.delete(node);
      resizeObserver.unobserve(node);
    }
    node.querySelectorAll<HTMLElement>(STAMP_SELECTOR).forEach((el) => {
      if (!observed.has(el)) return;
      observed.delete(el);
      resizeObserver.unobserve(el);
    });
  };

  const start = () => {
    if (!document.body) return;
    attach(document.body);
    const mutationObserver = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node instanceof Element) attach(node);
        }
        for (const node of record.removedNodes) {
          detach(node);
        }
      }
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });
  };

  if (document.body) start();
  else window.addEventListener('DOMContentLoaded', start, { once: true });
}
