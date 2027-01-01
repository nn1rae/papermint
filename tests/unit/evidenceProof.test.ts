import { describe, expect, it } from 'vitest';
import { CASE_POOL, FRIDAY } from '../../case/all';
import { CASE_05 } from '../../case/case05';
import { CASE_10 } from '../../case/case10';
import { CASE_11 } from '../../case/case11';
import { CASE_13 } from '../../case/case13';
import { CASE_15 } from '../../case/case15';
import { CASE_19 } from '../../case/case19';
import { CASE_20 } from '../../case/case20';
import { CASE_21 } from '../../case/case21';
import { CASE_22 } from '../../case/case22';
import { CASE_23 } from '../../case/case23';
import { CASE_24 } from '../../case/case24';
import { SHORT_06 } from '../../case/short06';
import { SHORT_03 } from '../../case/short03';
import { SHORT_05 } from '../../case/short05';
import { SHORT_09 } from '../../case/short09';
import { SHORT_13 } from '../../case/short13';
import { SHORT_16 } from '../../case/short16';
import { SHORT_18 } from '../../case/short18';
import { SHORT_25 } from '../../case/short25';
import { SHORT_26 } from '../../case/short26';
import { SHORT_27 } from '../../case/short27';
import { SHORT_28 } from '../../case/short28';
import { SHORT_29 } from '../../case/short29';
import { SHORT_30 } from '../../case/short30';
import { SHORT_31 } from '../../case/short31';
import { SHORT_32 } from '../../case/short32';
import { SHORT_33 } from '../../case/short33';
import { SHORT_34 } from '../../case/short34';
import { SHORT_35 } from '../../case/short35';
import { SHORT_36 } from '../../case/short36';
import { decodeCaseSolution, encodeCaseSolution } from '../../src/engine/codec';
import { buildCommitteeNote } from '../../src/engine/committeeNote';
import { evaluateCaseSubmission, findProof, followStrings, sortPins, withAddedRoutes } from '../../src/engine/evaluator';
import { buildPinRegistry } from '../../src/engine/pinRegistry';
import type { CaseDefinition, Confidence, PlayerFinding, SolutionFinding } from '../../src/engine/types';
import { validateCase } from '../../src/engine/validator';

const keyed = (sf: SolutionFinding, pinIds: string[], confidence: Confidence = 'certain'): PlayerFinding => ({
  id: `pf-${sf.id}`,
  pinIds,
  claimPartId: sf.claimPartId,
  evidencePartId: sf.evidencePartId,
  impactPartId: sf.impactPartId,
  likelihood: sf.likelihood,
  impact: sf.impact,
  csfFunction: sf.csfFunction,
  confidence,
});

/** Files keyed findings, so that only the pins can cost anything. */
const desk = (caseDef: CaseDefinition) => {
  const solution = decodeCaseSolution(caseDef.encodedSolution);
  const registry = buildPinRegistry(caseDef);
  const problem = (id: string) => solution.findings.find((f) => f.id === id)!;
  const file = (findings: PlayerFinding[], scoringVersion: 6 | 7 | 14 | 15 = 7) => {
    const submission = {
      verdict: solution.verdict.recommended, conditions: '', rationale: '', submittedAtSlot: 0, scoringVersion,
    };
    const evaluation = evaluateCaseSubmission(caseDef, solution, findings, submission);
    return {
      evaluation,
      get note() {
        return buildCommitteeNote({ solution, findings, submission, evaluation });
      },
    };
  };
  const points = (id: string, pins: string, scoringVersion: 6 | 7 | 14 | 15 = 7, confidence: Confidence = 'certain') => {
    const { evaluation } = file([keyed(problem(id), pins.split(' '), confidence)], scoringVersion);
    expect(evaluation.wronglyAccused).toEqual([]);
    return [...evaluation.caught, ...evaluation.misjudged].find((f) => f.solutionFinding.id === id)!.pointsAwarded;
  };
  return { caseDef, solution, registry, problem, file, points };
};

const quick09 = desk(SHORT_06);
const case10 = desk(CASE_10);

describe('Quick 09 from version 7 on', () => {
  const score = (pins: string, version: 6 | 7) =>
    quick09.file([keyed(quick09.problem('F1'), pins.split(' '))], version).evaluation.normalizedScore;

  it.each([
    'd01-f01 d04-dc3',
    'd01-f01 d04-s02',
    'd01-f01 p01-q01-pin',
    'd01-f01 p01-q02-pin',
    'd01-f01 d03-e07 d03-e08',
    'd01-f01 d03-e04 d03-e08',
  ])('no longer takes %s as proof', (pins) => {
    expect([score(pins, 6), score(pins, 7)]).toEqual([100, 51]);
  });

  it.each(['d01-f01 d03-e04', 'd01-f01 d03-e04 d03-e05', 'd01-f01 d02-m02-p01', 'd03-e04 d03-e06'])(
    'keeps %s a lead', (pins) => expect(score(pins, 7)).toBe(51)
  );

  it.each([
    'd01-f01 d03-e04 d03-e06',
    'd01-f01 d03-e06 d03-e07',
    'd02-m02-p01 d03-e04',
    'd04-s01 p01-r01-pin',
    'd01-f01 p01-r01-pin',
    'd02-m02-p01 p01-r01-pin',
    'd01-f01 d02-m06-p01 d02-m08-p02',
    'd01-f01 d02-m02-p01 d02-m03-h',
    'd04-s07 d01-f01',
  ])('pays in full for %s', (pins) => expect(score(pins, 7)).toBe(100));
});

describe('Case 10 from version 7 on', () => {
  // The pairs that the evidence audit challenged. Each earned 20 in version 6.
  it.each([
    ['F1', 'd11-p01 d09-p01'],
    ['F2', 'd10-p07 d11-p23'],
    ['F3', 'd06-p08 d03-p09'],
    ['F4', 'd12-p07 d21-p02'],
    ['F5', 'd08-p11 d04-p05'],
    ['F6', 'd12-p08 d03-p30'],
    ['F7', 'd04-p06 d02-p27'],
    ['F8', 'd22-p11 d23-p05'],
    ['F9', 'd18-p01 d07-p05'],
  ])('%s is no longer proved by %s', (id, pins) => {
    expect([case10.points(id, pins, 6), case10.points(id, pins)]).toEqual([20, 3]);
  });

  it.each([
    // The chart, the camera less the blocks, or a grower, and somebody who knows how long a titan waits
    ['F1', 'd11-p20 d11-p23 d16-p08'],
    ['F1', 'd11-p14 d11-p17 d11-p20 d11-p23 i06-p03'],
    ['F1', 'd09-p30 d14-p10 d16-p08'],
    ['F1', 'i01-p01 d11-p23 d16-p08'],
    ['F2', 'd12-p03 d13-p02'],
    ['F2', 'd10-p08 d13-p02'],
    ['F2', 'd12-p03 d12-p06 i03-p03'],
    ['F3', 'd12-p17 d03-p09 d13-p09 d13-p13'],
    ['F3', 'd12-p22 i02-p05 i03-p05'],
    ['F3', 'd12-p18 d03-p09 d06-p07 d13-p12'],
    ['F4', 'd12-p05 d12-p01 d03-p16'],
    ['F4', 'i02-p04 d03-p11'],
    ['F4', 'd12-p05 d14-p07 d03-p10'],
    ['F5', 'd08-p11 d19-p01 d19-p08 d19-p14 d19-p26 d19-p38'],
    ['F5', 'd12-p10 d12-p12 d12-p13 d12-p15 d22-p05 d19-p01 d19-p08'],
    ['F5', 'i07-p01 i03-p04'],
    ['F6', 'd13-p03 d05-p05 d14-p05'],
    ['F6', 'i07-p04 d21-p04 d21-p06'],
    ['F6', 'i03-p02 i04-p04 d14-p04'],
    ['F7', 'd06-p03 d10-p11'],
    ['F7', 'i05-p01 d02-p28'],
    ['F8', 'd15-p14 d15-p17 d15-p01 d07-p03'],
    ['F8', 'i01-p05 d07-p03'],
    ['F8', 'i04-p05 d22-p11 d23-p02'],
    ['F9', 'd18-p10 d07-p05'],
    ['F9', 'i05-p04 d07-p05'],
  ])('%s is proved by %s', (id, pins) => {
    expect(case10.points(id, pins)).toBe(20);
    // Any cell stands for its row, and other pins never cost anything.
    expect(case10.points(id, `${pins} d04-p14 d20-p04 d07-p05`)).toBe(20);
  });

  it('pays for a discovery when the rest of the sentence is an inference', () => {
    const override = 'd12-p10 d12-p12 d12-p13 d12-p15 d22-p05';
    expect((['hunch', 'likely', 'certain'] as const).map((c) => case10.points('F5', override, 7, c))).toEqual([11, 9, 5]);
    // More than a guess earns, less than proof, and at even odds Certain is still not the best answer.
    expect((['hunch', 'likely', 'certain'] as const).map((c) => case10.points('F5', 'd08-p11 d04-p05', 7, c))).toEqual([11, 7, 3]);
    for (const [id, pins] of [
      ['F1', 'd11-p20 d11-p23 d09-p30'],
      ['F1', 'd09-p30 i05-p03'],
      ['F3', 'd12-p17 d03-p09'],
      ['F6', 'd05-p05 d03-p30'],
      ['F7', 'd06-p03 d04-p06'],
      ['F9', 'd18-p10 d08-p11'],
    ]) {
      expect(case10.points(id, pins), id).toBe(5);
    }
  });

  it('names what was shown and what was not, the same way in the marks, the pins and the note', () => {
    const sf = case10.problem('F5');
    const pins = ['d12-p10', 'd22-p05', 'd08-p11', 'd04-p05', 'd04-p14'];
    const { evaluation, note } = case10.file([keyed(sf, pins)]);
    const text = evaluation.misjudged[0].issues.join(' ');
    expect(text).toContain('Your pins show that the supplier’s owner chose to cool the house.');
    expect(text).toContain('They do not yet show that the supplier was paid for it, or that it happened on all four evenings.');
    expect(text).not.toContain('two separate sources');
    expect(sortPins(case10.registry, sf, pins, 7)).toMatchObject({
      support: ['d12-p10', 'd22-p05'],
      leads: [],
      // Who owns the supplier backs up who chose, and visitors’ hours are only context.
      corroboration: [{ pinIds: ['d08-p11'], shows: 'the supplier’s owner chose to cool the house' }],
      background: ['d04-p05'],
      rest: ['d04-p14'],
    });
    expect(note.reasonCodes).toContain('incomplete_proof');
    // One finding leaves eight missed, which weigh more, so the note about proof needs a report with nothing missed.
    const rest = case10.solution.findings.filter((f) => f.id !== 'F5').map((f) =>
      keyed(f, f.proof!.flatMap((part) => part.routes[0].map((line) => line[0]))));
    const nearly = case10.file([keyed(sf, pins), ...rest]).note.sentences.join(' ');
    expect(nearly).toContain('proved only part of it');
    expect(nearly).toContain('match every fact in your sentence to a line that shows it');
    expect(nearly).not.toContain('two separate sources');
    // Owner links fit the cat’s letter without replacing where the name came from.
    expect(sortPins(case10.registry, case10.problem('F9'), ['d18-p10', 'd07-p05', 'd08-p11', 'd02-p36'], 7))
      .toEqual({ support: ['d18-p10', 'd07-p05'], leads: [], corroboration: [], background: ['d08-p11', 'd02-p36'], rest: [] });
  });
});

const quick = {
  Q01: desk(SHORT_13), Q03: desk(SHORT_25), Q04: desk(SHORT_05),
  Q07: desk(SHORT_16), Q10: desk(SHORT_09), Q16: desk(SHORT_03),
};

