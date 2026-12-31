import { describe, expect, it } from 'vitest';
import { PLAYABLE_CASES } from '../../src/activeCase';
import { SOUVENIRS } from '../../src/components/souvenirArt';
import { findFriends, friendOf, FRIENDS, MAX_LEDGE, resolveLedge, stirringFor, toggleShelfPin } from '../../src/engine/friends';
import { isCalm, layOut, settle, stepShelf, type Thing } from '../../src/engine/shelf';

const thing = (id: string, x = 0, y = 0, w = 40, h = 40): Thing => ({ id, x, y, w, h, vx: 0, vy: 0, held: null });

describe('Souvenir shelf', () => {
  it('gives every souvenir exactly one friend', () => {
    const paired = FRIENDS.flatMap((f): string[] => [...f.pair]).sort();
    expect(paired).toEqual(PLAYABLE_CASES.map((c) => c.id).sort());
    const [a, b] = FRIENDS[0].pair;
    expect(findFriends(b, a)).toBe(FRIENDS[0]);
    expect(findFriends(a, a)).toBeUndefined();
  });

  it('lets every souvenir say what company it wants, without a word of its friend’s name', () => {
    const small = new Set(['from', 'with', 'that', 'over', 'number', 'small', 'very', 'little', 'everybody', 'wanted']);
    const words = (text: string) => (text.toLowerCase().match(/[a-z]{4,}/g) ?? []).filter((w) => !small.has(w));
    const wishes = PLAYABLE_CASES.map((c) => SOUVENIRS[c.id].wants ?? '');
    expect(new Set(wishes).size).toBe(PLAYABLE_CASES.length);
    for (const { id } of PLAYABLE_CASES) {
      const { name, wants = '' } = SOUVENIRS[id];
      const theirs = words(SOUVENIRS[friendOf(id)!.other].name).filter((w) => !words(name).includes(w));
      expect(wants, id).not.toBe('');
      expect(words(wants).filter((w) => theirs.includes(w)), id).toEqual([]);
    }
  });

  it('narrows a wrong guess to three cubbies, and never to one while others wait', () => {
    const owned = PLAYABLE_CASES.map((c) => c.id);
    const places = new Set<number>();
    for (const id of owned) {
      const stirring = stirringFor(id, owned, []);
      expect(stirring).toHaveLength(3);
      expect(stirring).not.toContain(id);
      expect(stirring).toContain(friendOf(id)!.other);
      places.add(stirring.indexOf(friendOf(id)!.other));
    }
    expect(places.size, 'the place among the three gives nothing away').toBe(3);
    const [a, b] = FRIENDS[0].pair;
    expect(stirringFor(a, owned.filter((id) => id !== b), [])).toEqual([]);
    expect(stirringFor(FRIENDS[1].pair[0], owned, ['switchboard'])).not.toContain(a);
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

  it('caps the home ledge to the latest favourites and keeps at least one pinned', () => {
    const owned = ['a', 'b', 'c', 'd', 'e', 'f'];
    expect(resolveLedge(owned, null)).toEqual(['c', 'd', 'e', 'f']);
    expect(resolveLedge(owned, ['a', 'missing', 'b', 'a'])).toEqual(['a', 'b']);
    expect(resolveLedge(owned, ['missing'])).toEqual(['c', 'd', 'e', 'f']);
    expect(resolveLedge([], ['a'])).toEqual([]);

    expect(toggleShelfPin(owned, ['a', 'b'], 'c')).toEqual(['a', 'b', 'c']);
    expect(toggleShelfPin(owned, ['a', 'b', 'c', 'd'], 'e')).toEqual(['b', 'c', 'd', 'e']);
    expect(toggleShelfPin(owned, ['a', 'b'], 'a')).toEqual(['b']);
    expect(toggleShelfPin(owned, ['a'], 'a')).toEqual(['a']);
    expect(MAX_LEDGE).toBe(4);

    const [first, second] = FRIENDS[0].pair;
    expect(friendOf(first)?.other).toBe(second);
    expect(friendOf(second)?.other).toBe(first);
    expect(friendOf('missing')).toBeUndefined();
  });
});
