import { act, useState } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Clip } from '../../src/components/Clip';
import { underlinePin } from '../../src/engine/loosePages';
import type { FindingDraft } from '../../src/engine/types';

const pin = { id: 'a', source: 'MEMO-01', text: 'There is a gorilla. He is on the list for the van. He is a toy.' };
let root: Root;
let page: HTMLDivElement;
let saved: FindingDraft;

const Card = ({ start = {}, canMark = true }: { start?: FindingDraft; canMark?: boolean }) => {
  const [finding, setFinding] = useState<FindingDraft>(start);
  saved = finding;
  return <Clip pin={pin} finding={finding} onUnderline={canMark ? (id, line) => setFinding(underlinePin(finding, id, line)) : undefined} />;
};
const show = (props: React.ComponentProps<typeof Card> = {}) => act(() => root.render(<Card {...props} />));
const button = (text: string) => [...page.querySelectorAll('button')].find((b) => b.textContent!.startsWith(text))!;
const click = (el: Element) => act(() => el.dispatchEvent(new MouseEvent('click', { bubbles: true })));
const word = (i: number) => page.querySelectorAll('.clip__word')[i];
const text = () => page.querySelector('.strip__source')!.nextElementSibling!.textContent;

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  page = document.body.appendChild(document.createElement('div'));
  root = createRoot(page);
});
afterEach(() => {
  act(() => root.unmount());
  page.remove();
  vi.unstubAllGlobals();
});

describe('A pin on a finding', () => {
  it('shrinks to the words between two taps, starts again on the third, and can be rubbed out', () => {
    show();
    expect(text()).toBe(pin.text);
    click(button('Underline'));
    click(word(10));
    click(word(4));
    expect(saved.underlined).toEqual({ a: { from: 4, words: 'He is on the list for the' } });
    click(word(11));
    expect(saved.underlined!.a.words).toBe('van.');
    click(button('Done'));
    expect(text()).toBe('… van. …');
    expect(page.querySelector('u')!.textContent).toBe('van.');

    click(button('The whole line'));
    expect(text()).toBe(pin.text);
    expect(page.querySelector('.clip__word')).toBeNull();
    click(button('Show less'));
    expect(text()).toBe('… van. …');
    click(button('Edit quote'));
    click(button('Rub it out'));
    expect(saved.underlined).toBeUndefined();
    expect(document.activeElement).toBe(button('Done'));
  });

  it('moves along the words with the arrow keys, with one stop for Tab', () => {
    show();
    click(button('Underline'));
    expect(page.querySelectorAll('.clip__word[tabindex="0"]')).toHaveLength(1);
    act(() => (word(0) as HTMLElement).focus());
    act(() => word(0).dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true })));
    expect(document.activeElement).toBe(word(1));
  });

  it('shows the sentence of the word that the drawer was asked for', () => {
    show({ start: { askedWord: 'list' } });
    expect(text()).toBe('… He is on the list for the van. …');
    expect(page.querySelector('u')!.textContent).toBe('list');
    expect(saved.underlined).toBeUndefined();
  });

  it('can be read but not marked once the report is filed', () => {
    show({ start: { underlined: { a: { from: 4, words: 'He is' } }, confidence: 'certain' }, canMark: false });
    expect(page.querySelector('.pen--certain')!.textContent).toBe('He is');
    click(button('The whole line'));
    expect(text()).toContain('There is a gorilla.');
    expect(text()).toContain('a toy.');
    expect(page.querySelectorAll('.clip__word')).toHaveLength(0);
  });
});