describe('Six more quick cases from version 7 on', () => {
  // Pairs that the audit challenged, and others of the same kind. Each earned 20 in version 6.
  it.each([
    ['Q01', 'd01-r06-a d02-m03-p02'],
    ['Q01', 'd04-e03 d02-m05-p01'],
    ['Q03', 'd01-r01-a d03-w05-c1'],
    ['Q03', 'd02-e10 d06-mon-2'],
    ['Q03', 'd01-r01-a d02-e06'],
    ['Q04', 'd01-s01 d03-head'],
    ['Q07', 'd03-head d01-n03'],
    ['Q07', 'd02-e19 d03-w01-c1'],
    ['Q10', 'd01-p06 d03-n07'],
    ['Q10', 'd01-p06 d02-qw'],
    ['Q16', 'd01-r02-a d03-qw'],
    ['Q16', 'd02-w01-c1 d03-e02'],
  ] as const)('%s is no longer proved by %s', (id, pins) => {
    expect([quick[id].points('F1', pins, 6), quick[id].points('F1', pins)]).toEqual([20, 3]);
  });

  it.each([
    // A repeated pattern, or an odd record, with the rest of the sentence still open
    ['Q01', 'd01-r06-a d03-w02-c1'],
    ['Q03', 'd01-r01-a d02-e12'],
    ['Q03', 'd05-w03-c1 d03-w05-c1'],
    ['Q04', 'd01-s01 d03-w03-c1'],
    ['Q07', 'd02-e06 d02-e08 d01-n03'],
    ['Q07', 'd01-n01 d03-w07-c1'],
    ['Q10', 'd01-p06 d02-e06'],
    ['Q16', 'd01-r02-a d02-w04-c1 d02-w05-c1'],
  ] as const)('%s pays for the discovery in %s', (id, pins) => {
    expect([quick[id].points('F1', pins, 6), quick[id].points('F1', pins)]).toEqual([20, 5]);
  });

  it.each([
    // From the opening papers alone
    ['Q01', 'd02-m03-p02 d03-w02-c1'],
    ['Q01', 'd02-m03-p02 d02-m04-p01 d01-r03-c'],
    ['Q03', 'd02-e06 d04-m05-p01'],
    ['Q03', 'd02-e12 d04-m04-p01'],
    ['Q03', 'd02-e09 d04-m03-p01'],
    ['Q04', 'd01-s01 d03-w03-c1 d03-w04-c1'],
    ['Q07', 'd02-e06 d02-e08 d01-n01 d03-w07-c1'],
    ['Q07', 'd02-e10 d02-e11 d01-n01 d03-w03-c1 d03-w05-c1'],
    ['Q10', 'd02-e06 d03-n04'],
    ['Q16', 'd02-w04-c1 d02-w05-c1 d03-qw d03-e04'],
    ['Q16', 'd02-w01-c1 d02-w03-c1 d03-qw d03-e01 d03-e06'],
    ['Q16', 'd02-w04-c1 d02-w05-c1 d03-e04'],
    // With a paper that was asked for
    ['Q01', 'd02-m03-h d02-m03-p02 d03-w02-c1 d04-e06'],
    ['Q01', 'd05-d28-2 d04-e06'],
    ['Q03', 'd02-e06 d02-e13 d02-e12 d06-mon-3 d06-wed-1'],
    ['Q03', 'd02-e13 d05-w03-c1 d03-w05-c1 d06-tue-1'],
    ['Q04', 'd03-w03-c1 d04-w04-c1 d05-m01-p01 d05-m02-p01 d05-m02-p02'],
    ['Q04', 'd03-w03-c1 d04-w04-c1'],
    ['Q04', 'd01-s01 d05-m02-p01'],
    ['Q07', 'd02-e06 d02-e08 d02-e10 d02-e11 d04-r02-c d03-w07-c1 d01-n01'],
    ['Q07', 'd02-e06 d02-e08 d04-r02-c'],
    ['Q10', 'd02-e07 d05-w06-c1'],
    ['Q10', 'd01-p06 d02-e06 d02-e07 d02-e08 d03-n04 d03-n05'],
    ['Q16', 'd02-w04-c1 d02-w05-c1 d04-w03-c1'],
    // With an interview
    ['Q01', 'p01-r01-pin d03-w02-c1'],
    ['Q03', 'd02-e06 p01-q02-pin'],
    ['Q04', 'd03-w03-c1 p01-r01-pin'],
    ['Q07', 'd02-e08 p01-r01-pin'],
    ['Q07', 'd02-e06 d02-e08 p01-q02-pin'],
    ['Q10', 'd02-e06 p01-r01-pin'],
    ['Q16', 'p01-r01-pin d02-w05-c1'],
  ] as const)('%s is proved by %s, in two slots or fewer', (id, pins) => {
    const { caseDef, registry, points } = quick[id];
    expect(points('F1', pins)).toBe(20);
    const read = new Set(pins.split(' ').map((pin) => registry.get(pin)!.sourceId));
    const paid = [
      ...caseDef.documentRequests.filter((r) => read.has(r.documentId)),
      ...caseDef.people.filter((p) => read.has(`interview:${p.id}`)),
    ];
    expect(paid.reduce((sum, { slotCost }) => sum + slotCost, 0)).toBeLessThanOrEqual(2);
  });

  it('can each be proved from the opening papers', () => {
    for (const caseDef of [SHORT_13, SHORT_25, SHORT_05, SHORT_16, SHORT_09, SHORT_03]) {
      expect(validateCase(caseDef).minOptimalSlotCost, caseDef.title).toBe(0);
    }
  });

  it('still counts a string from a promise to the line that breaks it, and not to a line that proves nothing', () => {
    const reached = (from: string, to: string) =>
      followStrings(SHORT_13, quick.Q01.solution, quick.Q01.file([]).evaluation, [
        { id: 's', fromPinId: from, toPinId: to, label: '' },
      ]).has('F1');
    expect(reached('d01-r06-c', 'd02-m03-p02')).toBe(true);
    expect(reached('d02-m03-p02', 'd03-w02-c1')).toBe(true);
    expect(reached('d01-r06-c', 'd02-m05-p01')).toBe(false);
    expect(reached('d01-r06-c', 'd01-r03-c')).toBe(false);
  });
});

const full = { C01: desk(CASE_15), C02: desk(CASE_13), C06: desk(CASE_05), C13: desk(CASE_11) };

describe('Sentences that name an item, a witness or another problem, from version 7 on', () => {
  /** Points in versions 6 and 7 for a finding with its first right sentence, or with another one. */
  const both = (id: keyof typeof full, finding: string, pins: string, evidencePartId?: string) =>
    ([6, 7] as const).map((version) => {
      const pf = keyed(full[id].problem(finding), pins.split(' '));
      const { evaluation } = full[id].file([evidencePartId ? { ...pf, evidencePartId } : pf], version);
      expect(evaluation.wronglyAccused).toEqual([]);
      return [...evaluation.caught, ...evaluation.misjudged].find((f) => f.solutionFinding.id === finding)?.pointsAwarded;
    });

  it.each([
    ['C01', 'F2', 'd05-p01 d09-p07'],
    ['C01', 'F2', 'd05-p01 d09-p07', 'e-36'],
    ['C01', 'F2', 'd11-p01 d05-p17', 'e-36'],
    ['C02', 'F2', 'd12-p03 d08-p02'],
    ['C02', 'F2', 'd12-p04 d08-p08'],
    ['C13', 'F2', 'd05-p22 d15-p18'],
    ['C13', 'F5', 'd08-p11 d03-p25'],
  ] as const)('%s %s is no longer proved by %s', (id, finding, pins, sentence?: string) => {
    expect(both(id, finding, pins, sentence)).toEqual([20, 3]);
  });

  it.each([
    ['C01', 'F2', 'd11-p10 d05-p12'],
    ['C01', 'F2', 'd11-p03 d13-p11', 'e-36'],
    ['C02', 'F2', 'i07-p06 d08-p02'],
    ['C13', 'F2', 'd05-p02 d15-p18'],
    ['C13', 'F5', 'd06-p10 d08-p11'],
    ['C06', 'F8', 'd19-p05 p06-qp01'],
  ] as const)('%s %s pays for the discovery in %s', (id, finding, pins, sentence?: string) => {
    expect(both(id, finding, pins, sentence)).toEqual([20, 5]);
  });

  it.each([
    ['C01', 'F2', 'd11-p10 d05-p17'],
    ['C01', 'F2', 'd11-p04 d14-p32'],
    ['C01', 'F2', 'd11-p07 d09-p07 d09-p13'],
    ['C01', 'F2', 'd16-p08 i06-p01'],
    ['C01', 'F2', 'i02-p05 i06-p01'],
    ['C01', 'F2', 'd11-p03 d11-p06 d11-p09 d11-p12 d13-p11', 'e-36'],
    ['C01', 'F2', 'd11-p03 d13-p11 d13-p29 d13-p47 d13-p65', 'e-36'],
    ['C01', 'F2', 'd11-p12 i07-p06', 'e-36'],
    ['C02', 'F2', 'd12-p04 d08-p02'],
    ['C02', 'F2', 'd12-p08 d08-p44'],
    ['C02', 'F2', 'd12-p01 d08-p08'],
    ['C02', 'F2', 'i03-p02 d08-p02'],
    ['C02', 'F2', 'i03-p04 d08-p62'],
    ['C02', 'F2', 'i07-p06 d12-p06'],
    ['C13', 'F2', 'd05-p22 d15-p14 d05-p02 d15-p18'],
    ['C13', 'F2', 'd17-p08 d15-p14 d17-p05 d15-p18'],
    ['C13', 'F2', 'i02-p04 d15-p18'],
    ['C13', 'F2', 'i03-p02 d05-p02 d05-p22'],
    ['C13', 'F5', 'd06-p10 d08-p11 d10-p03'],
    ['C13', 'F5', 'd17-p05 d16-p02'],
    ['C13', 'F5', 'i06-p08 d17-p14'],
    ['C06', 'F8', 'd19-p08 p06-qp01'],
    ['C06', 'F8', 'd19-p08 p06-rp03'],
    ['C06', 'F8', 'd19-p08 p07-rp02'],
  ] as const)('%s %s is proved by %s', (id, finding, pins, sentence?: string) => {
    expect(both(id, finding, pins, sentence)[1]).toBe(20);
  });

  it('does not take the evidence for one sentence as proof of the other', () => {
    expect(both('C01', 'F2', 'd11-p10 d05-p17', 'e-36')).toEqual([20, 3]);
    expect(both('C01', 'F2', 'd11-p12 i07-p06')).toEqual([20, 3]);
    const { registry, problem } = full.C01;
    const pins = ['d11-p12', 'i07-p06', 'd11-p10'];
    expect(sortPins(registry, problem('F2'), pins, 7, 'e-36')).toMatchObject({
      support: ['d11-p12', 'i07-p06'], leads: [], background: ['d11-p10'],
    });
    expect(sortPins(registry, problem('F2'), pins, 7).support).toEqual(['d11-p10']);
  });

  it('keeps the sentence about strangers for the problem that it answers in Case 13', () => {
    const { problem, file } = full.C13;
    const strangers = problem('F5').evidencePartId;
    const reused = { ...keyed(problem('F2'), ['d05-p22', 'd15-p18']), evidencePartId: strangers };
    const readers = keyed(problem('F5'), ['d17-p05', 'd16-p02']);
    const marks = (version: 6 | 7, ...findings: PlayerFinding[]) => {
      const { evaluation } = file(findings, version);
      expect(evaluation.wronglyAccused).toEqual([]);
      return Object.fromEntries(
        [...evaluation.caught, ...evaluation.misjudged].map((f) => [f.solutionFinding.id, f.pointsAwarded])
      );
    };
    expect(marks(6, reused, keyed(problem('F5'), ['d08-p11', 'd03-p25']))).toEqual({ F2: 20, F5: 20 });
    expect(marks(7, reused, keyed(problem('F5'), ['d08-p11', 'd03-p25']))).toEqual({ F2: 3, F5: 3 });
    expect(marks(7, reused, readers)).toEqual({ F2: 3, F5: 20 });
    const words = keyed(problem('F2'), ['d05-p22', 'd15-p14', 'd05-p02', 'd15-p18']);
    expect(marks(7, words, readers)).toEqual({ F2: 20, F5: 20 });
    // The sentence is still true, so saying it again is no false accusation.
    const again = { ...reused, id: 'again' };
    expect(marks(7, words, readers, again)).toEqual({ F2: 20, F5: 20 });
    expect(file([words, readers, again]).evaluation.duplicates).toHaveLength(1);
  });

  it('counts a string that proves either sentence', () => {
    const reached = (from: string, to: string) =>
      followStrings(CASE_15, full.C01.solution, full.C01.file([]).evaluation, [
        { id: 's', fromPinId: from, toPinId: to, label: '' },
      ]).has('F2');
    expect(reached('d11-p10', 'd05-p17')).toBe(true);
    expect(reached('d11-p03', 'd13-p11')).toBe(true);
    expect(reached('d02-p03', 'd11-p10')).toBe(true);
    expect(reached('d05-p17', 'd13-p11')).toBe(false);
  });
});

/** The rest of the audit’s first-priority list. Each weak pair earned 20 in version 6. */
/** The audit numbered the cases in this order, whichever list each is in now. */
const AUDITED = [
  'dapplemere-beckon-2028',
  'whoseley-gorilla-2028',
  'tithewright-rowkeeper-2028',
  'tansy-row-limebox-2027',
  'weathervane-alight-2027',
  'skarrow-nightfold-2026',
  'whimbrel-eiderdown-2027',
  'wrackholm-ebbward-2028',
  'kilnavrach-gauger-2027',
  'haverthwick-bellglass-2027',
  'clatterfield-thrum-2026',
  'long-patience-leadsman-2028',
  'ropewalk-headword-2027',
  'featherfrank-2028',
  'wickersedge-2028',
  'brindlecombe-howdo-2028',
  'heftmoor-clearance-2027',
  'hollerby-bookings-2027',
  'whiskerlight-suites-2027',
  'tuftally-2028',
  'kindlewick-2027',
  'kevin-thrupling-it-2027',
  'duskwarden-2027',
  'hoppertide-feeders-2027',
  'tetherby-2027',
  'latchmoor-gates-2027',
  'fettlemere-2027',
  'osierworks-paperfleet-2028',
  'sawdust-ledger-2027',
];
const byTitle = (n: number) => desk(CASE_POOL.find((c) => c.id === AUDITED[n - 1])!);
const pool = Object.fromEntries(
  [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 15, 18, 19, 21, 24, 25, 26, 27, 28].map((n) => [n, byTitle(n)])
);

