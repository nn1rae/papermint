import { describe, expect, it } from 'vitest';
import { PLAYABLE_CASES } from '../../src/activeCase';
import { DESK_TOOLS, readCareer, readCareerStep } from '../../src/engine/career';
import {
  caseNumber,
  folderColour,
  pickNextCase,
  pickRandomCase,
  publicSettingGroup,
  type CaseResult,
} from '../../src/engine/caseSelector';
import type { CaseSummary } from '../../src/engine/caseSummary';
import { listDates, searchFiles } from '../../src/engine/deskTools';
import { explainMistake, INTAKE_RULES, intakeForm, makeFile, rulesAfter } from '../../src/engine/intake';
import type { EvidenceDocument } from '../../src/engine/types';

const none = { heldUp: 0, total: 0 };
const result: CaseResult = {
  score: 50,
  caught: 0,
  totalFindings: 1,
  wronglyAccused: 0,
  confidence: { hunch: none, likely: none, certain: none },
};
const finished = (count: number) =>
  Object.fromEntries(PLAYABLE_CASES.slice(0, count).map((c) => [c.id, result]));

describe('Next case and desk tools', () => {
  it('diversifies Next case by public length, setting, colour and drawer spread, and stays deterministic', () => {
    const short = PLAYABLE_CASES.filter((c) => c.isShort);
    const full = PLAYABLE_CASES.filter((c) => !c.isShort);
    const ids = (list: readonly CaseSummary[]) => list.map((c) => c.id);

    // Deterministic on repeated calls (never rerolls on refresh).
    const firstNext = pickNextCase(PLAYABLE_CASES, short[0], [short[0].id], 85);
    expect(firstNext).not.toBeNull();
    expect(pickNextCase(PLAYABLE_CASES, short[0], [short[0].id], 85)).toBe(firstNext);
    // Stays on short cases during the starter ramp, avoids adjacent drawer march and same setting/colour.
    expect(firstNext?.isShort).toBe(true);
    expect(firstNext?.id).not.toBe(short[1].id);
    expect(publicSettingGroup(firstNext!)).not.toBe(publicSettingGroup(short[0]));
    expect(folderColour(PLAYABLE_CASES, firstNext!)).not.toBe(folderColour(PLAYABLE_CASES, short[0]));

    // Walks every case in the pool exactly once, alternating length once settled.
    const completed: string[] = [];
    const visited: CaseSummary[] = [];
    let cur: CaseSummary | null = short[0];
    while (cur) {
      completed.push(cur.id);
      visited.push(cur);
      cur = pickNextCase(PLAYABLE_CASES, cur, completed, 85);
    }
    expect(visited).toHaveLength(PLAYABLE_CASES.length);
    expect(new Set(visited.map((c) => c.id)).size).toBe(PLAYABLE_CASES.length);
    // First three are short starters; the fourth introduces a full case.
    expect(visited.slice(0, 3).every((c) => c.isShort)).toBe(true);
    expect(visited[3].isShort).toBeFalsy();
    // Then no full case follows another while a short one is left.
    const lastShort = visited.map((c) => Boolean(c.isShort)).lastIndexOf(true);
    for (let i = 1; i < lastShort; i++) expect(visited[i].isShort || visited[i - 1].isShort).toBe(true);
    // Never repeats the same public setting back-to-back while distinct settings remain early on.
    for (let i = 1; i < 12; i++) {
      expect(publicSettingGroup(visited[i])).not.toBe(publicSettingGroup(visited[i - 1]));
    }

    // Falls back to the other drawer when one drawer is exhausted, and returns null when all are done.
    expect(pickNextCase(PLAYABLE_CASES, short[3], ids(short))?.isShort).toBeFalsy();
    expect(pickNextCase(PLAYABLE_CASES, full[0], ids(PLAYABLE_CASES))).toBeNull();
  });

  it('offers a short case after a full one, however it went, and never reads encoded data', () => {
    const short = PLAYABLE_CASES.filter((c) => c.isShort);
    const full = PLAYABLE_CASES.filter((c) => !c.isShort);
    const gentle = pickNextCase(PLAYABLE_CASES, full[0], [full[0].id], 39);
    const steady = pickNextCase(PLAYABLE_CASES, full[0], [full[0].id], 40);
    const noShortLeft = pickNextCase(PLAYABLE_CASES, full[0], [full[0].id, ...short.map((c) => c.id)], 0);
    expect(gentle?.isShort).toBe(true);
    expect(steady?.isShort).toBe(true);
    expect(steady?.id).not.toBe(full[0].id);
    expect(noShortLeft?.isShort).toBeFalsy();
    expect(noShortLeft?.id).not.toBe(full[0].id);

    // Stripping all encoded aftermath data yields identical picks (no hidden verdicts consulted).
    const stripped = PLAYABLE_CASES.map(({ encodedAftermath: _hidden, ...pub }) => pub);
    expect(pickNextCase(stripped, stripped[0], [stripped[0].id], 80)?.id).toBe(
      pickNextCase(PLAYABLE_CASES, PLAYABLE_CASES[0], [PLAYABLE_CASES[0].id], 80)?.id
    );
    expect(pickRandomCase(stripped, { completedIds: [stripped[0].id], rng: () => 0.42 }).id).toBe(
      pickRandomCase(PLAYABLE_CASES, { completedIds: [PLAYABLE_CASES[0].id], rng: () => 0.42 }).id
    );
  });

  it('handles small pools, one remaining case and completed drawers cleanly for both selectors', () => {
    const [a, b, c] = [
      { ...PLAYABLE_CASES[0], id: 'p-1', isShort: true, clientSector: 'Museum' },
      { ...PLAYABLE_CASES[0], id: 'p-2', isShort: false, clientSector: 'Railways' },
      { ...PLAYABLE_CASES[0], id: 'p-3', isShort: true, clientSector: 'Cheese making' },
    ];
    expect(pickNextCase([], a, [])).toBeNull();
    expect(pickNextCase([a], a, [])).toBeNull();
    expect(pickNextCase([a], a, [a.id])).toBeNull();
    expect(pickNextCase([a, b], a, [a.id])).toBe(b);
    expect(pickNextCase([a, b], a, [a.id, b.id])).toBeNull();
    expect(pickRandomCase([a], { completedIds: [a.id], excludeCaseId: a.id })).toBe(a);
    expect(pickRandomCase([a, b], { completedIds: [a.id] })).toBe(b);
    expect(pickRandomCase([a, b], { completedIds: [a.id, b.id] })).toBe(a);

    // One remaining case in the full pool is always returned regardless of score or length.
    const last = PLAYABLE_CASES.at(-1)!;
    const allButLast = PLAYABLE_CASES.slice(0, -1).map((x) => x.id);
    expect(pickNextCase(PLAYABLE_CASES, PLAYABLE_CASES[0], allButLast, 0)).toBe(last);
    expect(pickNextCase(PLAYABLE_CASES, PLAYABLE_CASES[0], allButLast, 100)).toBe(last);
    expect(pickRandomCase(PLAYABLE_CASES, { completedIds: allButLast, rng: () => 0.5 })).toBe(last);

    // Completed full pool: Next case returns null; Pick one for me avoids repeating the last played case.
    const allIds = PLAYABLE_CASES.map((x) => x.id);
    expect(pickNextCase(PLAYABLE_CASES, last, allIds, 100)).toBeNull();
    for (const roll of [0, 0.3, 0.7, 0.99]) {
      const picked = pickRandomCase(PLAYABLE_CASES, { completedIds: allIds, rng: () => roll });
      expect(picked.id).not.toBe(last.id);
    }

    // Small 3-case pool diversifies away from recent length streak and setting.
    expect(
      pickRandomCase([a, b, c], {
        completedIds: [a.id, c.id],
        lastScore: 80,
        rng: () => 0.5,
      })
    ).toBe(b);
    expect(caseNumber([a, b, c], c)).toBe(1);
  });

  it('gives every tool once, with the promotion that brings it', () => {
    expect(readCareer(PLAYABLE_CASES, finished(1)).tools).toEqual([]);
    expect(readCareer(PLAYABLE_CASES, finished(PLAYABLE_CASES.length)).tools).toEqual(Object.keys(DESK_TOOLS));
    const gained = PLAYABLE_CASES.map(
      (c) => readCareerStep(PLAYABLE_CASES, finished(PLAYABLE_CASES.length), c.id)!.newTool
    );
    expect(gained.filter(Boolean)).toEqual(Object.keys(DESK_TOOLS));
    expect(gained[1]).toBe('search');
  });

  const notes = (date: string, texts: string[]): EvidenceDocument => ({
    kind: 'notes', id: 'n', code: 'N-1', title: 'Notes', subtitle: '', categoryLabel: '', date,
    author: '', meetingLocation: '',
    attendeesPin: { pinId: 'a', contextLabel: 'Attendees', text: 'Nobody' },
    agendaItems: [], actionItems: texts.map((text, i) => ({ pinId: `t${i}`, contextLabel: 'Action', text })),
  });

  it('finds lines that have every word', () => {
    const docs = [notes('1 May 2027', ['The backup failed on Sunday', 'The backup worked'])];
    expect(searchFiles(docs, 'BACKUP sunday').map((l) => l.pinId)).toEqual(['t0']);
    expect(searchFiles(docs, 'b')).toEqual([]);
  });

  it('puts dates in order, and takes a missing year from the file', () => {
    const docs = [
      notes('12 Jan 2027', [
        'Drill on 14 December, repeated 3 February 2027',
        'Exported 2026-11-08 23:59, then again 2026-11-08',
        '5 Marketing staff, 31 February 2027, version 2026-13-40',
      ]),
    ];
    expect(listDates(docs).map(({ day, yearAssumed, line }) => [day, yearAssumed, line.pinId])).toEqual([
      ['2026-11-08', false, 't1'],
      ['2026-12-14', true, 't0'],
      ['2027-02-03', false, 't0'],
    ]);
  });
});

