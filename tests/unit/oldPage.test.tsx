// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CASE_10 } from '../../case/case10';
import { SHORT_06 } from '../../case/short06';
import { loadCase, PLAYABLE_CASES } from '../../src/activeCase';
import { DebriefScreen } from '../../src/components/DebriefScreen';
import { NOOR, SELWYN, WILBUR } from '../../src/engine/career';
import { CASE_RESULTS_STORAGE_KEY, COMPLETED_CASES_STORAGE_KEY, loadCaseResults, recordFirstResult, type CaseResult } from '../../src/engine/caseSelector';
import { decodeCaseSolution } from '../../src/engine/codec';
import { detectHabits, selectMemoryNote } from '../../src/engine/colleagueMemory';
import { evaluateCaseSubmission } from '../../src/engine/evaluator';
import { findOldPage } from '../../src/engine/oldPage';
import { createInitialGameState } from '../../src/engine/storage';
import type { Confidence, PlayerFinding } from '../../src/engine/types';

const zero = { heldUp: 0, total: 0 };
const report = (status: 'caught' | 'wrong', word?: Confidence, evidencePartId = 'e'): CaseResult => ({
  score: 50,
  caught: 0,
  totalFindings: 1,
  wronglyAccused: status === 'wrong' ? 1 : 0,
  confidence: { hunch: zero, likely: zero, certain: zero, ...(word && { [word]: { heldUp: status === 'caught' ? 1 : 0, total: 1 } }) },
  firstFindings: [{ evidencePartId, pinIds: [], status, confidence: word }],
});
const sure = report('wrong', 'certain');
const held = report('caught', 'certain');
const blank: CaseResult = { ...held, firstFindings: [] };

describe('The page that Selwyn kept', () => {
  it('comes only when the same mistake comes back with the same word', () => {
    expect(findOldPage([])).toBeUndefined();
    expect(findOldPage([sure])).toBeUndefined();
    expect(findOldPage([sure, report('wrong', 'likely')])).toBeUndefined();
    expect(findOldPage([report('wrong', 'hunch'), report('wrong', 'hunch')])).toBeUndefined();
    expect(findOldPage([report('wrong'), report('wrong')])).toBeUndefined();
    expect(findOldPage([{ ...sure, firstFindings: undefined }, sure])).toBeUndefined();
    expect(findOldPage([sure, held, sure])).toMatchObject({ from: 0, word: 'certain', returned: false, before: 0 });
    expect(findOldPage([sure, sure, sure])).toMatchObject({ from: 1, before: 1 });
  });

  it('goes back once, after two reports that kept their word', () => {
    expect(findOldPage([sure, sure, held])).toBeUndefined();
    expect(findOldPage([sure, sure, held, blank])).toBeUndefined();
    expect(findOldPage([sure, sure, held, blank, held])).toMatchObject({ from: 0, returned: true, before: 0 });
    expect(findOldPage([sure, sure, held, held, held])).toBeUndefined();
    expect(findOldPage([sure, sure, held, report('wrong', 'likely'), held])).toBeUndefined();
    expect(findOldPage([sure, sure, held, held, sure, held, held])).toMatchObject({ from: 1, returned: true, before: 1 });
    expect(findOldPage([held, held])).toBeUndefined();
  });

  it('takes the place of the general note about the same thing', () => {
    const cast = { selwyn: SELWYN, noor: NOOR, wilbur: WILBUR };
    const old = { ...sure, firstFindings: undefined };
    expect(detectHabits([sure, sure, sure]).map((s) => s.habitId)).toContain('false_alarms');
    expect(selectMemoryNote([old, old, old], cast)?.topic).toBe('false_alarms');
    expect(selectMemoryNote([sure, sure, sure], cast)?.topic).toBeUndefined();
  });
});

describe('The old page in the debrief', () => {
  beforeEach(() => {
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
    const kept = new Map<string, string>();
    const storage = { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v) };
    vi.stubGlobal('localStorage', storage);
    Object.defineProperty(window, 'localStorage', { value: storage, configurable: true });
  });
  afterEach(() => vi.unstubAllGlobals());
  const wrongPart = (caseDef: typeof CASE_10) => caseDef.statementParts.evidence[0];
  /** Files the findings on top of the earlier reports, as the game does. */
  const debrief = async (results: Record<string, CaseResult>, caseDef: typeof CASE_10, findings: PlayerFinding[]) => {
    localStorage.setItem(CASE_RESULTS_STORAGE_KEY, JSON.stringify(results));
    const submission = { verdict: 'reject', conditions: '', rationale: '', submittedAtSlot: 0, scoringVersion: 15 } as const;
    const evaluation = evaluateCaseSubmission(caseDef, decodeCaseSolution(caseDef.encodedSolution), findings, submission);
    recordFirstResult(caseDef.id, evaluation, submission);
    localStorage.setItem(COMPLETED_CASES_STORAGE_KEY, JSON.stringify(Object.keys(loadCaseResults())));
    const page = document.createElement('div');
    const root = createRoot(page);
    await act(async () =>
      root.render(
        <DebriefScreen
          cases={PLAYABLE_CASES}
          caseDef={caseDef}
          state={{
            ...createInitialGameState(caseDef),
            findings,
            submission,
          }}
          onExportMarkdown={() => {}}
          onShowTerms={() => {}}
          onRestartCase={() => {}}
          onShowCases={() => {}}
          onOpenArchive={() => {}}
          onChooseCase={() => {}}
          onOpenIntake={() => {}}
        />
      )
    );
    await act(async () => {
      await loadCase(CASE_10.id);
    });
    return { page, close: () => act(() => root.unmount()) };
  };
  const falseAlarm = (id: string): PlayerFinding => ({
    id, pinIds: [], evidencePartId: 'nothing', confidence: 'certain', brief: true,
  } as unknown as PlayerFinding);

  it('is clipped to one new mistake, with the old words on it', async () => {
    const words = wrongPart(CASE_10);
    const { page, close } = await debrief(
      { [CASE_10.id]: report('wrong', 'certain', words.id) },
      SHORT_06,
      [falseAlarm('a'), falseAlarm('b')]
    );
    const old = page.querySelectorAll('.old-page');
    expect(old).toHaveLength(1);
    expect(old[0].textContent).toContain(CASE_10.title);
    expect(old[0].textContent).toContain(words.text);
    const marked = old[0].nextElementSibling!;
    expect(marked.querySelector('.in-pencil')!.textContent).toBe('Same word. I had yours in the drawer. S.M.');
    expect([old[0], marked].map((el) => el.querySelector('.ringed')!.textContent)).toEqual(['certain', 'certain']);
    expect(page.querySelectorAll('.ringed')).toHaveLength(2);
    close();
  });

  it('is not there after a first mistake', async () => {
    const { page, close } = await debrief({}, SHORT_06, [falseAlarm('a')]);
    expect(page.querySelector('.old-page')).toBeNull();
    close();
  });
});
