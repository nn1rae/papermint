// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { ARCHIVE, LAST_CASE, MAIN_GAME } from '../../case/index';
import { DebriefScreen } from '../../src/components/DebriefScreen';
import { decodeCaseSolution, encodeCaseSolution } from '../../src/engine/codec';
import { buildCommitteeNote } from '../../src/engine/committeeNote';
import { CLAUSE_STAKE, ESSENTIAL_STAKE, evaluateCaseSubmission } from '../../src/engine/evaluator';
import { createInitialGameState } from '../../src/engine/storage';
import type { CaseDefinition, PlayerFinding, PlayerSubmission } from '../../src/engine/types';
import { validateCase } from '../../src/engine/validator';

let career: CaseDefinition[] = [];
let archive: CaseDefinition[] = [];
beforeAll(async () => {
  career = await Promise.all([...MAIN_GAME, LAST_CASE].map((load) => load()));
  archive = await Promise.all(ARCHIVE.map((load) => load()));
});
beforeEach(() => vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true));
afterEach(() => vi.unstubAllGlobals());

const clausesOf = (caseDef: CaseDefinition) => decodeCaseSolution(caseDef.encodedSolution).clauses!;
const essentialsOf = (caseDef: CaseDefinition) => clausesOf(caseDef).filter((c) => c.without);

/** Every problem found and rated as the committee has it, so that only the conditions can cost anything. */
function file(caseDef: CaseDefinition, clauseIds: string[], scoringVersion: 8 | 9 = 9) {
  const solution = decodeCaseSolution(caseDef.encodedSolution);
  const findings: PlayerFinding[] = solution.findings.map((sf) => ({
    id: `pf-${sf.id}`,
    pinIds: [...sf.evidenceGroups.flatMap((g) => g.pinIds), ...(sf.proof ?? []).flatMap((p) => p.routes.flat(2))],
    claimPartId: sf.claimPartId, evidencePartId: sf.evidencePartId, impactPartId: sf.impactPartId,
    likelihood: sf.likelihood, impact: sf.impact, csfFunction: sf.csfFunction, confidence: 'certain',
  }));
  const submission: PlayerSubmission = {
    verdict: 'approve_with_conditions', conditions: '', rationale: '', submittedAtSlot: 0, scoringVersion, clauseIds,
  };
  const evaluation = evaluateCaseSubmission(caseDef, solution, findings, submission);
  return { findings, submission, evaluation, note: buildCommitteeNote({ solution, findings, submission, evaluation }) };
}

describe('A condition that the advice cannot do without', () => {
  it('is named in every career case that has more strong conditions than places, and in no other', () => {
    for (const caseDef of career) {
      const spare = clausesOf(caseDef).filter((c) => c.findingId).length > 3;
      expect(essentialsOf(caseDef).length > 0, caseDef.id).toBe(spare);
    }
    for (const caseDef of archive) expect(essentialsOf(caseDef), caseDef.id).toHaveLength(0);
  });

  it('costs its points once when it is left out, and nothing when it is there', () => {
    for (const caseDef of career.filter((c) => essentialsOf(c).length)) {
      const strong = clausesOf(caseDef).filter((c) => c.findingId);
      const essential = strong.filter((c) => c.without).map((c) => c.clauseId);
      const others = strong.filter((c) => !c.without).map((c) => c.clauseId);
      const full = file(caseDef, [...essential, ...others].slice(0, 3)).evaluation;
      expect(full.verdictPoints, caseDef.id).toBe(15);
      expect(full.normalizedScore, caseDef.id).toBe(100);

      const { evaluation, note } = file(caseDef, others.slice(0, 3));
      const empty = 3 - Math.min(3, others.length);
      expect(evaluation.verdictPoints, caseDef.id).toBe(15 - ESSENTIAL_STAKE - empty * CLAUSE_STAKE);
      expect(evaluation.essentialsLeftOut.map((c) => c.clauseId)).toEqual(essential);
      expect(evaluation.verdictStands).toBe(false);
      expect(note.reasonCodes[0]).toBe('essential_condition');
    }
  });

  it('leaves a report that was filed before the rule as it was', () => {
    const friday = career.at(-1)!;
    const { evaluation } = file(friday, ['k-01', 'k-02', 'k-03'], 8);
    expect(evaluation.normalizedScore).toBe(100);
    expect(evaluation.essentialsLeftOut).toHaveLength(0);
  });

  it('never takes a verdict below zero', () => {
    const friday = career.at(-1)!;
    expect(file(friday, []).evaluation.verdictPoints).toBe(3);
  });

  it('tells in the debrief what still happened, and gives the condition once', async () => {
    const friday = career.at(-1)!;
    const [essential] = essentialsOf(friday);
    const text = friday.clauses!.find((c) => c.id === essential.clauseId)!.text;
    const none = () => {};
    const show = async (clauseIds: string[]) => {
      const { findings, submission } = file(friday, clauseIds);
      const host = document.createElement('div');
      const root = createRoot(host);
      await act(async () => root.render(
        <DebriefScreen cases={[friday]} caseDef={friday} state={{ ...createInitialGameState(friday), findings, submission }}
          onExportMarkdown={none} onShowTerms={none} onRestartCase={none} onShowCases={none} onOpenArchive={none}
          onChooseCase={none} onOpenIntake={none} />
      ));
      return { host, close: () => act(async () => root.unmount()) };
    };
    const without = await show(['k-01', 'k-02', 'k-03']);
    const box = without.host.querySelector('[data-testid="debrief-essential"]')!;
    expect(box.textContent).toContain(essential.without);
    expect(box.textContent).toContain(text);
    expect(without.host.querySelector('[data-testid="debrief-clauses"]')!.textContent).not.toContain(text);
    expect(without.host.textContent).toContain(`−${ESSENTIAL_STAKE}: you left out a condition`);
    await without.close();
    const withIt = await show(['k-01', 'k-02', essential.clauseId]);
    expect(withIt.host.querySelector('[data-testid="debrief-essential"]')).toBeNull();
    await withIt.close();
  });

  it('cannot be weak, empty, or named where every place is needed already', () => {
    const errorsWith = (caseDef: CaseDefinition, change: (clauses: ReturnType<typeof clausesOf>) => void) => {
      const solution = decodeCaseSolution(caseDef.encodedSolution);
      change(solution.clauses!);
      return JSON.stringify(validateCase({ ...caseDef, encodedSolution: encodeCaseSolution(solution) }));
    };
    const friday = career.at(-1)!;
    const kevin = career[0];
    const bad = 'ESSENTIAL_CLAUSE_INVALID';
    expect(errorsWith(friday, () => {})).not.toContain(bad);
    expect(errorsWith(friday, (c) => { c.find((k) => !k.findingId)!.without = 'It rains.'; })).toContain(bad);
    expect(errorsWith(friday, (c) => { c.find((k) => k.without)!.without = ' '; })).toContain(bad);
    expect(errorsWith(kevin, (c) => { c.find((k) => k.findingId)!.without = 'It rains.'; })).toContain(bad);
  });
});
