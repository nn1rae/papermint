import { describe, expect, it } from 'vitest';
import { CASE_17 } from '../../case/case17';
import { CASE_18 } from '../../case/case18';
import { SHORT_19 } from '../../case/short19';
import { SHORT_20 } from '../../case/short20';
import { SHORT_21 } from '../../case/short21';
import { SHORT_22 } from '../../case/short22';
import { SHORT_23 } from '../../case/short23';
import { SHORT_24 } from '../../case/short24';
import { COVERS } from '../../src/components/covers';
import { SOUVENIRS } from '../../src/components/souvenirArt';
import { readAftermath } from '../../src/engine/aftermath';
import { summariseCase } from '../../src/engine/caseSummary';
import { decodeCaseSolution } from '../../src/engine/codec';
import { evaluateCaseSubmission, exportInvestigationMarkdown } from '../../src/engine/evaluator';
import { findFriends } from '../../src/engine/friends';
import { createInitialGameState } from '../../src/engine/storage';
import { validateCase } from '../../src/engine/validator';
import type { CaseDefinition, PlayerFinding, PlayerSubmission, VerdictChoice } from '../../src/engine/types';

const PAIRS_4B: readonly { label: string; cases: readonly [CaseDefinition, CaseDefinition] }[] = [
  { label: 'Task 4B.1 pair', cases: [SHORT_19, SHORT_20] },
  { label: 'Task 4B.2 pair', cases: [SHORT_21, SHORT_22] },
  { label: 'Task 4B.3 pair', cases: [SHORT_23, SHORT_24] },
];

const submit = (verdict: VerdictChoice, clauseIds?: string[]): PlayerSubmission => ({
  verdict,
  clauseIds,
  conditions: '',
  rationale: 'Analyst note for regression check.',
  submittedAtSlot: 2,
  scoringVersion: 5,
});

const perfectFindingsFor = (caseDef: CaseDefinition): PlayerFinding[] => {
  const solution = decodeCaseSolution(caseDef.encodedSolution);
  return solution.findings.map((f, idx) => ({
    id: `pf-${idx + 1}`,
    pinIds: f.evidenceGroups.slice(0, 2).map((g) => g.pinIds[0]),
    claimPartId: f.claimPartId,
    evidencePartId: f.evidencePartId,
    impactPartId: f.impactPartId,
    likelihood: f.likelihood,
    impact: f.impact,
    csfFunction: f.csfFunction,
    confidence: 'certain',
  }));
};

