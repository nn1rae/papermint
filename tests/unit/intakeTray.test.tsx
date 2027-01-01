import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { IntakeTray } from '../../src/components/IntakeTray';
import * as Intake from '../../src/engine/intake';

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
const renderTray = () => act(() => root.render(<IntakeTray onShowSettings={() => {}} onLeave={() => {}} />));
const reopen = () => {
  act(() => root.render(null));
  renderTray();
};
const decide = (correct: boolean) => {
  const draw = vi.mocked(Intake.intakeForm).mock.results.at(-1)!.value;
  const { lines, brokenRuleId }: Intake.IntakeFile = draw.file;
  const choice = correct ? brokenRuleId : brokenRuleId ? null : lines[0].ruleId;
  if (!choice) return press('Pass this file');
  const index = lines.findIndex((line) => line.ruleId === choice);
  act(() => page.querySelectorAll<HTMLButtonElement>('.intake__paper li button')[index].click());
};

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  vi.useFakeTimers();
  window.scrollTo = () => {};
  const data = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
    removeItem: (key: string) => data.delete(key),
  });
  vi.spyOn(Intake, 'intakeForm');
  page = document.body.appendChild(document.createElement('div'));
  root = createRoot(page);
  renderTray();
});
afterEach(() => {
  act(() => root.unmount());
  page.remove();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it('moves the focus to each new file, and counts a file only once', () => {
  expect(document.activeElement).toBe(document.body);
  const first = heading();
  decide(true);
  press('Pass this file');
  expect(page.textContent).toContain('Sorted 1,');
  act(() => vi.advanceTimersByTime(1000));
  expect(heading()).not.toBe(first);
  expect(document.activeElement).toBe(heading());
});

it('moves the focus to the new file after a mistake and after a new shift', () => {
  for (const next of ['Next file', 'Next file', 'End the shift']) {
    decide(false);
    expect(document.activeElement).toBe(button(next));
    press(next);
    if (next === 'Next file') expect(document.activeElement).toBe(heading());
  }
  press('Start another shift');
  expect(document.activeElement).toBe(heading());
});

it('returns to the seventh form, even when leaving during the sixth stamp', () => {
  for (let i = 0; i < 6; i++) {
    decide(true);
    if (i < 5) act(() => vi.advanceTimersByTime(1000));
  }
  reopen();
  expect(document.activeElement).toBe(button('Resume shift'));
  expect(heading()).toBeNull();
  reopen();
  press('Resume shift');
  expect(document.activeElement).toBe(heading());
  expect(page.textContent).toContain('Sorted 6, best 6. Mistakes: 0 of 3');
  expect(page.querySelectorAll('.intake__rules li')).toHaveLength(3);
  const paper = page.querySelector('.intake__paper')!.textContent;
  reopen();
  press('Resume shift');
  act(() => vi.advanceTimersByTime(1000));
  expect(page.querySelector('.intake__paper')!.textContent).toBe(paper);
  decide(true);
  expect(page.textContent).toContain('Sorted 7, best 7.');
});

it('keeps a mistake under review, then retires the shift on the third mistake', () => {
  decide(true);
  act(() => vi.advanceTimersByTime(1000));
  decide(false);
  const feedback = page.querySelector('.intake__mistake')!.textContent;
  reopen();
  press('Resume shift');
  expect(page.querySelector('.intake__mistake')!.textContent).toBe(feedback);
  expect(document.activeElement).toBe(button('Next file'));
  press('Pass this file');
  expect(page.textContent).toContain('Sorted 1, best 1. Mistakes: 1 of 3');
  press('Next file');
  reopen();
  press('Resume shift');
  expect(page.querySelector('.intake__mistake')).toBeNull();
  decide(false);
  press('Next file');
  decide(false);
  expect(localStorage.getItem(Intake.INTAKE_SHIFT_KEY)).toBeNull();
  press('End the shift');
  expect(page.textContent).toContain('That is your first best score.');
  reopen();
  expect(page.textContent).toContain('Sorted 0, best 1. Mistakes: 0 of 3');
});

it('starts fresh without losing the best or offering an untouched shift', () => {
  decide(true);
  reopen();
  press('Start fresh');
  expect(page.textContent).toContain('Sorted 0, best 1. Mistakes: 0 of 3');
  expect(page.querySelectorAll('.intake__rules li')).toHaveLength(2);
  reopen();
  expect(heading()).not.toBeNull();
  expect(button('Resume shift')).toBeUndefined();
  expect(Intake.loadIntakeBest()).toBe(1);
});

it('ignores a damaged shift and remains playable if saving fails', () => {
  localStorage.setItem(Intake.INTAKE_SHIFT_KEY, '{');
  reopen();
  vi.spyOn(localStorage, 'setItem').mockImplementation(() => { throw new Error('full'); });
  decide(true);
  expect(page.textContent).toContain('Sorted 1,');
  expect(page.querySelector('[role="alert"]')?.textContent).toContain('couldn’t save');
});

it('ignores a held Enter, and only a held one', () => {
  const enter = (repeat: boolean) =>
    button('Pass this file').dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', repeat, bubbles: true, cancelable: true })
    );
  expect(enter(false)).toBe(true);
  expect(enter(true)).toBe(false);
});
