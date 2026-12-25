import { describe, expect, it } from 'vitest';
import { splitTerms } from '../../src/components/Glossary';
import { riskLevel, reviewTreatment } from '../../src/engine/treatment';
import type { PlayerFinding } from '../../src/engine/types';
import { listWeakSpots, type Judgement } from '../../src/engine/weakSpots';
import { GLOSSARY } from '../../src/glossary';

const termsIn = (text: string) => splitTerms(text).flatMap((p) => (p.term ? [p.term] : []));

describe('Glossary', () => {
  it('has one meaning for each spelling', () => {
    const spellings = GLOSSARY.flatMap((g) => [g.term, ...(g.also ?? [])]).map((s) => s.toLowerCase());
    expect(spellings.filter((s, i) => spellings.indexOf(s) !== i)).toEqual([]);
    for (const { term, meaning } of GLOSSARY) expect(meaning, term).toMatch(/\.$/);
  });

  it('marks whole words once, keeps the text, and leaves codes and everyday words alone', () => {
    const text = 'Sub-processors need an SBOM. The SBOM covers special category data, not DPIA-04.';
    expect(termsIn(text)).toEqual(['sub-processor', 'SBOM', 'special category']);
    expect(splitTerms(text).map((p) => p.text).join('')).toBe(text);
    expect(termsIn('Dr Drury rooted out a slap and will accept the transfer.')).toEqual([]);
    expect(termsIn('ISO/IEC 27001:2022 and the ISMS')).toEqual(['ISO 27001', 'ISMS']);
  });
});

describe('Treatment plan', () => {
  const finding: PlayerFinding = {
    id: 'f',
    pinIds: [],
    claimPartId: '',
    evidencePartId: '',
    impactPartId: '',
    likelihood: 'high',
    impact: 'high',
    csfFunction: 'PR',
  };

  it('rates risks on a three-by-three matrix', () => {
    expect(riskLevel('low', 'medium')).toBe('low');
    expect(riskLevel('low', 'high')).toBe('medium');
    expect(riskLevel('medium', 'high')).toBe('high');
  });

  it('comments only on plans, and only where the choices clash', () => {
    const review = (patch: Partial<PlayerFinding>) =>
      reviewTreatment({ ...finding, ...patch }, 'approve_with_conditions').join(' ');
    expect(review({})).toBe('');
    expect(review({ treatment: 'mitigate', owner: 'service', due: 'live', residual: 'low' })).toContain(
      'fit together'
    );
    expect(review({ treatment: 'mitigate' })).toContain('an owner, a date, a residual risk');
    expect(
      review({ treatment: 'accept', owner: 'supplier', due: 'review', residual: 'low' })
    ).toMatch(/senior signature.*changes nothing.*inside the client/);
  });
});

describe('Weak spots', () => {
  const found = (impact: number, csf: Judgement['csf'] = 'GV'): Judgement => ({
    csf: 'GV',
    rated: { likelihood: 0, impact, csf },
  });

  it('names a slip only when it repeats', () => {
    expect(listWeakSpots([])).toEqual([]);
    expect(listWeakSpots([found(-1), found(0), { csf: 'DE' }])).toEqual([]);
    const spots = listWeakSpots([found(-1), found(-2), found(0), { csf: 'DE' }, { csf: 'DE' }]);
    expect(spots[0]).toBe('You missed 2 of 2 Detect problems.');
    expect(spots[1]).toContain('You rated impact too low in 2 of 3 findings.');
    expect(listWeakSpots([found(0, 'PR'), found(0, 'PR')])[0]).toBe(
      'You filed 2 of 2 Govern findings under another NIST CSF function. Govern: law, contracts, suppliers, who is in charge.'
    );
  });
});
