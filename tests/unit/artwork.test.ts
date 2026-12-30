import { describe, expect, it } from 'vitest';
import { CASE_POOL, FRIDAY } from '../../case/all';
import { readDrawing } from '../../src/components/artKit';
import { COVERS } from '../../src/components/covers';
import { portraitArt } from '../../src/components/portraitArt';
import { engrave, engraveForm } from '../../src/engine/engrave';
import { flipAt } from '../../src/engine/shine';

/** The part of a flat grey square that gets ink */
function inkOn(grey: number, { foil = false, alpha = 255 } = {}) {
  const side = 60;
  const data = new Uint8ClampedArray(side * side * 4);
  for (let i = 0; i < data.length; i += 4) data.set([grey, grey, grey, alpha], i);
  engrave(data, side, side, { pitch: 4, turn: 4, scale: 1, ink: [1, 2, 3], foil });
  let ink = 0;
  for (let i = 3; i < data.length; i += 4) ink += data[i] / 255;
  return ink / (side * side);
}

/** The same for a head, with one colour all over its plan */
function inkOnFace(grey: number, ...plan: [red: number, green: number, blue: number]) {
  const side = 80;
  const data = new Uint8ClampedArray(side * side * 4);
  const plans = data.slice();
  for (let i = 0; i < data.length; i += 4) {
    data.set([grey, grey, grey, 255], i);
    plans.set([...plan, 255], i);
  }
  engraveForm(data, plans, side, side, {
    pitch: 4, ink: [1, 2, 3], place: [0, 0, 4], grains: [[(x, y) => y + 0.1 * x, (x, y) => x - 0.1 * y]],
  });
  let ink = 0;
  for (let i = 3; i < data.length; i += 4) ink += data[i] / 255;
  return ink / (side * side);
}

describe('Engraved pictures', () => {
  it('gives darker parts more ink, and nearly none to white or empty paper', () => {
    const amounts = [255, 200, 140, 80, 0].map((grey) => inkOn(grey));
    expect(amounts).toEqual([...amounts].sort((a, b) => a - b));
    expect(amounts[0]).toBeLessThan(0.1);
    expect(amounts[4]).toBeGreaterThan(0.95);
    expect(inkOn(0, { alpha: 0 })).toBe(amounts[0]);
  });

  it('shades a face by its tone, cuts its features solid and keeps its highlights bare', () => {
    const amounts = [255, 200, 140, 80, 0].map((grey) => inkOnFace(grey, 0, 0, 0));
    expect(amounts).toEqual([...amounts].sort((a, b) => a - b));
    expect(amounts[0]).toBeLessThan(0.05);
    expect(amounts[4]).toBeGreaterThan(0.95);
    // Blue in the plan is ink, and red is paper.
    expect([inkOnFace(255, 0, 0, 255), inkOnFace(0, 255, 0, 0)]).toEqual([1, 0]);
  });

  it('clips every part of a person with a single path, because Safari can lose a clip with more', () => {
    for (const { look } of [...CASE_POOL, FRIDAY].flatMap((c) => c.people)) {
      const clips = [...portraitArt(look).matchAll(/<clipPath[^>]*>(.*?)<\/clipPath>/g)];
      for (const [, shapes] of clips) expect(shapes.match(/<path/g)).toHaveLength(1);
    }
  });

  it('prints gold the other way round, on the light parts', () => {
    expect(inkOn(255, { foil: true })).toBeGreaterThan(0.9);
    expect(inkOn(0, { foil: true })).toBeLessThan(0.05);
  });

  it('draws a stamp once for the drawer, the brief and the restored piece', () => {
    let calls = 0;
    const draw = () => `<path id="line-${++calls}"/>`;
    expect(readDrawing(draw)).toBe('<path id="line-1"/>');
    expect(readDrawing(draw)).toBe('<path id="line-1"/>');
    expect(calls).toBe(1);
  });

  it('has a picture for every case, with the missing piece inside its frame', () => {
    expect(Object.keys(COVERS).sort()).toEqual([...CASE_POOL, FRIDAY].map((c) => c.id).sort());
    for (const { art, piece: [x, y, width, height] } of Object.values(COVERS)) {
      expect(readDrawing(art)).toContain('<path');
      expect(Math.min(x, y)).toBeGreaterThanOrEqual(0);
      expect(x + width).toBeLessThanOrEqual(300);
      expect(y + height).toBeLessThanOrEqual(226);
    }
  });
});

describe('Holograms', () => {
  it('look genuine at rest, say VOID after half a turn, and look genuine again after a whole one', () => {
    const rest = { x: 0.5, y: 0.3, depth: 0, turn: 0 };
    expect([0, 1, 2].map((turn) => flipAt({ ...rest, turn }))).toEqual([0, 1, 0]);
  });
});
