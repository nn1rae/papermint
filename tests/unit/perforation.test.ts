import { expect, it } from 'vitest';
import { combPerforationPath } from '../../src/engine/perforation';

it('traces an exact comb perforation with four shared corner holes at any size', () => {
  for (const [w, h, pitch] of [
    [689, 276, 13],
    [208, 268, 13],
    [264, 206, 12],
    [322, 386, 15],
    [40, 25, 13],
  ]) {
    const result = combPerforationPath(w, h, pitch);
    expect(result).toMatch(/^path\('M.+ Z'\)$/);

    const nx = Math.max(2, Math.round(w / pitch));
    const ny = Math.max(2, Math.round(h / pitch));
    const arcs = result.match(/\bA[\d.]+/g) ?? [];
    // Four corner quarter-circles plus (nx - 1) notches on top & bottom and (ny - 1) on left & right.
    expect(arcs).toHaveLength(2 * (nx + ny));
    expect(result).toContain(` ${w} `);
    expect(result).toContain(` ${h}`);
  }
});

it('appends a counter-clockwise cutout subpath regardless of input winding', () => {
  const cwHole: [number, number][] = [
    [40, 50],
    [140, 50],
    [140, 110],
    [40, 110],
  ];
  const ccwHole = [...cwHole].reverse();

  const fromCw = combPerforationPath(300, 200, 13, cwHole);
  const fromCcw = combPerforationPath(300, 200, 13, ccwHole);

  const subpaths = (pathStr: string) => pathStr.match(/M[^Z]+Z/g) ?? [];
  expect(subpaths(fromCw)).toHaveLength(2);
  expect(subpaths(fromCcw)).toHaveLength(2);

  // Extract vertex order from the second subpath and confirm negative signed area (counter-clockwise).
  for (const pathStr of [fromCw, fromCcw]) {
    const holeSub = subpaths(pathStr)[1];
    const pts = [...holeSub.matchAll(/[ML]([\d.]+)\s+([\d.]+)/g)].map(([, x, y]) => [Number(x), Number(y)]);
    expect(pts).toHaveLength(4);
    let area2 = 0;
    for (let i = 0; i < pts.length; i++) {
      const [x1, y1] = pts[i];
      const [x2, y2] = pts[(i + 1) % pts.length];
      area2 += x1 * y2 - x2 * y1;
    }
    expect(area2).toBeLessThan(0);
  }
});

it('moves the whole outline without changing its shape', () => {
  const numbers = (path: string) => [...path.matchAll(/(?:[ML]|A\S+ \S+ 0 0 0 )(\S+) ([\d.-]+)/g)].map(([, x, y]) => [Number(x), Number(y)]);
  const still = numbers(combPerforationPath(208, 268));
  const moved = numbers(combPerforationPath(208, 268, 13, undefined, [7, 40]));
  expect(moved).toHaveLength(still.length);
  moved.forEach(([x, y], i) => {
    expect(x - still[i][0]).toBeCloseTo(7);
    expect(y - still[i][1]).toBeCloseTo(40);
  });
});