describe('Intake tray', () => {
  const DAY = 86_400_000;
  const today = new Date(Date.UTC(2027, 5, 15));
  const daysAgo = (value: string) =>
    (today.getTime() - Date.parse(`${value.replace('Valid until ', '')} UTC`)) / DAY;
  const numbers = (value: string) => (value.match(/\d+/g) ?? []).map(Number);
  const hours = (value: string) =>
    numbers(value)[0] * (value.includes('week') ? 168 : value.includes('day') ? 24 : 1);

  /** Judges a line from what the player can read, apart from the code that wrote it. */
  const breaks: Record<string, (value: string, supplier: string) => boolean> = {
    certificate: (v) => daysAgo(v) > 0,
    holder: (v, supplier) => v !== supplier,
    pentest: (v) => daysAgo(v) >= 365,
    location: (v) => !/(UK|Ireland|Netherlands|France|Liechtenstein|Norway)$/.test(v),
    mfa: (v) => numbers(v)[0] !== numbers(v)[1],
    breach: (v) => hours(v) > 72,
    restore: (v) => daysAgo(v) > 183,
    subcontractors: (v) => numbers(v)[0] !== numbers(v)[1],
    signed: (v) => daysAgo(v) < 0,
  };

  it('writes forms where only the marked line breaks a rule, at every difficulty', () => {
    const broken = new Set<string>();
    for (let i = 0; i < 20_000; i++) {
      const done = i % 60;
      const file = makeFile(done, today);
      const bad = file.lines.filter((l) => breaks[l.ruleId](l.value, file.supplier));
      const garbled = file.lines.some((l) => /NaN|Invalid|-\d|\b0 named/.test(l.value));
      if (
        garbled ||
        file.lines.length !== rulesAfter(done).length ||
        bad.length !== (file.brokenRuleId ? 1 : 0) ||
        (bad[0]?.ruleId ?? null) !== file.brokenRuleId
      ) {
        throw new Error(JSON.stringify(file));
      }
      if (file.brokenRuleId) broken.add(file.brokenRuleId);
    }
    expect(broken.size).toBe(INTAKE_RULES.length);
    // 20,000 forms take longer than the usual five seconds on a slow machine.
  }, 30_000);

  it('sees all twelve suppliers before one returns, still in the same business', () => {
    for (const seed of [0, 7, 42, 0xffffffff]) {
      const files = Array.from({ length: 24 }, (_, done) => intakeForm(seed, done).file);
      const who = files.map((f) => `${f.supplier}: ${f.service}`);
      expect(new Set(files.slice(0, 12).map((f) => f.supplier)).size).toBe(12);
      expect(new Set(files.slice(0, 12).map((f) => f.service)).size).toBe(12);
      expect(who.slice(12)).toEqual(who.slice(0, 12));
    }
    expect(intakeForm(7, 0).file.supplier).not.toBe(intakeForm(42, 0).file.supplier);
  });

  it('keeps the answers of shifts saved before suppliers took turns', () => {
    const answers = Array.from({ length: 14 }, (_, done) => intakeForm(7, done).file.brokenRuleId);
    expect(answers).toEqual([
      null, null, null, 'holder', 'holder', 'certificate', 'holder', 'holder', 'location', 'pentest',
      null, 'holder', 'pentest', 'holder',
    ]);
  });

  it('adds one rule every four files until all are in force', () => {
    expect(rulesAfter(0)).toHaveLength(2);
    expect(rulesAfter(3)).toHaveLength(2);
    expect(rulesAfter(4)).toHaveLength(3);
    expect(rulesAfter(1_000)).toHaveLength(INTAKE_RULES.length);
  });

  it('accepts only the bad line, or a pass when there is none', () => {
    const clean = { supplier: 'A Ltd', service: '', lines: [], brokenRuleId: null };
    const bad = { ...clean, brokenRuleId: 'mfa' };
    expect(explainMistake(clean, null)).toBeNull();
    expect(explainMistake(bad, 'mfa')).toBeNull();
    expect(explainMistake(clean, 'mfa')).toContain('should have passed');
    expect(explainMistake(bad, null)).toContain('two-step login');
    expect(explainMistake(bad, 'holder')).toContain('That line is fine.');
  });

  it('says whose rule it is where ours is easily taken for the law', () => {
    const passed = (brokenRuleId: string) =>
      explainMistake({ supplier: 'A Ltd', service: '', lines: [], brokenRuleId }, null);
    expect(passed('breach')).toContain('Report a breach without undue delay: to the client within 72 hours.');
    expect(passed('breach')).toContain('That number is ours.');
    expect(passed('location')).toContain('such as Switzerland');
    expect(passed('certificate')).toMatch(/The certificate must still be valid today\.$/);
  });
});