for (const { label, cases: pair } of PAIRS_4B) {
  describe(`${label} — structural parity, judgement calibration and integration`, () => {
    it('maintains identical public structure and neutral ordering across both cases in the pair', () => {
      const shapes = pair.map((c) => ({
        isShort: Boolean(c.isShort),
        days: c.schedule.days.length,
        slotsPerDay: c.schedule.slotsPerDay,
        initialDocs: c.initialDocumentIds.length,
        totalDocs: c.documents.length,
        requests: c.documentRequests.length,
        people: c.people.length,
        claims: c.statementParts.claims.length,
        evidence: c.statementParts.evidence.length,
        impacts: c.statementParts.impacts.length,
        clauses: (c.clauses ?? []).length,
      }));
      expect(shapes[0]).toEqual(shapes[1]);

      for (const c of pair) {
        const result = validateCase(c);
        expect(result.valid, result.errors.join(' | ')).toBe(true);
        expect(result.spareSlotsOnOptimalRoute).toBeGreaterThanOrEqual(2);
        // Clauses are strictly alphabetical by text so order never hints at strength.
        const clauseTexts = (c.clauses ?? []).map((k) => k.text);
        expect(clauseTexts).toEqual([...clauseTexts].sort((a, b) => a.localeCompare(b)));
        // Cover art, souvenir and pair interaction exist for each case.
        expect(COVERS[c.id]).toBeDefined();
        expect(SOUVENIRS[c.id]).toBeDefined();
      }
      expect(findFriends(pair[0].id, pair[1].id)).toBeDefined();
    });

    it('rewards justified restraint on the sound supplier and penalises unsupported accusations', () => {
      const sound = pair.find((c) => decodeCaseSolution(c.encodedSolution).findings.length === 0)!;
      expect(sound).toBeDefined();
      const solution = decodeCaseSolution(sound.encodedSolution);
      expect(solution.falseAlarms.length).toBeGreaterThanOrEqual(2);
      expect(solution.workingControls.length).toBeGreaterThanOrEqual(2);

      // Careful report: justified restraint scores 100.
      const careful = evaluateCaseSubmission(sound, solution, [], submit(solution.verdict.recommended));
      expect(careful.normalizedScore).toBe(100);
      expect(careful.wronglyAccused).toHaveLength(0);

      // Competing explanation: arguable alternative without unsupported accusations gets partial credit.
      const competing = evaluateCaseSubmission(
        sound,
        solution,
        [],
        submit(solution.verdict.arguableAlternative!, [sound.clauses![4].id])
      );
      expect(competing.verdictAlignment).toBe('arguable');
      expect(competing.normalizedScore).toBe(60);
      expect(competing.normalizedScore).toBeLessThan(careful.normalizedScore);

      // Unsupported accusation: filing a false-alarm claim reduces the score and flags the false alarm.
      const fa = solution.falseAlarms[0];
      const wrongFinding: PlayerFinding = {
        id: 'pf-wrong',
        pinIds: fa.relatedPinIds.slice(0, 2),
        claimPartId: fa.relatedClaimPartIds[0],
        evidencePartId: sound.statementParts.evidence[2].id,
        impactPartId: sound.statementParts.impacts[2].id,
        likelihood: 'high',
        impact: 'high',
        csfFunction: 'PR',
        confidence: 'certain',
      };
      const accused = evaluateCaseSubmission(sound, solution, [wrongFinding], submit('reject'));
      expect(accused.wronglyAccused).toHaveLength(1);
      expect(accused.normalizedScore).toBeLessThan(competing.normalizedScore);
    });

    it('requires evidence and the right verdict on the faulty supplier while distinguishing competing calls', () => {
      const faulty = pair.find((c) => decodeCaseSolution(c.encodedSolution).findings.length > 0)!;
      expect(faulty).toBeDefined();
      const solution = decodeCaseSolution(faulty.encodedSolution);
      const findings = perfectFindingsFor(faulty);

      // Careful report: independent proof + recommended verdict scores 100.
      const careful = evaluateCaseSubmission(faulty, solution, findings, submit(solution.verdict.recommended));
      expect(careful.normalizedScore).toBe(100);

      // Plausible competing explanation (conditional approval with strong clauses) scores lower than recommended.
      const strongClauseIds = (solution.clauses ?? []).filter((c) => c.findingId).map((c) => c.clauseId);
      const competing = evaluateCaseSubmission(
        faulty,
        solution,
        findings,
        submit('approve_with_conditions', strongClauseIds)
      );
      expect(competing.normalizedScore).toBeLessThan(careful.normalizedScore);

      // Empty report scores poorly.
      const empty = evaluateCaseSubmission(faulty, solution, [], submit('approve'));
      expect(empty.normalizedScore).toBeLessThan(20);
    });

    it('exports spoiler-free Markdown and delivers bespoke interactive client returns on every verdict', () => {
      const tally = { heldUp: 0, total: 0 };
      for (const c of pair) {
        const state = createInitialGameState(c);
        const md = exportInvestigationMarkdown(c, state);
        const solution = decodeCaseSolution(c.encodedSolution);
        expect(md.startsWith('Fictional company, created for a training game\n')).toBe(true);
        expect(md).not.toContain(solution.verdict.modelRationale.slice(0, 40));

        const summary = summariseCase(c);
        for (const verdict of ['approve', 'approve_with_conditions', 'reject'] as const) {
          const mail = readAftermath(summary, {
            score: 80,
            caught: solution.findings.length,
            totalFindings: solution.findings.length,
            wronglyAccused: 0,
            confidence: { hunch: tally, likely: tally, certain: tally },
            verdict,
            clauseIds: verdict === 'approve_with_conditions' ? [c.clauses![0].id] : undefined,
          });
          expect(mail).not.toBeNull();
          expect(mail?.review).toBeDefined();
          expect(Object.keys(mail!.review!.evidence).sort()).toEqual(['A', 'B', 'C']);
        }
      }
    });
  });
}

