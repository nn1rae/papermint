// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { ARCHIVE, MAIN_GAME } from '../../case/index';
import { CommitteeReview } from '../../src/components/CommitteeReview';
import { DebriefScreen } from '../../src/components/DebriefScreen';
import { loadCaseResults, raiseFirstResult, recordFirstResult } from '../../src/engine/caseSelector';
import { decodeCaseSolution } from '../../src/engine/codec';
import { evaluateCaseSubmission, findProof, findQuestion } from '../../src/engine/evaluator';
import { buildPinRegistry } from '../../src/engine/pinRegistry';
import { createInitialGameState } from '../../src/engine/storage';
import type { BoardPin, CaseDefinition, FullFinding, PlayerSubmission, RiskLevel, SolutionFinding } from '../../src/engine/types';

let main: CaseDefinition[] = [];
beforeAll(async () => {
  main = await Promise.all(MAIN_GAME.map((load) => load()));
});
beforeEach(() => {
  const kept = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => kept.get(key) ?? null,
    setItem: (key: string, value: string) => kept.set(key, value),
  });
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  vi.stubGlobal('scrollTo', () => {});
  Element.prototype.scrollIntoView = () => {};
});
afterEach(() => vi.unstubAllGlobals());

const PARTS = ['likelihood', 'impact'] as const;
const LEVELS: RiskLevel[] = ['low', 'medium', 'high'];
const isNear = (a: RiskLevel, b: RiskLevel) => Math.abs(LEVELS.indexOf(a) - LEVELS.indexOf(b)) === 1;
const kevin = () => main.find((c) => c.title.startsWith('Kevin'))!;
const solve = (caseDef: CaseDefinition) => decodeCaseSolution(caseDef.encodedSolution);
const boardOf = (caseDef: CaseDefinition, ids: readonly string[]): BoardPin[] => {
  const registry = buildPinRegistry(caseDef);
  return ids.map((id) => ({ ...registry.get(id)!, x: 0, y: 0, groupId: null, note: '', pinnedAtSlot: 0 }));
};
/** Proved with as few pins as it takes, and none that carries the second rating. */
const proved = (caseDef: CaseDefinition, sf: SolutionFinding, patch: Partial<FullFinding> = {}): FullFinding => {
  const registry = buildPinRegistry(caseDef);
  const carries = sf.alsoStands?.pinIds ?? [];
  const lines = [...sf.evidenceGroups.flatMap((g) => g.pinIds), ...(sf.proof ?? []).flatMap((p) => p.routes.flat(2))];
  const pinIds = findProof(registry, sf, lines.filter((id) => !carries.includes(id)), 11) ?? lines;
  return {
    id: `pf-${sf.id}`, pinIds, claimPartId: sf.claimPartId, evidencePartId: sf.evidencePartId, impactPartId: sf.impactPartId,
    likelihood: sf.likelihood, impact: sf.impact, csfFunction: sf.csfFunction, confidence: 'certain', ...patch,
  };
};
const mark = (caseDef: CaseDefinition, findings: FullFinding[], patch: Partial<PlayerSubmission> = {}) => {
  const solution = solve(caseDef);
  const submission: PlayerSubmission = {
    verdict: solution.verdict.recommended, conditions: '', rationale: '', submittedAtSlot: 0, scoringVersion: 11,
    clauseIds: solution.clauses?.filter((c) => c.findingId).slice(0, 3).map((c) => c.clauseId), ...patch,
  };
  return { submission, evaluation: evaluateCaseSubmission(caseDef, solution, findings, submission) };
};
/** The Kevin report that is right in everything but the impact, with nothing in it that carries High. */
const highKevin = () => {
  const caseDef = kevin();
  const finding = proved(caseDef, solve(caseDef).findings[0], { impact: 'high', pinIds: ['d01-f01', 'd02-m02-p01', 'd02-m03-p01'] });
  return { caseDef, finding, pins: boardOf(caseDef, [...finding.pinIds, 'd02-m01-p01', 'd03-e06']) };
};

