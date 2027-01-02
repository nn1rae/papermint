import { expect, it } from 'vitest';
import { movedTo } from '../../src/engine/filesInHand';
import { inOrder } from '../../src/engine/playerOrder';

const same = (id: string) => id;

it('lays things in the order of the player, and new ones after them in their own order', () => {
  expect(inOrder(['a', 'b', 'c', 'd'], [], same)).toEqual(['a', 'b', 'c', 'd']);
  expect(inOrder(['a', 'b', 'c', 'd'], ['c', 'gone', 'a'], same)).toEqual(['c', 'a', 'b', 'd']);
});

it('moves one thing, and keeps the rest in order', () => {
  expect(movedTo(['a', 'b', 'c', 'd'], 0, 2)).toEqual(['b', 'c', 'a', 'd']);
  expect(movedTo(['a', 'b', 'c', 'd'], 3, 0)).toEqual(['d', 'a', 'b', 'c']);
});
