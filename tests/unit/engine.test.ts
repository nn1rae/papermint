import { describe, expect, it, vi } from 'vitest';
import { DEMO_CASE } from '../../src/demoCase/demoCase';
import { CASE_POOL, FRIDAY } from '../../case/all';
import { claimAftermath, readAftermath } from '../../src/engine/aftermath';
import { loadCaseResults, pickRandomCase, saveCaseResult } from '../../src/engine/caseSelector';
import { summariseCase } from '../../src/engine/caseSummary';
import { decodeCaseSolution, encodeCaseSolution } from '../../src/engine/codec';
import {
  CONFIDENCE_STAKES,
  evaluateCaseSubmission,
  exportInvestigationMarkdown,
  findProof,
  followStrings,
  linkedIssueMissed,
  MIN_PARTIAL_POINTS,
  sortPins,
  tallyConfidence,
} from '../../src/engine/evaluator';
import { buildCommitteeNote } from '../../src/engine/committeeNote';
import { listEarlyShowings, replyToPin, sipsLeft, TEA_SIPS } from '../../src/engine/interview';
import { advanceMidweek, getDeparture, isRequestListed } from '../../src/engine/midweek';
import { buildPinRegistry, pinLabel, pinPlace } from '../../src/engine/pinRegistry';
import { createInitialGameState } from '../../src/engine/storage';
import type {
  CaseDefinition,
  Confidence,
  NistCsfFunction,
  FullFinding,
  PlayerSubmission,
  RiskLevel,
  SolutionEvidenceGroup,
  SolutionFinding,
  TranscriptEntry,
  VerdictChoice,
} from '../../src/engine/types';
import { validateCase } from '../../src/engine/validator';
import { listJudgements } from '../../src/engine/weakSpots';

/** A flawless finding for every real problem in a case. */
const perfectFindings = (caseDef: CaseDefinition): FullFinding[] =>
  decodeCaseSolution(caseDef.encodedSolution).findings.map((sf) => ({
    id: `pf-${sf.id}`,
    pinIds: [
      ...sf.evidenceGroups.map((g) => g.pinIds[0]),
      ...(sf.proof ?? []).flatMap((part) => part.routes[0].map((line) => line[0])),
    ],
    claimPartId: sf.claimPartId,
    evidencePartId: sf.evidencePartId,
    impactPartId: sf.impactPartId,
    likelihood: sf.likelihood,
    impact: sf.impact,
    csfFunction: sf.csfFunction,
    confidence: 'certain',
  }));