/** Every proof that rests on an inference, with and without the lines that state the fact. */
const inferences = () =>
  main.flatMap((caseDef) => {
    const registry = buildPinRegistry(caseDef);
    return solve(caseDef).findings.flatMap((sf) => {
      const stated = (sf.proof ?? []).filter((p) => p.outright);
      if (!stated.length) return [];
      // To state nothing, a proof must lack one line of each route.
      const without = stated.flatMap((p) => p.outright!.routes)
        .reduce<string[][]>((all, route) => all.flatMap((left) => route.map((line) => [...left, ...line])), [[]]);
      const lines = [...sf.evidenceGroups.flatMap((g) => g.pinIds), ...sf.proof!.flatMap((p) => p.routes.flat(2))];
      const pinIds = without.map((left) => findProof(registry, sf, lines.filter((id) => !left.includes(id)), 16)).find(Boolean);
      return [{ caseDef, sf, stated, pinIds, label: `${caseDef.title} ${sf.id}` }];
    });
  });

describe('The committee asks which line says so', () => {
  const v16 = { scoringVersion: 16 } as const;

  it('pays for certain in full only with a line that states the fact', () => {
    const all = inferences();
    expect(all).toHaveLength(13);
    for (const { caseDef, sf, stated, pinIds, label } of all) {
      expect(pinIds, label).toBeDefined();
      const finding = proved(caseDef, sf, { pinIds });
      const marked = (patch: Partial<FullFinding> = {}, answer?: PlayerSubmission['answer'], version: 15 | 16 = 16) =>
        mark(caseDef, [{ ...finding, ...patch }], { scoringVersion: version, answer }).evaluation.caught[0];
      const findingId = finding.id;
      expect(marked().pointsAwarded, label).toBe(14);
      expect(marked({}, undefined, 15).pointsAwarded, label).toBe(20);
      expect(marked({ confidence: 'likely' }), label).toMatchObject({ pointsAwarded: 18, isInference: true });
      expect(marked({ confidence: 'likely' }).notes[0], label).toContain('the right word');
      expect(marked({ confidence: 'hunch' }).pointsAwarded, label).toBe(14);
      expect(marked({}, { findingId, word: 'certain' }).pointsAwarded, label).toBe(14);
      expect(marked({}, { findingId, word: 'likely' }), label).toMatchObject({
        pointsAwarded: 18, playerFinding: { confidence: 'likely' },
      });
      // Every way to state it counts, and one line is enough to show where the others are in the finding.
      for (const route of stated.flatMap((p) => p.outright!.routes)) {
        for (const pinId of route[0]) {
          const rest = [
            ...route.slice(1).map((line) => line[0]),
            ...stated.filter((p) => !p.outright!.routes.includes(route)).flatMap((p) => p.outright!.routes[0].map((l) => l[0])),
          ];
          const added = [...new Set([...pinIds!, ...rest])];
          expect(marked({ pinIds: [...added, pinId] }).pointsAwarded, `${label} ${pinId}`).toBe(20);
          const shown = marked({ pinIds: added }, { findingId, word: 'certain', pinId });
          expect(shown.pointsAwarded, `${label} ${pinId}`).toBe(20);
        }
      }
    }
  });

  it('never marks more than one certain as a hunch, and reads the others as likely', () => {
    for (const caseDef of main) {
      const all = inferences().filter((i) => i.caseDef === caseDef);
      if (!all.length) continue;
      const findings = all.map(({ sf, pinIds }) => proved(caseDef, sf, { pinIds }));
      const { evaluation, submission } = mark(caseDef, findings, v16);
      expect(evaluation.caught.map((c) => c.pointsAwarded).sort()).toEqual([14, ...findings.slice(1).map(() => 18)]);
      expect(findQuestion(caseDef, evaluation, submission, [])).toMatchObject({ findingId: findings[0].id, part: 'word', pinIds: [] });
    }
  });

  it('asks about a sound certain too, in some reports, and no answer costs anything there', () => {
    let asked = 0;
    let reports = 0;
    for (const caseDef of main) {
      for (const sf of solve(caseDef).findings) {
        const outright = (sf.proof ?? []).flatMap((p) => p.outright?.routes.flatMap((r) => r.map((line) => line[0])) ?? []);
        const plain = proved(caseDef, sf);
        const finding = { ...plain, pinIds: [...new Set([...plain.pinIds, ...outright])] };
        const { evaluation, submission } = mark(caseDef, [finding], v16);
        expect(evaluation.caught[0].pointsAwarded, `${caseDef.title} ${sf.id}`).toBe(20);
        reports += 1;
        const question = findQuestion(caseDef, evaluation, submission, []);
        expect(findQuestion(caseDef, { ...evaluation, scoring: { ...evaluation.scoring, version: 15 } }, submission, [])).toBeUndefined();
        if (!question) continue;
        asked += 1;
        expect(question.part).toBe('word');
        for (const word of ['likely', 'certain'] as const) {
          const after = mark(caseDef, [finding], { ...v16, answer: { findingId: finding.id, word } }).evaluation;
          expect(after.normalizedScore).toBe(evaluation.normalizedScore);
          expect(after.caught[0]).toMatchObject({ pointsAwarded: 20, playerFinding: { confidence: 'certain' } });
        }
      }
    }
    expect(asked / reports).toBeGreaterThan(0.25);
    expect(asked / reports).toBeLessThan(0.75);
  });

  it('strikes the word out on the page and in the debrief, and keeps the better score', () => {
    vi.useFakeTimers();
    const caseDef = kevin();
    const sf = solve(caseDef).findings[0];
    const finding = proved(caseDef, sf, { pinIds: ['d01-b04', 'd03-e04', 'd03-e06'] });
    const pins = boardOf(caseDef, [...finding.pinIds, 'd02-m01-p01']);
    const filed = mark(caseDef, [finding], v16);
    expect(filed.evaluation.normalizedScore).toBe(83);
    const onAnswer = vi.fn();
    const page = document.createElement('div');
    let root = createRoot(page);
    const state = { ...createInitialGameState(caseDef), findings: [finding], pins };
    const show = (submission: PlayerSubmission) => act(() => root.render(
      <CommitteeReview caseDef={caseDef} state={state} submission={submission} onAnswer={onAnswer} onDone={() => {}} />
    ));
    show(filed.submission);
    expect(page.querySelector('.review__ask h3')!.textContent).toBe('You wrote certain. Which line says so?');
    const press = (text: string) =>
      act(() => [...page.querySelectorAll('button')].find((b) => b.textContent === text)!.click());
    press('It is in the finding');
    expect(onAnswer).toHaveBeenLastCalledWith({ findingId: finding.id, word: 'certain' });
    act(() => page.querySelector<HTMLButtonElement>('.tray__strips button')!.click());
    expect(onAnswer).toHaveBeenLastCalledWith({ findingId: finding.id, word: 'certain', pinId: 'd02-m01-p01' });
    press('Make it likely');
    const answer = { findingId: finding.id, word: 'likely' } as const;
    expect(onAnswer).toHaveBeenLastCalledWith(answer);

    const changed = mark(caseDef, [finding], { ...v16, answer });
    show(changed.submission);
    expect(page.querySelector('.review__ask')).toBeNull();
    expect(page.querySelector('.review__bet del')!.textContent).toBe('certain');
    expect(page.querySelector('.review__bet ins')!.textContent).toBe('fairly sure');
    act(() => root.unmount());
    vi.useRealTimers();

    recordFirstResult(caseDef.id, filed.evaluation, filed.submission);
    expect(loadCaseResults()[caseDef.id].score).toBe(83);
    raiseFirstResult(caseDef.id, changed.evaluation);
    expect(loadCaseResults()[caseDef.id]).toMatchObject({
      score: 94, rightlyLikely: 1, confidence: { likely: { heldUp: 1 }, certain: { total: 0 } },
    });

    root = createRoot(page);
    const none = () => {};
    act(() => root.render(
      <DebriefScreen cases={[caseDef]} caseDef={caseDef} onExportMarkdown={none} onShowTerms={none} onRestartCase={none}
        state={{ ...state, submission: changed.submission }}
        onShowCases={none} onOpenArchive={none} onChooseCase={none} onOpenIntake={none} />
    ));
    expect(page.querySelector('.marked__said del')!.textContent).toBe('certain');
    expect(page.querySelector('[data-testid="debrief-outright-line"] h4')!.textContent).toBe('A line that says it');
    act(() => root.unmount());
  });
});

