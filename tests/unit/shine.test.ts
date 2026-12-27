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

it('lights only the hologram on the paper under the pointer, and lets it rest again after', () => {
  document.documentElement.classList.remove('low-graphics');
  vi.stubGlobal('matchMedia', () => ({ matches: false }));
  let next: FrameRequestCallback | undefined;
  vi.stubGlobal('requestAnimationFrame', (run: FrameRequestCallback) => ((next = run), 1));
  const settle = () => {
    for (let i = 0; next && i < 500; i++) {
      const run = next;
      next = undefined;
      run(0);
    }
  };
  const [mine, other] = [0, 1].map(() => {
    const paper = document.body.appendChild(document.createElement('button'));
    paper.dataset.lean = '13';
    paper.getBoundingClientRect = () => new DOMRect(0, 0, 200, 200);
    const sticker = paper.appendChild(document.createElement('i'));
    sticker.getBoundingClientRect = () => new DOMRect(100, 100, 50, 50);
    const foil = sticker.appendChild(document.createElement('i'));
    foil.dataset.shine = '';
    catchLight(sticker);
    return { paper, look: () => sticker.style.cssText + foil.style.cssText };
  });
  tipLight(2);
  settle();
  const rest = [mine.look(), other.look()];
  const point = (target: Element) =>
    target.dispatchEvent(new MouseEvent('pointermove', { bubbles: true, clientX: 190, clientY: 60 }));

  point(mine.paper);
  settle();
  expect(mine.look()).not.toBe(rest[0]);
  expect(other.look()).toBe(rest[1]);
  point(document.body);
  settle();
  expect([mine.look(), other.look()]).toEqual(rest);
});

it('moves the light with the scroll in an open file, and not on the papers that lean', () => {
  vi.stubGlobal('matchMedia', () => ({ matches: false }));
  let next: FrameRequestCallback | undefined;
  vi.stubGlobal('requestAnimationFrame', (run: FrameRequestCallback) => ((next = run), 1));
  const page = document.body.appendChild(document.createElement('div'));
  const other = document.body.appendChild(document.createElement('div'));
  page.innerHTML = '<div class="white-sheet"><i></i></div><div data-lean="13"><i></i></div>';
  const [open, onDesk] = [...page.querySelectorAll('i')];
  const drops = [open, onDesk].map(catchLight);
  const sides = () => [open, onDesk].map((s) => s.style.getPropertyValue('--flip'));
  const scroll = (box: HTMLElement, windows: number) => {
    box.scrollTop = windows * window.innerHeight;
    box.dispatchEvent(new Event('scroll'));
    for (let i = 0; next && i < 500; i++) {
      const run = next;
      next = undefined;
      run(0);
    }
  };
  const rest = sides();

  scroll(other, 1.2);
  expect(sides()).toEqual(rest);
  scroll(page, 1.2);
  expect(sides()[0]).not.toBe(rest[0]);
  expect(sides()[1]).toBe(rest[1]);
  scroll(page, 0);
  expect(sides()).toEqual(rest);
  drops.forEach((drop) => drop());
});

it('follows the gyroscope of a phone in place of the scroll, after Safari may read it', async () => {
  vi.stubGlobal('matchMedia', (query: string) => ({ matches: query === '(hover: none)' }));
  const requestPermission = vi.fn(() => Promise.resolve('granted'));
  vi.stubGlobal('DeviceMotionEvent', { requestPermission });
  vi.resetModules();
  const fresh = await import('../../src/engine/shine');
  let next: FrameRequestCallback | undefined;
  vi.stubGlobal('requestAnimationFrame', (run: FrameRequestCallback) => ((next = run), 1));
  const settle = () => {
    for (let i = 0; next && i < 500; i++) {
      const run = next;
      next = undefined;
      run(0);
    }
  };
  const sticker = document.createElement('i');
  sticker.getBoundingClientRect = () => new DOMRect(0, 0, 80, 80);
  const glare = sticker.appendChild(document.createElement('i'));
  glare.className = 'holo__glare';
  const drop = fresh.catchLight(sticker);
  const x = () => parseFloat(glare.style.getPropertyValue('--glare-x'));
  const turn = (timeStamp: number, beta: number | null) => {
    const event = Object.assign(new Event('devicemotion'), { rotationRate: { alpha: 0, beta, gamma: 0 } });
    Object.defineProperty(event, 'timeStamp', { value: timeStamp });
    window.dispatchEvent(event);
    settle();
  };

  turn(1000, 90);
  expect(x()).toBe(50);
  window.dispatchEvent(new Event('click'));
  await Promise.resolve();
  expect(requestPermission).toHaveBeenCalledOnce();

  turn(1000, null);
  turn(1000, 0);
  // 10 degrees, with the right edge down: the light runs to the left.
  turn(1100, 100);
  expect(x()).toBeLessThan(30);
  expect(x()).toBeGreaterThan(15);
  const lit = sticker.style.cssText + glare.style.cssText;
  window.scrollY = 900;
  window.dispatchEvent(new Event('scroll'));
  settle();
  expect(sticker.style.cssText + glare.style.cssText).toBe(lit);

  for (let at = 1200; at < 40000; at += 100) turn(at, 0);
  expect(Math.abs(x() - 50)).toBeLessThanOrEqual(1);
  drop();
});
