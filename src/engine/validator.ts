import { CSF_FUNCTION_NAMES, CSF_GUIDE } from './frameworks';
import { decodeCaseSolution } from './codec';
import { CONTROL_SOURCES, countSources, MAX_CLAUSES, withAddedRoutes } from './evaluator';
import { getDepartureSlot, getMidweekSlot } from './midweek';
import { buildPinRegistry, extractDocumentPins } from './pinRegistry';
import { REVIEW_CITATIONS, REVIEW_DECISIONS, type AftermathEnding, type CaseDefinition, type CaseSolution, type ClientEnquiry, type EvidenceQuestion, type FollowUpLetters, type RemediationReview, type RiskLevel } from './types';

export interface FindingValidationSummary {
  findingId: string;
  passed: boolean;
  errorCodes: string[];
}

export interface CaseValidationResult {
  valid: boolean;
  totalSlots: number;
  totalOptionalActionCost: number;
  minOptimalSlotCost: number;
  spareSlotsOnOptimalRoute: number;
  findingChecks: FindingValidationSummary[];
  errors: string[];
}

const filled = (value: unknown) => typeof value === 'string' && value.trim().length > 0;

function validRecords(review: Pick<RemediationReview, 'evidence' | 'replies'>): boolean {
  if (Object.keys(review.evidence ?? {}).length !== REVIEW_CITATIONS.length) return false;
  return REVIEW_DECISIONS.every(id => filled(review.replies?.[id])) &&
    REVIEW_CITATIONS.every(id => {
      const record = review.evidence[id];
      return filled(record?.source) && filled(record?.text) && filled(record?.feedback);
    });
}

function validActions(actions?: EvidenceQuestion['actions']): boolean {
  return REVIEW_DECISIONS.every(id => filled(actions?.[id])) && actions!.close.trim() !== actions!.more.trim();
}

function validEnding(ending?: AftermathEnding): boolean {
  return !!ending && filled(ending.subject) &&
    Array.isArray(ending.body) && ending.body.length > 0 && ending.body.every(filled);
}

function validLater(later?: FollowUpLetters): boolean {
  if (later === undefined) return true;
  if (!REVIEW_DECISIONS.every(id => validEnding(later[id]))) return false;
  return later.close.subject.trim() !== later.more.subject.trim() ||
    later.close.body.join('\n').trim() !== later.more.body.join('\n').trim();
}

const RATING_STEP: Record<RiskLevel, number> = { low: 0, medium: 1, high: 2 };

/**
 * The lines that a verdict can stand on, and the second ratings. `isSure` is false for a line that a player can lose
 * for good, such as an answer that depends on the day. One may count, but the debrief names the first of all as an
 * example, so that one has to be in reach.
 */
function lineErrors(
  caseDef: CaseDefinition,
  { verdict, findings }: CaseSolution,
  pinRegistry: ReadonlyMap<string, unknown>,
  isSure: (pinId: string) => boolean
): string[] {
  const errors: string[] = [];
  const { recommended, arguableAlternative, alsoArguable, lines } = verdict;
  if (Boolean(caseDef.asksForLine) !== Boolean(lines)) errors.push('DECIDING_LINE_FLAG_MISMATCH');
  if (alsoArguable && (!lines || [recommended, arguableAlternative, 'approve_with_conditions'].includes(alsoArguable))) {
    errors.push('ALSO_ARGUABLE_INVALID');
  }
  for (const choice of ['approve', 'approve_with_conditions', 'reject'] as const) {
    const own = lines?.[choice];
    // Conditions are tested by their clauses, and a verdict that cannot be defended has no line to find.
    const needsLines =
      choice !== 'approve_with_conditions' && [recommended, arguableAlternative, alsoArguable].includes(choice);
    if (lines && needsLines !== Boolean(own?.length)) errors.push(`DECIDING_LINES_${choice}:WRONG_VERDICT`);
    for (const { pinIds, why } of own ?? []) {
      if (!filled(why)) errors.push(`DECIDING_LINES_${choice}:NO_REASON`);
      if (pinIds.length === 0 || !pinIds.every((id) => pinRegistry.has(id))) errors.push(`DECIDING_LINES_${choice}:MISSING_PIN`);
    }
    if (own?.length && !isSure(own[0].pinIds[0])) errors.push(`DECIDING_LINES_${choice}:PIN_OUT_OF_REACH`);
  }
  const impacts = new Set(caseDef.statementParts.impacts.map((part) => part.id));
  for (const { id, likelihood, impact, alsoStands } of findings) {
    if (!alsoStands) continue;
    const { pinIds = [], impactPartIds = [], why } = alsoStands;
    const steps = [
      Math.abs(RATING_STEP[alsoStands.likelihood ?? likelihood] - RATING_STEP[likelihood]),
      Math.abs(RATING_STEP[alsoStands.impact ?? impact] - RATING_STEP[impact]),
    ];
    if (steps[0] + steps[1] !== 1 || !filled(why)) errors.push(`FINDING_${id}:SECOND_RATING_INVALID`);
    const isKnown = pinIds.every((p) => pinRegistry.has(p)) && impactPartIds.every((p) => impacts.has(p));
    if (!isKnown || (!pinIds.some(isSure) && impactPartIds.length === 0)) {
      errors.push(`FINDING_${id}:SECOND_RATING_UNPROVABLE`);
    }
  }
  return errors;
}

