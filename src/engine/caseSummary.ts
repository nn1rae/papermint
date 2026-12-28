import { decodeCaseSolution, encodeCaseSolution } from './codec';
import type { CaseDefinition } from './types';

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