describe('The committee asks about a rating', () => {
  it('lets every line of a second rating carry it, and keeps older reports as they were', () => {
    for (const caseDef of main) {
      for (const sf of solve(caseDef).findings) {
        const { pinIds = [], from = 8, why = '', likelihood = sf.likelihood, impact = sf.impact } = sf.alsoStands ?? {};
        expect(why).not.toContain('you clipped');
        for (const pinId of pinIds) {
          const label = `${caseDef.title} ${sf.id} ${pinId}`;
          const plain = proved(caseDef, sf, { likelihood, impact });
          const points = (findings: FullFinding[], patch?: Partial<PlayerSubmission>) =>
            mark(caseDef, findings, patch).evaluation.caught[0]?.pointsAwarded;
          const clipped = [{ ...plain, pinIds: [...plain.pinIds, pinId] }];
          expect(points(clipped), label).toBe(20);
          expect(points(clipped, { scoringVersion: (from - 1) as 10 }), label).toBe(17);
          // Some proof needs the line itself, and some sentences carry the rating without one.
          if (sf.alsoStands?.impactPartIds || plain.pinIds.includes(pinId)) continue;
          expect(points([plain]), label).toBe(17);
          expect(points([plain], { answer: { findingId: plain.id, pinId } }), label).toBe(20);
          expect(points([plain], { answer: { findingId: plain.id, pinId }, scoringVersion: 10 }), label).toBe(17);
        }
      }
    }
  });

  it('never lowers a score, whatever the player answers and whichever conditions they chose', () => {
    for (const caseDef of main) {
      const solution = solve(caseDef);
      const strong = (solution.clauses ?? []).filter((c) => c.findingId).map((c) => c.clauseId);
      const all = solution.findings.map((sf) => proved(caseDef, sf));
      solution.findings.forEach((sf, i) => {
        for (const part of PARTS) {
          for (const level of LEVELS.filter((l) => isNear(l, sf[part]))) {
            const filed = all.map((f, j) => (i === j ? { ...f, [part]: level } : f));
            for (let skip = 0; skip + 3 <= Math.max(3, strong.length); skip++) {
              const base = { verdict: 'approve_with_conditions' as const, clauseIds: strong.slice(skip, skip + 3) };
              const before = mark(caseDef, filed, base).evaluation.normalizedScore;
              for (const pinId of [undefined, all[0].pinIds[0], ...(sf.alsoStands?.pinIds ?? [])]) {
                const after = mark(caseDef, filed, { ...base, answer: { findingId: filed[i].id, pinId } }).evaluation;
                expect(after.normalizedScore, `${caseDef.title} ${sf.id} ${part} ${pinId}`).toBeGreaterThanOrEqual(before);
              }
            }
          }
        }
      });
    }
  });

  it('lets High stand where a broken test hides that the client is failing at its main job', async () => {
    const tea = (await Promise.all(ARCHIVE.map((load) => load()))).find((c) => c.id === 'dunnockby-passingtrade-2033')!;
    const sf = solve(tea).findings[0];
    const score = (patch: Partial<FullFinding>, scoringVersion: PlayerSubmission['scoringVersion'] = 13) =>
      mark(tea, [proved(tea, sf, patch)], { scoringVersion }).evaluation.caught[0];
    expect(score({}).pointsAwarded).toBe(20);
    expect(score({ impact: 'high' })).toMatchObject({ pointsAwarded: 20, deductions: { impactPoints: 0 } });
    expect(score({ impact: 'high' }).notes.join(' ')).toContain('Your high impact stands');
    // Another reason does not carry it, Low is still off, and a filed report keeps its score.
    expect(score({ impact: 'high', impactPartId: 'm-02' }).deductions.impactPoints).toBe(3);
    expect(score({ impact: 'low' }).deductions.impactPoints).toBe(3);
    expect(score({ impact: 'high' }, 12).pointsAwarded).toBe(17);
  });

  it('asks once, whether or not the rating can be defended, and only where it can be answered', async () => {
    const { caseDef, finding, pins } = highKevin();
    const ask = (findings: FullFinding[], board = pins, patch?: Partial<PlayerSubmission>, def = caseDef) => {
      const { evaluation, submission } = mark(def, findings, patch);
      return findQuestion(def, evaluation, submission, board);
    };
    expect(ask([finding])).toEqual({ findingId: finding.id, part: 'impact', yours: 'high', ours: 'medium', pinIds: ['d02-m01-p01', 'd03-e06'] });
    expect(ask([{ ...finding, impact: 'low' }])).toMatchObject({ yours: 'low', ours: 'medium' });
    expect(ask([{ ...finding, impact: 'medium' }])).toBeUndefined();
    expect(ask([finding], pins.slice(0, 3))).toBeUndefined();
    expect(ask([finding], pins, { answer: { findingId: finding.id } })).toBeUndefined();
    expect(ask([finding], pins, { scoringVersion: 10 })).toBeUndefined();
    expect(ask([finding], pins, {}, { ...caseDef, asksForLine: undefined })).toBeUndefined();
    const archived = await Promise.all(ARCHIVE.map((load) => load()));
    // Nobody asks in the archive, so a second rating there must rest on the reason and never on a missing pin.
    expect(archived.flatMap((c) => solve(c).findings).filter((f) => f.alsoStands?.pinIds)).toEqual([]);

    // Of two, it takes the one that the player holds the line for.
    const gorilla = main.find((c) => c.title.startsWith('The Gorilla'))!;
    const [f1, f8] = ['F1', 'F8'].map((id) => solve(gorilla).findings.find((f) => f.id === id)!);
    const two = [proved(gorilla, f1, { impact: 'medium' }), proved(gorilla, f8, { impact: 'high' })];
    for (const order of [two, [...two].reverse()]) {
      expect(ask(order, boardOf(gorilla, ['d01-p08', 'd03-p16']), {}, gorilla)?.findingId).toBe('pf-F8');
    }
  });

  it('asks before it stamps, and takes one pin or none', () => {
    vi.useFakeTimers();
    const { caseDef, finding, pins } = highKevin();
    for (const pinId of ['d03-e06', undefined]) {
      const onAnswer = vi.fn();
      const page = document.createElement('div');
      const root = createRoot(page);
      const show = (patch: Partial<PlayerSubmission>) => act(() => root.render(
        <CommitteeReview caseDef={caseDef} state={{ ...createInitialGameState(caseDef), findings: [finding], pins }}
          submission={mark(caseDef, [finding], patch).submission} onAnswer={onAnswer} onDone={() => {}} />
      ));
      show({});
      act(() => vi.advanceTimersByTime(5000));
      expect(page.querySelector('.review__stamp')).toBeNull();
      expect(page.querySelector('.review__ask h3')!.textContent).toBe('You have the impact at high. We had medium. What else did you see?');
      const strips = [...page.querySelectorAll<HTMLButtonElement>('.tray__strips button')];
      expect(strips).toHaveLength(2);
      // A quick second click on “Next finding” must not give way.
      expect(page.querySelector<HTMLButtonElement>('.review__next')!.hidden).toBe(true);
      const fair = [...page.querySelectorAll('button')].find((b) => b.textContent === 'Medium is fair')!;
      act(() => (pinId ? strips.find((s) => s.textContent!.includes('Party list'))! : fair).click());
      expect(onAnswer).toHaveBeenCalledWith({ findingId: finding.id, ...(pinId && { pinId }) });

      show({ answer: { findingId: finding.id, ...(pinId && { pinId }) } });
      expect(page.querySelector('.review__ask')).toBeNull();
      act(() => vi.advanceTimersByTime(5000));
      expect(page.querySelector('.review__verdict')!.textContent).toContain(pinId ? '+20 points' : '+17 points');
      act(() => root.unmount());
    }
    vi.useRealTimers();
  });

  it('stops a skip once at the question, because an answer can be worth points', () => {
    const { caseDef, finding, pins } = highKevin();
    const plain = { ...finding, id: 'pf-plain', claimPartId: caseDef.statementParts.claims.find((c) => c.id !== finding.claimPartId)!.id };
    const onDone = vi.fn();
    const page = document.createElement('div');
    const root = createRoot(page);
    const findings = [plain, finding];
    const state = { ...createInitialGameState(caseDef), findings, pins };
    const show = (patch: Partial<PlayerSubmission> = {}) => act(() => root.render(
      <CommitteeReview caseDef={caseDef} state={state} submission={mark(caseDef, findings, patch).submission} onAnswer={() => {}} onDone={onDone} />
    ));
    const skip = () => act(() => [...page.querySelectorAll('button')].find((b) => b.textContent === 'Skip to the score')!.click());
    show();
    expect(page.querySelector('.review__ask')).toBeNull();
    skip();
    expect(page.querySelector('.review__ask')).not.toBeNull();
    expect(onDone).not.toHaveBeenCalled();
    skip();
    expect(onDone).toHaveBeenCalledTimes(1);
    act(() => root.unmount());

    // Once answered, there is nothing left to stop for.
    const again = createRoot(page);
    act(() => again.render(
      <CommitteeReview caseDef={caseDef} state={state} submission={mark(caseDef, findings, { answer: { findingId: finding.id } }).submission}
        onAnswer={() => {}} onDone={onDone} />
    ));
    skip();
    expect(onDone).toHaveBeenCalledTimes(2);
    act(() => again.unmount());
  });

  it('has the stamps down already when Noor did them, and still asks first', () => {
    const { caseDef, finding, pins } = highKevin();
    const page = document.createElement('div');
    const root = createRoot(page);
    const show = (patch: Partial<PlayerSubmission> = {}) => act(() => root.render(
      <CommitteeReview byNoor caseDef={caseDef} state={{ ...createInitialGameState(caseDef), findings: [finding], pins }}
        submission={mark(caseDef, [finding], patch).submission} onAnswer={() => {}} onDone={() => {}} />
    ));
    show();
    expect(page.querySelector('.review__ask')).not.toBeNull();
    expect(page.querySelector('.review__stamp')).toBeNull();
    show({ answer: { findingId: finding.id } });
    expect(page.querySelector('.review__stamp')!.textContent).toBe('Held up');
    expect(page.querySelector('.review__next')!.textContent).toBe('See your score');
    act(() => root.unmount());
  });

  it('raises the first score, and shows a line that was missed', () => {
    const { caseDef, finding, pins } = highKevin();
    const answer = { findingId: finding.id, pinId: 'd03-e06' };
    const filed = mark(caseDef, [finding]);
    const answered = mark(caseDef, [finding], { answer });
    recordFirstResult(caseDef.id, filed.evaluation, filed.submission);
    expect(loadCaseResults()[caseDef.id].score).toBe(91);
    expect(raiseFirstResult(caseDef.id, answered.evaluation)).toBe(true);
    expect(loadCaseResults()[caseDef.id]).toMatchObject({ score: 100, caught: 1, judgements: [{ rated: { impact: 0 } }] });
    raiseFirstResult(caseDef.id, filed.evaluation);
    expect(loadCaseResults()[caseDef.id].score).toBe(100);

    const read = (patch: Partial<PlayerSubmission>, board = pins) => {
      const page = document.createElement('div');
      const root = createRoot(page);
      const none = () => {};
      act(() => root.render(
        <DebriefScreen cases={[caseDef]} caseDef={caseDef} onExportMarkdown={none} onShowTerms={none} onRestartCase={none}
          state={{ ...createInitialGameState(caseDef), findings: [finding], pins: board, submission: mark(caseDef, [finding], patch).submission }}
          onShowCases={none} onOpenArchive={none} onChooseCase={none} onOpenIntake={none} />
      ));
      const line = page.querySelector('[data-testid="debrief-rating-line"]')?.textContent;
      const notes = [...page.querySelectorAll('.marked__note')].map((n) => n.textContent).join(' ');
      act(() => root.unmount());
      return { line, notes };
    };
    expect(read({}).line).toMatch(/^You had a line for high impact.*Party list.*nobody can make them forget it\.$/);
    expect(read({}, pins.slice(0, 3)).line).toMatch(/^A line for high impact/);
    expect(read({ answer }).line).toBeUndefined();
    expect(read({ answer }).notes).toContain('Your high impact stands because of [LOG-03]');
    expect(read({ answer: { ...answer, pinId: 'd02-m01-p01' } }).notes).toContain('It does not make the impact high.');
  });
});
