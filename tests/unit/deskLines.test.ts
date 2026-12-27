import { expect, it } from 'vitest';
import { LINE_PATTERNS, LINES_TILE } from '../../src/engine/deskLines';

it.each(Object.entries(LINE_PATTERNS))('covers the whole page behind the %s tab, the same way every time', (_, trace) => {
  const lines = trace();
  expect(trace()).toEqual(lines);
  expect(lines.flat().every(Number.isFinite)).toBe(true);
  const part = LINES_TILE / 6;
  const covered = new Set<string>();
  for (const line of lines) {
    for (let k = 0; k < line.length; k += 2) {
      const [x, y] = [line[k], line[k + 1]].map((n) => Math.floor((((n % LINES_TILE) + LINES_TILE) % LINES_TILE) / part));
      covered.add(`${x},${y}`);
    }
  }
  expect(covered.size).toBe(36);
});