describe('Task 4B.2 evidence variety', () => {
  it('introduces diagram, certificate, policy and orgchart formats not used in 4B.1', () => {
    const kinds4b1 = new Set([SHORT_19, SHORT_20].flatMap((c) => c.documents.map((d) => d.kind)));
    const kinds4b2 = new Set([SHORT_21, SHORT_22].flatMap((c) => c.documents.map((d) => d.kind)));
    for (const kind of ['diagram', 'certificate', 'policy', 'orgchart'] as const) {
      expect(kinds4b1.has(kind)).toBe(false);
      expect(kinds4b2.has(kind)).toBe(true);
    }
  });
});

describe('Task 4B.3 six-case quick-pool balance and variety', () => {
  it('delivers >=3 sound suppliers, >=2 strong rejections, non-alternating verdicts, brief format and FOCI risk', () => {
    const six = [SHORT_19, SHORT_20, SHORT_21, SHORT_22, SHORT_23, SHORT_24];
    const solutions = six.map((c) => decodeCaseSolution(c.encodedSolution));
    const verdicts = solutions.map((s) => s.verdict.recommended);
    const soundCount = solutions.filter((s) => s.findings.length === 0).length;
    const rejectCount = solutions.filter((s) => s.verdict.recommended === 'reject').length;

    expect(soundCount).toBeGreaterThanOrEqual(3);
    expect(rejectCount).toBeGreaterThanOrEqual(2);
    // Verdicts must not strictly alternate across the six new quick cases.
    const strictlyAlternates = verdicts.every((v, i) => i === 0 || v !== verdicts[i - 1]);
    expect(strictlyAlternates).toBe(false);

    // 4B.3 introduces the brief format and the first FOCI finding in the short-case pool.
    expect(SHORT_23.documents.some((d) => d.kind === 'brief')).toBe(true);
    const s24 = decodeCaseSolution(SHORT_24.encodedSolution);
    expect(s24.findings.some((f) => f.nist1326Area === 'foci')).toBe(true);
  });
});

