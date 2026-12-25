import { describe, expect, it } from 'vitest';
import { PLAYABLE_CASES } from '../../src/activeCase';
import { DESK_TOOLS, readCareer, readCareerStep } from '../../src/engine/career';
import { pickNextCase, type CaseResult } from '../../src/engine/caseSelector';
import { listDates, searchFiles } from '../../src/engine/deskTools';
import { explainMistake, INTAKE_RULES, makeFile, rulesAfter } from '../../src/engine/intake';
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
  it('offers the next unfinished case of the same length, then any other, then nothing', () => {
    const short = PLAYABLE_CASES.filter((c) => c.isShort);
    const full = PLAYABLE_CASES.filter((c) => !c.isShort);
    const ids = (list: typeof short) => list.map((c) => c.id);
    expect(pickNextCase(PLAYABLE_CASES, short[0], [short[0].id, short[1].id])).toBe(short[2]);
    expect(pickNextCase(PLAYABLE_CASES, short.at(-1)!, [short.at(-1)!.id])).toBe(short[0]);
    expect(pickNextCase(PLAYABLE_CASES, short[3], ids(short))?.isShort).toBeFalsy();
    expect(pickNextCase(PLAYABLE_CASES, full[0], ids([...PLAYABLE_CASES]))).toBeNull();
  });

  it('offers a short case after a full one that went badly', () => {
    const short = PLAYABLE_CASES.filter((c) => c.isShort);
    const full = PLAYABLE_CASES.filter((c) => !c.isShort);
    expect(pickNextCase(PLAYABLE_CASES, full[0], [full[0].id], 39)).toBe(short[0]);
    expect(pickNextCase(PLAYABLE_CASES, full[0], [full[0].id], 40)).toBe(full[1]);
    expect(pickNextCase(PLAYABLE_CASES, full[0], [full[0].id, ...short.map((c) => c.id)], 0)).toBe(full[1]);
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
});