function validReview(review: RemediationReview): boolean {
  const { noTerms, requests, claim, actions, later } = review;
  return validRecords(review) && filled(claim) && validEnding(noTerms) &&
    (['approve', 'conditionsRaised', 'conditionsMissed', 'noTerms'] as const).every(id => filled(requests?.[id])) &&
    // A question after rejection cannot be about a supplier’s fix, so it needs the client’s own actions.
    (requests.reject === undefined || (filled(requests.reject) && actions !== undefined)) &&
    (actions === undefined || validActions(actions)) &&
    validLater(later);
}

function validEnquiry(enquiry: ClientEnquiry): boolean {
  let hasQuestion = false;
  for (const verdict of ['approve', 'approve_with_conditions', 'reject'] as const) {
    const letter = enquiry?.[verdict];
    if (!validEnding(letter)) return false;
    const q = letter.question;
    if (q === undefined) continue;
    if (!filled(q?.request) || !filled(q?.claim)) return false;
    if (!validRecords(q) || !validActions(q.actions) || !validLater(q.later)) return false;
    hasQuestion = true;
  }
  return hasQuestion;
}

const SUSPICIOUS_ID_TOKEN =
  /(clue|spoiler|herring|fake|fraud|lie|lying|culprit|vuln|secret|guilty|bad|wrong|correct|truth|finding|flaw|breach)/i;

/**
 * Validates structural integrity, DOM-ID neutrality, evidence independence,
 * and 5-day time budget reachability without leaking case content in output.
 */