describe('Case codec, validator, evaluator, and exporter', () => {
  it('keeps the published full marks and classification deductions across the pool and every version', () => {
    for (const caseDef of [...CASE_POOL, FRIDAY]) {
      const solution = decodeCaseSolution(caseDef.encodedSolution);
      const complete = perfectFindings(caseDef);
      for (const scoringVersion of [undefined, 2, 3, 4, 5, 6, 7] as const) {
        const submission = {
          verdict: solution.verdict.recommended, conditions: '', rationale: '', submittedAtSlot: 0, scoringVersion,
        };
        const full = evaluateCaseSubmission(caseDef, solution, complete, submission);
        expect(full.normalizedScore, caseDef.id).toBe(100);
        if (!complete.length) continue;
        const findings = complete.map((f, i): FullFinding => i ? f : {
          ...f, csfFunction: f.csfFunction === 'RC' ? 'PR' : 'RC',
        });
        const evaluation = evaluateCaseSubmission(caseDef, solution, findings, submission);
        const maximum = 20 * complete.length + 15;
        expect(evaluation.totalScore).toBe(maximum - 2);
        expect(evaluation.normalizedScore).toBe(Math.round((maximum - 2) / maximum * 100));
        const note = buildCommitteeNote({ solution, findings, submission, evaluation });
        expect(note.reasonCodes).toEqual(['control_classification']);
        expect(note.jumps[0].openDetails).toBe(true);
      }
    }
  });

  it('accepts a second NIST function from its own version on, with a reason, and never calls it a slip', () => {
    const accepted = CASE_POOL.flatMap((caseDef) => {
      const solution = decodeCaseSolution(caseDef.encodedSolution);
      return solution.findings.flatMap((sf) => (sf.acceptedCsf ?? []).map((a) => ({ caseDef, solution, sf, a })));
    });
    expect(accepted).toHaveLength(41);
    for (const { caseDef, solution, sf, a } of accepted) {
      const finding = perfectFindings(caseDef).find((f) => f.id === `pf-${sf.id}`)!;
      const mark = (csfFunction: NistCsfFunction, scoringVersion: PlayerSubmission['scoringVersion']) => {
        const evaluation = evaluateCaseSubmission(caseDef, solution, [{ ...finding, csfFunction }], {
          verdict: solution.verdict.recommended, conditions: '', rationale: '', submittedAtSlot: 0, scoringVersion,
        });
        return { points: evaluation.caught[0].pointsAwarded, judged: listJudgements(evaluation)[0] };
      };
      const [before, since] = a.from === 11 ? ([10, 11] as const) : ([5, 6] as const);
      expect(mark(sf.csfFunction, since).points).toBe(20);
      expect(mark(a.csfFunction, since)).toMatchObject({ points: 20, judged: { csf: a.csfFunction, rated: { csf: a.csfFunction } } });
      const wrong = (['RC', 'RS'] as const).find((code) => ![sf.csfFunction, a.csfFunction].includes(code))!;
      expect(mark(wrong, since)).toMatchObject({ points: 18, judged: { csf: sf.csfFunction, rated: { csf: wrong } } });
      expect(mark(a.csfFunction, before)).toMatchObject({ points: 18, judged: { csf: sf.csfFunction } });
    }
  });

  it('asks some sources for a pair of lines from version 6 on, and calls one line a lead', () => {
    const caseDef = CASE_POOL.find((c) => c.id === 'kevin-thrupling-it-2027')!;
    const solution = decodeCaseSolution(caseDef.encodedSolution);
    const [finding] = perfectFindings(caseDef);
    const run = (pinIds: string[], scoringVersion: 5 | 6 = 6, patch: Partial<FullFinding> = {}) =>
      evaluateCaseSubmission(caseDef, solution, [{ ...finding, pinIds, ...patch }], {
        verdict: solution.verdict.recommended, conditions: '', rationale: '', submittedAtSlot: 0, scoringVersion,
      });
    const [note, boat, casual, kiss] = ['d01-f01', 'd02-m02-p01', 'd02-m06-p01', 'd02-m08-p02'];
    const row = (n: number) => `d03-e0${n}`;

    const proof = [
      ...[4, 5, 7].flatMap((a) => [6, 8].map((b) => [note, row(a), row(b)])),
      ...[3, 4, 5, 6, 7, 8].flatMap((n) => [[note, boat, row(n)], [boat, row(n)]]),
      ...['d02-m03-h', 'd02-m03-p01', 'd02-m06-h', casual, 'd02-m08-h', 'd02-m08-p01', kiss].map((id) => [note, boat, id]),
      ...['d02-m03-p01', 'd02-m08-p01', kiss].map((id) => [note, casual, id]),
      ['d04-s01', 'p01-r01-pin'],
      [note, 'd04-s01'],
      [note, 'p01-r01-pin'],
    ];
    for (const pins of proof) expect(run(pins).normalizedScore, pins.join()).toBe(100);

    const leads = [
      ...[3, 4, 5, 6, 7, 8].map((n) => [note, row(n)]),
      [note, row(4), row(5)],
      [note, row(6), row(8)],
      [note, row(3), row(4)],
      [note, row(3), row(6)],
      ...[boat, casual, kiss, 'd02-m02-h', 'd02-m03-p01', 'd02-m08-p01'].map((id) => [note, id]),
      [note, 'd02-m03-p01', 'd02-m08-p01', kiss],
      // Two sources, and still only leads.
      [note, casual, row(4)],
    ];
    for (const pins of leads) {
      const { normalizedScore, misjudged } = run(pins);
      expect(normalizedScore, pins.join()).toBe(51);
      expect(misjudged[0].issues.join(' ')).toContain('a lead, not proof');
      expect(run(pins, 5).normalizedScore, pins.join()).toBe(100);
    }
    expect(run([row(4), casual]).misjudged[0].issues[0]).toContain('proves this problem yet');

    // Leads still tie a badly worded finding to the problem, so it is not a false accusation.
    const vague = run([note, row(4)], 6, { claimPartId: 'c-02', evidencePartId: 'e-03' });
    expect([vague.misjudged.length, vague.wronglyAccused.length]).toEqual([1, 0]);
  });

  it('sorts pins by the rule that marks them', () => {
    const quick09 = CASE_POOL.find((c) => c.id === 'kevin-thrupling-it-2027')!;
    const [kevin] = decodeCaseSolution(quick09.encodedSolution).findings;
    const registry = buildPinRegistry(quick09);
    const sort = (...pinIds: string[]) => sortPins(registry, kevin, pinIds, 6);
    const proof = (...pinIds: string[]) => findProof(registry, kevin, pinIds, 6);
    const [note, boat, extra] = ['d01-f01', 'd02-m02-p01', 'd01-b01'];

    expect(sort(note, 'd03-e04', 'd03-e06', extra)).toEqual({ support: [note, 'd03-e04', 'd03-e06'], leads: [], corroboration: [], background: [], rest: [extra] });
    // Row 03 is from another day, so it adds nothing to the two sessions.
    expect(sort('d03-e03', 'd03-e04', 'd03-e06').rest).toEqual(['d03-e03']);
    const lead = sort(note, 'd03-e04', 'd03-e05');
    expect(lead).toMatchObject({ support: [note], leads: [{ pinIds: ['d03-e04', 'd03-e05'] }], rest: [] });
    expect(lead.leads[0].text).toBe(kevin.evidenceGroups.find((g) => g.sourceId === 'doc-03')!.lead);
    // A pair across two sources holds up both lines.
    expect(sort(boat, 'd03-e04').support).toEqual([boat, 'd03-e04']);

    expect(proof(note, 'd03-e04')).toBeUndefined();
    // Both rows, because the note and row 04 alone do not prove it.
    expect(proof(note, 'd03-e04', 'd03-e06')).toEqual([note, 'd03-e04', 'd03-e06']);
    expect(proof(boat, 'd03-e04')).toEqual([boat, 'd03-e04']);
  });

  it('counts a pinned register row as any of its cells when it sorts pins', () => {
    const rows = CASE_POOL.flatMap((caseDef) => {
      const registry = buildPinRegistry(caseDef);
      return decodeCaseSolution(caseDef.encodedSolution).findings.flatMap((sf) =>
        sf.evidenceGroups.flatMap((g) => g.pinIds).flatMap((cell) => {
          const row = registry.get(cell)!;
          return row.pinId === cell ? [] : [{ registry, sf, row }];
        })
      );
    });
    expect(rows.length).toBeGreaterThan(0);
    for (const { registry, sf, row } of rows) {
      expect(sortPins(registry, sf, [row.pinId], 6).support).toEqual([row.pinId]);
    }
  });

  it('rejects an accepted function or a pair of lines that is not set up properly', () => {
    const caseDef = structuredClone(CASE_POOL.find((c) => c.id === 'kevin-thrupling-it-2027')!);
    const errorsAfter = (change: (sf: SolutionFinding, mail: SolutionEvidenceGroup) => void) => {
      const solution = decodeCaseSolution(CASE_POOL.find((c) => c.id === caseDef.id)!.encodedSolution);
      const [sf] = solution.findings;
      change(sf, sf.evidenceGroups.find((g) => g.pairs)!);
      return validateCase({ ...caseDef, encodedSolution: encodeCaseSolution(solution) }).errors.join();
    };
    expect(errorsAfter(() => {})).toBe('');
    expect(errorsAfter((sf) => { sf.acceptedCsf![0].csfFunction = 'XX' as NistCsfFunction; })).toContain('UNKNOWN_ACCEPTED_CSF');
    expect(errorsAfter((sf) => { sf.acceptedCsf![0].csfFunction = sf.csfFunction; })).toContain('REPEATED_ACCEPTED_CSF');
    expect(errorsAfter((sf) => { sf.acceptedCsf![0].reason = ' '; })).toContain('MISSING_CSF_REASON');
    expect(errorsAfter((sf) => { delete sf.csfReason; })).toContain('MISSING_CSF_REASON');
    expect(errorsAfter((_, mail) => { mail.pairs![0][0] = ['d03-e04']; })).toContain('MISMATCHED_EVIDENCE_PAIR');
    expect(errorsAfter((_, mail) => { mail.pairs![0][1] = ['d99']; })).toContain('MISSING_PAIR_PIN');
    expect(errorsAfter((_, mail) => { mail.pairs![0][1] = mail.pairs![0][0]; })).toContain('OVERLAPPING_EVIDENCE_PAIR');
    expect(errorsAfter((_, mail) => { mail.pairs![0][1] = []; })).toContain('EMPTY_EVIDENCE_PAIR');
    expect(errorsAfter((_, mail) => { delete mail.lead; })).toContain('MISSING_LEAD_TEXT');
  });

  it('encodes solution data so raw finding text does not appear in encodedSolution', () => {
    expect(DEMO_CASE.encodedSolution.startsWith('dd1:')).toBe(true);
    expect(DEMO_CASE.encodedSolution).not.toContain('PR.AA-03');
    expect(DEMO_CASE.encodedSolution).not.toContain('RC.RP-03');
    expect(DEMO_CASE.encodedSolution).not.toContain('jump-legacy-01');
  });

  it('passes structural and 5-day time-budget validation on the demo case', () => {
    const result = validateCase(DEMO_CASE);
    expect(result.errors).toEqual([]);
    expect(result.valid).toBe(true);
    expect(result.totalSlots).toBe(10);
    expect(result.totalOptionalActionCost).toBeGreaterThan(result.totalSlots);
    expect(result.spareSlotsOnOptimalRoute).toBeGreaterThanOrEqual(2);
    for (const check of result.findingChecks) {
      expect(check.passed, `Finding ${check.findingId} failed`).toBe(true);
    }
  });

  it('scores a careful run clearly higher than both a lazy run and an accuse-everything run', () => {
    const solution = decodeCaseSolution(DEMO_CASE.encodedSolution);

    const carefulEval = evaluateCaseSubmission(
      DEMO_CASE,
      solution,
      [
        {
          id: 'pf-1',
          pinIds: ['d02-r02-a', 'd04-e03'],
          claimPartId: 'c-02',
          evidencePartId: 'e-02',
          impactPartId: 'm-02',
          likelihood: 'medium',
          impact: 'high',
          csfFunction: 'PR',
        },
        {
          id: 'pf-2',
          pinIds: ['d02-r04-c', 'd04-e05'],
          claimPartId: 'c-04',
          evidencePartId: 'e-04',
          impactPartId: 'm-04',
          likelihood: 'medium',
          impact: 'high',
          csfFunction: 'RC',
        },
      ],
      {
        verdict: 'approve_with_conditions',
        conditions: 'Enforce MFA on jumpbox and pass DR restore drill prior to data transfer.',
        rationale: 'Sound core encryption, two remediable operational gaps.',
        submittedAtSlot: 4,
      }
    );

    const lazyEval = evaluateCaseSubmission(DEMO_CASE, solution, [], {
      verdict: 'approve',
      conditions: '',
      rationale: 'Everything looks fine.',
      submittedAtSlot: 0,
    });

    const spamFindings = DEMO_CASE.statementParts.claims.map((c, idx) => ({
      id: `spam-${idx}`,
      pinIds: ['d02-r01-a', 'd04-e04'],
      claimPartId: c.id,
      evidencePartId:
        DEMO_CASE.statementParts.evidence[idx % DEMO_CASE.statementParts.evidence.length].id,
      impactPartId:
        DEMO_CASE.statementParts.impacts[idx % DEMO_CASE.statementParts.impacts.length].id,
      likelihood: 'high' as const,
      impact: 'high' as const,
      csfFunction: 'PR' as const,
    }));

    const accuseAllEval = evaluateCaseSubmission(DEMO_CASE, solution, spamFindings, {
      verdict: 'reject',
      conditions: '',
      rationale: 'Rejecting everything.',
      submittedAtSlot: 8,
    });

    expect(carefulEval.caught.length).toBe(2);
    expect(carefulEval.wronglyAccused.length).toBe(0);
    expect(carefulEval.totalScore).toBeGreaterThan(lazyEval.totalScore + 30);
    expect(carefulEval.totalScore).toBeGreaterThan(accuseAllEval.totalScore + 25);
  });

  it('raises the stakes with confidence, and scores unrated findings from old saves as before', () => {
    const solution = decodeCaseSolution(DEMO_CASE.encodedSolution);
    const sf = solution.findings[0];
    const run = (confidence?: Confidence) =>
      evaluateCaseSubmission(
        DEMO_CASE,
        solution,
        [
          {
            id: 'right',
            pinIds: sf.evidenceGroups.map((g) => g.pinIds[0]),
            claimPartId: sf.claimPartId,
            evidencePartId: sf.evidencePartId,
            impactPartId: sf.impactPartId,
            likelihood: sf.likelihood,
            impact: sf.impact,
            csfFunction: sf.csfFunction,
            confidence,
          },
          {
            id: 'wrong',
            pinIds: [],
            claimPartId: 'none',
            evidencePartId: 'none',
            impactPartId: 'none',
            likelihood: 'low',
            impact: 'low',
            csfFunction: 'GV',
            confidence,
          },
        ],
        { verdict: 'reject', conditions: '', rationale: '', submittedAtSlot: 0 }
      );
    const points = (confidence?: Confidence) => {
      const ev = run(confidence);
      return [ev.caught[0].pointsAwarded, ev.wronglyAccused[0].penaltyPoints];
    };

    expect(points('hunch')).toEqual([14, 10]);
    expect(points('likely')).toEqual([18, 14]);
    expect(points('certain')).toEqual([20, 22]);
    expect(points(undefined)).toEqual([20, 14]);
    expect(tallyConfidence(run('certain')).certain).toEqual({ heldUp: 1, total: 2 });
  });

  it('forgives duplicates and lowers partial credit by confidence, but not on earlier reports', () => {
    const solution = decodeCaseSolution(DEMO_CASE.encodedSolution);
    const [sf] = solution.findings;
    const otherEvidence = DEMO_CASE.statementParts.evidence.find(
      (e) => ![sf.evidencePartId, ...(sf.acceptableAltEvidencePartIds ?? [])].includes(e.id)
    )!.id;
    const finding = (id: string, confidence: Confidence, evidencePartId = sf.evidencePartId) => ({
      id,
      pinIds: sf.evidenceGroups.map((g) => g.pinIds[0]),
      claimPartId: sf.claimPartId,
      evidencePartId,
      impactPartId: sf.impactPartId,
      likelihood: sf.likelihood,
      impact: sf.impact,
      csfFunction: sf.csfFunction,
      confidence,
    });
    const run = (findings: ReturnType<typeof finding>[], scoringVersion?: 2 | 3 | 4 | 5) =>
      evaluateCaseSubmission(DEMO_CASE, solution, findings, {
        verdict: 'reject',
        conditions: '',
        rationale: '',
        submittedAtSlot: 0,
        scoringVersion,
      });

    const twice = [finding('a', 'certain'), finding('b', 'certain')];
    const once = run([twice[0]], 2);
    const repeated = run(twice, 2);
    expect(repeated.totalScore).toBe(once.totalScore);
    expect(repeated.duplicates.map((d) => d.playerFinding.id)).toEqual(['b']);
    expect(repeated.wronglyAccused).toEqual([]);
    expect(tallyConfidence(repeated).certain).toEqual({ heldUp: 1, total: 1 });
    expect(run(twice).wronglyAccused[0].penaltyPoints).toBe(22);

    // A guess at other evidence for the same claim is still an accusation.
    const guess = run([twice[0], { ...finding('b', 'certain', otherEvidence), pinIds: [] }], 2);
    expect(guess.duplicates).toEqual([]);
    expect(guess.wronglyAccused).toHaveLength(1);

    const partial = (confidence: Confidence, version?: 2 | 4 | 5) =>
      run([finding('a', confidence, otherEvidence)], version).misjudged[0].pointsAwarded;
    const full = partial('hunch');
    expect(partial('certain')).toBe(full);
    expect(partial('hunch', 2)).toBe(full);
    expect(partial('likely', 2)).toBe(full - 4);
    expect(partial('certain', 2)).toBe(0);

    // Version 4 keeps both rules.
    expect(run(twice, 4).duplicates).toHaveLength(1);
    expect(partial('certain', 4)).toBe(0);

    // Version 5 leaves a few points, but being surer still never pays more for a partly right finding.
    expect(partial('certain', 5)).toBe(MIN_PARTIAL_POINTS);
    expect(partial('likely', 5)).toBe(partial('likely', 4));
    expect(partial('hunch', 5)).toBe(full);
    // At even odds of right or partly right, Certain is still not the best answer.
    const stake = (c: Confidence) => CONFIDENCE_STAKES[c].right + partial(c, 5);
    expect(stake('certain')).toBeLessThan(stake('likely'));
  });

  it('names the one source that counted', () => {
    const solution = decodeCaseSolution(DEMO_CASE.encodedSolution);
    const [finding] = perfectFindings(DEMO_CASE);
    const [pinId] = finding.pinIds;
    const { misjudged } = evaluateCaseSubmission(
      DEMO_CASE,
      solution,
      [{ ...finding, pinIds: [pinId] }],
      { verdict: 'reject', conditions: '', rationale: '', submittedAtSlot: 0 }
    );
    const { sourceTitle } = buildPinRegistry(DEMO_CASE).get(pinId)!;
    expect(misjudged[0].issues.join()).toContain(`supports this problem: “${sourceTitle}”.`);
  });

  it('counts any cell of a pinned register row, and starts a report without a verdict', () => {
    const caseDef = structuredClone(DEMO_CASE);
    const solution = decodeCaseSolution(caseDef.encodedSolution);
    const [sf] = solution.findings;
    const cell = (pinId: string, text: string) => ({ pinId, contextLabel: 'x', text });
    caseDef.documents.push({
      kind: 'register', id: 'doc-row', code: 'REG-01', title: 'x', subtitle: 'x',
      categoryLabel: 'x', date: 'x', author: 'x', headerNotePin: cell('row-head', 'x'),
      columns: ['Item', 'Place'],
      rows: [{ rowId: 'r1', cells: [cell('row-a', 'Key'), cell('row-b', 'Drawer')] }],
    });
    sf.evidenceGroups = [
      { sourceId: 'doc-row', pinIds: ['row-b'], explanation: '' },
      sf.evidenceGroups[1],
    ];
    const registry = buildPinRegistry(caseDef);
    expect(registry.get('row-b')).toBe(registry.get('row-a'));
    expect(registry.get('row-a')!.text).toBe('Item: Key | Place: Drawer');

    const caught = (scoringVersion: 2 | 3 | 4) =>
      evaluateCaseSubmission(
        caseDef,
        solution,
        [{ ...sf, id: 'a', pinIds: ['row-a', sf.evidenceGroups[1].pinIds[0]] }],
        { verdict: 'reject', conditions: '', rationale: '', submittedAtSlot: 0, scoringVersion }
      ).caught.length;
    expect(caught(3)).toBe(1);
    expect(caught(4)).toBe(1);
    // A report from before rows were pinned whole keeps its score.
    expect(caught(2)).toBe(0);

    const string = { id: 's', fromPinId: 'row-a', toPinId: sf.evidenceGroups[1].pinIds[0], label: '' };
    const nothing = evaluateCaseSubmission(caseDef, solution, [], {
      verdict: 'reject', conditions: '', rationale: '', submittedAtSlot: 0,
    });
    expect(followStrings(caseDef, solution, nothing, [string]).has(sf.id)).toBe(true);

    const state = createInitialGameState(DEMO_CASE);
    expect(state.draftVerdict).toBeUndefined();
    expect(exportInvestigationMarkdown(DEMO_CASE, state)).toContain('Not chosen yet');
  });

  it('follows a string to what the report did not settle, and to nothing else', () => {
    const solution = decodeCaseSolution(DEMO_CASE.encodedSolution);
    const [problem] = solution.findings;
    const [one, two] = problem.evidenceGroups;
    const alarm = solution.falseAlarms.find((fa) => fa.relatedPinIds.length > 1)!;
    const [a, b] = alarm.relatedPinIds;
    const [good] = perfectFindings(DEMO_CASE);
    const reached = (
      strings: string[][],
      findings: FullFinding[] = [],
      { findings: problems, ...rest } = solution
    ) => {
      const sol = { ...rest, findings: problems };
      const evaluation = evaluateCaseSubmission(DEMO_CASE, sol, findings, {
        verdict: 'reject', conditions: '', rationale: '', submittedAtSlot: 0, scoringVersion: 5,
      });
      const connections = strings.map(([fromPinId, toPinId], i) => ({ id: `s${i}`, fromPinId, toPinId, label: '' }));
      return [...followStrings(DEMO_CASE, sol, evaluation, connections).keys()];
    };
    const gap = [one.pinIds[0], two.pinIds[0]];

    expect(reached([gap])).toEqual([problem.id]);
    expect(reached([[...gap].reverse()])).toEqual([problem.id]);
    // However many strings reach it, it counts once.
    expect(reached([gap, [...gap].reverse()])).toEqual([problem.id]);
    // Two lines of one file are one source.
    const sameFile = problem.evidenceGroups.find((g) => g.pinIds.length > 1)!;
    expect(reached([sameFile.pinIds.slice(0, 2)])).toEqual([]);
    // The report has already been paid for what it caught, but not for what it got partly wrong.
    expect(reached([gap], [good])).toEqual([]);
    expect(reached([gap], [{ ...good, evidencePartId: 'none' }])).toEqual([problem.id]);

    expect(reached([[a, b]])).toEqual([alarm.id]);
    const accusation = { ...good, pinIds: [a], claimPartId: alarm.relatedClaimPartIds[0], evidencePartId: 'none' };
    expect(reached([[a, b]], [accusation])).toEqual([]);
    // The evidence strip makes this one partly right about the real problem, but it still accuses.
    const muddled = { ...accusation, evidencePartId: problem.evidencePartId };
    expect(reached([[a, b]], [muddled])).toEqual([]);
    expect(reached([[a, b]], [{ ...muddled, claimPartId: 'none', pinIds: [a, b] }])).toEqual([]);
    // A clean supplier has only false alarms to reach.
    expect(reached([gap, [a, b]], [], { ...solution, findings: [] })).toEqual([alarm.id]);

    // The same two cards can prove a second problem, or look like a false alarm.
    const twin = { ...problem, id: 'twin', claimPartId: 'x', evidencePartId: 'x' };
    const shared = {
      ...solution,
      findings: [problem, twin],
      falseAlarms: [{ ...alarm, relatedPinIds: gap }],
    };
    expect(reached([gap], [good], shared)).toEqual([]);
    expect(reached([gap], [], shared)).toEqual([problem.id, twin.id]);
  });

  it('tracks unfiled linked real issues and reads every string on the board', () => {
    const solution = decodeCaseSolution(DEMO_CASE.encodedSolution);
    const nothing = evaluateCaseSubmission(DEMO_CASE, solution, [], {
      verdict: 'reject', conditions: '', rationale: '', submittedAtSlot: 0, scoringVersion: 5,
    });
    const [one, two] = solution.findings[0].evidenceGroups;
    const good = { id: 'good', fromPinId: one.pinIds[0], toPinId: two.pinIds[0], label: '' };
    const idle = Array.from({ length: 6 }, (_, i) => ({ id: `s${i}`, fromPinId: 'x', toPinId: 'y', label: '' }));
    const caught = evaluateCaseSubmission(DEMO_CASE, solution, perfectFindings(DEMO_CASE), {
      verdict: 'reject', conditions: '', rationale: '', submittedAtSlot: 0, scoringVersion: 5,
    });
    expect(linkedIssueMissed(DEMO_CASE, nothing, [good])).toBe(true);
    expect(linkedIssueMissed(DEMO_CASE, caught, [good])).toBe(false);
    expect(linkedIssueMissed(DEMO_CASE, caught, [])).toBeUndefined();
    const [a, b] = solution.falseAlarms.find((fa) => fa.relatedPinIds.length > 1)!.relatedPinIds;
    expect(linkedIssueMissed(DEMO_CASE, nothing, [{ ...good, fromPinId: a, toPinId: b }])).toBeUndefined();
    expect(followStrings(DEMO_CASE, solution, nothing, [good, ...idle]).has(solution.findings[0].id)).toBe(true);
    expect(followStrings(DEMO_CASE, solution, nothing, [...idle, good]).has(solution.findings[0].id)).toBe(true);
  });

  it('caps a wrong verdict at 60, but not on reports filed before the cap', () => {
    for (const caseDef of [...CASE_POOL, FRIDAY]) {
      const solution = decodeCaseSolution(caseDef.encodedSolution);
      const { recommended, arguableAlternative } = solution.verdict;
      const wrong = (['approve', 'approve_with_conditions', 'reject'] as const).find(
        (v) => v !== recommended && v !== arguableAlternative
      )!;
      const run = (verdict: VerdictChoice, scoringVersion?: 2 | 3 | 4) =>
        evaluateCaseSubmission(caseDef, solution, perfectFindings(caseDef), {
          verdict, conditions: '', rationale: '', submittedAtSlot: 0, scoringVersion,
        });
      const old = run(wrong, 3);
      expect(old.cappedFrom).toBeUndefined();
      expect(run(wrong).normalizedScore).toBe(old.normalizedScore);
      expect(run(wrong, 2).normalizedScore).toBe(old.normalizedScore);
      const capped = run(wrong, 4);
      expect(capped.normalizedScore).toBe(Math.min(60, old.normalizedScore));
      expect(capped.cappedFrom).toBe(old.normalizedScore > 60 ? old.normalizedScore : undefined);
      expect(run(recommended, 4)).toMatchObject({ normalizedScore: 100, cappedFrom: undefined });
      if (arguableAlternative) {
        expect(run(arguableAlternative, 4).cappedFrom).toBeUndefined();
      }
    }
  });

  it('gives 0 for the verdict, never less, when conditions are the wrong answer', () => {
    const solution = decodeCaseSolution(DEMO_CASE.encodedSolution);
    solution.verdict = { ...solution.verdict, recommended: 'reject', arguableAlternative: undefined };
    const run = (verdict: VerdictChoice, clauseIds?: string[]) =>
      evaluateCaseSubmission(DEMO_CASE, solution, perfectFindings(DEMO_CASE), {
        verdict, conditions: '', clauseIds, rationale: '', submittedAtSlot: 0, scoringVersion: 4,
      }).verdictPoints;
    expect(run('approve_with_conditions', [])).toBe(0);
    expect(run('reject')).toBe(15);
  });

  it('takes 3 points per step off for each rating, and still misjudges two steps', () => {
    const solution = decodeCaseSolution(DEMO_CASE.encodedSolution);
    const [sf] = solution.findings;
    const [perfect] = perfectFindings(DEMO_CASE);
    const run = (
      truth: [RiskLevel, RiskLevel],
      rated: [RiskLevel, RiskLevel],
      scoringVersion: 3 | 4,
      confidence: Confidence = 'certain'
    ) => {
      const ev = evaluateCaseSubmission(
        DEMO_CASE,
        { ...solution, findings: [{ ...sf, likelihood: truth[0], impact: truth[1] }] },
        [{ ...perfect, likelihood: rated[0], impact: rated[1], confidence }],
        { verdict: 'reject', conditions: '', rationale: '', submittedAtSlot: 0, scoringVersion }
      );
      return [ev.caught[0]?.pointsAwarded, ev.misjudged[0]?.pointsAwarded];
    };
    expect(run(['high', 'high'], ['high', 'high'], 4)).toEqual([20, undefined]);
    expect(run(['high', 'high'], ['medium', 'high'], 4)).toEqual([17, undefined]);
    expect(run(['high', 'high'], ['high', 'medium'], 4)).toEqual([17, undefined]);
    expect(run(['high', 'low'], ['medium', 'medium'], 4)).toEqual([14, undefined]);
    expect(run(['high', 'low'], ['medium', 'medium'], 3)).toEqual([19, undefined]);
    // Two steps off is misjudged, and never pays more than one step off.
    expect(run(['high', 'high'], ['low', 'high'], 3, 'hunch')).toEqual([undefined, 11]);
    expect(run(['high', 'high'], ['low', 'high'], 4, 'hunch')).toEqual([undefined, 5]);
    expect(run(['high', 'high'], ['medium', 'medium'], 4, 'hunch')).toEqual([8, undefined]);
    expect(run(['high', 'high'], ['low', 'low'], 4)).toEqual([undefined, 0]);
  });

  it('scores clauses only on conditional approvals that chose from a list', () => {
    const caseDef = CASE_POOL.find((c) => {
      const { verdict } = decodeCaseSolution(c.encodedSolution);
      return verdict.recommended === 'approve_with_conditions' && verdict.arguableAlternative === 'reject';
    })!;
    const solution = decodeCaseSolution(caseDef.encodedSolution);
    const [sf] = solution.findings;
    const strong = solution.clauses!.filter((c) => c.findingId).map((c) => c.clauseId);
    const weak = solution.clauses!.filter((c) => !c.findingId).map((c) => c.clauseId);
    const points = (clauseIds?: string[], verdict: VerdictChoice = 'approve_with_conditions') =>
      evaluateCaseSubmission(
        caseDef,
        solution,
        [
          {
            id: 'pf-1',
            pinIds: sf.evidenceGroups.map((g) => g.pinIds[0]),
            claimPartId: sf.claimPartId,
            evidencePartId: sf.evidencePartId,
            impactPartId: sf.impactPartId,
            likelihood: sf.likelihood,
            impact: sf.impact,
            csfFunction: sf.csfFunction,
          },
        ],
        { verdict, conditions: '', clauseIds, rationale: '', submittedAtSlot: 0 }
      ).verdictPoints;

    expect(points(strong.slice(0, 3))).toBe(15);
    expect(points([strong[0], weak[0], weak[1]])).toBe(11);
    expect(points([strong[0]])).toBe(11);
    expect(points([])).toBe(9);
    // Reports filed before clauses existed, and other verdicts, keep their points.
    expect(points(undefined)).toBe(15);
    expect(points(undefined, 'reject')).toBe(9);
  });

  it('picks the aftermath by verdict and finding, and tells each one once, oldest first', () => {
    const store = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => store.set(key, value),
    });
    const [source, newer] = CASE_POOL.filter(
      (c) => decodeCaseSolution(c.encodedSolution).aftermath
    );
    // The letter alone. Reviews have their own rule for missing clauses, tested with them.
    const letters = decodeCaseSolution(source.encodedSolution);
    const aftermath = { ...letters.aftermath!, review: undefined };
    const older = { ...source, encodedSolution: encodeCaseSolution({ ...letters, aftermath }) };
    const summaries = CASE_POOL.map((c) => summariseCase(c === source ? older : c));
    const base = {
      score: 0,
      caught: 0,
      totalFindings: 0,
      wronglyAccused: 0,
      confidence: {
        hunch: { heldUp: 0, total: 0 },
        likely: { heldUp: 0, total: 0 },
        certain: { heldUp: 0, total: 0 },
      },
    };
    const raised = [{ findingId: aftermath.findingId, confidence: 'hunch' as const }];
    const conditions = { ...base, verdict: 'approve_with_conditions' as const };

    expect(readAftermath(summariseCase(older), base)).toBeNull();
    expect(readAftermath(summariseCase(older), { ...conditions, raised })).toEqual({
      ...aftermath.conditionsRaised,
      raised: true,
      confidence: 'hunch',
    });
    expect(readAftermath(summariseCase(older), { ...conditions, raised: [] })?.subject).toBe(
      aftermath.conditionsMissed.subject
    );
    // With clauses, the ending follows the contract and not the finding.
    const { clauses } = decodeCaseSolution(older.encodedSolution);
    const cover = clauses!.find((c) => c.findingId === aftermath.findingId)!.clauseId;
    expect(readAftermath(summariseCase(older), { ...conditions, raised, clauseIds: [] })).toMatchObject({
      ...aftermath.conditionsMissed,
      raised: true,
      covered: false,
    });
    expect(
      readAftermath(summariseCase(older), { ...conditions, raised: [], clauseIds: [cover] })
    ).toMatchObject({ ...aftermath.conditionsRaised, raised: false, covered: true });
    expect(readAftermath(summariseCase(older), { ...base, verdict: 'reject', raised })?.subject).toBe(
      aftermath.reject.subject
    );

    saveCaseResult(older.id, conditions);
    saveCaseResult(newer.id, conditions);
    expect(claimAftermath(summaries, older.id)).toBe(newer.id);
    expect(claimAftermath(summaries, newer.id)).toBe(older.id);
    expect(claimAftermath(summaries, 'another-case')).toBeUndefined();
    expect(loadCaseResults()[older.id].aftermathTold).toBe(true);
    vi.unstubAllGlobals();
  });

  it('times reactions: early evidence is spent, and a second document can still recover', () => {
    const timed = CASE_POOL.flatMap((caseDef) =>
      caseDef.people.flatMap((person) =>
        person.pinReactions.filter((r) => r.early).map((reaction) => ({ caseDef, person, reaction }))
      )
    );
    expect(new Set(timed.map((t) => t.caseDef.id)).size).toBe(CASE_POOL.length);
    for (const { caseDef, person, reaction } of timed) {
      const registry = buildPinRegistry(caseDef);
      const pins = reaction.triggerPinIds.map((id) => registry.get(id)!);
      const [first] = pins;
      const other = pins.find((p) => p.sourceId !== first.sourceId)!;
      const { questionId } = reaction.early!;
      const reply = (pin: typeof first, asked: string[], used: string[]) =>
        replyToPin(
          person,
          pin,
          { askedQuestionIds: asked, triggeredReactionKeys: used, transcripts: {} },
          pin.cellIds
        );

      // Asked first, including in saves from before timing existed.
      expect(reply(first, [questionId], [])?.response).toBe(reaction.reaction);
      // Reactions already received in an old save stay received.
      // (A row can hold the cue for another reaction too, so the reply is not always empty.)
      const again = reply(first, [], [`${person.id}:${reaction.id}`]);
      expect([reaction.reaction, reaction.early!.reaction]).not.toContain(again?.response);

      const early = reply(first, [], [])!;
      expect(early.response).toBe(reaction.early!.reaction);
      const sameDocument = pins.filter((p) => p.sourceId === first.sourceId);
      for (const pin of sameDocument) {
        expect(reply(pin, [questionId], [early.key])?.response).not.toBe(reaction.reaction);
      }
      const full = reply(other, [questionId], [early.key])!;
      expect(full.response).toBe(reaction.reaction);

      const showings = (used: string[]) => listEarlyShowings(caseDef.people, used);
      expect(showings([full.key])).toEqual([]);
      expect(showings([early.key])).toMatchObject([
        { documentIds: [first.sourceId], recovered: false },
      ]);
      expect(showings([early.key, full.key])).toMatchObject([{ recovered: true }]);
    }
  });

  it('takes a sip of tea for a paper that leads nowhere, and brings a new cup every morning', () => {
    const { schedule } = CASE_POOL.find((c) => !c.isShort)!;
    const showing = (slotIndex: number, responsePinId?: string) => ({
      id: 'x', personId: 'p', speakerPrompt: '', response: '', presentedPinId: 'pin', responsePinId, slotIndex,
    });
    const question = { ...showing(0, 'said'), presentedPinId: undefined };
    const left = (slotsSpent: number, entries: TranscriptEntry[]) =>
      sipsLeft(schedule, { hasTea: true, slotsSpent, transcripts: { p: entries } }, 'p');

    expect(left(0, [])).toBe(TEA_SIPS);
    expect(left(1, [question, showing(0), showing(1, 'said'), showing(1)])).toBe(TEA_SIPS - 2);
    expect(left(0, Array.from({ length: 9 }, () => showing(0)))).toBe(0);
    expect(left(schedule.slotsPerDay, [showing(0), showing(schedule.slotsPerDay)])).toBe(TEA_SIPS - 1);
    // Cases started before the rule go on without it.
    expect(sipsLeft(schedule, { slotsSpent: 0, transcripts: { p: [showing(0)] } }, 'p')).toBeUndefined();
  });

  it('answers for their own work with a line of its own, and never a clue', () => {
    let checked = 0;
    for (const caseDef of [...CASE_POOL, FRIDAY]) {
      const pins = [...buildPinRegistry(caseDef).values()];
      for (const person of caseDef.people) {
        const triggers = new Set(person.pinReactions.flatMap((r) => r.triggerPinIds));
        const own = person.ownWork?.sourceOrPinIds ?? [];
        for (const pin of pins) {
          const cells = pin.cellIds ?? [pin.pinId];
          if (cells.some((id) => triggers.has(id))) continue;
          const isOwn = own.includes(pin.sourceId) || cells.some((id) => own.includes(id));
          const reply = replyToPin(person, pin, { askedQuestionIds: [], triggeredReactionKeys: [], transcripts: {} }, cells)!;
          expect(reply.response).toBe(isOwn ? person.ownWork!.reaction : person.defaultPinReaction);
          expect(reply.responsePinId).toBeUndefined();
          if (isOwn) checked++;
        }
      }
    }
    expect(checked).toBeGreaterThan(0);
  });

  it('gives the same reply for every cell of a register row', () => {
    const fresh = { askedQuestionIds: [], triggeredReactionKeys: [], transcripts: {} };
    const caseDef = CASE_POOL.find((c) => c.id === 'dapplemere-beckon-2028')!;
    const registry = buildPinRegistry(caseDef);
    const show = (reactionId: string, pinId: string) => {
      const person = caseDef.people.find((p) => p.pinReactions.some((r) => r.id === reactionId))!;
      const pin = registry.get(pinId)!;
      const reply = replyToPin(person, { ...pin, pinId }, fresh, pin.cellIds)!;
      return { person, reply, reaction: person.pinReactions.find((r) => r.id === reactionId)! };
    };
    // The date or number cell first, then the cell with the clue in it.
    for (const [reactionId, ...pinIds] of [
      ['i02-r4', 'd13-p20', 'd13-p21', 'd13-p44', 'd13-p45', 'd13-p47', 'd13-p48', 'd13-p50', 'd13-p51', 'd13-p71', 'd13-p72'],
      ['i02-r8', 'd04-p32', 'd04-p34'],
      ['i02-r9', 'd04-p05', 'd04-p07', 'd04-p14', 'd04-p16', 'd04-p23', 'd04-p25', 'd04-p38', 'd04-p40'],
      ['i04-r1', 'd04-p05', 'd04-p07', 'd04-p14', 'd04-p16', 'd04-p23', 'd04-p25', 'd04-p32', 'd04-p34', 'd04-p38', 'd04-p40'],
      ['i02-r1', 'd20-p12', 'd20-p13'],
      ['i01-r5', 'd24-p26', 'd24-p27'],
    ]) {
      for (const pinId of pinIds) {
        const { reply, reaction } = show(reactionId, pinId);
        expect(reply.response, `${reactionId} ${pinId}`).toBe(reaction.reaction);
      }
    }
    // Milena has not been asked yet, so every cell gets her early reply.
    for (const pinId of ['d18-p51', 'd18-p54', 'd18-p57', 'd18-p86', 'd18-p89', 'd18-p92']) {
      const { reply, reaction } = show('i06-r1', pinId);
      expect(reply.response, pinId).toBe(reaction.early!.reaction);
    }
    // Rows about something else.
    for (const [reactionId, pinId] of [['i01-r5', 'd24-p09'], ['i02-r4', 'd13-p18'], ['i04-r1', 'd04-p19']]) {
      const { person, reply } = show(reactionId, pinId);
      expect(reply.response, pinId).toBe(person.defaultPinReaction);
    }
  });

  it('gives both replies, one after the other, for the few rows that hold two clues', () => {
    const doubles = CASE_POOL.flatMap((caseDef) => {
      const rows = new Set([...buildPinRegistry(caseDef).values()]);
      return caseDef.people.flatMap((person) =>
        [...rows].flatMap((pin) => {
          const cells = pin.cellIds ?? [pin.pinId];
          const matches = person.pinReactions.filter((r) => r.triggerPinIds.some((id) => cells.includes(id)));
          return matches.length > 1 ? [{ person, pin, cells, matches }] : [];
        })
      );
    });
    // A new row here needs a look: the first reply must not spoil or hide the second.
    expect(doubles.map((d) => d.pin.pinId).sort()).toEqual(['d02-w07-c1', 'd07-p26']);
    for (const { person, pin, cells, matches } of doubles) {
      const askedQuestionIds = person.questions.map((q) => q.id);
      const first = replyToPin(person, pin, { askedQuestionIds, triggeredReactionKeys: [], transcripts: {} }, cells)!;
      const second = replyToPin(person, pin, { askedQuestionIds, triggeredReactionKeys: [first.key], transcripts: {} }, cells)!;
      expect([first.response, second.response]).toEqual(matches.map((r) => r.reaction));
    }
  });

  it('rejects timed reactions that cannot be recovered or that a finding depends on', () => {
    const caseDef = structuredClone(CASE_POOL.find((c) => c.isShort)!);
    const solution = decodeCaseSolution(caseDef.encodedSolution);
    const [person] = caseDef.people;
    const reaction = person.pinReactions.find((r) =>
      solution.findings[0].evidenceGroups.some((g) => g.pinIds.includes(r.reactionPinId))
    )!;
    // Both rules for what a finding needs must catch it.
    delete solution.findings[0].proof;
    const early = {
      questionId: 'none',
      reaction: 'x',
      reactionPinId: 'p01-r09-pin',
      reactionContextLabel: 'x',
    };
    reaction.triggerPinIds = [reaction.triggerPinIds[0]];
    reaction.early = early;
    const documentGroup = solution.findings[0].evidenceGroups.find(
      (g) => !g.sourceId.startsWith('interview:')
    )!;
    solution.findings[0].evidenceGroups = [
      documentGroup,
      { sourceId: `interview:${person.id}`, pinIds: [reaction.reactionPinId], explanation: '' },
    ];
    caseDef.encodedSolution = encodeCaseSolution(solution);
    const errors = validateCase(caseDef).errors.join();
    expect(errors).toContain('EARLY_REPLY_QUESTION_UNKNOWN');
    expect(errors).toContain('EARLY_REPLY_NEEDS_TWO_DOCUMENTS');
    expect(errors).toContain('UNREACHABLE_FINDING_EVIDENCE');
    expect(errors).not.toContain('EARLY_REPLY_USED_AS_EVIDENCE');

    solution.findings[0].evidenceGroups[1].pinIds = [early.reactionPinId];
    caseDef.encodedSolution = encodeCaseSolution(solution);
    expect(validateCase(caseDef).errors.join()).toContain('EARLY_REPLY_USED_AS_EVIDENCE');

    const errorsWithProof = (pinId: string) => {
      solution.findings[0].evidenceGroups[1].pinIds = [reaction.reactionPinId];
      solution.findings[0].proof = [{ shows: 'x', routes: [[[documentGroup.pinIds[0]], [pinId]]] }];
      caseDef.encodedSolution = encodeCaseSolution(solution);
      return validateCase(caseDef).errors.join();
    };
    expect(errorsWithProof(reaction.reactionPinId)).toContain('UNREACHABLE_FINDING_EVIDENCE');
    expect(errorsWithProof(reaction.reactionPinId)).not.toContain('EARLY_REPLY_USED_AS_EVIDENCE');
    expect(errorsWithProof(early.reactionPinId)).toContain('EARLY_REPLY_USED_AS_EVIDENCE');
  });

  it('delivers a midweek event once, on time, and never in saves from before events', () => {
    const leaving = CASE_POOL.find((c) => c.midweek?.kind === 'departure')!;
    const event = leaving.midweek!;
    if (event.kind !== 'departure') throw new Error('unreachable');
    const fresh = createInitialGameState(leaving);
    const { midweek: _omit, ...oldSave } = fresh;
    expect(_omit).toBe('pending');
    expect(advanceMidweek(leaving, fresh, 5)).toBeUndefined();
    expect(advanceMidweek(leaving, fresh, 6)).toBe('unread');
    expect(advanceMidweek(leaving, fresh, 7, event.personId)).toBe('read');
    expect(advanceMidweek(leaving, { ...fresh, unlockedPersonIds: [event.personId] }, 6)).toBe('read');
    expect(advanceMidweek(leaving, { ...fresh, midweek: 'read' }, 8)).toBeUndefined();
    expect(advanceMidweek(leaving, oldSave, 6)).toBeUndefined();

    const at = (slotsSpent: number, booked: string[] = []) =>
      getDeparture(
        leaving,
        { ...fresh, midweek: 'read', slotsSpent, unlockedPersonIds: booked },
        event.personId
      );
    expect(at(8)).toBe('leaving');
    expect(at(9)).toBe('left');
    expect(at(9, [event.personId])).toBeNull();
    expect(getDeparture(leaving, { ...oldSave, slotsSpent: 12 }, event.personId)).toBeNull();

    const late = CASE_POOL.find((c) => c.midweek?.kind === 'late_file')!;
    const file = late.midweek!;
    if (file.kind !== 'late_file') throw new Error('unreachable');
    const lateFresh = createInitialGameState(late);
    expect(isRequestListed(late, lateFresh, file.requestId)).toBe(false);
    expect(isRequestListed(late, { ...lateFresh, midweek: 'unread' }, file.requestId)).toBe(true);
    expect(isRequestListed(late, { ...lateFresh, midweek: undefined }, file.requestId)).toBe(true);
  });

  it('rejects midweek events that could put a finding out of reach', () => {
    const base = CASE_POOL.find((c) => c.midweek?.kind === 'departure')!;
    const email = base.midweek!.email;
    const check = (patch: Partial<typeof base>) => validateCase({ ...base, ...patch }).errors.join();
    expect(check({})).toBe('');
    expect(check({ midweek: { kind: 'departure', personId: 'nobody', email } })).toContain(
      'MIDWEEK_TARGET_UNKNOWN'
    );
    // One very long interview could carry the player past the event and the departure at once.
    const [first, ...others] = base.people;
    const slow = check({ people: [{ ...first, slotCost: 14 }, ...others] });
    expect(slow).toContain('MIDWEEK_NOTICE_TOO_SHORT');
    expect(slow).toContain('MIDWEEK_ROUTE_DOES_NOT_FIT');
  });

  it('keeps public search optional, worded alike in every case, and one source per page', () => {
    const cases = CASE_POOL.filter((c) => c.documentRequests.some((r) => r.isPublicSearch));
    expect(cases.length).toBeGreaterThan(1);
    const wording = new Map<string, string>();
    for (const c of cases) {
      expect(validateCase(c).errors).toEqual([]);
      for (const r of c.documentRequests.filter((x) => x.isPublicSearch)) {
        // The same search must read the same everywhere, so its label cannot hint at a result.
        expect(wording.get(r.title) ?? r.description).toBe(r.description);
        wording.set(r.title, r.description);
        expect(c.documents.find((d) => d.id === r.documentId)?.kind).toBe('register');
      }
      // With everything else priced out of reach, the validator must refuse to lean on search.
      const searchOnly = {
        ...c,
        documentRequests: c.documentRequests.map((r) =>
          r.isPublicSearch ? r : { ...r, slotCost: 20 }
        ),
        people: c.people.map((p) => ({ ...p, slotCost: 20 })),
      };
      expect(validateCase(searchOnly).errors).toContain('ROUTE_NEEDS_PUBLIC_SEARCH');
    }
  });

  it('exports Markdown with training disclaimer at top and without model answers', () => {
    const state = createInitialGameState(DEMO_CASE);
    state.draftRationale = 'My analyst notes on Kestrel.';
    const md = exportInvestigationMarkdown(DEMO_CASE, state);
    expect(md.startsWith('Fictional company, created for a training game\n')).toBe(true);
    expect(md).toContain('My analyst notes on Kestrel.');
    expect(md).not.toContain('Recommend Approve with Conditions prior to data transfer');
  });

  it('names the source code once in every evidence label and in the export', () => {
    const label = (contextLabel: string) => pinLabel({ sourceCode: 'FORM-01', contextLabel });
    expect(label('FORM-01 [Q2] NOTE')).toBe('[FORM-01] [Q2] NOTE');
    expect(label('FORM-01 · Row 3')).toBe('[FORM-01] Row 3');
    expect(label('Brief · Supplier')).toBe('[FORM-01] Brief · Supplier');
    expect(label('FORM-010 · Other')).toBe('[FORM-01] FORM-010 · Other');
    expect(pinLabel({ sourceCode: 'INT-PERSON-01', contextLabel: 'INT · Ann on Backups' })).toBe(
      '[INT-PERSON-01] Ann on Backups'
    );

    for (const caseDef of [DEMO_CASE, ...CASE_POOL, FRIDAY]) {
      for (const meta of buildPinRegistry(caseDef).values()) {
        expect(pinPlace(meta)).not.toBe('');
        expect(pinLabel(meta).split(meta.sourceCode)).toHaveLength(2);
      }
    }

    const state = createInitialGameState(DEMO_CASE);
    const metas = [...new Set(buildPinRegistry(DEMO_CASE).values())];
    state.pins = metas.map((m) => ({ ...m, x: 0, y: 0, groupId: null, note: '', pinnedAtSlot: 0 }));
    state.findings = perfectFindings(DEMO_CASE).map((f) => ({ ...f, pinIds: metas.map((m) => m.pinId) }));
    const headings = [
      ...exportInvestigationMarkdown(DEMO_CASE, state).matchAll(/^ *- \*\*\[([^\]]+)\][^*]*/gm),
    ];
    // Every pin is under each finding and in the list of pinned evidence.
    expect(headings).toHaveLength(metas.length * (state.findings.length + 1));
    for (const [heading, code] of headings) expect(heading.split(code)).toHaveLength(2);
  });

  it('randomly selects from a multi-case pool while preferring uncompleted and non-repeating cases', () => {
    const c1 = { ...DEMO_CASE, id: 'case-alpha' };
    const c2 = { ...DEMO_CASE, id: 'case-beta' };
    const c3 = { ...DEMO_CASE, id: 'case-gamma' };
    const pool = [c1, c2, c3];

    // Prefers uncompleted cases over already completed ones
    const picked = pickRandomCase(pool, {
      excludeCaseId: 'case-alpha',
      completedIds: ['case-alpha', 'case-beta'],
      rng: () => 0.1,
    });
    expect(picked.id).toBe('case-gamma');

    // When all are completed, avoids repeating the last played case
    const replay = pickRandomCase(pool, {
      excludeCaseId: 'case-gamma',
      completedIds: ['case-alpha', 'case-beta', 'case-gamma'],
      rng: () => 0.9,
    });
    expect(replay.id).toBe('case-beta');
  });

  it('picks only short cases until three are finished, then diversifies by recent length, setting and score', () => {
    const short = CASE_POOL.filter((c) => c.isShort).map((c) => c.id);
    const full = CASE_POOL.filter((c) => !c.isShort).map((c) => c.id);
    const pick = (
      completedIds: string[],
      roll: number,
      extra?: { lastScore?: number; inProgressIds?: string[] }
    ) => pickRandomCase(CASE_POOL, { completedIds, rng: () => roll, ...extra });
    for (const roll of [0, 0.5, 0.99]) {
      expect(pick([], roll).isShort).toBe(true);
      expect(pick(short.slice(0, 2), roll).isShort).toBe(true);
    }
    // After three short starters, Pick one for me switches to a full case.
    expect(pick(short.slice(0, 3), 0).isShort).toBeFalsy();
    // After a difficult report (< 40), it prefers a gentler short case even after three completions.
    expect(pick([...short.slice(0, 2), full[0]], 0.5, { lastScore: 30 }).isShort).toBe(true);
    // Avoids already in-progress cases when untouched folders exist.
    const untouchedPick = pick(short.slice(0, 3), 0, { inProgressIds: [full[0]] });
    expect(untouchedPick.id).not.toBe(full[0]);
  });
});
