// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  findSecret,
  hasOtherKey,
  keepOtherKey,
  loadFoundSecrets,
  SECRET_EVENT,
  SECRETS,
  type SecretFound,
} from '../../src/engine/secrets';

describe('Hidden things', () => {
  const saves = new Map<string, string>();
  beforeEach(() => {
    saves.clear();
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => saves.get(key) ?? null,
      setItem: (key: string, value: string) => saves.set(key, value),
    });
  });

  it('counts each find once, and says whether it is new', () => {
    const news: boolean[] = [];
    const listen = (e: Event) => news.push((e as CustomEvent<SecretFound>).detail.isNew);
    window.addEventListener(SECRET_EVENT, listen);
    findSecret('cat');
    findSecret('cat');
    window.removeEventListener(SECRET_EVENT, listen);
    expect(news).toEqual([true, false]);
    expect(loadFoundSecrets()).toEqual(['cat']);
  });

  it('survives a damaged save', () => {
    for (const saved of ['{', '{}', '["cat","gone","cat"]']) {
      saves.set('papermint:secrets:v1', saved);
      expect(loadFoundSecrets()).toEqual(saved.startsWith('[') ? ['cat'] : []);
    }
  });

  it('keeps the other key apart from the odds and ends', () => {
    findSecret('cat');
    expect(hasOtherKey()).toBe(false);
    keepOtherKey(0);
    expect(hasOtherKey()).toBe(true);
    expect(loadFoundSecrets()).toEqual(['cat']);
  });

  it('gives every hidden thing its own id', () => {
    expect(new Set(SECRETS.map((s) => s.id)).size).toBe(SECRETS.length);
  });
});
