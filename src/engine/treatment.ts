import type { PlayerFinding, RiskLevel, VerdictChoice } from './types';

export const TREATMENTS = {
  mitigate: 'Mitigate: fix it or make it smaller',
  transfer: 'Transfer: insurance or contract',
  avoid: 'Avoid: do not do the risky thing',
  accept: 'Accept: live with it and sign for it',
} as const;

export const RISK_OWNERS = {
  service: 'Head of the service that uses it',
  security: 'Head of information security',
  privacy: 'Data protection officer',
  committee: 'Risk committee',
  supplier: 'The supplier',
} as const;

export const DUE_DATES = {
  signing: 'Before the contract is signed',
  live: 'Before the service goes live',
  quarter: 'Within three months',
  review: 'At the yearly review',
} as const;

const LEVEL_POINTS: Record<RiskLevel, number> = { low: 0, medium: 1, high: 2 };

/** One level for a likelihood and an impact, as on a three-by-three risk matrix. */
export function riskLevel(likelihood: RiskLevel, impact: RiskLevel): RiskLevel {
  const points = LEVEL_POINTS[likelihood] + LEVEL_POINTS[impact];
  return points >= 3 ? 'high' : points === 2 ? 'medium' : 'low';
}

/** Comments on a player's treatment plan. It looks only at whether the choices fit together. */
export function reviewTreatment(finding: PlayerFinding, verdict: VerdictChoice): string[] {
  const { treatment, owner, due, residual } = finding;
  if (!treatment && !owner && !due && !residual) return [];
  const notes: string[] = [];
  const level = riskLevel(finding.likelihood, finding.impact);
  const left = residual && LEVEL_POINTS[residual] - LEVEL_POINTS[level];

  const gaps = [
    !treatment && 'a treatment',
    !owner && 'an owner',
    !due && 'a date',
    !residual && 'a residual risk',
  ].filter(Boolean);
  if (gaps.length > 0) notes.push(`The plan still needs ${gaps.join(', ')}.`);

  if (treatment === 'accept' && level === 'high' && owner !== 'committee') {
    notes.push('You rated this risk high and accepted it. That normally needs a senior signature, such as the risk committee’s.');
  }
  if (treatment === 'accept' && left !== undefined && left < 0) {
    notes.push('Accepting a risk changes nothing, so the residual risk should be the same as before.');
  }
  if (treatment === 'avoid' && verdict !== 'reject') {
    notes.push('Avoiding means that you do not do the risky thing, but your verdict lets the service go ahead. Say which part is left out.');
  }
  if (treatment === 'transfer') {
    notes.push('Insurance or a contract can share the cost. Your organisation still answers for the risk.');
  }
  if (treatment === 'mitigate' && left === 0) {
    notes.push('You plan to reduce this risk, but the residual risk is no lower. Either the fix is too weak or the rating needs another look.');
  }
  if (left !== undefined && left > 0) {
    notes.push('The residual risk is higher than the risk you started with. A treatment should not make things worse.');
  }
  if (owner === 'supplier') {
    notes.push('The supplier can do the work, but the risk is the customer’s. The owner should be somebody inside the client.');
  }
  if (owner === 'privacy') {
    notes.push('A data protection officer advises and checks. The owner should be somebody who runs the service and can change it.');
  }
  if (due === 'review' && level === 'high' && treatment !== 'accept') {
    notes.push('A year is a long time to leave a high risk open.');
  }
  return notes.length > 0 ? notes : ['The treatment, owner, date and residual risk fit together.'];
}