describe('The rest of the first-priority problems from version 7 on', () => {
  it.each([
    [1, 'F1', 'd03-p17 d09-p14'],
    [3, 'F1', 'd04-p12 d06-p52'],
    [3, 'F5', 'd09-p10 d03-p06'],
    [4, 'F4', 'd02-p21 d03-p18'],
    [5, 'F2', 'd07-p03 d04-p11'],
    [5, 'F7', 'd04-p09 d01-p06'],
    [6, 'F1', 'd02-p03 d06-p14'],
    [6, 'F5', 'd04-p05 d01-p03'],
    [6, 'F6', 'd02-p24 d05-p05'],
    [7, 'F3', 'd04-p22 d05-p02'],
    [8, 'F4', 'd02-p01 d07-p07'],
    [11, 'F5', 'd05-p06 d02-p36'],
    [11, 'F6', 'd02-p42 d06-p07'],
    [11, 'F8', 'd02-p03 d06-p13'],
    [13, 'F7', 'd10-p04 d04-p07'],
    [13, 'F9', 'd09-p02 d05-p01'],
    [15, 'F1', 'd01-r01-a d03-e09'],
    [18, 'F1', 'd01-r01-c d02-m03-p01'],
    [21, 'F1', 'd01-p01 d02-s12'],
    [24, 'F1', 'd01-r01-c d02-n09'],
    [25, 'F1', 'd01-s22 d03-m02-p02'],
    [26, 'F1', 'd01-m01-p02 d02-p15'],
    [27, 'F1', 'd02-w01-c1 d01-p10'],
    [28, 'F1', 'd03-n01 d01-s21'],
    [2, 'F1', 'd04-p26 d24-p14'],
    [2, 'F7', 'd08-p01 d19-p08'],
    [3, 'F6', 'd21-p02 d03-p09'],
    [3, 'F8', 'd02-p18 d16-p32'],
    [4, 'F1', 'd16-p26 d10-p07'],
    [4, 'F6', 'd10-p05 d24-p07'],
    [4, 'F8', 'd21-p07 d02-p30'],
    [5, 'F1', 'd12-p04 d04-p12'],
    [5, 'F4', 'd15-p42 d24-p09'],
    [6, 'F2', 'd02-p06 d13-p09'],
    [6, 'F7', 'd02-p30 d11-p20'],
    [7, 'F1', 'd16-p27 d20-p05'],
    [7, 'F5', 'd03-p06 d17-p38'],
    [8, 'F2', 'd13-p04 d23-p02'],
    [8, 'F3', 'd14-p01 d09-p10'],
    [8, 'F7', 'd01-p09 d21-p02'],
    [9, 'F2', 'd10-p23 d04-p12'],
    [9, 'F4', 'd17-p02 d14-p02'],
    [11, 'F1', 'd02-p30 d16-p06'],
    [11, 'F3', 'd02-p06 d12-p05'],
    [12, 'F1', 'd19-p05 d12-p07'],
    [12, 'F2', 'd19-p07 d09-p03'],
    [12, 'F5', 'd05-p07 d19-p14'],
    [12, 'F7', 'd13-p17 d12-p02'],
    [13, 'F1', 'd20-p09 d04-p10'],
    [13, 'F3', 'd15-p14 d03-p24'],
    [13, 'F6', 'd24-p03 d08-p12'],
  ] as const)('Case #%s %s is no longer proved by %s', (n, id, pins) => {
    expect([pool[n].points(id, pins, 6), pool[n].points(id, pins)]).toEqual([20, 3]);
  });

  it.each([
    [1, 'F1', 'd23-p08 d09-p14'],
    [3, 'F5', 'd15-p04 d09-p10'],
    [4, 'F1', 'd11-p02 d10-p07'],
    [4, 'F4', 'd15-p17 d23-p11'],
    [5, 'F2', 'd13-p32 d13-p38 d04-p11'],
    [5, 'F4', 'd15-p42 d16-p06'],
    [6, 'F6', 'd18-p09 d02-p24'],
    [7, 'F3', 'd12-p16 d05-p94'],
    [7, 'F5', 'd23-p04 d03-p06'],
    [8, 'F4', 'd13-p05 d02-p01'],
    [9, 'F8', 'd17-p14 d09-p03'],
    [9, 'F5', 'd16-p18 d12-p68'],
    [11, 'F3', 'd14-p37 d14-p42'],
    [12, 'F2', 'd15-p03 d09-p03'],
    [13, 'F7', 'd18-p17 d10-p04'],
    [13, 'F9', 'd09-p05 d05-p42'],
    [21, 'F1', 'd03-n02 d02-s12'],
    [27, 'F1', 'd03-m01-p01 d01-p10'],
    // Challenged by the audit too, but each holds one real discovery
    [9, 'F8', 'd09-p03 d04-p14'],
    [7, 'F2', 'd12-p08 d20-p12'],
    [7, 'F8', 'd16-p07 d17-p30'],
    [9, 'F3', 'd18-p08 d20-p12'],
    [9, 'F5', 'd12-p68 d25-p14'],
    [12, 'F6', 'd11-p09 d03-p25'],
    [13, 'F4', 'd25-p07 d12-p14'],
  ] as const)('Case #%s %s pays for the discovery in %s', (n, id, pins) => {
    expect(pool[n].points(id, pins)).toBe(5);
  });

  it.each([
    [1, 'F1', 'd04-p32 d12-p26'],
    [1, 'F1', 'd04-p38 i02-p12'],
    [1, 'F1', 'i04-p01 d03-p36 d11-p10'],
    [2, 'F1', 'd10-p47 d10-p67 d04-p26'],
    [2, 'F1', 'd10-p22 i07-p01 d04-p10'],
    [2, 'F7', 'd08-p32 d17-p03 d17-p04'],
    [3, 'F1', 'd04-p08 d06-p52 d06-p62'],
    [3, 'F1', 'i01-p06 d10-p03'],
    [3, 'F5', 'd12-p02 d12-p08 d12-p14 d15-p04 d03-p06'],
    [3, 'F5', 'i04-p07 d15-p04 d03-p06'],
    [3, 'F6', 'd06-p82 d16-p01 d16-p02'],
    [3, 'F6', 'i03-p04 d16-p02'],
    [3, 'F8', 'd08-p02 d19-p07'],
    [3, 'F8', 'i07-p01 d02-p18'],
    [4, 'F1', 'd11-p02 d11-p07 d04-p10'],
    [4, 'F1', 'd11-p19 p02-rp01'],
    [4, 'F4', 'd15-p17 d03-p18'],
    [4, 'F6', 'd23-p07 d04-p42'],
    [4, 'F8', 'd22-p06 d22-p01 d21-p06'],
    [5, 'F1', 'd24-p06 d12-p04'],
    [5, 'F1', 'd06-p02 d09-p09 d11-p07'],
    [5, 'F1', 'd06-p07 d09-p09 d11-p02'],
    [5, 'F1', 'p07-rp01 d04-p12'],
    [5, 'F2', 'd13-p32 d13-p38 d17-p22 d17-p27'],
    [5, 'F2', 'd13-p32 d13-p38 p06-qp01 d17-p22'],
    [5, 'F4', 'd13-p02 d15-p42 d16-p06'],
    [5, 'F4', 'd14-p09 p03-rp01'],
    [5, 'F7', 'd04-p05 d22-p07'],
    [5, 'F7', 'd01-p06 p01-qp04'],
    [6, 'F1', 'd16-p06 d12-p11'],
    [6, 'F1', 'd16-p08 d22-p06 d02-p03'],
    [6, 'F1', 'p03-rp01 d23-p08'],
    [6, 'F2', 'd06-p32 d12-p10'],
    [6, 'F2', 'd06-p02 d04-p04'],
    [6, 'F5', 'd14-p01 d14-p23 d14-p30 d01-p03'],
    [6, 'F5', 'p01-rp01 d14-p23 d14-p37'],
    [6, 'F6', 'd18-p09 d11-p08'],
    [6, 'F6', 'd18-p09 d05-p05'],
    [6, 'F7', 'd20-p05 d21-p06'],
    [6, 'F7', 'd12-p17 d12-p14 d21-p06'],
    [7, 'F1', 'd11-p07 p05-rp01'],
    [7, 'F1', 'd11-p07 d10-p03 d14-p30'],
    [7, 'F2', 'd11-p10 d15-p06 d15-p18 d15-p22'],
    [7, 'F2', 'd11-p10 p03-qp01'],
    [7, 'F3', 'd12-p16 d05-p94 d04-p26'],
    [7, 'F3', 'd12-p12 d05-p18 d04-p22'],
    [7, 'F5', 'd11-p09 d03-p06'],
    [7, 'F5', 'd11-p09 p06-rp01'],
    [7, 'F8', 'd18-p10 d16-p07 d17-p30'],
    [7, 'F8', 'd18-p10 p06-rp04'],
    [8, 'F2', 'd09-p10 d04-p10 d09-p02'],
    [8, 'F2', 'd05-p04 i01-p08'],
    [8, 'F3', 'd21-p14 d15-p07 d09-p10'],
    [8, 'F3', 'i06-p07 d10-p07 d05-p04'],
    [8, 'F4', 'd12-p05 d13-p05 d02-p01'],
    [8, 'F4', 'i05-p05 d07-p07'],
    [8, 'F7', 'd17-p42 d01-p09'],
    [8, 'F7', 'i07-p02 d16-p02'],
    [9, 'F2', 'd15-p08 d04-p12'],
    [9, 'F2', 'd15-p08 d11-p17'],
    [9, 'F2', 'p02-qp01 d04-p12'],
    [9, 'F3', 'd10-p02 d10-p09 p01-qp02'],
    [9, 'F3', 'd10-p02 d10-p09 d10-p16 d10-p23 d20-p12'],
    [9, 'F4', 'd06-p04 d12-p50 d05-p03'],
    [9, 'F4', 'd10-p37 d12-p50 d10-p02 d12-p08'],
    [9, 'F4', 'p05-rp01 d05-p02'],
    [9, 'F5', 'd16-p18 p02-rp04'],
    [9, 'F5', 'd16-p17 d16-p18 d21-p02 d21-p06'],
    [9, 'F8', 'd09-p03 p04-qp02'],
    [9, 'F8', 'd17-p14 d03-p21'],
    [11, 'F1', 'd15-p02 p02-qp01'],
    [11, 'F1', 'd15-p02 p05-rp03'],
    [11, 'F3', 'd14-p37 d14-p42 d13-p23'],
    [11, 'F3', 'd14-p37 p04-rp02'],
    [11, 'F5', 'd05-p06 d17-p10'],
    [11, 'F5', 'd05-p06 p01-rp01'],
    [11, 'F5', 'd05-p06 d02-p36 d07-p02 d07-p22'],
    [11, 'F6', 'd02-p42 d18-p20'],
    [11, 'F6', 'd06-p07 p08-rp01'],
    [11, 'F8', 'd21-p03 d20-p06'],
    [11, 'F8', 'p03-rp01 d20-p04'],
    [12, 'F1', 'd04-p07 d15-p04'],
    [12, 'F1', 'd25-p03 d13-p32 d04-p07'],
    [12, 'F1', 'd04-p07 i05-p04'],
    [12, 'F2', 'd14-p02 d12-p10'],
    [12, 'F2', 'd14-p07 d15-p03'],
    [12, 'F2', 'i03-p04 d09-p03'],
    [12, 'F5', 'd11-p12 d05-p07 d12-p06'],
    [12, 'F5', 'd04-p01 d12-p08 d15-p06'],
    [12, 'F5', 'd04-p01 i01-p01 i07-p02'],
    [12, 'F6', 'd17-p06 d11-p09'],
    [12, 'F6', 'i04-p02 i06-p02'],
    [12, 'F7', 'd16-p03 i07-p06'],
    [12, 'F7', 'd16-p03 d20-p07 d16-p01'],
    [12, 'F7', 'd16-p03 d16-p05 d12-p02'],
    [13, 'F1', 'd05-p26 d14-p18 d12-p10'],
    [13, 'F1', 'i02-p05 d16-p11'],
    [13, 'F3', 'd14-p10 d06-p03'],
    [13, 'F3', 'i03-p05 d03-p28'],
    [13, 'F4', 'd05-p34 d13-p10'],
    [13, 'F4', 'i05-p02 i04-p03'],
    [13, 'F6', 'd12-p12 d16-p15'],
    [13, 'F6', 'd05-p38 i07-p05'],
    [13, 'F7', 'd18-p17 d23-p10'],
    [13, 'F7', 'i04-p02 d16-p07'],
    [13, 'F9', 'd09-p05 d05-p42 d09-p14'],
    [13, 'F9', 'i05-p01 d05-p42'],
    [15, 'F1', 'd05-m03-p02 d03-e10'],
    [15, 'F1', 'd06-s22 d02-w02-c1 d06-s24'],
    [15, 'F1', 'p01-r01-pin d03-e02'],
    [18, 'F1', 'd05-n05 d05-n06 d03-e05'],
    [18, 'F1', 'p01-r01-pin d03-e05'],
    [21, 'F1', 'd03-n02 d03-n04 d02-s12'],
    [21, 'F1', 'd04-w01-c1 d04-w03-c1 d02-s12 d02-s14'],
    [24, 'F1', 'd03-e05 d02-n03'],
    [24, 'F1', 'd03-e09 p01-q01-pin'],
    [25, 'F1', 'd02-w05-c1 d01-s22'],
    [25, 'F1', 'd04-e08 p01-q02-pin'],
    [26, 'F1', 'd03-w01-c1 d01-m01-p01'],
    [26, 'F1', 'd03-w03-c1 p01-r01-pin'],
    [27, 'F1', 'd02-w04-c1 d03-m01-p01 d03-m03-p02'],
    [27, 'F1', 'd02-w04-c1 d03-m01-p01 d01-p13'],
    [27, 'F1', 'p01-q02-pin d04-e04 d05-n03'],
    [28, 'F1', 'd02-w03-c1 d01-s32'],
    [28, 'F1', 'd02-w03-c1 p01-q01-pin'],
  ] as const)('Case #%s %s is proved by %s', (n, id, pins) => {
    expect(pool[n].points(id, pins)).toBe(20);
  });

  it('leaves each of the two dearer quick cases solvable after one wasted slot', () => {
    for (const n of [15, 18]) {
      const check = validateCase(pool[n].caseDef);
      expect([check.minOptimalSlotCost, check.totalSlots, check.errors]).toEqual([1, 2, []]);
    }
  });
});

