import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { ARCHIVE_INDEX } from '../../case/archiveIndex';
import { PLAYABLE_CASES } from '../../src/activeCase';
import { allBoxes, ArchiveIndex, BoxMarks, matchesBox } from '../../src/components/ArchiveIndex';
import type { CaseTile } from '../../src/components/CaseSelect';
import { DEMO_CASE } from '../../src/demoCase/demoCase';

vi.mock('../../case/archiveIndex', async importOriginal => {
  const { ARCHIVE_INDEX } = await importOriginal<typeof import('../../case/archiveIndex')>();
  return {
    ARCHIVE_INDEX: {
      ...ARCHIVE_INDEX,
      sample: { stamps: ['biscuits', 'laugh'], note: 'Read in the canteen.' },
      other: { stamps: ['flask'] },
      correspondence: { stamps: [], note: 'Read it aloud.', reply: { from: 'Wilbur', text: 'I did.' } },
    },
  };
});

const box = (id: string, isShort: boolean, done = false): CaseTile => ({
  caseDef: { ...DEMO_CASE, id, isShort },
  number: 1, done, inProgress: false, folder: 'mint',
});

describe('Noor’s unofficial index', () => {
  it('points every authored entry to a known case and never stamps a box twice with the same stamp', async () => {
    const original = await vi.importActual<typeof import('../../case/archiveIndex')>('../../case/archiveIndex');
    for (const [id, entry] of Object.entries(original.ARCHIVE_INDEX)) {
      expect(PLAYABLE_CASES.some(c => c.id === id), id).toBe(true);
      expect(new Set(entry!.stamps).size, id).toBe(entry!.stamps.length);
      if (entry?.reply) expect(entry.note?.trim(), id).toBeTruthy();
    }
  });

  it('combines either stamp with format and completion, leaving unfiled boxes in place', () => {
    const quick = box('sample', true);
    const full = box('other', false);
    const plain = box('plain', false);
    const tiles = [plain, quick, full];
    expect(tiles.filter(t => matchesBox(t, allBoxes))).toEqual(tiles);
    expect(tiles.filter(t => matchesBox(t, { ...allBoxes, stamp: 'biscuits' }))).toEqual([quick]);
    expect(tiles.filter(t => matchesBox(t, { ...allBoxes, stamp: 'laugh', length: 'quick' }))).toEqual([quick]);
    expect(tiles.filter(t => matchesBox(t, { ...allBoxes, stamp: 'laugh', length: 'full' }))).toEqual([]);
    expect(matchesBox({ ...quick, done: true }, { ...allBoxes, stamp: 'laugh', unfinished: true })).toBe(false);
    expect(renderToStaticMarkup(<BoxMarks id="plain" />)).toBe('');
    const marks = renderToStaticMarkup(<BoxMarks id="sample" />);
    expect(marks).toContain('The Good Biscuits');
    expect(marks).toContain('For a Laugh');
    expect(marks).toContain(ARCHIVE_INDEX.sample!.note);
    expect(marks).not.toContain('<button');
    expect(renderToStaticMarkup(<BoxMarks id="other" />)).not.toContain('deed-box__note');
  });

  it('turns a note over only when a colleague has replied', () => {
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
    const label = document.createElement('div');
    const root = createRoot(label);
    try {
      act(() => root.render(<BoxMarks id="correspondence" />));
      const button = label.querySelector('button')!;
      const visible = () => button.querySelector('[aria-hidden="false"]')?.textContent;
      expect(visible()).toBe('Read it aloud. — Noor');
      act(() => button.click());
      expect(visible()).toBe('I did. — Wilbur');
      act(() => button.click());
      expect(visible()).toBe('Read it aloud. — Noor');
    } finally {
      act(() => root.unmount());
      vi.unstubAllGlobals();
    }
  });

  it('offers only stamps on the shelf, even when the current length returns nothing', () => {
    const html = renderToStaticMarkup(
      <ArchiveIndex tiles={[box('sample', true)]} count={0}
        filter={{ length: 'full', unfinished: false, stamp: 'laugh' }} onChange={() => {}} />
    );
    const sheet = document.createElement('div');
    sheet.innerHTML = html;
    const tabs = sheet.querySelector('[aria-label="Office stamps"]')!;
    expect(tabs.querySelectorAll('button')).toHaveLength(3);
    const selected = tabs.querySelector('[aria-pressed="true"]')!;
    expect(selected.textContent).toBe('For a Laugh');
    expect(selected.getAttribute('aria-label')).toContain('Funny cases');
    const lengths = sheet.querySelectorAll('[aria-labelledby="loan-question"] button');
    expect(Array.from(lengths, button => button.textContent)).toEqual(['Either', 'One day', 'Five days']);
    expect(tabs.textContent).not.toContain('Bring a Flask');
    expect(sheet.textContent).toContain('I’ve checked twice');
    expect(sheet.textContent).toContain('Investigation into a recurring noise at Wilbur’s desk.');
    expect(sheet.textContent).toContain('Show all boxes');
  });

  it('gives the honest reason to Wilbur and the official one to the minutes', () => {
    const html = renderToStaticMarkup(
      <ArchiveIndex tiles={[box('sample', true)]} count={1}
        filter={{ ...allBoxes, stamp: 'laugh' }} onChange={() => {}} />
    );
    expect(html).toContain('Wilbur Rook');
    expect(html).toContain('Investigation into a recurring noise at Wilbur’s desk.');
    expect(html).toContain('Just browsing');
  });
});
