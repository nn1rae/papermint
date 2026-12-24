/** A souvenir on the shelf: a box that never turns. x and y are its top left corner, in pixels. */
export interface Thing {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  /** Where the hand wants its top left corner to be, while it is held. */
  held: { x: number; y: number } | null;
}

export interface Hit {
  a: Thing;
  /** Null when it hit the shelf itself. */
  b: Thing | null;
  speed: number;
}

export const STEP_MS = 1000 / 120;
const GRAVITY = 0.15;
/** Slower than half the thinnest souvenir, so nothing passes through anything else. */
const TOP_SPEED = 11;
const BOUNCE = 0.35;
const CALM = 0.2;

const limit = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

/** Puts things down in rows, from left to right and from the shelf up. */
export function layOut(things: Thing[], width: number, height: number): void {
  const gap = 8;
  let x = 0;
  let floor = height;
  let tallest = 0;
  for (const thing of things) {
    if (x > 0 && x + thing.w > width) {
      x = 0;
      floor -= tallest;
      tallest = 0;
    }
    Object.assign(thing, { x, y: floor - thing.h, vx: 0, vy: 0, held: null });
    x += thing.w + gap;
    tallest = Math.max(tallest, thing.h);
  }
}

/** Moves everything on by one step, and says what touched what. */
export function stepShelf(things: readonly Thing[], width: number, height: number): Hit[] {
  const hits: Hit[] = [];
  const keepInside = (t: Thing) => {
    if (t.x < 0 || t.x + t.w > width) t.vx *= -BOUNCE;
    if (t.y < 0) t.vy = 0;
    if (t.y + t.h >= height) {
      if (t.vy > 1) hits.push({ a: t, b: null, speed: t.vy });
      t.vy = t.vy > 1 ? -t.vy * BOUNCE : Math.min(t.vy, 0);
    }
    t.x = limit(t.x, 0, Math.max(0, width - t.w));
    t.y = limit(t.y, 0, height - t.h);
  };

  for (const t of things) {
    if (t.held) {
      t.vx = (t.held.x - t.x) * 0.25;
      t.vy = (t.held.y - t.y) * 0.25;
    } else {
      t.vy += GRAVITY;
    }
    t.vx = limit(t.vx, -TOP_SPEED, TOP_SPEED);
    t.vy = limit(t.vy, -TOP_SPEED, TOP_SPEED);
    t.x += t.vx;
    t.y += t.vy;
    keepInside(t);
    if (t.y + t.h >= height) t.vx *= 0.94;
  }

  for (let pass = 0; pass < 4; pass++) {
    // From the bottom up, so that a whole stack is put right in one go.
    const fromBottom = [...things].sort((a, b) => b.y + b.h / 2 - (a.y + a.h / 2));
    fromBottom.forEach((low, i) => {
      for (const high of fromBottom.slice(i + 1)) {
        const overX = Math.min(low.x + low.w, high.x + high.w) - Math.max(low.x, high.x);
        const overY = Math.min(low.y + low.h, high.y + high.h) - Math.max(low.y, high.y);
        if (overX <= 0 || overY <= 0) continue;
        const side = high.x + high.w / 2 < low.x + low.w / 2 ? -1 : 1;

        if (overY <= overX) {
          const speed = high.vy - low.vy;
          if (pass === 0) hits.push({ a: low, b: high, speed });
          high.y -= overY;
          if (speed > 0) high.vy = low.vy - (speed > 1 ? speed * BOUNCE : 0);
          // What lies on top goes along with what is below it, or slips off when it hangs over.
          high.vx += (low.vx - high.vx) * 0.1;
          if (overX < high.w * 0.3) high.vx += side * 0.05;
        } else {
          const speed = (low.vx - high.vx) * side;
          if (pass === 0) hits.push({ a: low, b: high, speed });
          low.x -= (side * overX) / 2;
          high.x += (side * overX) / 2;
          if (speed > 0) {
            const middle = (low.vx + high.vx) / 2;
            low.vx = middle - (side * speed * BOUNCE) / 2;
            high.vx = middle + (side * speed * BOUNCE) / 2;
          }
        }
      }
    });
    things.forEach(keepInside);
  }
  return hits;
}

/** One calm step can also be the top of a jump, so wait for several in a row. */
export const CALM_STEPS = 12;
export const isCalm = (things: readonly Thing[]): boolean =>
  things.every((t) => !t.held && Math.abs(t.vx) < CALM && Math.abs(t.vy) < CALM);

/** Lets everything come to rest at once, without showing how. */
export function settle(things: readonly Thing[], width: number, height: number): Hit[] {
  const hits: Hit[] = [];
  for (let step = 0, calm = 0; step < 3000 && calm < CALM_STEPS; step++) {
    hits.push(...stepShelf(things, width, height));
    calm = isCalm(things) ? calm + 1 : 0;
  }
  return hits;
}