describe('The second-priority problems from version 7 on', () => {
  it.each([
    [1, 'F3', 'd13-p47 d12-p31'],
    [1, 'F7', 'd08-p01 d19-p08'],
    [2, 'F4', 'd11-p11 d15-p26'],
    [2, 'F6', 'd11-p08 d22-p06'],
    [2, 'F8', 'd09-p17 d13-p05'],
    [3, 'F2', 'd07-p02 d19-p10'],
    [3, 'F3', 'd12-p14 d08-p12'],
    [3, 'F4', 'd06-p02 d19-p05'],
    [3, 'F7', 'd07-p156 d17-p02'],
    [4, 'F2', 'd16-p10 d07-p04'],
    [4, 'F3', 'd13-p17 d16-p22'],
    [4, 'F5', 'd12-p06 d19-p02'],
    [4, 'F7', 'd18-p18 d19-p12'],
    [5, 'F3', 'd15-p12 d09-p03'],
    [5, 'F5', 'd23-p03 d04-p10'],
    [5, 'F6', 'd10-p08 d09-p02'],
    [5, 'F8', 'd21-p01 d09-p04'],
    [5, 'F9', 'd23-p10 d02-p01'],
    [6, 'F3', 'd22-p10 d02-p15'],
    [6, 'F4', 'd02-p18 d10-p08'],
    [6, 'F9', 'd02-p39 d01-p05'],
    [7, 'F4', 'd05-p78 d20-p10'],
    [7, 'F6', 'd17-p06 d14-p38'],
    [7, 'F7', 'd19-p06 d22-p02'],
    [8, 'F1', 'd06-p12 d23-p18'],
    [8, 'F5', 'd16-p14 d04-p14'],
    [8, 'F6', 'd14-p10 d11-p15'],
    [9, 'F1', 'd12-p32 d04-p11'],
    [9, 'F6', 'd18-p04 d04-p15'],
    [9, 'F7', 'd04-p07 d11-p17'],
    [11, 'F2', 'd08-p05 d10-p08'],
    [11, 'F4', 'd02-p21 d23-p06'],
    [11, 'F7', 'd02-p12 d12-p07'],
    [12, 'F3', 'd18-p26 d22-p02'],
    [12, 'F8', 'd19-p10 d10-p05'],
    [13, 'F8', 'd05-p14 d25-p08'],
    [19, 'F1', 'd01-r02-a d02-m01-p03'],
  ] as const)('Case #%s %s is no longer proved by %s', (n, id, pins) => {
    expect([pool[n].points(id, pins, 6), pool[n].points(id, pins)]).toEqual([20, 3]);
  });

  it.each([
    [1, 'F7', 'd18-p51 d19-p08'],
    [2, 'F6', 'd15-p10 d11-p08'],
    [3, 'F3', 'd13-p26 d12-p20'],
    [5, 'F3', 'd19-p07 d09-p03'],
    [7, 'F4', 'd11-p13 d05-p78'],
    [7, 'F7', 'd14-p14 d19-p06'],
    [8, 'F1', 'd21-p18 i01-p02'],
    [9, 'F1', 'd13-p10 d10-p23'],
    [11, 'F7', 'd22-p08 d02-p12'],
    [12, 'F4', 'd21-p08 d19-p08'],
    [13, 'F8', 'd19-p02 d25-p08'],
  ] as const)('Case #%s %s pays for the discovery in %s', (n, id, pins) => {
    expect(pool[n].points(id, pins)).toBe(5);
  });

  it.each([
    [1, 'F3', 'd12-p31 d14-p97'],
    [1, 'F3', 'd13-p44 i06-p07'],
    [1, 'F7', 'd19-p11 d18-p51'],
    [1, 'F7', 'i06-p04 d08-p09'],
    [2, 'F4', 'd11-p11 d15-p06'],
    [2, 'F4', 'i01-p04 i07-p02'],
    [2, 'F6', 'd15-p10 d22-p02'],
    [2, 'F6', 'd15-p10 i01-p05'],
    [2, 'F8', 'd13-p04 d04-p38'],
    [2, 'F8', 'i01-p06 d09-p08'],
    [3, 'F2', 'd07-p02 d07-p09 d11-p03'],
    [3, 'F2', 'd07-p02 i05-p04'],
    [3, 'F3', 'd13-p26 d12-p14'],
    [3, 'F3', 'd13-p32 i04-p02'],
    [3, 'F4', 'd14-p04 d06-p77 d06-p22 d06-p102'],
    [3, 'F4', 'i04-p01 d22-p06'],
    [3, 'F7', 'd07-p156 d19-p09'],
    [3, 'F7', 'd07-p86 i06-p01'],
    [4, 'F2', 'd20-p22 d11-p18'],
    [4, 'F2', 'p05-qp01 d19-p09'],
    [4, 'F3', 'd19-p07 d13-p17'],
    [4, 'F3', 'p01-qp03 p02-qp01'],
    [4, 'F5', 'd14-p12 d13-p07'],
    [4, 'F5', 'p06-rp03 d12-p04 d12-p05'],
    [4, 'F7', 'd12-p25 p07-rp01'],
    [4, 'F7', 'd18-p14 d18-p18 d17-p32'],
    [5, 'F3', 'd19-p07 d09-p03 d14-p15'],
    [5, 'F3', 'p05-rp02 p04-rp02 d13-p62'],
    [5, 'F5', 'd18-p09 d14-p03 d14-p15'],
    [5, 'F5', 'p01-qp02 d19-p11 p05-qp02 d13-p14'],
    [5, 'F6', 'd10-p08 d20-p02 d20-p06'],
    [5, 'F6', 'd10-p08 d20-p02 p06-qp03'],
    [5, 'F8', 'd21-p08 d09-p04'],
    [5, 'F8', 'd21-p08 p06-rp01'],
    [5, 'F9', 'd23-p07 d23-p08 d23-p10 d02-p01'],
    [5, 'F9', 'p04-qp02 p04-qp03 d02-p01'],
    [5, 'F9', 'p07-rp03 d02-p01'],
    [6, 'F3', 'd15-p34 d12-p16'],
    [6, 'F3', 'p05-rp02 p03-qp02'],
    [6, 'F4', 'd02-p18 d17-p02'],
    [6, 'F4', 'd02-p18 p05-rp01'],
    [6, 'F9', 'd09-p07 d01-p05'],
    [6, 'F9', 'p04-qp01 d20-p07'],
    [7, 'F4', 'd11-p13 d21-p04 d05-p34'],
    [7, 'F6', 'd17-p06 d14-p10'],
    [7, 'F6', 'p04-rp02 p02-qp02'],
    [7, 'F7', 'd14-p14 d14-p42 d19-p06 d19-p14'],
    [7, 'F7', 'd14-p14 d14-p42 p06-rp03 d22-p12'],
    [8, 'F1', 'd21-p18 i01-p07'],
    [8, 'F1', 'd04-p58 d19-p06 d09-p01'],
    [8, 'F5', 'd18-p04 d12-p08 d04-p14'],
    [8, 'F5', 'd14-p26 d14-p22 d14-p18 d12-p08 d09-p14'],
    [8, 'F6', 'd20-p08 d18-p07'],
    [8, 'F6', 'i03-p01 d14-p10'],
    [9, 'F1', 'd13-p10 d10-p23 d04-p11 d05-p05'],
    [9, 'F1', 'p03-rp01 p04-rp02 d11-p07'],
    [9, 'F6', 'd14-p05 d16-p05 d16-p04'],
    [9, 'F6', 'p01-rp02 d19-p04'],
    [9, 'F7', 'd24-p22 d04-p07'],
    [9, 'F7', 'd23-p11 d23-p08 p02-rp02'],
    [11, 'F2', 'd11-p08 d10-p08 d11-p01'],
    [11, 'F2', 'p05-qp01 d08-p05 p08-rp03'],
    [11, 'F4', 'd02-p21 d17-p03'],
    [11, 'F4', 'd02-p21 d23-p04 p06-rp01'],
    [11, 'F7', 'd22-p08 d24-p05'],
    [11, 'F7', 'p08-rp02 p04-qp01'],
    [12, 'F3', 'd07-p02 d07-p06 d18-p26'],
    [12, 'F3', 'i02-p04 d07-p01'],
    [12, 'F4', 'd21-p08 d07-p01 d07-p26'],
    [12, 'F4', 'i02-p07 d19-p08'],
    [12, 'F8', 'd23-p02 d23-p41 d18-p18'],
    [12, 'F8', 'i03-p09 d10-p05'],
    [13, 'F8', 'd19-p20 d05-p14'],
    [13, 'F8', 'i04-p04 d20-p13'],
    [19, 'F1', 'd03-e04 d02-m01-p02'],
    [19, 'F1', 'p01-q01-pin d02-m01-p02'],
  ] as const)('Case #%s %s is proved by %s', (n, id, pins) => {
    expect(pool[n].points(id, pins)).toBe(20);
  });

  it('lists the facts for every problem', () => {
    const without = CASE_POOL.flatMap((c) => desk(c).solution.findings.filter((f) => !f.proof).map((f) => `${c.id} ${f.id}`));
    expect(without).toEqual([]);
  });
});

describe('Case 19', () => {
  const case19 = desk(CASE_19);

  it.each([
    ['F1', 'd12-p04 d01-p08'],
    ['F2', 'd15-p06 d10-p52'],
    ['F3', 'd13-p03 d14-p03'],
    ['F4', 'd06-p10 d06-p07'],
    ['F5', 'd07-p09 d21-p04'],
    ['F6', 'd02-p34 d07-p16'],
    // An innocent explanation still fits each of these.
    ['F1', 'd10-p09 i06-p05'],
    ['F2', 'd15-p06 i06-p10 d06-p03'],
    ['F4', 'd06-p10 d06-p07 d19-p12'],
    ['F5', 'd07-p09 d20-p01'],
  ])('%s is not proved by %s', (id, pins) => expect(case19.points(id, pins)).toBeLessThan(20));

  it.each([
    ['F1', 'd12-p04 d10-p14'],
    ['F1', 'd10-p14 d12-p04 i06-p05'],
    ['F1', 'i02-p02 i01-p03 i01-p05'],
    ['F1', 'd10-p09 i02-p02 i06-p05'],
    ['F2', 'd15-p06 d10-p52 d03-p21 d06-p03'],
    ['F2', 'i02-p05 d16-p10 d23-p08'],
    ['F3', 'd13-p03 d14-p03 d17-p03'],
    ['F3', 'i07-p01 i07-p02 d02-p13'],
    ['F4', 'd06-p10 d11-p19'],
    ['F4', 'i05-p01 i01-p02'],
    ['F5', 'd07-p09 d20-p24'],
    ['F5', 'i05-p02 i03-p01'],
    ['F6', 'd18-p03 d07-p16'],
    ['F6', 'i06-p11 i05-p04'],
  ])('%s is proved by %s', (id, pins) => expect(case19.points(id, pins)).toBe(20));

  it('can be filed for 100 in 8 of its 15 slots', () => {
    const report = {
      F1: 'd12-p04 d10-p14',
      F2: 'd15-p06 d10-p52 d03-p21 d06-p03',
      F3: 'd13-p03 d14-p03 d02-p13',
      F4: 'd06-p10 d11-p19',
      F5: 'd07-p09 d20-p24',
      F6: 'd18-p03 d07-p16',
    };
    const findings = Object.entries(report).map(([id, pins]) => keyed(case19.problem(id), pins.split(' ')));
    expect(case19.file(findings).evaluation.normalizedScore).toBe(100);
    const read = new Set(findings.flatMap((f) => f.pinIds).map((id) => case19.registry.get(id)!.sourceId));
    const cost = CASE_19.documentRequests.filter((r) => read.has(r.documentId)).reduce((sum, r) => sum + r.slotCost, 0);
    expect([cost, validateCase(CASE_19).minOptimalSlotCost]).toEqual([8, 8]);
  });
});

describe('Case 20', () => {
  const case20 = desk(CASE_20);

  it.each([
    ['F1', 'd04-p07 d10-p04'],
    ['F2', 'd12-p02 d04-p02 d20-p07'],
    ['F3', 'd14-p02 d15-p05 d16-p05'],
    ['F4', 'd06-p12 d10-p09'],
    ['F5', 'd08-p03 d02-p27 d17-p08'],
    ['F6', 'd11-p07 d11-p14 d21-p03'],
    // An innocent explanation still fits each of these.
    ['F1', 'd04-p07 d10-p04 d10-p07'],
    ['F1', 'd04-p17 d12-p02 d13-p12'],
    ['F2', 'i06-p01 i07-p05'],
    ['F4', 'd06-p12 d10-p09 d15-p13'],
    ['F6', 'd02-p06 d11-p07 d25-p07'],
    ['F6', 'd11-p08 i04-p04'],
    ['F1', 'd04-p02 d10-p16 d12-p02'],
    ['F2', 'd24-p02 d20-p05'],
    ['F4', 'd06-p12 d15-p13 d05-p06'],
    ['F6', 'd11-p07 d15-p09'],
  ])('%s is not proved by %s', (id, pins) => expect(case20.points(id, pins)).toBeLessThan(20));

  it.each([
    ['F1', 'd04-p07 d10-p04 d10-p07 d10-p02'],
    ['F1', 'd04-p02 d12-p02 d13-p12'],
    ['F1', 'd04-p32 d10-p16 i07-p01'],
    ['F2', 'd12-p02 d20-p05'],
    ['F2', 'i06-p01 d20-p03 i07-p05'],
    ['F2', 'd24-p02 d20-p03 d20-p05'],
    ['F3', 'd14-p02 d20-p04'],
    ['F3', 'd13-p32 i07-p06'],
    ['F4', 'd06-p12 d10-p09 d10-p10 d15-p13'],
    ['F4', 'd06-p37 d10-p15 d12-p02 i04-p02'],
    ['F4', 'd06-p27 d10-p12 i07-p01 i03-p03'],
    ['F5', 'd18-p02 d08-p03'],
    ['F5', 'i06-p03 d19-p02 d19-p04'],
    ['F6', 'd02-p06 d15-p09 d25-p07'],
    ['F6', 'd11-p08 d11-p14 i04-p04'],
  ])('%s is proved by %s', (id, pins) => expect(case20.points(id, pins)).toBe(20));

  it('can be filed for 100 from seven papers, and one slot less with interviews', () => {
    const report = {
      F1: 'd04-p07 d10-p04 d10-p07 d10-p02',
      F2: 'd12-p02 d20-p05',
      F3: 'd14-p02 d20-p04',
      F4: 'd06-p12 d10-p09 d10-p10 d15-p13',
      F5: 'd18-p02 d08-p03',
      F6: 'd02-p06 d15-p09 d25-p07',
    };
    const findings = Object.entries(report).map(([id, pins]) => keyed(case20.problem(id), pins.split(' ')));
    expect(case20.file(findings).evaluation.normalizedScore).toBe(100);
    const read = new Set(findings.flatMap((f) => f.pinIds).map((id) => case20.registry.get(id)!.sourceId));
    const cost = CASE_20.documentRequests.filter((r) => read.has(r.documentId)).reduce((sum, r) => sum + r.slotCost, 0);
    expect([cost, validateCase(CASE_20).minOptimalSlotCost]).toEqual([7, 6]);
  });
});

