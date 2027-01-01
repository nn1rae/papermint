import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { RiskReport } from '../../src/components/RiskReport';
import { DEMO_CASE } from '../../src/demoCase/demoCase';
import { buildPinRegistry } from '../../src/engine/pinRegistry';
import { createInitialGameState } from '../../src/engine/storage';
import { copyOf, inBrief, isBlank, takeOff, underlineInReport, underlinePin } from '../../src/engine/loosePages';
import { cuttingOf, runOf, underlineFrom, wordsIn } from '../../src/engine/underline';
import type { FullFinding, PlayerSubmission } from '../../src/engine/types';

const TEXT = 'The van is red. E. Vintry says “it is red.” It leaves on Friday.';
const shown = (text: string, ...rest: [Parameters<typeof cuttingOf>[1]?, string?]) => {
  const cut = cuttingOf(text, ...rest);
  return cut && wordsIn(text).slice(cut.shown[0], cut.shown[1] + 1).join(' ');
};

// A portal needs a browser, and the report is only its contents.
vi.mock('react-dom', async (load) => ({ ...(await load<typeof import('react-dom')>()), createPortal: (node: unknown) => node }));

describe('The player’s line under a pin', () => {
  it('takes the two ends in either order', () => {
    expect(underlineFrom(TEXT, 3, 1)).toEqual({ from: 1, words: 'van is red.' });
    expect(underlineFrom(TEXT, 2, 2)).toEqual({ from: 2, words: 'is' });
  });

  it('keeps to the words that were marked, when they stand there twice', () => {
    const second = underlineFrom(TEXT, 8, 8);
    expect(second.words).toBe('is');
    expect(runOf(TEXT, second)).toEqual([8, 8]);
  });

  it('follows words that have moved, and lets go of words that are gone', () => {
    const line = underlineFrom(TEXT, 10, 13);
    expect(runOf(`Note: ${TEXT}`, line)).toEqual([11, 14]);
    expect(runOf('The van is blue.', line)).toBeUndefined();
    expect(shown('The van is blue.', line)).toBeUndefined();
  });

  it('shows the sentence of the word that the drawer was asked for, until the player draws a line', () => {
    expect(shown(TEXT, undefined, 'says')).toBe('E. Vintry says “it is red.”');
    expect(shown(TEXT, undefined, 'Friday')).toBe('It leaves on Friday.');
    expect(shown(TEXT, underlineFrom(TEXT, 1, 1), 'Friday')).toBe('van');
    expect(shown(TEXT, undefined, 'ship')).toBeUndefined();
    expect(shown(TEXT)).toBeUndefined();
  });
});

describe('A line in the report', () => {
  const finding: FullFinding = {
    id: 'f', pinIds: ['a', 'b'], claimPartId: 'c', evidencePartId: 'e', impactPartId: 'm',
    likelihood: 'low', impact: 'high', csfFunction: 'DE', confidence: 'hunch',
  };
  const line = underlineFrom(TEXT, 1, 3);

  it('stays with its own finding, and with the page where that finding is being changed', () => {
    const state = { findings: [finding, { ...finding, id: 'g' }], draftFinding: { ...finding, name: 'Van' }, loosePages: [{ page: 'A', pinIds: ['a'] }] };
    const next = underlineInReport(state, 'f', 'a', line);
    expect(next.findings.map((f) => f.underlined)).toEqual([{ a: line }, undefined]);
    expect(next.draftFinding).toMatchObject({ name: 'Van', underlined: { a: line } });
    expect(next.loosePages).toEqual(state.loosePages);
    expect(underlineInReport(next, 'f', 'a').findings[0].underlined).toBeUndefined();
  });

  it('goes into brief and back', () => {
    const marked = { ...underlinePin(finding, 'b', line), confidence: 'hunch' as const, askedWord: 'van' };
    const brief = inBrief(marked);
    expect(brief).toMatchObject({ underlined: { b: line }, askedWord: 'van' });
    expect(copyOf(brief)).toMatchObject({ underlined: { b: line }, askedWord: 'van', claimPartId: 'c' });
  });

  it('does not keep a page that has lost its pins', () => {
    const page = underlinePin({ page: 'B', pinIds: ['a'] }, 'a', line);
    expect(isBlank(page)).toBe(false);
    expect(takeOff({ loosePages: [page] }, 'a').loosePages).toEqual([]);
  });

  it('is quoted in the printed report, which says whose line it is', () => {
    const pin = [...buildPinRegistry(DEMO_CASE).values()].find((p) => wordsIn(p.text).length > 6)!;
    const print = (underlined?: FullFinding['underlined']) =>
      renderToStaticMarkup(
        <RiskReport
          caseDef={DEMO_CASE}
          state={{ ...createInitialGameState(DEMO_CASE), findings: [{ ...finding, pinIds: [pin.pinId], underlined }] }}
          submission={{ verdict: 'reject', conditions: '', rationale: '' } as PlayerSubmission}
        />
      );
    const mine = underlineFrom(pin.text, 1, 3);
    const words = renderToStaticMarkup(<u>{mine.words}</u>);
    expect(print({ [pin.pinId]: mine })).toContain(`“… ${words} …”`);
    expect(print({ [pin.pinId]: mine })).toContain('Underlining ours.');
    expect(print()).not.toContain('Underlining ours.');
  });
});
