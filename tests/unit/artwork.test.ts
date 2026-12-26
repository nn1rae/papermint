import { describe, expect, it } from 'vitest';
import { CASE_POOL } from '../../case/all';
import { COVERS } from '../../src/components/covers';
import { engrave } from '../../src/engine/engrave';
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

describe('Engraved pictures', () => {
  it('gives darker parts more ink, and nearly none to white or empty paper', () => {
    const amounts = [255, 200, 140, 80, 0].map((grey) => inkOn(grey));
    expect(amounts).toEqual([...amounts].sort((a, b) => a - b));
    expect(amounts[0]).toBeLessThan(0.1);
    expect(amounts[4]).toBeGreaterThan(0.95);
    expect(inkOn(0, { alpha: 0 })).toBe(amounts[0]);
  });

  it('prints gold the other way round, on the light parts', () => {
    expect(inkOn(255, { foil: true })).toBeGreaterThan(0.9);
    expect(inkOn(0, { foil: true })).toBeLessThan(0.05);
  });

  it('has a picture for every case, with the missing piece inside its frame', () => {
    expect(Object.keys(COVERS).sort()).toEqual(CASE_POOL.map((c) => c.id).sort());
    for (const { piece: [x, y, width, height] } of Object.values(COVERS)) {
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