describe('Dates on the papers', () => {
  it('distinguishes the July payroll from the day the error was reported and corrected', () => {
    const pins = buildPinRegistry(SHORT_18);
    expect(pins.get('d01-r04-c')!.text).toMatch(/July.*2 August/);
    expect(pins.get('d03-e11')!.text).toContain('2 Aug, 11:20');
    expect(pins.get('d03-e12')!.text).toContain('2 Aug, 15:10');
  });

  it('keeps the upcoming Fennimoor sale out of the ten completed trial sales', () => {
    const pins = buildPinRegistry(CASE_21);
    expect(pins.get('d01-p11')!.text).toContain('Fennimoor Hall');
    expect(pins.get('d06-p02')!.text).toMatch(/ten .*sales.*chapel/i);
    expect(pins.get('d06-p02')!.text).not.toContain('Fennimoor');
  });
});

describe('Case 21', () => {
  const case21 = desk(CASE_21);

  it.each([
    ['F1', 'd04-p02 d11-p02'],
    ['F1', 'd17-p17 d04-p01'],
    ['F1', 'i02-p01 d11-p02'],
    ['F1', 'd09-p02 d04-p17'],
    ['F2', 'd12-p03 d18-p02'],
    ['F2', 'd12-p03 d12-p04 d03-p33'],
    ['F2', 'd18-p02 d03-p33'],
    ['F3', 'd13-p02 d14-p02'],
    ['F3', 'd22-p02 d25-p02'],
    ['F3', 'd25-p02 d25-p03 d09-p09'],
    ['F4', 'd05-p35 d20-p46'],
    ['F4', 'd05-p35 d05-p20 d20-p46'],
    ['F4', 'd05-p35 d21-p04'],
    ['F5', 'd16-p07 d04-p01'],
    ['F5', 'd16-p07 d16-p09 d16-p05'],
    ['F5', 'd04-p01 d10-p08'],
    ['F6', 'd04-p22 d04-p37 d19-p02 d19-p04'],
    ['F6', 'd15-p05 d04-p22 d04-p37'],
    ['F6', 'i04-p02 d04-p22'],
    ['F1', 'd17-p17 d17-p32 d06-p04'],
    ['F1', 'i02-p01 d06-p03'],
    ['F3', 'd13-p37 d14-p62 d14-p38'],
    ['F4', 'd05-p35 d20-p46 d05-p20 d20-p26'],
    ['F4', 'd05-p02 d05-p23 i04-p01'],
  ])('%s is not proved by %s', (id, pins) => expect(case21.points(id, pins)).toBeLessThan(20));

  it.each([
    ['F1', 'd04-p02 d11-p02 d04-p27 d11-p26'],
    ['F1', 'i02-p01 d04-p01'],
    ['F1', 'd17-p17 d17-p32 d11-p02 d06-p04'],
    ['F1', 'd09-p02 d04-p17 d04-p22 d11-p20'],
    ['F1', 'i02-p04 i04-p03'],
    ['F2', 'd12-p03 d12-p04 d18-p02'],
    ['F2', 'd12-p06 d03-p33 i07-p05'],
    ['F2', 'd12-p04 d09-p06 d18-p02'],
    ['F3', 'd13-p02 d14-p02 d13-p27 d14-p44'],
    ['F3', 'd25-p02 d14-p02 i07-p01'],
    ['F3', 'i03-p10 d14-p02 d22-p02'],
    ['F3', 'i07-p06 d14-p02'],
    ['F3', 'i03-p10 d14-p02 d13-p12 d14-p20'],
    ['F4', 'd05-p35 d20-p46 d05-p02 d20-p02 d05-p20 d20-p26'],
    ['F4', 'd05-p02 d05-p05 d05-p23 i04-p01'],
    ['F4', 'd04-p47 d04-p27 d04-p02 d15-p02'],
    ['F5', 'd16-p07 d16-p09 d04-p01'],
    ['F5', 'i06-p01 i06-p04 d04-p22'],
    ['F6', 'd15-p05 d15-p07 d04-p22 d04-p37'],
    ['F6', 'i04-p02 d04-p42 d04-p52'],
    ['F6', 'i05-p04 d17-p37 d17-p52'],
    ['F1', 'd17-p17 d04-p27 d11-p26'],
    ['F2', 'd18-p02 d22-p06'],
    ['F2', 'd18-p02 i07-p02'],
    ['F3', 'd22-p02 d06-p05'],
    ['F3', 'i07-p01 d14-p44'],
    ['F5', 'd16-p07 d16-p09 d01-p10'],
  ])('%s is proved by %s', (id, pins) => expect(case21.points(id, pins)).toBe(20));

  it('can be filed for 100 without the porter, and one slot cheaper by another route', () => {
    const report = {
      F1: 'i02-p01 d04-p01',
      F2: 'd12-p03 d12-p04 d18-p02',
      F3: 'd13-p02 d14-p02 d13-p27 d14-p44',
      F4: 'd05-p02 d05-p05 d05-p23 d15-p02',
      F5: 'd16-p07 d16-p09 d04-p01',
      F6: 'd15-p05 d15-p07 d04-p22 d04-p37',
    };
    const findings = Object.entries(report).map(([id, pins]) => keyed(case21.problem(id), pins.split(' ')));
    expect(case21.file(findings).evaluation.normalizedScore).toBe(100);
    const read = new Set(findings.flatMap((f) => f.pinIds).map((id) => case21.registry.get(id)!.sourceId));
    const cost = [
      ...CASE_21.documentRequests.map((r) => [r.documentId, r.slotCost] as const),
      ...CASE_21.people.map((p) => [`interview:${p.id}`, p.slotCost] as const),
    ].reduce((sum, [id, slots]) => sum + (read.has(id) ? slots : 0), 0);
    // The porter leaves midweek, and this report does without him.
    expect(read.has('interview:person-04')).toBe(false);
    expect([cost, validateCase(CASE_21).minOptimalSlotCost]).toEqual([7, 6]);
  });
});

describe('Case 22', () => {
  const case22 = desk(CASE_22);

  it.each([
    ['F1', 'd11-p02 d11-p38'],
    ['F1', 'd09-p02 d04-p54'],
    ['F1', 'i05-p05 d12-p06'],
    ['F1', 'i06-p05 d09-p02'],
    ['F2', 'd17-p07 d09-p05'],
    ['F2', 'd17-p12 d18-p05'],
    ['F2', 'd18-p05 d10-p07'],
    ['F2', 'i07-p04 i07-p05'],
    ['F3', 'd15-p05 d15-p06 d15-p08'],
    ['F3', 'd08-p08 d16-p02 d16-p05'],
    ['F3', 'd15-p10 d08-p08'],
    ['F3', 'd15-p06 d16-p05'],
    ['F3', 'i07-p03 d08-p08'],
    ['F4', 'd04-p26 d22-p05'],
    ['F4', 'd22-p05 d09-p11'],
    ['F4', 'i07-p02 i07-p06'],
    ['F5', 'd09-p08 d20-p04'],
    ['F5', 'd19-p02 d19-p04 d19-p05'],
    ['F5', 'i07-p01 d20-p04'],
    ['F6', 'd13-p07 d13-p08 d14-p02'],
    ['F6', 'd13-p11 d13-p10 d13-p13'],
    ['F6', 'd14-p01 i04-p04'],
    ['F6', 'i02-p05 d14-p14'],
  ])('%s is not proved by %s', (id, pins) => expect(case22.points(id, pins)).toBeLessThan(20));

  it.each([
    ['F1', 'd11-p02 d04-p22'],
    ['F1', 'i06-p05 d09-p02 i07-p09'],
    ['F1', 'd11-p38 d12-p06'],
    ['F2', 'd17-p07 d18-p05'],
    ['F2', 'i07-p05 d23-p18'],
    ['F2', 'i07-p05 d18-p05'],
    ['F3', 'd15-p05 d08-p08'],
    ['F3', 'i07-p03 i04-p01'],
    ['F3', 'd15-p03 d16-p02 d16-p05'],
    ['F4', 'd04-p26 d21-p05 d09-p03 i07-p06'],
    ['F4', 'd21-p01 d22-p05'],
    ['F4', 'i06-p08 i05-p04 d16-p11'],
    ['F5', 'd09-p08 i07-p01'],
    ['F5', 'd20-p04 d19-p05'],
    ['F5', 'i03-p07 d19-p05 d19-p02'],
    ['F6', 'd13-p11 d13-p02 d14-p02'],
    ['F6', 'i02-p05 d14-p01'],
    ['F6', 'd13-p11 d13-p08 i04-p04'],
  ])('%s is proved by %s', (id, pins) => expect(case22.points(id, pins)).toBe(20));

  it('can be filed for 100 without the person who leaves, for the lowest cost', () => {
    const report = {
      F1: 'd11-p02 d04-p22',
      F2: 'i07-p05 d18-p05',
      F3: 'i07-p03 i04-p01',
      F4: 'i07-p02 d09-p03 i07-p06',
      F5: 'i07-p01 d09-p08',
      F6: 'd13-p11 d13-p02 i04-p04',
    };
    const findings = Object.entries(report).map(([id, pins]) => keyed(case22.problem(id), pins.split(' ')));
    expect(case22.file(findings).evaluation.normalizedScore).toBe(100);
    const read = new Set(findings.flatMap((f) => f.pinIds).map((id) => case22.registry.get(id)!.sourceId));
    const cost = CASE_22.documentRequests.filter((r) => read.has(r.documentId)).reduce((sum, r) => sum + r.slotCost, 0)
      + CASE_22.people.filter((p) => read.has(`interview:${p.id}`)).reduce((sum, p) => sum + p.slotCost, 0);
    expect(read.has(`interview:${CASE_22.midweek!.kind === 'departure' ? CASE_22.midweek!.personId : ''}`)).toBe(false);
    expect([cost, validateCase(CASE_22).minOptimalSlotCost]).toEqual([6, 6]);
  });
});

describe('Case 23', () => {
  const case23 = desk(CASE_23);

  it.each([
    ['F1', 'd12-p37 d04-p02'],
    ['F1', 'd13-p07 i02-p02'],
    ['F1', 'd15-p05 d15-p06'],
    ['F1', 'i07-p02 i07-p05'],
    ['F1', 'd05-p02 d15-p05'],
    ['F1', 'd12-p37 d15-p06'],
    ['F2', 'd05-p11 d17-p04'],
    ['F2', 'd16-p02 i05-p04'],
    ['F2', 'd17-p04 i07-p06'],
    ['F2', 'd10-p02 d05-p11'],
    ['F3', 'd05-p05 d12-p37'],
    ['F3', 'd14-p03 d15-p07'],
    ['F3', 'd05-p08 i06-p07'],
    ['F3', 'd04-p10 d15-p07'],
    ['F4', 'i04-p04 d17-p03'],
    ['F4', 'd18-p01 d18-p02'],
    ['F4', 'd18-p05 d07-p12'],
    ['F4', 'd09-p10 i04-p04'],
    ['F5', 'd19-p14 d09-p07'],
    ['F5', 'd20-p02 d04-p18'],
    ['F5', 'd19-p02 i07-p07'],
    ['F5', 'i06-p03 d20-p02'],
    ['F6', 'd21-p02 d04-p22'],
    ['F6', 'd14-p08 i04-p06'],
    ['F6', 'd15-p09 d14-p05'],
    ['F6', 'd16-p06 d15-p09'],
    ['F1', 'd04-p06 d15-p05 d15-p06'],
    ['F3', 'd05-p05 d15-p07'],
    ['F6', 'd14-p08 d15-p09'],
    ['F1', 'd04-p04 d13-p07'],
    ['F3', 'd05-p05 d14-p04'],
    ['F4', 'd18-p05 i04-p04'],
  ])('%s is not proved by %s', (id, pins) => expect(case23.points(id, pins)).toBeLessThan(20));

  it.each([
    ['F1', 'd13-p07 i07-p05'],
    ['F1', 'i02-p02 i07-p02 i07-p05'],
    ['F2', 'd16-p02 d17-p04'],
    ['F2', 'd10-p02 d16-p02'],
    ['F2', 'i05-p04 i07-p06'],
    ['F3', 'd14-p04 d05-p08'],
    ['F3', 'i06-p07 i07-p03'],
    ['F4', 'd18-p01 i04-p04'],
    ['F4', 'd18-p02 d17-p03'],
    ['F5', 'd19-p06 d20-p02'],
    ['F5', 'i07-p07 d25-p10'],
    ['F6', 'i05-p05 i07-p04'],
    ['F6', 'd16-p06 d04-p22 d15-p09'],
    ['F1', 'd12-p37 d15-p05 d15-p06'],
    ['F3', 'd05-p05 d15-p07 d12-p37'],
    ['F6', 'd14-p08 d04-p22 d15-p09'],
  ])('%s is proved by %s', (id, pins) => expect(case23.points(id, pins)).toBe(20));

  it('can be filed for 100 without the file that turns up, for the lowest cost', () => {
    const report = {
      F1: 'd12-p37 d15-p05 d15-p06',
      F2: 'd10-p02 i05-p04',
      F3: 'd05-p05 d15-p07 d12-p37',
      F4: 'd18-p01 i04-p04',
      F5: 'd19-p02 d20-p02',
      F6: 'i05-p05 d15-p09',
    };
    const findings = Object.entries(report).map(([id, pins]) => keyed(case23.problem(id), pins.split(' ')));
    expect(case23.file(findings).evaluation.normalizedScore).toBe(100);
    const read = new Set(findings.flatMap((f) => f.pinIds).map((id) => case23.registry.get(id)!.sourceId));
    const cost = CASE_23.documentRequests.filter((r) => read.has(r.documentId)).reduce((sum, r) => sum + r.slotCost, 0)
      + CASE_23.people.filter((p) => read.has(`interview:${p.id}`)).reduce((sum, p) => sum + p.slotCost, 0);
    const late = CASE_23.documentRequests.find((r) => CASE_23.midweek!.kind === 'late_file' && r.id === CASE_23.midweek!.requestId)!;
    expect(read.has(late.documentId)).toBe(false);
    expect([cost, validateCase(CASE_23).minOptimalSlotCost]).toEqual([7, 7]);
  });
});

