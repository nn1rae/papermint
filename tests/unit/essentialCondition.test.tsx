// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { ARCHIVE, LAST_CASE, MAIN_GAME } from '../../case/index';
import { DebriefScreen } from '../../src/components/DebriefScreen';
import { decodeCaseSolution, encodeCaseSolution } from '../../src/engine/codec';
import { buildCommitteeNote } from '../../src/engine/committeeNote';
import { CLAUSE_STAKE, ESSENTIAL_STAKE, evaluateCaseSubmission, OPEN_RISK_CAP } from '../../src/engine/evaluator';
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
function file(
  caseDef: CaseDefinition, clauseIds: string[], scoringVersion: 8 | 9 | 10 = 9,
  change: (findings: PlayerFinding[]) => PlayerFinding[] = (f) => f
) {
  const solution = decodeCaseSolution(caseDef.encodedSolution);
  const findings: PlayerFinding[] = change(solution.findings.map((sf) => ({
    id: `pf-${sf.id}`,
    pinIds: [...sf.evidenceGroups.flatMap((g) => g.pinIds), ...(sf.proof ?? []).flatMap((p) => p.routes.flat(2))],
    claimPartId: sf.claimPartId, evidencePartId: sf.evidencePartId, impactPartId: sf.impactPartId,
    likelihood: sf.likelihood, impact: sf.impact, csfFunction: sf.csfFunction, confidence: 'certain',
  })));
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

/** Every three strong conditions that a player could pick. */
function threes(caseDef: CaseDefinition) {
  const ids = clausesOf(caseDef).filter((c) => c.findingId).map((c) => c.clauseId);
  return ids.flatMap((a, i) => ids.slice(i + 1).flatMap((b, j) => ids.slice(i + j + 2).map((c) => [a, b, c])));
}
const spareCases = () => career.filter((c) => essentialsOf(c).length > 0);
const byId = (id: string) => career.find((c) => c.id.startsWith(id))!;

describe('The worst first', () => {
  it('can be done in full in every case, and never pays 100 while a place was free for one of the worst', () => {
    for (const caseDef of spareCases()) {
      const { findings } = decodeCaseSolution(caseDef.encodedSolution);
      const covers = new Map(clausesOf(caseDef).map((c) => [c.clauseId, c.findingId]));
      const isWorst = (id?: string) => findings.some((f) => f.id === id && f.likelihood === 'high' && f.impact === 'high');
      const reached = (picks: string[]) => new Set(picks.map((id) => covers.get(id)).filter(isWorst)).size;
      const sets = threes(caseDef);
      const most = Math.max(...sets.map(reached));
      const full = sets.filter((picks) => file(caseDef, picks, 10).evaluation.normalizedScore === 100);
      expect(full.length, caseDef.id).toBeGreaterThan(0);
      for (const picks of full) expect(reached(picks), `${caseDef.id} ${picks}`).toBe(most);
      for (const picks of sets.filter((s) => !full.includes(s))) {
        const { evaluation, note } = file(caseDef, picks, 10);
        expect(evaluation.normalizedScore, `${caseDef.id} ${picks}`).toBe(OPEN_RISK_CAP);
        expect(evaluation.verdictPoints).toBe(15 - ESSENTIAL_STAKE);
        expect(note.reasonCodes[0]).toBe('essential_condition');
        expect(note.sentences.join(' ')).toContain(`holds a report to ${OPEN_RISK_CAP}`);
      }
    }
  });

  it('charges for a weak pick or an empty place too, when one of the worst was waiting', () => {
    const map = byId('nowthwaite');
    const weak = clausesOf(map).find((c) => !c.findingId)!.clauseId;
    for (const picks of [['k-04', 'k-02'], ['k-04', 'k-02', weak]]) {
      const { evaluation } = file(map, picks, 10);
      expect(evaluation.worstLeftOpen.map((f) => f.id)).toEqual(['F5']);
      expect(evaluation.verdictPoints).toBe(15 - CLAUSE_STAKE - ESSENTIAL_STAKE);
    }
  });

  it('goes by what the player proved, and by a rating of theirs that stood', () => {
    const map = byId('nowthwaite');
    const picks = ['k-04', 'k-02', 'k-01'];
    expect(file(map, picks, 10).evaluation.worstLeftOpen.map((f) => f.id)).toEqual(['F5']);
    // A problem that was never reported has cost its own points.
    const unseen = file(map, picks, 10, (f) => f.filter(({ id }) => id !== 'pf-F5')).evaluation;
    expect(unseen.worstLeftOpen).toHaveLength(0);
    expect(unseen.leftOpen.map((f) => f.id)).toEqual(['F1', 'F6']);
    // The Thursday walk can stand at high for both, and then it has earned its place.
    const { alsoStands } = decodeCaseSolution(map.encodedSolution).findings.find((f) => f.id === 'F3')!;
    const stood = file(map, picks, 10, (f) => f.map((pf) => pf.id === 'pf-F3'
      ? { ...pf, impact: 'high' as const, pinIds: [...pf.pinIds, ...alsoStands!.pinIds!] } : pf)).evaluation;
    expect(stood.worstLeftOpen).toHaveLength(0);
    expect(stood.normalizedScore).toBe(100);
  });

  it('leaves an older report and the Archive as they were', () => {
    expect(file(byId('nowthwaite'), ['k-04', 'k-01', 'k-07'], 9).evaluation).toMatchObject({ normalizedScore: 100, openRiskCappedFrom: undefined });
    for (const caseDef of archive) {
      if (clausesOf(caseDef).filter((c) => c.findingId).length <= 3) continue;
      for (const picks of threes(caseDef)) {
        expect(file(caseDef, picks, 10).evaluation.normalizedScore, caseDef.id).toBe(file(caseDef, picks, 9).evaluation.normalizedScore);
      }
    }
  });
});

describe('What the client lives with', () => {
  const show = async (caseDef: CaseDefinition, ...rest: [string[], 9 | 10, ((f: PlayerFinding[]) => PlayerFinding[])?]) => {
    const { findings, submission } = file(caseDef, ...rest);
    const none = () => {};
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(
      <DebriefScreen cases={[caseDef]} caseDef={caseDef} state={{ ...createInitialGameState(caseDef), findings, submission }}
        onExportMarkdown={none} onShowTerms={none} onRestartCase={none} onShowCases={none} onOpenArchive={none}
          onChooseCase={none} onOpenIntake={none} />
    ));
    const slip = host.querySelector('[data-testid="debrief-lived-with"]');
    const result = { titles: [...(slip?.querySelectorAll('dt') ?? [])].map((d) => d.textContent), text: host.textContent!, slip: slip?.textContent };
    await act(async () => root.unmount());
    return result;
  };

  it('lists what was proved and not covered, and signs for it', async () => {
    const map = byId('nowthwaite');
    const title = (id: string) => decodeCaseSolution(map.encodedSolution).findings.find((f) => f.id === id)!.title;
    const best = await show(map, ['k-04', 'k-02', 'k-06'], 10);
    expect(best.titles).toEqual(['F1', 'F3', 'F6'].map(title));
    expect(best.slip).toContain(map.managerName);
    // Nobody signs for what nobody told them.
    expect((await show(map, ['k-04', 'k-02', 'k-06'], 10, (f) => f.filter(({ id }) => id !== 'pf-F6'))).titles).toEqual(['F1', 'F3'].map(title));
    // An essential one that was left out has its own story.
    const without = await show(map, ['k-01', 'k-02', 'k-06'], 10);
    expect(without.titles).toEqual(['F1', 'F6'].map(title));
    expect(without.text).toContain(`held at ${OPEN_RISK_CAP}`);
  });

  it('is left out when nothing is left, and in the Archive', async () => {
    expect((await show(byId('friday'), ['k-02', 'k-03', 'k-05'], 10)).slip).toBeUndefined();
    const full = archive.find((c) => clausesOf(c).filter((k) => k.findingId).length > 3)!;
    expect((await show(full, threes(full)[0], 10)).slip).toBeUndefined();
  });

  it('needs a line for each problem that has no essential condition', () => {
    const map = byId('nowthwaite');
    const errorsWith = (change: (s: ReturnType<typeof decodeCaseSolution>) => void) => {
      const solution = decodeCaseSolution(map.encodedSolution);
      change(solution);
      return JSON.stringify(validateCase({ ...map, encodedSolution: encodeCaseSolution(solution) }));
    };
    expect(errorsWith(() => {})).not.toContain('LIVED_WITH_INVALID');
    expect(errorsWith((s) => { delete s.findings[0].livedWith; })).toContain('LIVED_WITH_INVALID');
    expect(errorsWith((s) => { s.findings.find((f) => f.id === 'F2')!.livedWith = 'It rains.'; })).toContain('LIVED_WITH_INVALID');
  });
});
