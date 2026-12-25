import { describe, expect, it } from 'vitest';
import { CARD, freePlace, tidyPlaces } from '../../src/engine/board';
import type { BoardGroup, BoardPin } from '../../src/engine/types';

const card = (pinId: string, x: number, y: number, groupId: string | null = null) =>
  ({ pinId, x, y, groupId }) as BoardPin;
const covers = (a: { x: number; y: number }, b: { x: number; y: number }) =>
  Math.abs(a.x - b.x) < CARD.width && Math.abs(a.y - b.y) < CARD.height;

describe('Places on the board', () => {
  it('never puts a new card on top of another, wherever the old ones lie', () => {
    const cards = [card('old', 52, 82), card('old-2', 368, 82)];
    for (let i = 0; i < 30; i++) {
      const place = freePlace(cards, []);
      expect(cards.some((c) => covers(c, place))).toBe(false);
      cards.push(card(`new-${i}`, place.x, place.y));
    }
  });

  it('tidies the loose cards in order, clear of a group and of the cards in it', () => {
    const group = { id: 'g', x: 20, y: 20, width: 640, height: 320 } as BoardGroup;
    const places = tidyPlaces([card('b', 900, 900), card('in', 60, 90, 'g'), card('a', 900, 910)], [group]);
    expect([...places.keys()]).toEqual(['b', 'a']);
    const [b, a] = [...places.values()];
    expect(covers(a, b)).toBe(false);
    expect(b.y < a.y || (b.y === a.y && b.x < a.x)).toBe(true);
    for (const { x, y } of [a, b]) expect(x >= 660 || y >= 340).toBe(true);
  });
});
