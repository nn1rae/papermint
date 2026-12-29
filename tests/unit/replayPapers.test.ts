import { describe, expect, it } from 'vitest';
import { REPLAY_LOADERS } from '../../case/index';
import { CASE_17 } from '../../case/case17';
import { CASE_18 } from '../../case/case18';
import { SHORT_19 } from '../../case/short19';
import { SHORT_20 } from '../../case/short20';
import { SHORT_21 } from '../../case/short21';
import { SHORT_22 } from '../../case/short22';
import { loadCase } from '../../src/activeCase';
import { decodeCaseSolution } from '../../src/engine/codec';
import { evaluateCaseSubmission } from '../../src/engine/evaluator';
import { buildPinRegistry } from '../../src/engine/pinRegistry';
import type { PlayerFinding, SolutionFinding, VerdictChoice } from '../../src/engine/types';

const report = (f: SolutionFinding): PlayerFinding => ({
  id: f.id, claimPartId: f.claimPartId, evidencePartId: f.evidencePartId, impactPartId: f.impactPartId,
  pinIds: f.evidenceGroups.slice(0, 2).map(g => g.pinIds[0]),
  likelihood: f.likelihood, impact: f.impact, csfFunction: f.csfFunction, confidence: 'certain',
});

describe('Replay editions', () => {
  const originals = [SHORT_20, CASE_18, SHORT_21, SHORT_22, SHORT_19, CASE_17];

  it('keeps each version addressable independently without teaching a verdict reversal rule', async () => {
    expect(REPLAY_LOADERS).toHaveLength(6);
    expect(new Set(REPLAY_LOADERS.map(r => r.caseId)).size).toBe(6);
    expect(originals.filter(c => c.isShort)).toHaveLength(4);
    const changed = new Set<boolean>();
    for (const original of originals) {
      const entries = REPLAY_LOADERS.filter(r => r.caseId === original.id);
      expect(entries.map(r => r.version)).toEqual([1]);
      const fresh = await loadCase(original.id, 1);
      expect(fresh).toBe(await entries[0].load());
      expect(await loadCase(original.id)).toBe(original);
      expect(original.replayVersion).toBeUndefined();
      expect(fresh.title).toBe(original.title);
      expect(fresh.isShort).toBe(original.isShort);
      expect(fresh.schedule).toEqual(original.schedule);
      expect(fresh.initialDocumentIds).toEqual(original.initialDocumentIds);
      expect(fresh.documents).toHaveLength(original.documents.length);
      expect(fresh.people).toHaveLength(original.people.length);
      expect(fresh.clauses).toHaveLength(original.clauses!.length);
      const clauses = fresh.clauses!.map(c => c.text);
      expect(clauses).toEqual([...clauses].sort((a, b) => a.localeCompare(b)));

      const earlier = decodeCaseSolution(original.encodedSolution);
      const later = decodeCaseSolution(fresh.encodedSolution);
      expect(later.aftermath).toBeUndefined();
      expect(later.enquiry).toBeUndefined();
      expect(later.verdict.modelRationale).not.toEqual(earlier.verdict.modelRationale);
      expect(later.findings).not.toEqual(earlier.findings);
      if (later.verdict.recommended === earlier.verdict.recommended) {
        const claims = earlier.findings.map(f => f.claimPartId);
        expect(later.findings.some(f => !claims.includes(f.claimPartId))).toBe(true);
      }
      changed.add(later.verdict.recommended !== earlier.verdict.recommended);
      const oldPins = buildPinRegistry(original);
      const revised = [...buildPinRegistry(fresh).values()].filter(p => p.text !== oldPins.get(p.pinId)?.text);
      expect(revised.some(p => p.isInterview)).toBe(true);
      expect(revised.some(p => fresh.initialDocumentIds.includes(p.sourceId))).toBe(true);
      expect(revised.some(p => fresh.documentRequests.some(r => r.documentId === p.sourceId))).toBe(true);
    }
    expect(changed.size).toBe(2);
  });

  for (const original of originals) {
    it(`marks the fresh report and challenges the old one in ${original.title}`, async () => {
      const fresh = await loadCase(original.id, 1);
      const before = decodeCaseSolution(original.encodedSolution);
      const solution = decodeCaseSolution(fresh.encodedSolution);
      const mark = (findings: PlayerFinding[], verdict: VerdictChoice) =>
        evaluateCaseSubmission(fresh, solution, findings, {
          verdict, conditions: '', rationale: '', submittedAtSlot: 2, scoringVersion: 5,
          clauseIds: verdict === 'approve_with_conditions'
            ? solution.clauses!.filter(c => c.findingId).map(c => c.clauseId) : undefined,
        });
      const findings = solution.findings.map(report);
      const best = mark(findings, solution.verdict.recommended);
      expect(best.normalizedScore).toBe(100);
      const alternative = mark(findings, solution.verdict.arguableAlternative!);
      expect(alternative.verdictAlignment).toBe('arguable');
      expect(alternative.normalizedScore).toBeLessThan(best.normalizedScore);
      expect(mark(before.findings.map(report), before.verdict.recommended).normalizedScore).toBeLessThan(100);
      if (before.findings.length === 0) {
        expect(mark([], solution.verdict.recommended).normalizedScore).toBeLessThan(100);
        return;
      }
      const previous = before.findings.find(f => {
        const claim = original.statementParts.claims.find(c => c.id === f.claimPartId)!;
        return fresh.statementParts.claims.some(c => c.id === claim.id && c.text === claim.text) &&
          solution.falseAlarms.some(a => a.relatedClaimPartIds.includes(claim.id));
      })!;
      const accusation = { ...report(previous), id: 'repeated' };
      const pins = buildPinRegistry(fresh);
      expect(accusation.pinIds.every(id => pins.has(id))).toBe(true);
      const repeated = mark([...findings, accusation], solution.verdict.recommended);
      expect(repeated.wronglyAccused[0].kind).toBe('false_alarm');
      expect(repeated.normalizedScore).toBeLessThan(best.normalizedScore);
    });
  }

  for (const original of [SHORT_21, SHORT_22, SHORT_19]) {
    it(`accepts independent desk, requested and interview proof in ${original.title}`, async () => {
      const fresh = await loadCase(original.id, 1);
      const solution = decodeCaseSolution(fresh.encodedSolution);
      const pins = buildPinRegistry(fresh);
      const [finding] = solution.findings;
      const groups = finding.evidenceGroups;
      const desk = groups.filter(g => fresh.initialDocumentIds.includes(g.sourceId));
      const file = groups.find(g => fresh.documentRequests.some(r => r.documentId === g.sourceId))!;
      const interview = groups.find(g => g.sourceId.startsWith('interview:'))!;
      const reaction = fresh.people[0].pinReactions.find(r => r.early)!;
      expect(interview.pinIds).toContain(reaction.reactionPinId);
      expect(desk.some(g => g.pinIds.some(id => reaction.triggerPinIds.includes(id)))).toBe(true);
      for (const other of [desk[1], file, interview]) {
        const pinIds = [desk[0], other].map(g => pins.get(g.pinIds[0])!.pinId);
        const result = evaluateCaseSubmission(fresh, solution, [{ ...report(finding), pinIds }], {
          verdict: solution.verdict.recommended, conditions: '', rationale: '', submittedAtSlot: 2,
          scoringVersion: 5, clauseIds: solution.clauses!.filter(c => c.findingId).map(c => c.clauseId),
        });
        expect(result.normalizedScore).toBe(100);
      }
    });
  }
});
