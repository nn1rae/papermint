// @vitest-environment jsdom
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { SecretNote, SecretShelf } from '../../src/components/Secrets';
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

  it('shows discoveries without a counter, and keeps the shelf uncounted until all are found', () => {
    const host = document.createElement('div');
    document.body.appendChild(host);
    const root = createRoot(host);
    try {
      act(() => root.render(createElement('div', null, createElement(SecretNote), createElement(SecretShelf))));
      act(() => findSecret('doodle'));
      const note = () => host.querySelector('.secret-note')!.textContent ?? '';
      expect(note()).toContain('Wilbur’s doodle');
      expect(note()).not.toContain('of 10');
      expect(note()).not.toContain('You found something');

      act(() => findSecret('doodle'));
      expect(note()).toContain('Still here');
      expect(note()).not.toContain('of 10');

      const shelf = () => host.querySelector('.secret-shelf')!.textContent ?? '';
      expect(shelf()).toContain('Things you were not asked to find.');
      expect(shelf()).not.toContain('of 10');
      expect(shelf()).not.toContain('Ask Noor for a hint');
      expect(shelf()).not.toContain('Keeper of odds and ends');

      for (const secret of SECRETS) act(() => findSecret(secret.id));
      expect(shelf()).toContain('Keeper of odds and ends');
    } finally {
      act(() => root.unmount());
      host.remove();
    }
  });
});
