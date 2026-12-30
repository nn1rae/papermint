import { describe, expect, it } from 'vitest';
import { CASE_POOL } from '../../case/all';
import { decodeCaseSolution } from '../../src/engine/codec';
import { evaluateCaseSubmission, readDoubts } from '../../src/engine/evaluator';
import { doubtedFiles, liftMug, MUG_MARKS, standMug } from '../../src/engine/mug';

describe('The mug', () => {
  it('leaves a ring where it stood, and the oldest ring fades first', () => {
    let mug = standMug({}, 'a');
    expect(mug).toEqual({ mugOn: 'a', mugRings: [] });
    mug = liftMug(mug);
    expect(mug).toEqual({ mugOn: undefined, mugRings: ['a'] });
    for (const id of ['b', 'c', 'd']) mug = standMug(mug, id);
    expect(doubtedFiles(mug)).toEqual(['b', 'c', 'd']);
    expect(doubtedFiles(mug)).toHaveLength(MUG_MARKS);
    expect(doubtedFiles(liftMug(mug))).toEqual(['b', 'c', 'd']);
  });

  it('covers its own old ring', () => {
    expect(standMug({ mugRings: ['a', 'b'] }, 'a')).toEqual({ mugOn: 'a', mugRings: ['b'] });
  });
});

describe('Where the mug stood', () => {
  const caseDef = CASE_POOL.find((c) => !c.isShort)!;
  const solution = decodeCaseSolution(caseDef.encodedSolution);
  const problem = solution.findings[0];
  const pinIds = problem.evidenceGroups.map((g) => g.pinIds[0]);
  const files = caseDef.documents.map((d) => d.id);
  const read = (pins: string[] | null) => {
    const finding = {
      id: 'f',
      nist1326Area: problem.nist1326Area,
      claimPartId: problem.claimPartId,
      evidencePartId: problem.evidencePartId,
      impactPartId: problem.impactPartId,
      likelihood: problem.likelihood,
      impact: problem.impact,
      csfFunction: problem.csfFunction,
      pinIds: pins ?? [],
    } as Parameters<typeof evaluateCaseSubmission>[2][number];
    const submission = {
      verdict: solution.verdict.recommended,
      conditions: '',
      rationale: '',
      submittedAtSlot: 0,
      scoringVersion: 7,
    } as Parameters<typeof evaluateCaseSubmission>[3];
    return readDoubts(caseDef, evaluateCaseSubmission(caseDef, solution, pins ? [finding] : [], submission), files);
  };

  it('names a problem that the report missed, and says nothing about files that held up', () => {
    const doubts = read(null);
    expect(doubts.some((d) => d.missed.includes(problem) || d.missed.some((p) => p.id === problem.id))).toBe(true);
    expect(doubts.every((d) => d.reported.length + d.elsewhere.length === 0)).toBe(true);
    expect(doubts.some((d) => d.missed.length === 0)).toBe(true);
  });

  it('tells a doubt that reached the report from a problem that other files proved', () => {
    const doubts = read(pinIds);
    const holding = doubts.filter((d) => [...d.reported, ...d.elsewhere].some((p) => p.id === problem.id));
    expect(holding.some((d) => d.reported.length > 0)).toBe(true);
    expect(holding.every((d) => d.missed.every((p) => p.id !== problem.id))).toBe(true);
  });
});