describe('Task 4B.4 full investigation pair — parity, trade-offs, midweek and integration', () => {
  const fullPair = [CASE_17, CASE_18] as const;

  it('maintains identical public structure, all ten document formats, covers, souvenirs and pair interaction', () => {
    const shapes = fullPair.map((c) => ({
      isShort: Boolean(c.isShort),
      days: c.schedule.days.length,
      slotsPerDay: c.schedule.slotsPerDay,
      initialDocs: c.initialDocumentIds.length,
      totalDocs: c.documents.length,
      requests: c.documentRequests.length,
      publicSearches: c.documentRequests.filter((r) => r.isPublicSearch).length,
      people: c.people.length,
      places: c.places.length,
      claims: c.statementParts.claims.length,
      evidence: c.statementParts.evidence.length,
      impacts: c.statementParts.impacts.length,
      clauses: (c.clauses ?? []).length,
      optionalCost:
        c.documentRequests.reduce((s, r) => s + r.slotCost, 0) +
        c.people.reduce((s, p) => s + p.slotCost, 0),
    }));
    expect(shapes[0]).toEqual(shapes[1]);
    expect(shapes[0]).toMatchObject({
      isShort: false,
      days: 5,
      slotsPerDay: 3,
      initialDocs: 9,
      totalDocs: 24,
      requests: 15,
      publicSearches: 1,
      people: 7,
      places: 4,
      clauses: 8,
    });

    const allTenKinds = [
      'brief',
      'questionnaire',
      'policy',
      'email',
      'log',
      'diagram',
      'certificate',
      'orgchart',
      'notes',
      'register',
    ] as const;

    for (const c of fullPair) {
      const result = validateCase(c);
      expect(result.valid, result.errors.join(' | ')).toBe(true);
      expect(result.spareSlotsOnOptimalRoute).toBeGreaterThanOrEqual(2);
      const kinds = new Set(c.documents.map((d) => d.kind));
      for (const k of allTenKinds) expect(kinds.has(k)).toBe(true);
      const clauseTexts = (c.clauses ?? []).map((k) => k.text);
      expect(clauseTexts).toEqual([...clauseTexts].sort((a, b) => a.localeCompare(b)));
      expect(c.people.flatMap((p) => p.pinReactions).filter((r) => r.early).length).toBeGreaterThanOrEqual(2);
      expect(COVERS[c.id]).toBeDefined();
      expect(SOUVENIRS[c.id]).toBeDefined();
    }
    expect(CASE_17.midweek?.kind).toBe('departure');
    expect(CASE_18.midweek?.kind).toBe('late_file');
    expect(findFriends(CASE_17.id, CASE_18.id)).toBeDefined();
  });

  it('supports distinct trade-off verdicts, defensible alternatives, checkable clauses, empty reports and false-alarm penalties', () => {
    const s17 = decodeCaseSolution(CASE_17.encodedSolution);
    const s18 = decodeCaseSolution(CASE_18.encodedSolution);
    expect(s17.verdict.recommended).toBe('approve_with_conditions');
    expect(s17.verdict.arguableAlternative).toBe('reject');
    expect(s18.verdict.recommended).toBe('approve');
    expect(s18.verdict.arguableAlternative).toBe('approve_with_conditions');

    for (const [c, sol] of [[CASE_17, s17], [CASE_18, s18]] as const) {
      const findings = perfectFindingsFor(c);
      const strongClauseIds = (sol.clauses ?? []).filter((k) => k.findingId).map((k) => k.clauseId);
      expect(strongClauseIds.length).toBeGreaterThanOrEqual(3);

      // Careful report scores 100.
      const careful = evaluateCaseSubmission(
        c,
        sol,
        findings,
        submit(
          sol.verdict.recommended,
          sol.verdict.recommended === 'approve_with_conditions' ? strongClauseIds.slice(0, 3) : undefined
        )
      );
      expect(careful.normalizedScore).toBe(100);
      expect(careful.verdictAlignment).toBe('recommended');

      // Plausible competing explanation (defensible alternative verdict) scores uncapped partial verdict credit.
      const alt = sol.verdict.arguableAlternative!;
      const competing = evaluateCaseSubmission(
        c,
        sol,
        findings,
        submit(alt, alt === 'approve_with_conditions' ? strongClauseIds.slice(0, 3) : undefined)
      );
      expect(competing.verdictAlignment).toBe('arguable');
      expect(competing.cappedFrom).toBeUndefined();
      expect(competing.normalizedScore).toBeGreaterThanOrEqual(90);
      expect(competing.normalizedScore).toBeLessThan(careful.normalizedScore);

      // Unsupported accusation on a false alarm is flagged and penalised.
      const fa = sol.falseAlarms[0];
      const wrongFinding: PlayerFinding = {
        id: 'pf-wrong',
        pinIds: fa.relatedPinIds.slice(0, 2),
        claimPartId: fa.relatedClaimPartIds[0],
        evidencePartId: c.statementParts.evidence[0].id,
        impactPartId: c.statementParts.impacts[0].id,
        likelihood: 'high',
        impact: 'high',
        csfFunction: 'PR',
        confidence: 'certain',
      };
      const accused = evaluateCaseSubmission(c, sol, [wrongFinding], submit(sol.verdict.recommended));
      expect(accused.wronglyAccused).toHaveLength(1);
      expect(accused.wronglyAccused[0].kind).toBe('false_alarm');

      // Empty report with misaligned verdict scores poorly.
      const misaligned = (['approve', 'approve_with_conditions', 'reject'] as const).find(
        (v) => v !== sol.verdict.recommended && v !== sol.verdict.arguableAlternative
      )!;
      const empty = evaluateCaseSubmission(c, sol, [], submit(misaligned));
      expect(empty.normalizedScore).toBeLessThan(20);
    }
  });

  it('exports spoiler-free Markdown and delivers bespoke interactive client returns on every verdict', () => {
    const tally = { heldUp: 0, total: 0 };
    for (const c of fullPair) {
      const state = createInitialGameState(c);
      const md = exportInvestigationMarkdown(c, state);
      const sol = decodeCaseSolution(c.encodedSolution);
      expect(md.startsWith('Fictional company, created for a training game\n')).toBe(true);
      expect(md).not.toContain(sol.verdict.modelRationale.slice(0, 40));

      const summary = summariseCase(c);
      for (const verdict of ['approve', 'approve_with_conditions', 'reject'] as const) {
        const mail = readAftermath(summary, {
          score: 85,
          caught: sol.findings.length,
          totalFindings: sol.findings.length,
          wronglyAccused: 0,
          confidence: { hunch: tally, likely: tally, certain: tally },
          verdict,
          clauseIds: verdict === 'approve_with_conditions' ? [c.clauses![0].id] : undefined,
        });
        expect(mail).not.toBeNull();
        expect(mail?.review).toBeDefined();
        expect(Object.keys(mail!.review!.evidence).sort()).toEqual(['A', 'B', 'C']);
      }
    }
  });
});
