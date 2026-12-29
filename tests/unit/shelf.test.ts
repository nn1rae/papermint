import { describe, expect, it } from 'vitest';
import { PLAYABLE_CASES } from '../../src/activeCase';
import { findFriends, FRIENDS } from '../../src/engine/friends';
import { isCalm, layOut, settle, stepShelf, type Thing } from '../../src/engine/shelf';

const thing = (id: string, x = 0, y = 0, w = 40, h = 40): Thing => ({ id, x, y, w, h, vx: 0, vy: 0, held: null });

describe('Souvenir shelf', () => {
  it('gives every souvenir exactly one friend, except the one that waits for the next case', () => {
    const waiting = 'brindlecombe-howdo-2028';
    const paired = [...FRIENDS.flatMap((f): string[] => [...f.pair]), waiting].sort();
    expect(paired).toEqual(PLAYABLE_CASES.map((c) => c.id).sort());
    const [a, b] = FRIENDS[0].pair;
    expect(findFriends(b, a)).toBe(FRIENDS[0]);
    expect(findFriends(a, a)).toBeUndefined();
  });

  it('comes to rest on the shelf, with nothing inside anything else', () => {
    for (const width of [300, 700, 1200]) {
      const height = 480;
      const all = Array.from({ length: 24 }, (_, i) => thing(`${i}`, 0, 0, 24 + ((i * 7) % 20), 24 + ((i * 11) % 24)));
      layOut(all, width, height);
      settle(all, width, height);
      // Then throw a few of them about.
      all.slice(0, 6).forEach((t, i) => Object.assign(t, { vx: i % 2 ? 11 : -11, vy: -9 }));
      settle(all, width, height);
      expect(isCalm(all), `${width}`).toBe(true);
      all.forEach((a, i) => {
        expect(a.x).toBeGreaterThanOrEqual(0);
        expect(a.x + a.w).toBeLessThanOrEqual(width);
        expect(a.y + a.h).toBeLessThanOrEqual(height);
        for (const b of all.slice(i + 1)) {
          const overX = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
          const overY = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
          expect(Math.min(overX, overY), `${width}: ${a.id} in ${b.id}`).toBeLessThan(1);
        }
      });
    }
  });

  it('stacks what is dropped from above, and says what it hit', () => {
    const [low, high] = [thing('low', 100, 160), thing('high', 105, 20)];
    const hits = settle([low, high], 400, 200);
    expect(hits.some((h) => h.b && [h.a.id, h.b.id].sort().join() === 'high,low')).toBe(true);
    expect(high.y + high.h).toBeCloseTo(low.y, 0);
  });

  it('does not let the fastest throw pass through', () => {
    const [ball, wall] = [thing('ball', 100, 176, 24, 24), thing('wall', 200, 176, 24, 24)];
    ball.vx = 1000;
    for (let i = 0; i < 200; i++) {
      stepShelf([ball, wall], 600, 200);
      expect(ball.x).toBeLessThan(wall.x);
    }
    expect(wall.x).toBeGreaterThan(200);
  });
});
