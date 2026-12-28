import { decodeCaseSolution, encodeCaseSolution } from './codec';
import type { CaseDefinition, EvidenceQuestion } from './types';

/** All that the game knows about a case before it is opened. The build copies these for every case. */
const SUMMARY_FIELDS = [
  'id',
  'isShort',
  'title',
  'clientOrganisation',
  'clientSector',
  'supplierName',
  'proposedService',
  'briefLeadText',
  'managerName',
] as const satisfies readonly (keyof CaseDefinition)[];

export type CaseSummary = Pick<CaseDefinition, (typeof SUMMARY_FIELDS)[number]> & {
  /** The part of the solution that emails about finished cases need. */
  encodedAftermath?: string;
};

export function summariseCase(caseDef: CaseDefinition): CaseSummary {
  const { aftermath, clauses, enquiry } = decodeCaseSolution(caseDef.encodedSolution);
  if (aftermath?.review) aftermath.review.conditions = caseDef.clauses;
  const question = enquiry?.approve_with_conditions.question;
  if (question) question.conditions = caseDef.clauses;
  return {
    ...(Object.fromEntries(SUMMARY_FIELDS.map((field) => [field, caseDef[field]])) as unknown as CaseSummary),
    encodedAftermath: enquiry ? encodeCaseSolution({ enquiry }) : aftermath &&
      encodeCaseSolution({
        aftermath,
        clauses: clauses?.filter((c) => c.findingId === aftermath.findingId),
      }),
  };
}

/** Empties a review but keeps the client's actions, which the inbox shows. The case file has the rest. */
const blankReview = { claim: '', evidence: {}, replies: {}, conditions: undefined } as unknown as
  Pick<EvidenceQuestion, 'claim' | 'evidence' | 'replies' | 'conditions'>;

/** The summary for the main script. An empty request means that a review waits in the case file. */
export function withoutReviewText(summary: CaseSummary): CaseSummary {
  if (!summary.encodedAftermath) return summary;
  const solution = decodeCaseSolution(summary.encodedAftermath);
  const review = solution.aftermath?.review;
  if (review) {
    Object.assign(review, blankReview);
    for (const route of Object.keys(review.requests) as (keyof typeof review.requests)[]) review.requests[route] = '';
  }
  for (const { question } of Object.values(solution.enquiry ?? {})) {
    if (question) Object.assign(question, blankReview, { request: '' });
  }
  return { ...summary, encodedAftermath: encodeCaseSolution(solution) };
}
