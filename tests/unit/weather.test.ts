import { expect, it } from 'vitest';
import { CASE_POOL } from '../../case/all';
import { CASE_LOADERS, MAIN_GAME } from '../../case/index';
import { getTotalSlots } from '../../src/engine/storage';
import { MARKS, weatherAt } from '../../src/engine/weather';
import { lightAt } from '../../src/engine/workday';

const weekOf = (c: (typeof CASE_POOL)[number]) =>
  Array.from({ length: getTotalSlots(c.schedule) + 1 }, (_, slot) => ({
    light: lightAt(c.schedule, slot),
    weather: weatherAt(c.id, c.schedule, slot),
  }));

it('rains only by lamplight, and on some evenings but never all of them', () => {
  expect(CASE_LOADERS.length).toBeGreaterThan(0);
  for (const c of CASE_POOL.filter((c) => c.schedule.slotsPerDay > 2 && c.schedule.days.length === 5)) {
    const week = weekOf(c);
    const wet = week.filter((w) => w.weather?.kind === 'rain');
    expect(wet.every((w) => w.light === 'evening')).toBe(true);
    if (c.id === 'friday-june-2031') expect(week.every((w) => w.weather === null)).toBe(true);
    else {
      // The deadline is still Friday evening.
      expect([2, 3], c.id).toContain(wet.length);
      expect(week.filter((w) => w.light === 'evening' && !w.weather).length, c.id).toBeGreaterThan(0);
    }
  }
});

it('mists the glass on two mornings of each full case, and the drawing grows in the order of the main game', async () => {
  const main = await Promise.all(MAIN_GAME.map((load) => load()));
  const marks = main.flatMap((c) =>
    weekOf(c).flatMap(({ light, weather }) => {
      if (weather?.kind !== 'mist') return [];
      expect(light).toBe('morning');
      return [weather.marks];
    })
  );
  expect(marks).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 8, 8]);
});

it('leaves one empty square that would decide the game, and nobody has won', () => {
  const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  const wins = (squares: readonly number[]) => lines.some((line) => line.every((s) => squares.includes(s)));
  const crosses = MARKS.filter((_, i) => i % 2 === 0);
  const rounds = MARKS.filter((_, i) => i % 2 === 1);
  expect(new Set(MARKS).size).toBe(8);
  expect(wins(crosses) || wins(rounds)).toBe(false);
  expect(wins([...crosses, 5])).toBe(true);
});
