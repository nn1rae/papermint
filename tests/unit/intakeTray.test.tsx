import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { IntakeTray } from '../../src/components/IntakeTray';
import type * as Intake from '../../src/engine/intake';

const broken = vi.hoisted(() => ({ ruleId: null as string | null }));
vi.mock('../../src/engine/intake', async (load) => {
  const real = await load<typeof Intake>();
  return {
    ...real,
    makeFile: (...args: Parameters<typeof real.makeFile>) => ({
      ...real.makeFile(...args),
      brokenRuleId: broken.ruleId,
    }),
  };
});

let root: Root;
let page: HTMLDivElement;
const button = (text: string) =>
  [...page.querySelectorAll('button')].find((b) => b.textContent?.trim().endsWith(text))!;
const press = (text: string) =>
  act(() => {
    button(text).focus();
    button(text).click();
  });
const heading = () => page.querySelector('.intake__paper h2');

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  vi.useFakeTimers();
  window.scrollTo = () => {};
  broken.ruleId = null;
  page = document.body.appendChild(document.createElement('div'));
  root = createRoot(page);
  act(() => root.render(<IntakeTray onShowSettings={() => {}} onLeave={() => {}} />));
});
afterEach(() => {
  act(() => root.unmount());
  page.remove();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it('moves the focus to each new file, and passes a file only once', () => {
  expect(document.activeElement).toBe(document.body);
  const first = heading();
  press('Pass this file');
  press('Pass this file');
  expect(page.textContent).toContain('Sorted 1,');
  act(() => vi.advanceTimersByTime(1000));
  expect(heading()).not.toBe(first);
  expect(document.activeElement).toBe(heading());
});

it('moves the focus to the new file after a mistake and after a new shift', () => {
  broken.ruleId = 'certificate';
  act(() => root.render(<IntakeTray key="new" onShowSettings={() => {}} onLeave={() => {}} />));
  for (const next of ['Next file', 'Next file', 'End the shift']) {
    press('Pass this file');
    expect(document.activeElement).toBe(button(next));
    press(next);
    if (next === 'Next file') expect(document.activeElement).toBe(heading());
  }
  press('Start another shift');
  expect(document.activeElement).toBe(heading());
});

it('ignores a held Enter, and only a held one', () => {
  const enter = (repeat: boolean) =>
    button('Pass this file').dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', repeat, bubbles: true, cancelable: true })
    );
  expect(enter(false)).toBe(true);
  expect(enter(true)).toBe(false);
});
