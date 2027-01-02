// @vitest-environment jsdom
import { expect, it, vi } from 'vitest';
import { soundEngine } from '../../src/engine/audio';
import { cardAt, placeAt, slideTo, spread } from '../../src/engine/caseHand';
import { makeLoose, moveOn, takeHold } from '../../src/engine/loose';
import { letteringAt, pencilSides, rollPencil } from '../../src/engine/pencilRoll';

it('brings a paper to its aim, and lets it swing only while it is held', () => {
  const paper = makeLoose(document.createElement('div'), { x: 300, y: -80 });
  let frames = 0;
  while (moveOn(paper, 0.032) && frames < 200) frames++;
  expect(frames).toBeLessThan(60);
  expect(Math.hypot(paper.at.x, paper.at.y)).toBeLessThan(1);

  paper.grip = { x: 90, y: 40 };
  paper.aim.x = 400;
  let most = 0;
  for (let i = 0; i < 60; i++) {
    moveOn(paper, 1 / 60);
    most = Math.max(most, Math.abs(paper.at.turn));
  }
  expect(most).toBeGreaterThan(1);
  expect(most).toBeLessThan(25);
  expect(paper.at.turn).toBeCloseTo(0, 0);
});

it('keeps every card in the hand, in order and in sight', () => {
  for (const [count, width, card] of [[1, 300, 143], [2, 280, 143], [11, 280, 143], [11, 831, 224], [7, 350, 143]]) {
    for (let up = -1; up < count; up++) {
      const lefts = spread(count, width, card, up);
      expect(lefts).toHaveLength(count);
      expect(Math.max(...lefts) + card).toBeLessThanOrEqual(width + 0.01);
      for (let i = 1; i < count; i++) expect(lefts[i] - lefts[i - 1]).toBeGreaterThan(8);
    }
  }
});

it('does not flicker between two cards at their edge', () => {
  for (let x = 0; x <= 831; x += 3) {
    const first = cardAt(x, spread(11, 831, 224, -1), 224, -1);
    const second = cardAt(x, spread(11, 831, 224, first), 224, first);
    let up = second;
    for (let i = 0; i < 12; i++) up = cardAt(x, spread(11, 831, 224, up), 224, up);
    expect(cardAt(x, spread(11, 831, 224, up), 224, up)).toBe(up);
  }
});

it('finds the place for a carried card, and keeps the one it was taken from', () => {
  for (const [count, width, card] of [[1, 300, 143], [2, 280, 143], [11, 280, 143], [11, 831, 224]]) {
    const places = Array.from({ length: count }, (_, i) => spread(count, width, card, i)[i]);
    places.forEach((place, i) => expect(placeAt(place, places)).toBe(i));
    expect(placeAt(-500, places)).toBe(0);
    expect(placeAt(5000, places)).toBe(count - 1);
  }
});

it('keeps the card that is up under a finger that slides, and reaches every card', () => {
  const [count, width, card] = [11, 340, 143];
  const lefts = spread(count, width, card, -1);
  for (let i = 0; i < count; i++) {
    // The finger came down somewhere on the card.
    for (const x0 of [lefts[i] + 15, lefts[i] + card / 2, lefts[i] + card - 15]) {
      const seen = new Set<number>();
      for (let x = 8; x <= width - 8; x++) {
        const up = slideTo(x, { x: x0, i }, count - 1, width, card);
        seen.add(up);
        expect(x).toBeGreaterThan(lefts[up] - 1);
        expect(x).toBeLessThan(lefts[up] + card + 1);
      }
      expect(seen).toContain(0);
      expect(seen).toContain(count - 1);
      expect(slideTo(x0, { x: x0, i }, count - 1, width, card)).toBe(i);
    }
  }
});

it('rolls the pencil from side to side, and shows the lettering on one of them', () => {
  for (const turn of [0, 30, 59, 60, 200, -75]) {
    const offsets = pencilSides(turn).map((side) => side.offset);
    // Halfway over an edge, only two sides show.
    expect(offsets).toHaveLength(turn === 30 ? 4 : 6);
    expect(offsets).toEqual([...offsets].sort((a, b) => a - b));
  }
  expect(letteringAt(0)).toEqual({ shown: true, transform: 'translate(0 0.00) scale(1 1.000)' });
  expect(letteringAt(180).shown).toBe(false);
  const round = 2 * Math.PI * 9;
  const pencil = document.createElement('div');
  expect([0, round / 6, round].map((across) => Math.abs(rollPencil(pencil, across)))).toEqual([0, 1, 6]);
});

it('uses cedar pencil lift with its sharpened length instead of paper pickup', () => {
  const pencil = document.createElement('span');
  pencil.dataset.loose = 'pencil';
  pencil.dataset.sharpened = '6';
  const paper = document.createElement('div');
  paper.dataset.loose = 'post';
  const liftSpy = vi.spyOn(soundEngine, 'playPencilLift').mockImplementation(() => {});
  const cardSpy = vi.spyOn(soundEngine, 'playCardPickup').mockImplementation(() => {});
  try {
    takeHold(makeLoose(pencil), 10, 10);
    expect(liftSpy).toHaveBeenCalledWith(6);
    expect(cardSpy).not.toHaveBeenCalled();

    takeHold(makeLoose(paper), 10, 10);
    expect(cardSpy).toHaveBeenCalledOnce();
  } finally {
    liftSpy.mockRestore();
    cardSpy.mockRestore();
  }
});
