// @vitest-environment jsdom
import { expect, it, vi } from 'vitest';
import { catchLight, tipLight } from '../../src/engine/shine';

it('flips the holograms off the screen too, so that none of them looks like a hint', () => {
  vi.stubGlobal('matchMedia', () => ({ matches: true }));
  const stickers = [100, 5000].map((top) => {
    const sticker = document.createElement('i');
    sticker.getBoundingClientRect = () => new DOMRect(0, top, 80, 80);
    catchLight(sticker);
    return sticker;
  });
  const sides = () => stickers.map((s) => s.style.getPropertyValue('--flip'));

  expect(sides()).toEqual(['0.00', '0.00']);
  tipLight();
  expect(sides()).toEqual(['1.00', '1.00']);
});

it('keeps the light still on simpler graphics, and still flips when somebody tips it', () => {
  vi.stubGlobal('matchMedia', () => ({ matches: false }));
  const frame = vi.fn(() => 1);
  vi.stubGlobal('requestAnimationFrame', frame);
  document.documentElement.classList.add('low-graphics');
  const sticker = document.createElement('i');
  catchLight(sticker);
  const before = sticker.style.getPropertyValue('--flip');

  window.dispatchEvent(new Event('scroll'));
  tipLight();
  expect(frame).not.toHaveBeenCalled();
  expect(sticker.style.getPropertyValue('--flip')).not.toBe(before);
});
