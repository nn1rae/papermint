import type { BoardGroup, BoardPin } from './types';

/** The space a card needs. Its real height follows its text. */
export const CARD = { width: 252, height: 196 };

export type Place = { x: number; y: number };
type Box = Place & { width: number; height: number };

const boxOf = ({ x, y }: Place): Box => ({ x, y, ...CARD });
const overlaps = (a: Box, b: Box) =>
  a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;

/** The first place in rows of four that nothing covers. */
export function freePlace(pins: Place[], groups: Box[]): Place {
  const taken = [...pins.map(boxOf), ...groups];
  for (let i = 0; ; i++) {
    const place = { x: 40 + (i % 4) * 292, y: 48 + Math.floor(i / 4) * 216 };
    if (!taken.some((box) => overlaps(boxOf(place), box))) return place;
  }
}

/** How many old pin holes the board keeps, and how many of them still show where the paper hung. */
export const MAX_HOLES = 14;
export const MAX_PATCHES = 4;

/** Adds the places that cards have left. A hole that is used again counts as new. */
export const addHoles = (holes: readonly Place[] = [], left: readonly Place[]): Place[] =>
  [
    ...holes.filter((old) => !left.some(({ x, y }) => x === old.x && y === old.y)),
    ...left.map(({ x, y }) => ({ x, y })),
  ].slice(-MAX_HOLES);

/** Puts the loose cards in rows, in the given order. A card in a group stays where the player put it. */
export function tidyPlaces(pins: BoardPin[], groups: BoardGroup[]): Map<string, Place> {
  const placed: Place[] = pins.filter((pin) => pin.groupId);
  const places = new Map<string, Place>();
  for (const pin of pins) {
    if (pin.groupId) continue;
    const place = freePlace(placed, groups);
    placed.push(place);
    places.set(pin.pinId, place);
  }
  return places;
}