describe('Case 24', () => {
  const case24 = desk(CASE_24);

  it.each([
    ['F1', 'd04-p02 i03-p03'],
    ['F1', 'd12-p10 d12-p14 d12-p18'],
    ['F1', 'd11-p07 d12-p10 d12-p14'],
    ['F1', 'd04-p02 d16-p10'],
    ['F1', 'd11-p04 d11-p05 i06-p05'],
    ['F2', 'd04-p05 d14-p02'],
    ['F2', 'd13-p04 d13-p07'],
    ['F2', 'd14-p02 i04-p04'],
    ['F2', 'd13-p04 i04-p03'],
    ['F2', 'd04-p05 d05-p12'],
    ['F3', 'd04-p08 d08-p08'],
    ['F3', 'd04-p08 d16-p06'],
    ['F3', 'd13-p10 d13-p08'],
    ['F3', 'i01-p04 i07-p04'],
    ['F3', 'd02-p15 d16-p06'],
    ['F4', 'd04-p01 d05-p08'],
    ['F4', 'd16-p09 d15-p02'],
    ['F4', 'd07-p10 d16-p09'],
    ['F4', 'd04-p29 i05-p07'],
    ['F4', 'i06-p08 i02-p09'],
    ['F5', 'd09-p10 d17-p03'],
    ['F5', 'd15-p06 d22-p14'],
    ['F5', 'i06-p04 i06-p09'],
    ['F5', 'i05-p02 d15-p18'],
    ['F5', 'd09-p10 d22-p08'],
    ['F6', 'd04-p11 d20-p02'],
    ['F6', 'd19-p02 d18-p03'],
    ['F6', 'i02-p07 d04-p11'],
    ['F6', 'd04-p14 d19-p08'],
    ['F6', 'd18-p03 d18-p02'],
    ['F6', 'd24-p03 d04-p14'],
    ['F1', 'd11-p07 d12-p10 d12-p14 d12-p18'],
    ['F3', 'd13-p08 d16-p06'],
    ['F4', 'd04-p01 d16-p08 d05-p08'],
    ['F4', 'd04-p01 d16-p09 d10-p08'],
    ['F4', 'o01-r1220 d16-p09'],
    ['F4', 'd04-p01 o01-r1220'],
    ['F4', 'd04-p01 d16-p09 o01-r0740'],
    ['F6', 'i02-p07 d18-p03'],
    ['F6', 'd04-p11 d18-p02'],
    ['F6', 'd04-p11 d18-p03'],
    ['F6', 'd04-p11 d19-p08 d18-p02'],
  ])('%s is not proved by %s', (id, pins) => expect(case24.points(id, pins)).toBeLessThan(20));

  it.each([
    ['F1', 'd04-p02 d12-p10 d12-p14 d12-p18'],
    ['F1', 'd11-p07 i06-p05'],
    ['F1', 'd11-p04 d11-p05 d11-p06 i06-p05'],
    ['F1', 'd04-p02 i03-p03 i07-p02 d12-p18'],
    ['F2', 'd13-p04 i04-p04'],
    ['F2', 'd13-p04 d14-p02'],
    ['F2', 'd13-p04 i06-p06'],
    ['F3', 'd13-p10 d16-p06'],
    ['F3', 'i07-p04 i06-p07'],
    ['F3', 'i01-p04 d16-p06'],
    ['F4', 'd04-p01 d16-p09 d15-p02'],
    ['F4', 'd07-p10 i06-p08 d05-p08'],
    ['F4', 'd04-p01 d16-p09 i05-p07'],
    ['F4', 'd04-p01 d16-p08 d04-p29 d15-p02'],
    ['F4', 'd04-p01 d16-p09 o01-r1220'],
    ['F4', 'd07-p10 d16-p08 d04-p29 o01-r1220'],
    ['F4', 'd04-p01 d16-p09 d15-p02 o01-r0740'],
    ['F5', 'd09-p10 d22-p14'],
    ['F5', 'i06-p04 d15-p18'],
    ['F5', 'i06-p09 i04-p11'],
    ['F5', 'd09-p10 i05-p06'],
    ['F6', 'i02-p07 d18-p02'],
    ['F6', 'd04-p14 d19-p08 d18-p02'],
    ['F6', 'd04-p11 i06-p10'],
    ['F6', 'd04-p11 d18-p03 d18-p02'],
  ])('%s is proved by %s', (id, pins) => expect(case24.points(id, pins)).toBe(20));

  it('can be filed for 100 without the person who leaves, for the lowest cost', () => {
    const report = {
      F1: 'd04-p02 d12-p10 d12-p14 d12-p18',
      F2: 'd13-p04 d14-p02',
      F3: 'd13-p10 d16-p06',
      F4: 'd04-p01 d16-p09 d05-p08',
      F5: 'd09-p10 d22-p14',
      F6: 'd04-p11 d18-p03 d18-p02',
    };
    const findings = Object.entries(report).map(([id, pins]) => keyed(case24.problem(id), pins.split(' ')));
    expect(case24.file(findings).evaluation.normalizedScore).toBe(100);
    const read = new Set(findings.flatMap((f) => f.pinIds).map((id) => case24.registry.get(id)!.sourceId));
    const cost = CASE_24.documentRequests.filter((r) => read.has(r.documentId)).reduce((sum, r) => sum + r.slotCost, 0)
      + CASE_24.people.filter((p) => read.has(`interview:${p.id}`)).reduce((sum, p) => sum + p.slotCost, 0);
    expect(CASE_24.midweek).toMatchObject({ kind: 'departure', personId: 'person-04' });
    expect(read.has('interview:person-04')).toBe(false);
    expect([cost, validateCase(CASE_24).minOptimalSlotCost]).toEqual([7, 7]);
  });
});

describe('Quick 26', () => {
  const quick26 = desk(SHORT_26);

  it.each([
    'd03-w04-c4 d02-m01-p01',
    'd01-r05-c d06-m03-p03',
    'd02-m01-p01 d06-m03-p03',
    'd05-e02 d05-e06',
    'd03-w04-c4 p01-r01-pin',
    'd03-w01-c4 d06-m03-p03',
  ])('is not proved by %s', (pins) => expect(quick26.points('F1', pins)).toBeLessThan(20));

  it.each([
    'd03-w04-c4 d06-m03-p03',
    'd05-e02 p01-q02-pin',
    'd03-w04-c1 p01-q02-pin d02-m01-p01',
    'd05-e02 d06-m03-p03',
  ])('is proved by %s', (pins) => expect(quick26.points('F1', pins)).toBe(20));

  it('can be proved after one wasted slot, whichever paper it was spent on', () => {
    const { totalSlots, minOptimalSlotCost, errors } = validateCase(SHORT_26);
    expect([totalSlots, minOptimalSlotCost, errors]).toEqual([2, 1, []]);
  });
});

describe('Quick 27', () => {
  const quick27 = desk(SHORT_27);

  it.each([
    'd03-w04-c2 d02-m01-p02',
    'd03-w04-c3 d02-m04-p01',
    'd05-e07 d02-m04-p01',
    'd05-e07 d06-s32',
    'd03-w04-c2 d06-s32',
    'd03-w07-c2 d05-e07',
    'd04-s19-2 d02-m01-p01',
    // Her word alone, and the rule alone
    'p01-r01-pin p01-q02-pin d02-m01-p02',
    'd03-w04-c2 d02-m01-p02 d06-s32',
  ])('is not proved by %s', (pins) => expect(quick27.points('F1', pins)).toBeLessThan(20));

  it.each([
    'd03-w04-c2 d05-e07',
    'd03-w04-c1 p01-q02-pin',
    'd03-w04-c3 d05-e07 d06-s32',
    'p01-r01-pin d05-e07',
  ])('is proved by %s', (pins) => expect(quick27.points('F1', pins)).toBe(20));

  it('can be proved after one wasted slot, whichever paper it was spent on', () => {
    const { totalSlots, minOptimalSlotCost, errors } = validateCase(SHORT_27);
    expect([totalSlots, minOptimalSlotCost, errors]).toEqual([2, 1, []]);
  });
});

describe('Quick 28', () => {
  const quick28 = desk(SHORT_28);

  it.each([
    'd03-s18-2 d05-e06',
    'd03-s18-2 d04-w08-c3',
    'd03-s18-2 d03-s22-1',
    'd05-e04 d05-e06',
    'd02-m05-p01 d05-e06',
    'd03-s26-1 d03-s29-1',
    // The rule alone, and the letter alone
    'd03-s18-2 d05-e06 d06-s42',
    'd03-s18-2 d05-e06 d02-m01-p02',
    'd03-s18-2 d05-e06 d06-s42 d02-m01-p02',
    'p01-q02-pin d02-m03-p01',
    // The letter without the button, and a box that he could have had all along
    'd03-s18-1 d05-e04 d05-e06',
    'd04-w07-c2 d04-w08-c1 d05-e04',
    'd03-s18-2 d05-e04 d03-o07-1',
  ])('is not proved by %s', (pins) => expect(quick28.points('F1', pins)).toBeLessThan(20));

  it.each([
    'd03-s18-2 d05-e04 d05-e06',
    'd03-s18-2 d04-w08-c1 d05-e04',
    'p01-q02-pin d05-e04',
    'd03-s18-2 d02-m01-p02 d06-s43 d02-m02-p01',
    'd03-s18-2 d02-m01-p02 d06-s42 d03-s19-1 d02-m03-p01 d04-w08-c3',
  ])('is proved by %s', (pins) => expect(quick28.points('F1', pins)).toBe(20));

  it('can be proved after one wasted slot, whichever paper it was spent on', () => {
    const { totalSlots, minOptimalSlotCost, errors } = validateCase(SHORT_28);
    expect([totalSlots, minOptimalSlotCost, errors]).toEqual([2, 1, []]);
  });
});

describe('Quick 29', () => {
  const quick29 = desk(SHORT_29);

  it.each([
    // The pair that looks like a swap
    'd03-w05-c3 d02-m04-p01',
    'd02-m04-p01 d02-m05-p01',
    'd02-m02-p01 d06-s31',
    'd05-e08 d05-e09',
    'd04-o31-1 d02-m03-p01',
    // One link and the cause, and both links without the cause
    'd05-e08 d05-e09 d03-w05-c3 d02-m04-p01',
    'd05-e09 d03-w05-c3 d02-m04-p01 d02-m05-p01',
    // What he asked for is not what was done
    'd02-m01-p02 d06-s31 d03-w05-c3 d02-m04-p01 d02-m05-p01',
    // A pair that fits, which the cutter could have copied from the one before
    'd05-e08 d05-e13 d02-m05-p01 d04-n03-1 d03-w09-c5',
    'd05-e08 d05-e13 d03-w08-c3 d03-w09-c3 d04-n04-2',
  ])('is not proved by %s', (pins) => expect(quick29.points('F1', pins)).toBeLessThan(20));

  it.each([
    'd05-e08 d05-e09 d03-w05-c3 d02-m04-p01 d02-m05-p01',
    'd02-m02-p01 d06-s31 d02-m04-p01 d02-m05-p01 d04-n03-1',
    'd04-o24-1 p01-q03-pin p01-q01-pin d02-m04-p01 d02-m05-p01',
    // From the other end, where the line ran out
    'd05-e08 d05-e13 d02-m05-p01 d04-n03-1 p01-r03-pin',
    'd05-e08 d05-e13 d02-m05-p01 d04-n03-1 d03-w09-c5 d04-n04-2',
  ])('is proved by %s', (pins) => expect(quick29.points('F1', pins)).toBe(20));

  it('can be proved after one wasted slot, whichever paper it was spent on', () => {
    const { totalSlots, minOptimalSlotCost, errors } = validateCase(SHORT_29);
    expect([totalSlots, minOptimalSlotCost, errors]).toEqual([2, 1, []]);
  });
});