export function validateCase(caseDef: CaseDefinition): CaseValidationResult {
  const errors: string[] = [];
  const totalSlots = caseDef.schedule.days.length * caseDef.schedule.slotsPerDay;

  const expectedDays = caseDef.isShort ? 1 : 5;
  if (caseDef.schedule.days.length !== expectedDays) {
    errors.push(`SCHEDULE_DAYS_INVALID: expected ${expectedDays} days, got ${caseDef.schedule.days.length}`);
  }

  let solution: CaseSolution;
  try {
    solution = decodeCaseSolution(caseDef.encodedSolution);
  } catch {
    return {
      valid: false,
      totalSlots,
      totalOptionalActionCost: 0,
      minOptimalSlotCost: 0,
      spareSlotsOnOptimalRoute: 0,
      findingChecks: [],
      errors: ['SOLUTION_DECODE_FAILED'],
    };
  }

  const docMap = new Map(caseDef.documents.map((d) => [d.id, d]));
  if (docMap.size !== caseDef.documents.length) {
    errors.push('DUPLICATE_DOCUMENT_IDS');
  }

  // Check ID neutrality across all public IDs rendered into the DOM
  const allPublicIds: string[] = [
    ...caseDef.documents.map((d) => d.id),
    ...caseDef.documentRequests.map((r) => r.id),
    ...caseDef.people.map((p) => p.id),
    ...caseDef.statementParts.claims.map((c) => c.id),
    ...caseDef.statementParts.evidence.map((e) => e.id),
    ...caseDef.statementParts.impacts.map((m) => m.id),
    ...(caseDef.clauses ?? []).map((c) => c.id),
    ...(caseDef.deskObject ? [caseDef.deskObject.id] : []),
  ];

  // Build pin registry and check duplicate pin IDs
  const seenPins = new Set<string>();
  for (const doc of caseDef.documents) {
    const docPins = extractDocumentPins(doc);
    if (docPins.length === 0) {
      errors.push(`EMPTY_DOCUMENT_PINS:${doc.id}`);
    }
    for (const pinId of docPins.flatMap((p) => p.cellIds ?? [p.pinId])) {
      if (seenPins.has(pinId)) {
        errors.push(`DUPLICATE_PIN_ID:${pinId}`);
      }
      seenPins.add(pinId);
      allPublicIds.push(pinId);
    }
  }

  for (const person of caseDef.people) {
    for (const q of person.questions) {
      allPublicIds.push(q.id, q.responsePinId);
      if (seenPins.has(q.responsePinId)) {
        errors.push(`DUPLICATE_PIN_ID:${q.responsePinId}`);
      }
      seenPins.add(q.responsePinId);
    }
    for (const r of person.pinReactions) {
      allPublicIds.push(r.id, r.reactionPinId);
      if (seenPins.has(r.reactionPinId)) {
        errors.push(`DUPLICATE_PIN_ID:${r.reactionPinId}`);
      }
      seenPins.add(r.reactionPinId);
      if (r.early) {
        allPublicIds.push(r.early.reactionPinId);
        if (seenPins.has(r.early.reactionPinId)) {
          errors.push(`DUPLICATE_PIN_ID:${r.early.reactionPinId}`);
        }
        seenPins.add(r.early.reactionPinId);
      }
    }
  }

  for (const pubId of allPublicIds) {
    if (SUSPICIOUS_ID_TOKEN.test(pubId)) {
      errors.push(`NON_NEUTRAL_PUBLIC_ID:${pubId}`);
    }
  }

  const pinRegistry = buildPinRegistry(caseDef);

  // Verify initial documents & requests cover documents cleanly
  const initialSet = new Set(caseDef.initialDocumentIds);
  for (const initId of initialSet) {
    if (!docMap.has(initId)) {
      errors.push(`MISSING_INITIAL_DOC:${initId}`);
    }
  }

  const requestByDocId = new Map<string, { reqId: string; cost: number }>();
  for (const req of caseDef.documentRequests) {
    if (!docMap.has(req.documentId)) {
      errors.push(`REQUEST_TARGET_MISSING:${req.id}->${req.documentId}`);
    }
    if (initialSet.has(req.documentId)) {
      errors.push(`REQUEST_ALREADY_INITIAL:${req.id}`);
    }
    requestByDocId.set(req.documentId, { reqId: req.id, cost: req.slotCost });
  }

  for (const doc of caseDef.documents) {
    if (!initialSet.has(doc.id) && !requestByDocId.has(doc.id)) {
      errors.push(`UNREACHABLE_DOCUMENT:${doc.id}`);
    }
  }

  const object = caseDef.deskObject;
  for (const { pinId } of object?.readings ?? []) {
    if (seenPins.has(pinId)) errors.push(`DUPLICATE_PIN_ID:${pinId}`);
    seenPins.add(pinId);
    allPublicIds.push(pinId);
  }
  for (const id of [...Object.keys(object?.replies ?? {}), ...[object?.keptBy, object?.leftBy].filter((id) => id !== undefined)]) {
    if (!caseDef.people.some((p) => p.id === id)) errors.push(`OBJECT_PERSON_UNKNOWN:${id}`);
  }

  // Verify interviewee pin reaction triggers exist
  for (const person of caseDef.people) {
    for (const id of person.ownWork?.sourceOrPinIds ?? []) {
      if (!docMap.has(id) && !pinRegistry.has(id)) {
        errors.push(`OWN_WORK_MISSING:${person.id}:${id}`);
      }
    }
    for (const r of person.pinReactions) {
      if (r.triggerPinIds.length === 0) {
        errors.push(`EMPTY_REACTION_TRIGGERS:${person.id}:${r.id}`);
      }
      for (const trigId of r.triggerPinIds) {
        if (!pinRegistry.has(trigId)) {
          errors.push(`MISSING_REACTION_TRIGGER_PIN:${person.id}:${r.id}:${trigId}`);
        }
      }
      if (r.early) {
        if (!person.questions.some((q) => q.id === r.early?.questionId)) {
          errors.push(`EARLY_REPLY_QUESTION_UNKNOWN:${person.id}:${r.id}`);
        }
        // Showing one document too early uses it up, so a second one must be able to recover.
        const triggerDocs = new Set(
          r.triggerPinIds
            .map((id) => pinRegistry.get(id))
            .filter((meta) => meta && !meta.isInterview)
            .map((meta) => meta?.sourceId)
        );
        if (triggerDocs.size < 2) {
          errors.push(`EARLY_REPLY_NEEDS_TWO_DOCUMENTS:${person.id}:${r.id}`);
        }
        if (
          solution.findings.some((f) =>
            [...f.evidenceGroups.map((g) => g.pinIds), ...[f.proof ?? [], ...Object.values(f.altProof ?? {})].flat().flatMap((part) => [...part.routes, ...(part.added?.routes ?? [])].flat())]
              .some((ids) => ids.includes(r.early!.reactionPinId))
          )
        ) {
          errors.push(`EARLY_REPLY_USED_AS_EVIDENCE:${person.id}:${r.id}`);
        }
      }
    }
  }

  // Check total action cost exceeds slot budget ("can't afford everything")
  const totalOptionalActionCost =
    caseDef.documentRequests.reduce((acc, r) => acc + r.slotCost, 0) +
    caseDef.people.reduce((acc, p) => acc + p.slotCost, 0);

  if (totalOptionalActionCost <= totalSlots) {
    errors.push(
      `INSUFFICIENT_SCARCITY: optionalCost=${totalOptionalActionCost} <= totalSlots=${totalSlots}`
    );
  }

  const claimSet = new Set(caseDef.statementParts.claims.map((c) => c.id));
  const evidenceSet = new Set(caseDef.statementParts.evidence.map((e) => e.id));
  const impactSet = new Set(caseDef.statementParts.impacts.map((m) => m.id));

  // Action cost model: each action token is either `doc:<docId>` or `person:<personId>`
  const actionCostMap = new Map<string, number>();
  for (const req of caseDef.documentRequests) {
    actionCostMap.set(`doc:${req.documentId}`, req.slotCost);
  }
  for (const person of caseDef.people) {
    actionCostMap.set(`person:${person.id}`, person.slotCost);
  }

  // Compute action set options required to obtain a single pinId
  const actionsForPin = (pinId: string, depth = 0): string[][] => {
    if (depth > 3) return [];
    const meta = pinRegistry.get(pinId);
    if (!meta) return [];
    if (!meta.isInterview) {
      if (initialSet.has(meta.sourceId) || meta.sourceId === caseDef.deskObject?.id) return [[]];
      if (requestByDocId.has(meta.sourceId)) return [[`doc:${meta.sourceId}`]];
      return [];
    }
    const personId = meta.sourceId.replace('interview:', '');
    const person = caseDef.people.find((p) => p.id === personId);
    if (!person) return [];
    if (person.questions.some((q) => q.responsePinId === pinId)) {
      return [[`person:${person.id}`]];
    }
    const reaction = person.pinReactions.find((r) => r.reactionPinId === pinId);
    // Timed reactions can be lost for good, so no finding may depend on one.
    if (!reaction || reaction.early) return [];
    const combos: string[][] = [];
    for (const trigPin of reaction.triggerPinIds) {
      for (const sub of actionsForPin(trigPin, depth + 1)) {
        combos.push(Array.from(new Set([`person:${person.id}`, ...sub])));
      }
    }
    return combos;
  };

  // Validate each finding without exposing content
  const findingChecks: FindingValidationSummary[] = [];
  // For each finding, collect candidate action sets that unlock >= 2 distinct evidenceGroups
  const perFindingActionOptions: string[][][] = [];

  if (
    solution.aftermath &&
    !solution.findings.some((f) => f.id === solution.aftermath?.findingId)
  ) {
    errors.push('AFTERMATH_FINDING_UNKNOWN');
  }

  if (solution.aftermath?.review && !validReview(solution.aftermath.review)) {
    errors.push('AFTERMATH_REVIEW_INVALID');
  }

  if (solution.enquiry !== undefined) {
    if (solution.aftermath) errors.push('CLIENT_MAIL_AMBIGUOUS');
    if (!validEnquiry(solution.enquiry)) errors.push('CLIENT_ENQUIRY_INVALID');
  }

  // A clean supplier has no findings, so approval must be right and conditions arguable.
  const isClean = solution.findings.length === 0;
  if (
    isClean &&
    (solution.verdict.recommended !== 'approve' ||
      solution.verdict.arguableAlternative !== 'approve_with_conditions')
  ) {
    errors.push('CLEAN_CASE_VERDICT_INVALID');
  }
  // The blank page is paid by its controls, so there has to be one, and two sources have to show each of them.
  if (
    isClean &&
    (solution.workingControls.length === 0 ||
      solution.workingControls.some((control) => countSources(control, pinRegistry) < CONTROL_SOURCES))
  ) {
    errors.push('CLEAN_CASE_CONTROL_UNPROVABLE');
  }

  if (!caseDef.isDemo || caseDef.clauses) {
    const publicIds = (caseDef.clauses ?? []).map((c) => c.id).sort();
    const answers = solution.clauses ?? [];
    if (
      new Set(publicIds).size !== publicIds.length ||
      publicIds.join() !== answers.map((c) => c.clauseId).sort().join()
    ) {
      errors.push('CLAUSES_MISMATCHED');
    }
    const strong = answers.filter((c) => c.findingId);
    // A clean supplier has only weak clauses, but as many as other cases, or the list would give it away.
    if (
      isClean
        ? answers.length < MAX_CLAUSES * 2
        : strong.length < MAX_CLAUSES || answers.length - strong.length < MAX_CLAUSES
    ) {
      errors.push('TOO_FEW_STRONG_OR_WEAK_CLAUSES');
    }
    if (strong.some((c) => !solution.findings.some((f) => f.id === c.findingId))) {
      errors.push('CLAUSE_FINDING_UNKNOWN');
    }
    const essential = answers.filter((c) => c.without !== undefined);
    // Where every strong clause is needed, each empty place is charged already.
    if (
      essential.length > 0 &&
      (essential.length > MAX_CLAUSES || strong.length <= MAX_CLAUSES || essential.some((c) => !c.findingId || !filled(c.without)))
    ) {
      errors.push('ESSENTIAL_CLAUSE_INVALID');
    }
    // An essential clause that was left out tells its own story, so its problem needs no line.
    const needsLine = (id: string) => essential.length > 0 && !essential.some((c) => c.findingId === id);
    if (solution.findings.some((f) => (needsLine(f.id) ? !filled(f.livedWith) : f.livedWith !== undefined))) {
      errors.push('LIVED_WITH_INVALID');
    }
    if (
      solution.aftermath &&
      !strong.some((c) => c.findingId === solution.aftermath?.findingId)
    ) {
      errors.push('AFTERMATH_WITHOUT_CLAUSE');
    }
  }

  for (const f of solution.findings) {
    const fErrors: string[] = [];
    if (!claimSet.has(f.claimPartId)) fErrors.push('MISSING_CLAIM_PART');
    if (!evidenceSet.has(f.evidencePartId)) fErrors.push('MISSING_EVIDENCE_PART');
    if (!impactSet.has(f.impactPartId)) fErrors.push('MISSING_IMPACT_PART');

    for (const alt of f.acceptableAltClaimPartIds ?? []) {
      if (!claimSet.has(alt)) fErrors.push('MISSING_ALT_CLAIM_PART');
    }
    for (const alt of f.acceptableAltEvidencePartIds ?? []) {
      if (!evidenceSet.has(alt)) fErrors.push('MISSING_ALT_EVIDENCE_PART');
    }
    for (const alt of f.acceptableAltImpactPartIds ?? []) {
      if (!impactSet.has(alt)) fErrors.push('MISSING_ALT_IMPACT_PART');
    }

    if (f.acceptedCsf) {
      const functions = [f.csfFunction, ...f.acceptedCsf.map((a) => a.csfFunction)];
      if (functions.some((code) => !Object.hasOwn(CSF_FUNCTION_NAMES, code))) fErrors.push('UNKNOWN_ACCEPTED_CSF');
      if (new Set(functions).size !== functions.length) fErrors.push('REPEATED_ACCEPTED_CSF');
      if (!filled(f.csfReason) || !f.acceptedCsf.every((a) => filled(a.reason))) fErrors.push('MISSING_CSF_REASON');
    }

    if (f.evidenceGroups.length < 2) {
      fErrors.push('FEWER_THAN_TWO_EVIDENCE_GROUPS');
    }

    const distinctSources = new Set<string>();
    const groupActionChoices: string[][][] = [];

    for (const grp of f.evidenceGroups) {
      distinctSources.add(grp.sourceId);
      if (grp.pinIds.length === 0) {
        fErrors.push('EMPTY_EVIDENCE_GROUP_PINS');
      }
      const groupPinOptions: string[][] = [];
      for (const pid of grp.pinIds) {
        const meta = pinRegistry.get(pid);
        if (!meta) {
          fErrors.push('MISSING_EVIDENCE_PIN');
        } else if (meta.sourceId !== grp.sourceId) {
          fErrors.push('MISMATCHED_EVIDENCE_SOURCE');
        } else {
          if (!grp.pairs) groupPinOptions.push(...actionsForPin(pid));
        }
      }
      if (grp.pairs) {
        if (!filled(grp.lead)) fErrors.push('MISSING_LEAD_TEXT');
        if (grp.pairs.length === 0) fErrors.push('EMPTY_EVIDENCE_PAIR');
        const allLines = f.evidenceGroups.flatMap((g) => g.pinIds);
        for (const [first, second] of grp.pairs) {
          if (!first.length || !second.length) fErrors.push('EMPTY_EVIDENCE_PAIR');
          if (first.some((id) => !grp.pinIds.includes(id))) fErrors.push('MISMATCHED_EVIDENCE_PAIR');
          if (second.some((id) => !allLines.includes(id))) fErrors.push('MISSING_PAIR_PIN');
          // One line on both sides would be a pair by itself.
          if (first.some((id) => second.includes(id))) fErrors.push('OVERLAPPING_EVIDENCE_PAIR');
          for (const a of first.flatMap((id) => actionsForPin(id))) {
            for (const b of second.flatMap((id) => actionsForPin(id))) {
              groupPinOptions.push(Array.from(new Set([...a, ...b])));
            }
          }
        }
      }
      if (groupPinOptions.length > 0) {
        groupActionChoices.push(groupPinOptions);
      }
    }

    if (distinctSources.size < 2) {
      fErrors.push('NON_DISTINCT_EVIDENCE_SOURCES');
    }

    /** Every way to take one choice from each list, without those that cost more than another. */
    const combine = (choices: string[][][]) =>
      choices.reduce<string[][]>((sets, options) => {
        const all = sets.flatMap((a) => options.map((b) => Array.from(new Set([...a, ...b]))));
        all.sort((a, b) => a.length - b.length);
        return all.reduce<string[][]>(
          (kept, set) => (kept.some((k) => k.every((act) => set.includes(act))) ? kept : [...kept, set]),
          []
        );
      }, [[]]);

    let findingCombos: string[][] = [];
    if (f.proof) {
      const missing = (ids: string[] = []) => ids.some((id) => !pinRegistry.has(id));
      if (missing(f.background) || missing(f.promises)) fErrors.push('MISSING_PROOF_PIN');
      if (Object.keys(f.altProof ?? {}).some((id) => !f.acceptableAltEvidencePartIds?.includes(id))) {
        fErrors.push('ALT_PROOF_WITHOUT_SENTENCE');
      }
      for (const listed of [f.proof, ...Object.values(f.altProof ?? {})]) {
        const parts = withAddedRoutes(listed, Infinity);
        const needed = parts.filter((part) => !part.optional);
        if (needed.length === 0) fErrors.push('NO_PROOF_PART');
        if (parts.some((part) => !filled(part.shows))) fErrors.push('MISSING_PROOF_TEXT');
        if (parts.some(({ routes }) => !routes.length || routes.some((r) => !r.length || r.some((line) => !line.length)))) {
          fErrors.push('EMPTY_PROOF_ROUTE');
        }
        const lines = parts.flatMap((part) => part.routes.flat(2));
        for (const { outright } of parts) {
          if (!outright) continue;
          if (!filled(outright.otherwise)) fErrors.push('MISSING_PROOF_TEXT');
          if (!outright.routes.length || outright.routes.some((r) => !r.length || r.some((line) => !line.length))) {
            fErrors.push('EMPTY_PROOF_ROUTE');
          }
          if (missing(outright.routes.flat(2))) fErrors.push('MISSING_PROOF_PIN');
        }
        if (missing(lines)) fErrors.push('MISSING_PROOF_PIN');
        // The report asks for two sources, so no source may be able to show every part.
        const sources = new Set(lines.map((id) => pinRegistry.get(id)?.sourceId));
        for (const source of sources) {
          const alone = (line: string[]) => line.some((id) => pinRegistry.get(id)?.sourceId === source);
          if (needed.every((part) => part.routes.some((route) => route.every(alone)))) {
            fErrors.push('PROOF_FROM_ONE_SOURCE');
          }
        }
      }
      findingCombos = combine(
        withAddedRoutes(f.proof, Infinity).filter((part) => !part.optional).map((part) =>
          part.routes.flatMap((route) => combine(route.map((line) => line.flatMap((id) => actionsForPin(id)))))
        )
      );
    }

    // Build all 2-group combinations for reaching this finding
    for (let i = 0; !f.proof && i < groupActionChoices.length; i++) {
      for (let j = i + 1; j < groupActionChoices.length; j++) {
        for (const optA of groupActionChoices[i]) {
          for (const optB of groupActionChoices[j]) {
            findingCombos.push(Array.from(new Set([...optA, ...optB])));
          }
        }
      }
    }

    if (findingCombos.length === 0) {
      fErrors.push('UNREACHABLE_FINDING_EVIDENCE');
    } else {
      // Prune dominated supersets to keep search fast
      findingCombos.sort((a, b) => a.length - b.length);
      const pruned: string[][] = [];
      for (const cand of findingCombos) {
        const isSuperset = pruned.some((existing) => existing.every((act) => cand.includes(act)));
        if (!isSuperset) pruned.push(cand);
      }
      perFindingActionOptions.push(pruned);
    }

    if (!f.csfSubcategoryId || !f.csfSubcategoryText) {
      fErrors.push('MISSING_CSF_SUBCATEGORY');
    }
    if (!CSF_GUIDE[f.csfSubcategoryId]) {
      fErrors.push('CSF_SUBCATEGORY_NOT_IN_GUIDE');
    }
    if (!f.likelihoodReason || !f.impactReason) {
      fErrors.push('MISSING_RATING_REASON');
    }

    findingChecks.push({
      findingId: f.id,
      passed: fErrors.length === 0,
      errorCodes: fErrors,
    });
    for (const code of fErrors) {
      errors.push(`FINDING_${f.id}:${code}`);
    }
  }

  errors.push(...lineErrors(caseDef, solution, pinRegistry, (id) => actionsForPin(id).length > 0));

  // Validate false alarms & working controls references
  for (const fa of solution.falseAlarms) {
    for (const cid of fa.relatedClaimPartIds) {
      if (!claimSet.has(cid)) errors.push(`FALSE_ALARM_${fa.id}:MISSING_CLAIM_PART`);
    }
    for (const pid of fa.relatedPinIds) {
      if (!pinRegistry.has(pid)) errors.push(`FALSE_ALARM_${fa.id}:MISSING_PIN`);
    }
  }
  for (const wc of solution.workingControls) {
    for (const pid of wc.relatedPinIds) {
      if (!pinRegistry.has(pid)) errors.push(`WORKING_CONTROL_${wc.id}:MISSING_PIN`);
    }
  }

  if (caseDef.isShort) {
    if (caseDef.documents.length < 4 || caseDef.documents.length > 6) {
      errors.push(`DOC_COUNT_OUT_OF_RANGE:${caseDef.documents.length}`);
    }
    if (solution.findings.length > 1) {
      errors.push('FINDING_COUNT_OUT_OF_RANGE');
    }
    if (solution.falseAlarms.length < 1 || solution.workingControls.length < 1) {
      errors.push('MISSING_FALSE_ALARM_OR_WORKING_CONTROL');
    }
  } else if (!caseDef.isDemo) {
    // Full production case rules
    if (caseDef.documents.length < 18 || caseDef.documents.length > 25) {
      errors.push(`DOC_COUNT_OUT_OF_RANGE:${caseDef.documents.length}`);
    }
    if (!isClean && (solution.findings.length < 2 || solution.findings.length > 9)) {
      errors.push('FINDING_COUNT_OUT_OF_RANGE');
    }
    if (solution.falseAlarms.length < 2) {
      errors.push('FEWER_THAN_TWO_FALSE_ALARMS');
    }
    if (solution.workingControls.length < 2) {
      errors.push('FEWER_THAN_TWO_WORKING_CONTROLS');
    }
    const areas = new Set(solution.findings.map((f) => f.nist1326Area));
    if (!isClean && areas.size < Math.min(3, solution.findings.length)) {
      errors.push(`INSUFFICIENT_NIST_1326_AREAS:${areas.size}`);
    }
  }

  // Branch-and-bound search for minimum total slot cost covering all findings
  const costOfSet = (acts: Set<string>): number => {
    let sum = 0;
    for (const a of acts) sum += actionCostMap.get(a) ?? 0;
    return sum;
  };

  const cheapestRoute = (options: string[][][]): number => {
    if (options.length !== solution.findings.length) return Number.POSITIVE_INFINITY;
    let best = Number.POSITIVE_INFINITY;
    const search = (idx: number, chosen: Set<string>) => {
      const currentCost = costOfSet(chosen);
      if (currentCost >= best) return;
      if (idx === options.length) {
        best = currentCost;
        return;
      }
      for (const opt of options[idx]) {
        const next = new Set(chosen);
        for (const a of opt) next.add(a);
        search(idx + 1, next);
      }
    };
    search(0, new Set());
    return best;
  };
  let minOptimalSlotCost = cheapestRoute(perFindingActionOptions);

  if (!Number.isFinite(minOptimalSlotCost)) {
    minOptimalSlotCost = totalSlots + 1;
    errors.push('NO_FEASIBLE_ROUTE');
  }

  const spareSlotsOnOptimalRoute = totalSlots - minOptimalSlotCost;
  // A quick case has two slots in all, so there one wasted slot is the most that it can allow.
  if (spareSlotsOnOptimalRoute < Math.min(2, totalSlots - 1)) {
    errors.push(`INSUFFICIENT_SPARE_SLOTS:spare=${spareSlotsOnOptimalRoute}`);
  }

  // Search is optional, so every check below ignores what it finds.
  const searchActions = new Set(
    caseDef.documentRequests.filter((r) => r.isPublicSearch).map((r) => `doc:${r.documentId}`)
  );
  const optionsWithoutSearch = perFindingActionOptions.map((options) =>
    options.filter((acts) => !acts.some((a) => searchActions.has(a)))
  );
  if (searchActions.size > 0 && cheapestRoute(optionsWithoutSearch) > totalSlots - 2) {
    errors.push('ROUTE_NEEDS_PUBLIC_SEARCH');
  }

  if (caseDef.midweek) {
    const event = caseDef.midweek;
    const action =
      event.kind === 'departure'
        ? `person:${event.personId}`
        : `doc:${caseDef.documentRequests.find((r) => r.id === event.requestId)?.documentId}`;
    if (!actionCostMap.has(action)) errors.push('MIDWEEK_TARGET_UNKNOWN');

    // The latest arrival: the dearest action, started one slot before the event is due.
    const latestArrival = getMidweekSlot(caseDef.schedule) - 1 + Math.max(...actionCostMap.values());
    // Every finding must still fit if all the work before the event was wasted. A case whose proof takes
    // most of the week cannot allow that, so there the usual two spare slots must do, still without the target.
    const wasted = minOptimalSlotCost > totalSlots / 2 ? 2 : latestArrival;
    const routeWithoutTarget = cheapestRoute(
      optionsWithoutSearch.map((options) => options.filter((acts) => !acts.includes(action)))
    );
    if (routeWithoutTarget > totalSlots - wasted) {
      errors.push(`MIDWEEK_ROUTE_DOES_NOT_FIT:${routeWithoutTarget}>${totalSlots - wasted}`);
    }
    if (event.kind === 'departure' && latestArrival >= getDepartureSlot(caseDef.schedule)) {
      errors.push('MIDWEEK_NOTICE_TOO_SHORT');
    }
  }

  return {
    valid: errors.length === 0,
    totalSlots,
    totalOptionalActionCost,
    minOptimalSlotCost,
    spareSlotsOnOptimalRoute,
    findingChecks,
    errors,
  };
}