describe('Quick 30', () => {
  const quick30 = desk(SHORT_30);

  it.each([
    // A trick that went wrong is not yet a page that was wrong
    'd03-s04 d02-w02-c3',
    'd03-s04 d04-n2-1',
    'd03-s04 d05-e01',
    'd02-w06-c3 d05-e07',
    'd01-r04-c d02-w03-c3 d02-w04-c3',
    // The page was wrong, with nobody yet shown to have made it so
    'd03-s02 d02-w03-c3',
    'd03-s04 d06-w04-c2',
    'd03-s04 d06-w04-c2 d01-r04-a d01-r03-c',
    'd02-w02-c3 d06-w04-c2',
    // He owns up to something of his own on the page, and nobody has looked for it
    'd03-s04 p01-r01-pin',
    // Two different steps are not a comparison
    'd03-s02 d02-w04-c3 d01-r04-c',
    // The other page, for which there is no card
    'd02-w07-c3 d05-e08 d05-e09',
  ])('is not proved by %s', (pins) => expect(quick30.points('F1', pins)).toBeLessThan(20));

  it.each([
    // From the opening papers alone
    'd03-s02 d02-w03-c3 d01-r04-c',
    'd03-s06 d02-w06-c3 d01-r04-c',
    // With a paper that was asked for
    'd03-s04 d06-w04-c2 d05-e01',
    'd03-s05 d02-w05-c3 d05-e05',
    'd03-s04 d06-w04-c2 d05-e09',
    'd02-w04-c3 d06-w03-c2 d01-r04-c',
    'd02-w02-c3 d06-w04-c2 d01-r04-c',
    // With the interview
    'd03-s03 d02-w04-c3 p01-q03-pin',
    'd03-s04 d06-w04-c3 p01-r01-pin',
  ])('is proved by %s', (pins) => expect(quick30.points('F1', pins)).toBe(20));

  it('leaves a slot to spare', () => {
    const { totalSlots, minOptimalSlotCost, errors } = validateCase(SHORT_30);
    expect([totalSlots, minOptimalSlotCost, errors]).toEqual([2, 0, []]);
  });
});

describe('Quick 31', () => {
  const quick31 = desk(SHORT_31);

  it.each([
    // Who it was, with nothing yet to say how the line came to be open
    'd02-w05-c3 d04-n5-1',
    'd02-w08-c3 d04-n7-1',
    'd02-w02-c3 d06-s22',
    // How a line opens, with nobody yet shown to have been on it
    'd06-s12 d03-s12',
    'p01-q02-pin d03-s12',
    'd02-w06-c3 d05-e02',
    // The rule by itself does not say that he was keeping still
    'd06-s12 d02-w03-c3 d06-s24',
    // One visitor and another visitor’s call
    'd02-w03-c3 d05-e06',
    // He pressed it himself, and it was a Thursday
    'd05-e03 d03-s23',
    // The day that nothing opened
    'd02-w04-c3 d05-e05',
    // The other suspects
    'd03-s13 d03-s31 d02-w07-c3',
    'd04-n6-1 d02-w02-c3',
  ])('is not proved by %s', (pins) => expect(quick31.points('F1', pins)).toBeLessThan(20));

  it.each([
    // With the desk’s own record
    'd02-w02-c3 d05-e02',
    'd02-w06-c3 d05-e07',
    'd02-w05-c3 d04-n5-1 d05-e04',
    // With the card on the desk
    'd02-w03-c3 d06-s24 d06-s12 d03-s12',
    'd02-w08-c3 d04-n7-1 d06-s12 d03-s12',
    // With the interview
    'd02-w03-c3 p01-q01-pin p01-q02-pin d03-s12',
    'd02-w05-c3 d04-n5-1 p01-q02-pin d03-s12',
  ])('is proved by %s', (pins) => expect(quick31.points('F1', pins)).toBe(20));

  it('leaves a slot to spare', () => {
    const { totalSlots, minOptimalSlotCost, errors } = validateCase(SHORT_31);
    expect([totalSlots, minOptimalSlotCost, errors]).toEqual([2, 1, []]);
  });
});

describe('Quick 32', () => {
  const quick32 = desk(SHORT_32);

  it.each([
    // The two books side by side, with nothing yet to say what the three letters stand for
    'd04-n4-1 d02-w01-c3',
    'd04-n7-1 d03-w04-c3',
    'd04-n5-1 d02-w07-c3',
    'd04-n10-1 d04-n11-1 d03-w05-c3',
    // The rule for guests, and a good mark: it could still have been the face, or the day
    'd06-s22 d03-w06-c3',
    'd06-s23 d03-w04-c3 d02-w01-c3',
    'p01-q01-pin d03-w03-c3',
    // The kitchen came out for a guest: that could be the face or the day too
    'd06-s22 d04-n4-1 d02-w01-c3',
    'p01-q01-pin d04-n11-1 d02-w06-c3',
    'd06-s22 d04-n7-1 d04-n10-1',
    // She was not known in May, with nobody yet who says that she had been before
    'p01-q01-pin p01-q03-pin d04-n11-1',
    // A regular who is insulted every week may only be a regular
    'd06-s22 d02-w07-c3 d05-e10 d02-w01-c3',
    // One line of the till is one customer, and two are not yet two guests
    'd05-e03 d04-n5-1 d02-w01-c3',
    'd05-e01 d05-e06 d03-w04-c3 d04-n5-1 d02-w05-c3',
    'd05-e01 d03-w01-c3 d05-e09 d03-w06-c3 d04-n5-1 d02-w05-c3',
    // The order and the kitchen, with nobody yet who was treated any better
    'd06-s22 d04-n5-1',
    // The other suspects
    'd03-w03-c3 d03-w06-c3 d04-n9-1',
    'd01-r03-c d04-n3-1',
  ])('is not proved by %s', (pins) => expect(quick32.points('F1', pins)).toBeLessThan(20));

  it.each([
    // With the guest’s card
    'd06-s22 d04-n5-1 d02-w01-c3',
    'd06-s23 d04-n5-1 d04-n10-1',
    'd06-s22 d03-w03-c3 d03-w05-c3 d04-n10-1',
    'd06-s22 d04-n7-1 d03-w03-c3 d03-w05-c3 d04-n10-1',
    // With the till
    'd05-e01 d03-w01-c3 d05-e06 d03-w04-c3 d04-n5-1 d02-w05-c3',
    'd05-e02 d03-w02-c3 d05-e09 d03-w06-c3 d05-e10 d02-w07-c3 d05-e08',
    // With the interview
    'p01-q01-pin d04-n5-1 d02-w06-c3',
    'p01-q01-pin p01-q03-pin d03-w03-c3 d03-w05-c3',
    'p01-q01-pin p01-q02-pin p01-q03-pin d04-n4-1',
  ])('is proved by %s', (pins) => expect(quick32.points('F1', pins)).toBe(20));

  it('tells a till line that backs up the hatch book from proof, a lead and an unrelated line', () => {
    const sort = (pins: string) => sortPins(quick32.registry, quick32.problem('F1'), pins.split(' '), 12);
    const order = 'it was the order that brought the kitchen out';
    // The same Thursday in both books, beside a proof that stands without the till
    expect(sort('d06-s22 d04-n5-1 d02-w01-c3 d05-e04 d04-n8-1')).toEqual({
      support: ['d06-s22', 'd04-n5-1', 'd02-w01-c3'],
      leads: [],
      corroboration: [{ pinIds: ['d05-e04'], shows: order }],
      background: [],
      rest: ['d04-n8-1'],
    });
    // It backs up what is shown even while the rest of the sentence is open.
    expect(sort('d04-n5-1 d05-e04').corroboration).toEqual([{ pinIds: ['d05-e04'], shows: order }]);
    // By itself it shows nothing yet, so it is only a lead.
    expect(sort('d05-e04')).toMatchObject({ support: [], corroboration: [], leads: [{ pinIds: ['d05-e04'] }] });
    expect(quick32.points('F1', 'd04-n5-1 d05-e04')).toBe(quick32.points('F1', 'd04-n5-1'));
  });

  it('leaves a slot to spare', () => {
    const { totalSlots, minOptimalSlotCost, errors } = validateCase(SHORT_32);
    expect([totalSlots, minOptimalSlotCost, errors]).toEqual([2, 1, []]);
  });
});

describe('Quick 33', () => {
  const quick33 = desk(SHORT_33);

  it.each([
    // The board and the book side by side, with nothing yet to say why they agree
    'd02-w06-c4 d03-n09',
    'd02-w04-c4 d03-n07 d02-w06-c4',
    'd02-w06-c4 d03-n09 d03-n11 d03-n12',
    // The bench by itself could still be somebody who climbed in
    'd03-n12 d02-w06-c4 p01-q01-pin d03-n09',
    'd03-n12 d06-s21 d06-s22 d03-n09 d03-n10',
    // Two telephones by themselves are only two telephones
    'd03-n11 d02-w06-c4 p01-q01-pin d03-n09',
    // One witness speaks for one person, and the other could still have climbed in
    'd04-m02-p01 p01-q01-pin d03-n09 d02-w06-c4',
    'd04-m02-p01 d03-n12 p01-q01-pin d03-n09 d02-w06-c4',
    'd04-m03-p01 d03-n11 p01-q01-pin d03-n09 d02-w06-c4',
    // He came out twice, with nothing to say that it was for anybody
    'd05-e04 d05-e05 d03-n07 d05-e10 d04-m02-p01 d04-m03-p01',
    // Something tall, and nobody yet to say whose hat it is
    'd05-e04 d05-e05 d05-e10 d04-m02-p01 d04-m03-p01',
    // The gap, with nothing yet about how he comes out
    'd06-s21 d03-n09 d03-n10 d04-m02-p01 d04-m03-p01',
    // How he does it, with nothing yet about Tuesday
    'p01-q01-pin d02-w04-c4 d03-n12 d03-n11',
    // The other suspects
    'd01-r05-c d03-n01 d05-e03',
    'd04-m01-p02 d04-m01-p01 d03-n12',
  ])('is not proved by %s', (pins) => expect(quick33.points('F1', pins)).toBeLessThan(20));

  it.each([
    // With the gate’s own record
    'd05-e05 d03-n07 d03-n09 d05-e10 d04-m02-p01 d04-m03-p01',
    'd05-e04 d03-n07 d03-n09 d02-w06-c4 d03-n11 d03-n12',
    // With the agreement
    'd06-s21 d06-s22 d03-n09 d02-w06-c4 d04-m02-p01 d04-m03-p01',
    'd06-s21 d03-n07 d03-n09 d03-n10 d03-n11 d03-n12',
    // With the interview
    'p01-q01-pin d03-n09 d02-w06-c4 d03-n11 d03-n12',
    'p01-r01-pin d02-w06-c4 d04-m02-p01 d04-m03-p01',
  ])('is proved by %s', (pins) => expect(quick33.points('F1', pins)).toBe(20));

  it('leaves a slot to spare', () => {
    const { totalSlots, minOptimalSlotCost, errors } = validateCase(SHORT_33);
    expect([totalSlots, minOptimalSlotCost, errors]).toEqual([2, 1, []]);
  });
});

describe('Quick 34', () => {
  const quick34 = desk(SHORT_34);

  it.each([
    // How it learns, and what it did, with nothing yet to say that it learned anything wrong
    'd01-r03-c d02-w01-c4',
    'd03-e03 d03-e04 d01-r03-c d02-w01-c4',
    // One person could have made a slip
    'd03-e03 d05-n01 d01-r03-c d02-w01-c4',
    'd03-e03 d06-s21 d01-r03-c d02-w01-c4',
    // Two people who disagree could be in two different places
    'd03-e03 d03-e05 d01-r03-c d02-w01-c4',
    // Two answers, and a lamp for somebody else
    'd03-e01 d03-e02 d05-n01 d01-r03-c d02-w01-c4',
    'd03-e01 d03-e04 d06-s21 d01-r03-c d02-w05-c4',
    // The Steward or the rules, with nobody yet who gave an answer
    'd05-n01 d01-r03-c d02-w01-c4',
    'd05-n02 d01-r03-c d02-w01-c4',
    'd06-s21 d01-r03-c d02-w01-c4',
    // The one member who told it the truth
    'd03-e05 d05-n01 d01-r03-c d02-w01-c4',
    'd03-e05 d06-s21 d01-r03-c d02-w01-c4',
    // It is not yet clear what the box asked for, or what it did with the answer
    'd03-e03 d03-e04 d05-n01 d02-w01-c4',
    'd03-e03 d03-e04 d05-n01 d01-r02-c d02-w01-c4',
    'p01-q01-pin p01-r01-pin d02-w01-c4',
    // Lamps that were wrong the other way, or right
    'd03-e03 d03-e04 d05-n01 d01-r03-c d02-w07-c4',
    'd03-e03 d03-e04 d05-n01 d01-r03-c d02-w03-c4 d04-m03-p02',
    'p01-q01-pin d01-r03-c d02-w06-c4 d02-w08-c4',
    // The other suspects
    'd02-w03-c4 d04-m02-p01 d04-m02-p02 d05-n04',
    'd04-m01-p02 d04-m01-p03 d02-w07-c4 d03-qw',
  ])('is not proved by %s', (pins) => expect(quick34.points('F1', pins)).toBeLessThan(20));

  it.each([
    // With the Steward’s book
    'd03-e03 d03-e04 d05-n01 d01-r03-c d02-w01-c4',
    'd03-e01 d03-e06 d05-n01 d03-qw d02-w05-c3',
    // With the rules
    'd03-e02 d03-e04 d06-s21 d01-r03-c d02-w02-c4',
    'd05-n02 d06-s21 d01-r03-c d02-w01-c4',
    // With the interview
    'p01-q01-pin d01-r03-c d02-w02-c4',
    'p01-q01-pin d03-qw d02-w05-c3',
  ])('is proved by %s', (pins) => expect(quick34.points('F1', pins)).toBe(20));

  it('leaves a slot to spare', () => {
    const { totalSlots, minOptimalSlotCost, errors } = validateCase(SHORT_34);
    expect([totalSlots, minOptimalSlotCost, errors]).toEqual([2, 1, []]);
  });
});

describe('Quick 35', () => {
  const quick35 = desk(SHORT_35);

  it.each([
    // What the supplier says that it is
    'd04-m01-p01 d04-m01-p02',
    'd03-e02 d04-m01-p02 d01-r01-c d02-w02-c2 d03-e03',
    // One Monday could be clumsy fingers
    'd03-e02 d04-m03-p01 d01-r01-c d04-m03-p02',
    'd03-e12 d04-m03-p01 d02-head d02-w06-c2 d03-e13',
    // Two Mondays, and nothing to say that it was not him
    'd03-e02 d03-e04 d01-r01-c d02-w02-c2 d03-e03',
    // Nothing yet to say what happens at nine
    'd03-e02 d03-e04 d04-m03-p01 d04-m03-p02',
    'p01-q02-pin d01-r03-c d04-m03-p02',
    // Nothing yet to say what it cost him
    'd03-e02 d03-e04 d04-m03-p01 d01-r01-c',
    'p01-q02-pin d01-r03-c d01-r01-c',
    // The parts and the door, on two different Mondays
    'd03-e02 d03-e04 d04-m03-p01 d01-r01-c d02-w02-c2 d03-e05',
    // The butler, with nothing to say what three wrong passwords do
    'p01-q02-pin d02-head d04-m03-p02',
    'p01-q03-pin d03-e02 d01-r01-c d04-m03-p02',
    // A job at five to nine, with nothing to say what it was, or only the first of them
    'd05-n01 d01-r03-c d02-head d04-m03-p02',
    'd05-n01 d03-e02 d01-r01-c d04-m03-p02',
    // The piano tuner was there for one of them
    'd06-w05-c3 d03-e04 d01-r01-c d02-w03-c2 d03-e05',
    // The one Monday when he did forget
    'd03-e01 d04-m03-p01 d01-r01-c d02-w01-c2',
    // The other suspects
    'd02-w02-c4 d04-m02-p01 d01-r01-c',
    'd03-e08 d04-m03-p04 d05-n03',
  ])('is not proved by %s', (pins) => expect(quick35.points('F1', pins)).toBeLessThan(20));

  it.each([
    // With the opening papers
    'd03-e02 d03-e04 d04-m03-p01 d01-r01-c d02-w02-c2 d03-e03',
    'd03-e09 d03-e14 d04-m03-p01 d02-head d04-m03-p02',
    // With the pantry book
    'd05-n01 d03-e06 d01-r01-c d02-w04-c2 d03-e07',
    // With the visitors’ book
    'd06-w05-c3 d03-e06 d03-e04 d02-head d04-m03-p02',
    // With the interview
    'p01-q02-pin d01-r03-c d01-r01-c d04-m03-p02',
    'p01-q02-pin d03-e12 d02-head d02-w06-c2 d03-e13',
  ])('is proved by %s', (pins) => expect(quick35.points('F1', pins)).toBe(20));

  it('leaves a slot to spare', () => {
    const { totalSlots, minOptimalSlotCost, errors } = validateCase(SHORT_35);
    expect([totalSlots, minOptimalSlotCost, errors]).toEqual([2, 0, []]);
  });
});

describe('Quick 36', () => {
  const quick36 = desk(SHORT_36);

  it.each([
    // What the supplier says that it is
    'd04-m02-p01 d01-r04-c',
    // The right number, and a request for cash
    'd04-m01-p01 d02-e10',
    // The number was let go, and nothing yet to say who has it
    'd04-m01-p01 d04-m01-p03 d02-e06',
    'd05-m01-p01 d05-m01-p02 d03-w01-c3 d02-e10',
    // It was closed, and nothing to say what becomes of a closed number
    'd05-m01-p01 d02-e02 d04-m01-p02',
    // A plumber has it, and nothing to say that it was ever Harold’s
    'd06-w05-c3 d02-e10 d05-m01-p02',
    'p01-q01-pin d03-w01-c2',
    'p01-q01-pin d04-m02-p01',
    // It was Harold’s, and a plumber has it, and nothing to say in what order
    'd04-m01-p01 d06-w05-c3 d02-e10',
    'd04-m01-p01 p01-q02-pin',
    // A plumber’s advertisement, and nothing to say that he sent the answers
    'd04-m01-p01 d04-m01-p03 d06-w05-c3',
    // The company passes numbers on, and nothing to say that this one was ever closed
    'd04-m01-p01 d05-m01-p02 p01-q02-pin',
    // The heading of the letter does not say whose number it was
    'd05-m01-h d03-w01-c3 d05-m01-p02 p01-q02-pin',
    // It was his before, and nothing to say that he had died by then
    'd04-m01-p01 p01-r03-pin',
    // The other suspects
    'd02-e04 d04-m01-p04 p01-q02-pin',
    'd04-m01-p02 d02-e14 d04-m03-p02',
    'd03-w04-c4 d03-w04-c5 d01-r04-c',
  ])('is not proved by %s', (pins) => expect(quick36.points('F1', pins)).toBeLessThan(20));

  it.each([
    // With the parish magazine
    'd04-m01-p01 d04-m01-p03 d06-w05-c3 d02-e10',
    'd04-m01-p01 d03-w01-c2 d06-w05-c4 d02-e06',
    // With the interview
    'd04-m01-p01 d04-m01-p03 p01-q01-pin',
    'd04-m01-p01 d03-w01-c2 p01-r03-pin',
    'd04-m01-p01 d03-w01-c2 p01-q01-pin',
    'd04-m01-p01 d04-m01-p03 p01-r04-pin',
    // With the letter in the clock, and one of the two
    'd05-m01-p01 d05-m01-p02 d06-w05-c3 d02-e14',
    'd05-m01-p01 d03-w01-c3 d05-m01-p02 p01-q02-pin',
  ])('is proved by %s', (pins) => expect(quick36.points('F1', pins)).toBe(20));

  it('leaves a slot to spare', () => {
    const { totalSlots, minOptimalSlotCost, errors } = validateCase(SHORT_36);
    expect([totalSlots, minOptimalSlotCost, errors]).toEqual([2, 1, []]);
  });
});

describe('Proof in every case', () => {
  // Give each case its own timeout and reproducible samples, independent of the pool order.
  for (const caseDef of [...CASE_POOL, FRIDAY]) {
    it(`${caseDef.id} shows pins that prove the problem when filed again`, async () => {
      // Yield between cases so Vitest's worker RPC can flush task updates on slower CI runners.
      await new Promise((resolve) => setTimeout(resolve, 0));
      let seed = 11;
      const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
      const { solution, registry, file } = desk(caseDef);
      for (const sf of solution.findings) {
        const lines = [...new Set([
          ...sf.evidenceGroups.flatMap((g) => g.pinIds),
          ...withAddedRoutes(sf.proof ?? [], 15).flatMap((part) => part.routes.flat(2)),
        ].map((id) => registry.get(id)!.pinId))];
        for (let i = 0; i < (sf.proof ? 300 : 10); i++) {
          const pins = lines.filter(() => random() < 0.3);
          for (const version of [6, 7, 15] as const) {
            const { evaluation } = file([keyed(sf, pins)], version);
            const proof = findProof(registry, sf, pins, version);
            const won = evaluation.caught.some((c) => c.solutionFinding.id === sf.id);
            expect(Boolean(proof), `${caseDef.id} ${sf.id} v${version} ${pins}`).toBe(won);
            if (!proof) continue;
            expect(proof.every((id) => pins.includes(id))).toBe(true);
            expect(new Set(proof.map((id) => registry.get(id)!.sourceId)).size).toBeGreaterThan(1);
            const again = file([keyed(sf, proof)], version).evaluation.caught;
            expect(again.map((c) => c.pointsAwarded), `${caseDef.id} ${sf.id} v${version} ${proof}`).toEqual([20]);
            expect(sortPins(registry, sf, proof, version)).toMatchObject({ support: proof, leads: [], rest: [] });
          }
        }
      }
    });
  }

  it('takes every line that version 15 added, and still refuses it in an older report', () => {
    /** Every way to take one line from each place. */
    const ways = function* (places: string[][]): Generator<string[]> {
      if (places.length === 0) return yield [];
      for (const id of places[0]) for (const rest of ways(places.slice(1))) yield [id, ...rest];
    };
    const withOthers = function* (parts: SolutionFinding['proof'] & object, pins: string[]): Generator<string[]> {
      if (parts.length === 0) return yield pins;
      for (const route of parts[0].routes) {
        for (const way of ways(route)) yield* withOthers(parts.slice(1), [...pins, ...way]);
      }
    };
    let count = 0;
    for (const caseDef of [...CASE_POOL, FRIDAY]) {
      const { solution, registry, file } = desk(caseDef);
      for (const sf of solution.findings) {
        for (const part of sf.proof ?? []) {
          const others = sf.proof!.filter((p) => p !== part && !p.optional);
          for (const route of part.added?.from === 15 ? part.added.routes : []) {
            count += 1;
            // An optional fact never decides whether a problem is proved.
            if (part.optional) continue;
            let won: string[] | undefined;
            for (const way of ways(route)) {
              for (const ids of withOthers(others, way)) {
                const pins = [...new Set(ids.map((id) => registry.get(id)!.pinId))];
                if (findProof(registry, sf, pins, 15) && !findProof(registry, sf, pins, 14)) won = pins;
                if (won) break;
              }
              if (won) break;
            }
            const name = `${caseDef.id} ${sf.id} ${JSON.stringify(route)}`;
            expect(won, name).toBeDefined();
            const caught = (version: 14 | 15) =>
              file([keyed(sf, won!)], version).evaluation.caught.map((c) => c.pointsAwarded);
            expect([caught(14), caught(15)], name).toEqual([[], [20]]);
          }
        }
      }
    }
    expect(count).toBe(85);
  });

  it('can be found in full, with four slots to spare, or one of the two in a quick case', () => {
    for (const caseDef of [...CASE_POOL, FRIDAY]) {
      const check = validateCase(caseDef);
      expect(check.errors, caseDef.id).toEqual([]);
      if (decodeCaseSolution(caseDef.encodedSolution).findings.length) {
        expect(check.spareSlotsOnOptimalRoute, caseDef.id).toBeGreaterThanOrEqual(caseDef.isShort ? 1 : 4);
      }
    }
  });

  it('files all of Case 10 for 100 in 11 of its 15 slots', () => {
    const report = {
      F1: 'd09-p30 d14-p10 d16-p08',
      F2: 'd10-p08 d13-p02',
      F3: 'd12-p17 d03-p09 d13-p09 d13-p13',
      F4: 'd12-p05 d12-p01 d03-p16',
      F5: 'd08-p11 d19-p01 d19-p08 d19-p14 d19-p26 d19-p38',
      F6: 'd13-p03 d05-p05 d14-p05',
      F7: 'd06-p03 d10-p11',
      F8: 'd25-p05 d25-p06 d07-p03',
      F9: 'd18-p10 d07-p05',
    };
    const findings = Object.entries(report).map(([id, pins]) => keyed(case10.problem(id), pins.split(' ')));
    expect(case10.file(findings).evaluation.normalizedScore).toBe(100);
    const read = new Set(findings.flatMap((f) => f.pinIds).map((id) => case10.registry.get(id)!.sourceId));
    const cost = CASE_10.documentRequests.filter((r) => read.has(r.documentId)).reduce((sum, r) => sum + r.slotCost, 0);
    expect(cost).toBe(validateCase(CASE_10).minOptimalSlotCost);
    expect(cost).toBe(11);
  });

  it('counts a string only between two lines that can prove something', () => {
    const reached = (from: string, to: string, version: 6 | 7) =>
      followStrings(SHORT_06, quick09.solution, quick09.file([], version).evaluation, [
        { id: 's', fromPinId: from, toPinId: to, label: '' },
      ]).has('F1');
    expect([reached('d01-f01', 'd04-dc3', 6), reached('d01-f01', 'd04-dc3', 7)]).toEqual([true, false]);
    expect(reached('d02-m02-p01', 'd03-e04', 7)).toBe(true);
    expect(reached('d03-e04', 'd03-e06', 7)).toBe(false);
  });

  it('rejects proof that is not set up properly', () => {
    const errorsAfter = (change: (sf: SolutionFinding) => void) => {
      const solution = decodeCaseSolution(CASE_10.encodedSolution);
      change(solution.findings.find((f) => f.id === 'F9')!);
      return validateCase({ ...CASE_10, encodedSolution: encodeCaseSolution(solution) }).errors.join();
    };
    expect(errorsAfter(() => {})).toBe('');
    expect(errorsAfter((sf) => { sf.proof![0].shows = ' '; })).toContain('MISSING_PROOF_TEXT');
    expect(errorsAfter((sf) => { sf.proof![0].routes = [[]]; })).toContain('EMPTY_PROOF_ROUTE');
    expect(errorsAfter((sf) => { sf.proof!.forEach((p) => { p.optional = true; }); })).toContain('NO_PROOF_PART');
    expect(errorsAfter((sf) => { sf.background = ['d99']; })).toContain('MISSING_PROOF_PIN');
    expect(errorsAfter((sf) => { sf.promises = ['d99']; })).toContain('MISSING_PROOF_PIN');
    expect(errorsAfter((sf) => { sf.proof![1].routes.push([['i05-p04']]); })).toContain('PROOF_FROM_ONE_SOURCE');
    expect(errorsAfter((sf) => { sf.altProof = { 'e-99': sf.proof! }; })).toContain('ALT_PROOF_WITHOUT_SENTENCE');
    expect(errorsAfter((sf) => { sf.altProof = { 'e-99': [] }; })).toContain('NO_PROOF_PART');
  });
});
