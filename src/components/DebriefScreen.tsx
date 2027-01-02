import React, { useEffect, useMemo, useRef, useState } from 'react';
import { FRIDAY_CASE } from '../activeCase';
import { pressFor } from '../engine/inkPad';
import { readAftermath } from '../engine/aftermath';
import { soundEngine, type ScheduledCue } from '../engine/audio';
import { DESK_TOOLS, dealtCases, formatPounds, readCareer, readCareerStep, STRING_PAY } from '../engine/career';
import { loadCaseResults, loadCompletedCaseIds, pickNextCase } from '../engine/caseSelector';
import type { CaseSummary } from '../engine/caseSummary';
import { decodeCaseSolution } from '../engine/codec';
import {
  buildCommitteeNote,
  markId,
  type CommitteeJumpTarget,
} from '../engine/committeeNote';
import {
  acceptedViews,
  evaluateCaseSubmission,
  findProof,
  followStrings,
  lineForRating,
  lineThatStates,
  readDoubts,
  CONTROL_SOURCES,
  ESSENTIAL_STAKE,
  LINE_STAKE,
  MAX_CLAUSES,
  MAX_FINDING_POINTS,
  MISALIGNED_CAP,
  OPEN_RISK_CAP,
  sortPins,
  STRINGS_READ,
  tallyConfidence,
  UNSUPPORTED_VERDICT_POINTS,
  VERDICT_LABELS,
} from '../engine/evaluator';
import { CSF_FUNCTION_NAMES, CSF_GUIDE } from '../engine/frameworks';
import { listEarlyShowings } from '../engine/interview';
import { noteFromHome } from '../engine/deskObject';
import { findOldPage } from '../engine/oldPage';
import { doubtedFiles } from '../engine/mug';
import { prefersReducedMotion, SCORE_STAMP_CONTACT_MS } from '../engine/motion';
import { buildPinRegistry, pinLabel, pinPlace, type RegisteredPinMeta } from '../engine/pinRegistry';
import { buildShareText, feedbackUrl } from '../engine/shareText';
import { stationery } from '../engine/stationery';
import { reviewTreatment, TREATMENTS } from '../engine/treatment';
import { finishedMain } from '../engine/week';
import type { CaseDefinition, Confidence, GameState, PlayerFinding, SolutionFinding, VerdictChoice } from '../engine/types';
import { hasOtherKey } from '../engine/secrets';
import { KeyDeed } from './Archive';
import { AftermathEmail } from './AftermathEmail';
import { CaseFolder, FreshVersionButton, readFreshTile, readTile } from './CaseSelect';
import { Claim } from './Claim';
import { ColleagueQuote } from './ColleagueQuote';
import { ConfidenceTallyTags } from './ConfidenceTallyTags';
import { CopyNote, useCopyText } from './CopyText';
import { drawObject } from './deskObjectArt';
import { FridayFolder } from './FridayFolder';
import { Glossed, Term } from './Glossary';
import { MintLogo } from './MintIcons';
import { SaidWord } from './SaidWord';
import { Initialled, OldPage, PaperClip, pencilled, Ringed, useOldPage } from './OldPage';
import { Portrait } from './Portrait';
import { RiskReport } from './RiskReport';
import { SouvenirDisplay } from './SouvenirDisplay';
import { useTeaOffer } from './useTeaOffer';

interface DebriefScreenProps {
  cases: readonly CaseSummary[];
  caseDef: CaseDefinition;
  /** Only in the last case: its own scenes. */
  friday?: typeof import('./LastFriday');
  state: GameState;
  onExportMarkdown: () => void;
  onShowTerms: () => void;
  onRestartCase: () => void;
  onShowCases: () => void;
  onOpenArchive: () => void;
  onChooseCase: (caseDef: CaseSummary) => void;
  onOpenIntake: () => void;
}

/** The stamp on each marked paper */
const MARKS = {
  held: 'Caught',
  partly: 'Not quite',
  missed: 'Missed',
  seen: 'Spotted',
  wrong: 'False alarm',
  again: 'Said already',
  clean: 'Nothing missed',
  recommended: 'Right call',
  arguable: 'Arguable',
  stands: 'It stands',
  misaligned: 'Wrong call',
} as const;

function scoreGrade(score: number): string {
  if (score >= 90) return 'Outstanding';
  if (score >= 70) return 'Solid work';
  if (score >= 40) return 'Some gaps';
  return 'Look again';
}

const outOf = (points: number, most: number) => `${points} of ${most}`;

export const DebriefScreen: React.FC<DebriefScreenProps> = ({
  cases,
  caseDef,
  friday,
  state,
  onExportMarkdown,
  onShowTerms,
  onRestartCase,
  onShowCases,
  onOpenArchive,
  onChooseCase,
  onOpenIntake,
}) => {
  const submission = state.submission!;

  // Solution is decoded strictly here, after the player's report has been sealed.
  const { solution, evaluation, pinRegistry, strings } = useMemo(() => {
    const sol = decodeCaseSolution(caseDef.encodedSolution);
    const ev = evaluateCaseSubmission(caseDef, sol, state.findings, submission);
    const reg = buildPinRegistry(caseDef);
    const reached = followStrings(caseDef, sol, ev, state.connections);
    return { solution: sol, evaluation: ev, pinRegistry: reg, strings: reached };
  }, [caseDef, state.findings, state.connections, submission]);
  const { caught, misjudged, missed, wronglyAccused, duplicates, blankPagePoints, testedControls, untestedCut, normalizedScore } = evaluation;

  const isClean = solution.findings.length === 0;
  const results = loadCaseResults();
  const completedIds = loadCompletedCaseIds();
  const career = readCareer(cases, results, completedIds);
  // The last case ends on Monday, and hands over nothing.
  const nextCase = friday ? null : pickNextCase(dealtCases(cases, career), caseDef, completedIds, normalizedScore);
  const firstResult = results[caseDef.id];
  const fresh = Boolean(caseDef.replayVersion);
  const step = !friday && !fresh && readCareerStep(cases, results, caseDef.id, completedIds);
  const summary = cases.find((c) => c.id === caseDef.id);
  const isMain = Boolean(summary && !summary.archived && !fresh);
  const tea = isMain ? finishedMain(cases, results, completedIds).findIndex((c) => c.id === caseDef.id) + 1 : 0;
  const { offer, wayOn } = useTeaOffer(tea);
  const lastTile = isMain && career.mainLeft === 0 ? readTile(cases, FRIDAY_CASE, completedIds, results) : undefined;
  // Friday comes before anything from the Archive.
  const upNext = lastTile && !lastTile.done ? FRIDAY_CASE : nextCase;
  const otherVersion = summary && !fresh && readFreshTile(cases, summary, completedIds, results);
  const news = summary && firstResult?.aftermathTold ? readAftermath(summary, firstResult) : null;

  const committeeNote = useMemo(
    () =>
      buildCommitteeNote({
        solution,
        findings: state.findings,
        submission,
        evaluation,
        strings,
        firstResult: fresh ? undefined : firstResult,
      }),
    [
      solution,
      state.findings,
      submission,
      evaluation,
      strings,
      firstResult,
      fresh,
    ]
  );

  const [openedJump, setOpenedJump] = useState<{
    targetId: string;
    triggerIndex: number;
    scrollY: number;
    openDetails: boolean;
    seq: number;
  } | null>(null);
  const jumpBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const markedRefs = useRef<Record<string, HTMLLIElement | null>>({});

  useEffect(() => {
    setOpenedJump(null);
  }, [caseDef.id, submission]);

  useEffect(() => {
    if (!openedJump) return;
    const el = markedRefs.current[openedJump.targetId];
    if (!el) return;
    if (openedJump.openDetails) {
      const fold = el.querySelector('details.fold');
      if (fold instanceof HTMLDetailsElement) fold.open = true;
    }
    const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';
    el.scrollIntoView?.({ block: 'start', behavior });
    el.focus?.({ preventScroll: true });
  }, [openedJump]);

  const openMarkedItem = (jump: CommitteeJumpTarget, triggerIndex: number) => {
    setOpenedJump((prev) => ({
      targetId: jump.targetId,
      triggerIndex,
      scrollY: window.scrollY ?? 0,
      openDetails: Boolean(jump.openDetails),
      seq: (prev?.seq ?? 0) + 1,
    }));
  };

  const returnToSummary = () => {
    const current = openedJump;
    setOpenedJump(null);
    if (!current) return;
    const btn = jumpBtnRefs.current[current.triggerIndex];
    const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';
    if (btn) {
      btn.focus?.({ preventScroll: true });
      btn.scrollIntoView?.({ block: 'center', behavior });
    } else {
      window.scrollTo?.({ top: current.scrollY, behavior });
    }
  };

  const registerMarked = (id: string) => (el: HTMLLIElement | null) => {
    markedRefs.current[id] = el;
  };

  const home = noteFromHome(caseDef, state);
  /** Said only here, after filing: the player had the right words in their hand and ruled them out. */
  const turnedDown = (finding: (typeof missed)[number], isShown = false) => {
    const id = [finding.evidencePartId, ...(finding.acceptableAltEvidencePartIds ?? [])].find((part) => state.faceDown?.includes(part));
    if (!id) return null;
    const words = isShown && id === finding.evidencePartId ? '' : `“${evidenceMap.get(id)}” `;
    return <p className="in-pencil">{words}You had this one in your hand, and turned it face down.</p>;
  };
  const doubts = readDoubts(caseDef, evaluation, doubtedFiles(state));
  const titles = (problems: readonly SolutionFinding[]) => problems.map((p) => `“${p.title}”`).join(' and ');
  const earlyShowings = listEarlyShowings(caseDef.people, state.triggeredReactionKeys);
  const documentTitle = new Map(caseDef.documents.map((d) => [d.id, d.title]));
  const sourceNames = new Map([
    ...caseDef.documents.map((d) => [d.id, `${d.code}, ${d.title}`] as const),
    ...(caseDef.deskObject ? [[caseDef.deskObject.id, `The ${caseDef.deskObject.name}`] as const] : []),
    ...caseDef.people.map((p) => [`interview:${p.id}`, `Interview with ${p.name}`] as const),
  ]);
  const claimMap = new Map(caseDef.statementParts.claims.map((c) => [c.id, c.text]));
  const evidenceMap = new Map(caseDef.statementParts.evidence.map((e) => [e.id, e.text]));
  const told = (claimPartId: string, isVoid?: boolean) => (
    <Claim isVoid={isVoid}>
      <span className="visually-hidden">They told us: </span>
      {claimMap.get(claimPartId)}
    </Claim>
  );
  const ownWords = (finding: PlayerFinding, isVoid?: boolean) => (
    <>
      {finding.claimPartId && told(finding.claimPartId, isVoid)}
      <p className="proof">
        <span className="visually-hidden">You wrote: </span>
        {evidenceMap.get(finding.evidencePartId)}
      </p>
    </>
  );

  const card = (pinId: string) => {
    const meta = pinRegistry.get(pinId);
    return meta ? pinLabel(meta) : pinId;
  };
  /** The string that reached this problem or false alarm, in words */
  const tied = (id: string) => {
    const string = strings.get(id);
    return string && `You tied ${card(string.fromPinId)} to ${card(string.toPinId)}`;
  };
  const { version } = evaluation.scoring;
  const places = (pinIds: readonly string[]) =>
    pinIds
      .map((id) => {
        const meta = pinRegistry.get(id);
        return meta ? `${meta.sourceCode}, ${pinPlace(meta)}` : id;
      })
      .join('; ');
  /** A pin as it was cut out, the way that the report shows it. */
  const clipping = (pin: RegisteredPinMeta) => (
    <p className={`clip clipping ${stationery(caseDef, pin.sourceId)}`}>
      <span className="strip__source">{pin.sourceCode} {pinPlace(pin)}</span>
      <span className="clip__text">{pin.text}</span>
    </p>
  );
  /** A rating that the committee did not share, and the line that would have carried it. */
  const lostLine = (finding: SolutionFinding, playerFinding: PlayerFinding) => {
    const line = lineForRating(pinRegistry, finding, playerFinding, version, state.pins.map((p) => p.pinId));
    return line && (
      <div className="line-read" data-testid="debrief-rating-line">
        <h4>
          {line.isPinned ? 'You had a line for' : 'A line for'} {playerFinding[line.part]} {line.part}
        </h4>
        {clipping(pinRegistry.get(line.pinId)!)}
        <p>{line.why}</p>
      </div>
    );
  };
  const outrightLine = (finding: SolutionFinding, playerFinding: PlayerFinding) => {
    const line = lineThatStates(caseDef, pinRegistry, finding, playerFinding, version, state.pins.map((p) => p.pinId));
    return line && (
      <div className="line-read" data-testid="debrief-outright-line">
        <h4>{line.isPinned ? 'You had a line that says it' : 'A line that says it'}</h4>
        {clipping(pinRegistry.get(line.pinId)!)}
      </div>
    );
  };
  /** What the player's pins did for a problem. `leadsTold` when the notes above explain the leads. */
  const pinsSorted = (finding: SolutionFinding, { pinIds, evidencePartId }: PlayerFinding, leadsTold = false) => {
    // Older reports had no such rule, so a line could look useless beside full marks.
    if (version < 6) return null;
    const { support, leads, corroboration, background, rest } = sortPins(pinRegistry, finding, pinIds, version, evidencePartId);
    return (
      <>
        {support.length > 0 && <p><strong>What held up:</strong> {places(support)}.</p>}
        {corroboration.map(({ pinIds: backing, shows }) => (
          <p key={backing[0]}>
            <strong>Backs it up:</strong> {places(backing)}. This supports your finding that {shows}, but would not
            prove it alone.
          </p>
        ))}
        {leads.map((lead) => (
          <p key={lead.pinIds[0]}>
            <strong>Only a lead:</strong> {places(lead.pinIds)}. {!leadsTold && lead.text}
          </p>
        ))}
        {background.length + rest.length > 0 && (
          <details className="marked__others">
            <summary>Your other pins ({background.length + rest.length})</summary>
            {background.length > 0 && (
              <p className="marked__pins">These fit the problem, but your proof does not rest on them: {places(background)}.</p>
            )}
            {rest.length > 0 && <p className="marked__pins">They cost you nothing: {places(rest)}.</p>}
          </details>
        )}
      </>
    );
  };
  // Two problems can share their proof. A pin that is in a finding did reach the report.
  const unfiled = state.pins
    .map((pin) => pin.pinId)
    .filter((id) => !state.findings.some((finding) => finding.pinIds.includes(id)));
  const seen = missed.filter((finding) => strings.has(finding.id)).length;

  const wrongVerdict = evaluation.verdictAlignment === 'misaligned';
  const nothingReal = caught.length + misjudged.length === 0;
  const clauseText = new Map((caseDef.clauses ?? []).map((c) => [c.id, c.text]));
  const picked = (clauseId: string) => submission.clauseIds?.includes(clauseId);
  const clauses = submission.clauseIds ? (solution.clauses ?? []) : [];
  const strongLeftOut = clauses.filter((c) => c.findingId && !picked(c.clauseId));
  const { essentialsLeftOut, worstLeftOpen, openRiskCappedFrom } = evaluation;
  const worstClauses = strongLeftOut.filter((c) => worstLeftOpen.some((f) => f.id === c.findingId));
  const livedWith = evaluation.leftOpen.filter((f) => f.livedWith);
  const clauseGroups: { title: string; clauses: typeof clauses; folded?: boolean }[] = [
    {
      title: wrongVerdict ? 'Strong clauses, on the wrong verdict' : 'Strong picks',
      clauses: clauses.filter((c) => c.findingId && picked(c.clauseId)),
    },
    { title: 'Weak picks', clauses: clauses.filter((c) => !c.findingId && picked(c.clauseId)) },
    // What cost points for being left out has its own place, above.
    {
      title: 'Strong clauses you left out',
      clauses: strongLeftOut.filter((c) => !essentialsLeftOut.includes(c) && !worstClauses.includes(c)),
      // The client has just answered for them.
      folded: livedWith.length > 0,
    },
  ].filter((group) => group.clauses.length > 0);

  // Says why the verdict lost points. Each reason matches one deduction in the evaluator.
  const verdictNotes: string[] = [];
  const { decidingLine, verdictStands } = evaluation;
  const askedForLine = version >= 8 && caseDef.asksForLine && submission.verdict !== 'approve_with_conditions';
  const clippedLine = pinRegistry.get(submission.decidingPinId ?? '');
  if (askedForLine && !decidingLine && !wrongVerdict) {
    verdictNotes.push(
      `−${LINE_STAKE}: ${clippedLine ? 'the line that you clipped does not carry this advice.' : 'you clipped no line for this advice to rest on.'}`
    );
  }
  // One that was in reach. The player's own pins come first.
  const lines = askedForLine && !decidingLine && !wrongVerdict ? solution.verdict.lines?.[submission.verdict] ?? [] : [];
  const onBoard = new Set(state.pins.flatMap(({ pinId }) => pinRegistry.get(pinId)?.cellIds ?? [pinId]));
  const pinnedLine = lines.flatMap(({ pinIds, why }) => pinIds.filter((id) => onBoard.has(id)).map((id) => ({ id, why })))[0];
  const betterLine = pinnedLine ?? (lines[0] && { id: lines[0].pinIds[0], why: lines[0].why });
  if (evaluation.verdictAlignment !== 'recommended' && !verdictStands) {
    verdictNotes.push(
      `The strongest case for “${VERDICT_LABELS[solution.verdict.recommended]}”: ${solution.verdict.caseForRecommended}`
    );
  }
  if (essentialsLeftOut.length > 0) {
    verdictNotes.push(`−${ESSENTIAL_STAKE}: you left out a condition that this advice cannot do without.`);
  } else if (worstLeftOpen.length > 0) {
    verdictNotes.push(
      `−${ESSENTIAL_STAKE}: you had a place for one of the worst problems, high for both likelihood and impact, and you left it open.`
    );
  }
  if (evaluation.isUntested) {
    verdictNotes.push(`With no control shown at work, ${UNSUPPORTED_VERDICT_POINTS} is the most that a verdict can earn.`);
  }
  const untested = solution.workingControls.filter((control) => !testedControls?.includes(control));
  /** What the blank page lost to the verdict, before anybody looked at the board. */
  const blankPageVerdictCut = MAX_FINDING_POINTS - (blankPagePoints ?? 0) - untestedCut;
  if (!isClean && !wrongVerdict) {
    if (submission.clauseIds && clauses.filter((c) => c.findingId && picked(c.clauseId)).length < MAX_CLAUSES) {
      verdictNotes.push(
        `Strong conditions you left out: ${strongLeftOut.map((c) => `“${clauseText.get(c.clauseId)}”`).join(' ')}`
      );
    }
    if (nothingReal) {
      verdictNotes.push('With no real problem in your findings, 3 is the most that a verdict can earn.');
    }
  }

  const [shownScore, setShownScore] = useState(() => (prefersReducedMotion() ? normalizedScore : 0));
  const [stamped, setStamped] = useState(prefersReducedMotion);

  const { copied, copy } = useCopyText();

  const stampHandleRef = useRef<ScheduledCue | null>(null);

  // The score counts up in time with the clicks, then the committee stamps it.
  // Under reduced motion, skip the count-up ticks and play only the final stamp once.
  useEffect(() => {
    if (prefersReducedMotion()) {
      soundEngine.playScoreStamp();
      return;
    }
    const timers: number[] = [];
    const steps = Math.min(8, Math.max(4, caught.length + 3));
    for (let i = 0; i < steps; i++) {
      timers.push(
        window.setTimeout(() => {
          soundEngine.playScoreEscalationTick(i);
          setShownScore(Math.round((normalizedScore * (i + 1)) / steps));
        }, 90 + i * 85)
      );
    }
    timers.push(
      window.setTimeout(() => {
        setStamped(true);
      }, 90 + steps * 85 + 160)
    );
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      stampHandleRef.current?.cancel();
      stampHandleRef.current = null;
    };
  }, [caught.length, normalizedScore]);

  // The job and the pay are as they stood after the first report, whatever this replay scored.
  const isReplay = Boolean(committeeNote.replayNote);
  // Results are stored in the order in which the cases were finished.
  const finishedIds = Object.keys(results);
  const kept =
    step && !isReplay
      ? findOldPage(Object.values(results).slice(0, finishedIds.indexOf(caseDef.id) + 1))
      : undefined;
  const oldPage = useOldPage(kept && finishedIds[kept.from], kept);
  const sameMistake =
    oldPage && !oldPage.returned
      ? wronglyAccused.find((w) => w.playerFinding.confidence === oldPage.word)?.playerFinding
      : undefined;
  const asOf = isReplay && (
    <p id="career-as-of" className="career-as-of">From your first report</p>
  );

  const pay = step && (
    <>
      <p>
        Salary {formatPounds(step.career.salary)}
        {step.raise > 0 && (
          <strong> (+{formatPounds(step.raise)} for this case)</strong>
        )}
      </p>
      {firstResult.strings! > 0 && (
        <p>
          {formatPounds(STRING_PAY * firstResult.strings!)} of that is for string. Selwyn reads
          the last {STRINGS_READ} you tied, and pays {formatPounds(STRING_PAY)} for each loose
          end they reached that the report did not tie up. Noor puts it through as stationery.
        </p>
      )}
      {step.newTool && (
        <p>
          <strong>New on your desk: {DESK_TOOLS[step.newTool].name}.</strong>{' '}
          {DESK_TOOLS[step.newTool].text}
        </p>
      )}
      {summary?.archived && !step.career.archiveOpen && (
        <p>This one is on loan from the Archive. It pays, but promotions come from the main cases.</p>
      )}
      <SouvenirDisplay caseId={caseDef.id} />
    </>
  );

  return (
    <main className="home debrief" aria-labelledby="debrief-hero-title" data-testid="debrief-screen">
      <RiskReport caseDef={caseDef} state={state} submission={submission} />

      <header className="home__head home__head--small">
        <div className="home__sign">
          <MintLogo size={34} />
          <span className="home__name">PaperMint</span>
        </div>
        <div className="home__actions">
          <button type="button" className="btn-slate" onClick={onShowTerms}>
            Terms
          </button>
          <button type="button" className="btn-slate" onClick={onShowCases}>
            All cases
          </button>
        </div>
      </header>

      <section className="cover paper-surface" aria-labelledby="debrief-hero-title">
        <div className="cover__words">
          <p className="cover__eyebrow">The committee has marked your report on {caseDef.supplierName}.</p>
          <h1 id="debrief-hero-title">{caseDef.title}</h1>
          {fresh && <p><span className="ink">Fresh version</span> Your first report still counts towards your career.</p>}
          <p className="cover__count">
            {isClean
              ? `There was nothing to find. This supplier’s paperwork holds up, and a report with no findings was the right one.${
                  evaluation.isUntested ? ' Yours does not show that you checked.' : ''
                }`
              : solution.findings.length === 1 && misjudged.length === 1
              ? 'You were close on the only problem.'
              : `You caught ${caught.length} of ${solution.findings.length} problem${solution.findings.length === 1 ? '' : 's'}${
                  misjudged.length > 0 ? `, and were close on ${misjudged.length} more` : ''
                }.`}{' '}
            {seen > 0 &&
              `You spotted ${seen} more, but ${seen === 1 ? 'it' : 'they'} never reached your report. `}
            {wronglyAccused.length > 0 &&
              (wronglyAccused.length === 1
                ? '1 finding was a false alarm.'
                : `${wronglyAccused.length} findings were false alarms.`)}
          </p>
          <ConfidenceTallyTags tally={tallyConfidence(evaluation)} />
          <dl className="cover__verdicts">
            <div>
              <dt>Your verdict</dt>
              <dd>{VERDICT_LABELS[submission.verdict]}</dd>
            </div>
            <div>
              <dt>The committee’s verdict</dt>
              <dd>{VERDICT_LABELS[solution.verdict.recommended]}</dd>
            </div>
          </dl>
        </div>

        <div className="cover__summary">
          <div className="debrief-score" data-testid="debrief-score">
            <span className="visually-hidden">
              Score: {normalizedScore} / 100. {scoreGrade(normalizedScore)}
            </span>
            <span className="debrief-score__number" aria-hidden="true">
              {shownScore}
            </span>
            <span className="debrief-score__total" aria-hidden="true">
              of 100
            </span>
            <span
              className={`ink debrief-score__stamp${stamped ? ' debrief-score__stamp--down' : ''} ${pressFor(caseDef.id)}`}
              aria-hidden="true"
              onAnimationStart={(e) => {
                if (e.animationName !== 'score-stamp' || prefersReducedMotion()) return;
                stampHandleRef.current?.cancel();
                stampHandleRef.current = soundEngine.scheduleFromAnimationEvent(
                  e,
                  SCORE_STAMP_CONTACT_MS,
                  () => soundEngine.playScoreStamp(),
                  'DebriefScreen:score-stamp'
                );
              }}
            >
              {scoreGrade(normalizedScore)}
            </span>
          </div>

          <aside
            className={`committee-note${evaluation.cappedFrom !== undefined ? ' committee-note--capped' : ''}`}
            aria-labelledby="committee-note-heading"
            data-testid="committee-note"
          >
            <h2 id="committee-note-heading" className="committee-note__heading">
              Committee note
            </h2>
            <p
              className="committee-note__text"
              data-testid={evaluation.cappedFrom !== undefined ? 'score-cap' : undefined}
            >
              {committeeNote.sentences.join(' ')}
            </p>
            {committeeNote.replayNote && (
              <p className="committee-note__replay" data-testid="committee-note-replay">
                {committeeNote.replayNote}
              </p>
            )}
            {committeeNote.jumps.length > 0 && (
              <div className="committee-note__jumps" role="group" aria-label="Open marked items">
                {committeeNote.jumps.map((jump, i) => (
                  <button
                    key={jump.targetId}
                    ref={(el) => {
                      jumpBtnRefs.current[i] = el;
                    }}
                    type="button"
                    className="committee-note__jump"
                    onClick={() => openMarkedItem(jump, i)}
                  >
                    {jump.label}
                  </button>
                ))}
              </div>
            )}
          </aside>
        </div>

        <div className="cover__actions">
          {offer}
          {upNext && (
            <button
              ref={wayOn}
              type="button"
              className={`${offer ? 'btn-slate' : 'btn-mint'} cover__next`}
              onClick={() => onChooseCase(upNext)}
            >
              {upNext.archived ? 'Next case' : (
                <>
                  <span>Next case · {upNext.isShort ? '5 minutes' : 'Full case'}</span>
                  <strong>{upNext.title}</strong>
                </>
              )}
            </button>
          )}
          <button type="button" className="btn-slate" onClick={onRestartCase}>
            Play again
          </button>
          {otherVersion && <FreshVersionButton tile={otherVersion} onChooseCase={onChooseCase} />}
          {fresh && summary && (
            <button type="button" className="btn-slate" onClick={() => onChooseCase(summary)}>
              Open original version
            </button>
          )}
          <span className="cover__papers">
            <button type="button" className="quiet-text-btn" onClick={() => window.print()}>
              Print or save the report (PDF)
            </button>
            <button type="button" className="quiet-text-btn" onClick={onExportMarkdown}>
              Export my notes (.md)
            </button>
            <button
              type="button"
              className="quiet-text-btn"
              onClick={() => copy(buildShareText(fresh ? `${caseDef.title} · Fresh version` : caseDef.title, evaluation))}
            >
              Copy my result
            </button>
          </span>
        </div>
        <CopyNote
          copied={copied}
          copiedNote="Result copied. It has no spoilers, so you can paste it anywhere."
          label="Your result, to copy by hand"
          rows={5}
        />
      </section>

      {step && (
        <section aria-labelledby={isReplay ? 'career-as-of career-heading' : 'career-heading'} data-testid="debrief-career" className="after-work">
          <ColleagueQuote note={step.note} firstReport={isReplay} />
          {step.opensArchive ? (
            <KeyDeed title={step.career.title} asOf={asOf} hadKey={hasOtherKey()} onOpenArchive={onOpenArchive}>
              {pay}
            </KeyDeed>
          ) : (
            <div className="payslip paper-surface">
              {asOf}
              <h2 id="career-heading">
                {step.promotedTo ? `Promoted to ${step.career.title}` : step.career.title}
              </h2>
              {pay}
            </div>
          )}
        </section>
      )}

      <section aria-labelledby="points-heading" data-testid="debrief-points">
        <h2 id="points-heading" className="section-title">
          Your report, marked
        </h2>
        <ul className="marks">
          {caught.map(({ solutionFinding, playerFinding, pointsAwarded, notes, deductions, isInference }) => {
            const id = markId.caught(playerFinding.id);
            return (
              <Marked
                key={playerFinding.id}
                id={id}
                itemRef={registerMarked(id)}
                isJumpTarget={openedJump?.targetId === id}
                onReturn={returnToSummary}
                mark="held"
                points={outOf(pointsAwarded, MAX_FINDING_POINTS)}
                said={playerFinding.confidence}
                was={state.findings.find((f) => f.id === playerFinding.id && f.confidence !== playerFinding.confidence)?.confidence}
                title={solutionFinding.title}
                exhibits={ownWords(playerFinding, true)}
                notes={notes}
              >
                {deductions.ratingPoints > 0 && lostLine(solutionFinding, playerFinding)}
                {isInference && deductions.confidence > 0 && outrightLine(solutionFinding, playerFinding)}
                {pinsSorted(solutionFinding, playerFinding)}
                <Explained
                  finding={solutionFinding}
                  playerFinding={playerFinding}
                  verdict={submission.verdict}
                  version={version}
                  sourceNames={sourceNames}
                />
              </Marked>
            );
          })}
          {misjudged.map(({ solutionFinding, playerFinding, pointsAwarded, issues, breakdown }) => {
            const id = markId.misjudged(playerFinding.id);
            return (
              <Marked
                key={playerFinding.id}
                id={id}
                itemRef={registerMarked(id)}
                isJumpTarget={openedJump?.targetId === id}
                onReturn={returnToSummary}
                mark="partly"
                points={outOf(pointsAwarded, MAX_FINDING_POINTS)}
                said={playerFinding.confidence}
                title={solutionFinding.title}
                exhibits={ownWords(playerFinding)}
                notes={
                  strings.has(solutionFinding.id)
                    ? [...issues, `Good eye. ${tied(solutionFinding.id)}, and both belong to this problem.`]
                    : issues
                }
              >
                {!breakdown.evidencePartMatch && turnedDown(solutionFinding)}
                {breakdown.ratingCost > 0 && lostLine(solutionFinding, playerFinding)}
                {pinsSorted(solutionFinding, playerFinding, !breakdown.proven)}
                <Explained
                  finding={solutionFinding}
                  playerFinding={playerFinding}
                  verdict={submission.verdict}
                  version={version}
                  sourceNames={sourceNames}
                />
              </Marked>
            );
          })}
          {missed.map((finding) => {
            const id = markId.missed(finding.id);
            const proof =
              version >= 6 && !strings.has(finding.id) && findProof(pinRegistry, finding, unfiled, version);
            return (
              <Marked
                key={finding.id}
                id={id}
                itemRef={registerMarked(id)}
                isJumpTarget={openedJump?.targetId === id}
                onReturn={returnToSummary}
                mark={strings.has(finding.id) ? 'seen' : 'missed'}
                points={outOf(0, MAX_FINDING_POINTS)}
                title={finding.title}
                notes={
                  strings.has(finding.id)
                    ? [`Good eye. ${tied(finding.id)}, and both belong to this problem. Next time, put it in the report.`]
                    : proof
                      ? [`You pinned enough to prove this, including ${proof.slice(0, -1).map(card).join(', ')} and ${card(proof[proof.length - 1])}, but it never reached your report.`]
                      : []
                }
                exhibits={
                  <>
                    {told(finding.claimPartId)}
                    <p className="hole hole--torn">
                      {proof ? 'You had this.' : 'This stayed empty.'} {evidenceMap.get(finding.evidencePartId)}
                    </p>
                  </>
                }
              >
                {turnedDown(finding, true)}
                <Explained finding={finding} verdict={submission.verdict} version={version} sourceNames={sourceNames} />
              </Marked>
            );
          })}
          {blankPagePoints !== undefined && (
            <Marked
              id={markId.blankPage()}
              itemRef={registerMarked(markId.blankPage())}
              isJumpTarget={openedJump?.targetId === markId.blankPage()}
              onReturn={returnToSummary}
              mark={blankPagePoints === MAX_FINDING_POINTS ? 'clean' : 'partly'}
              points={outOf(blankPagePoints, MAX_FINDING_POINTS)}
              title={state.findings.length === 0 ? 'The page you left blank' : 'Nothing was wrong here'}
              notes={
                [
                  blankPageVerdictCut > 0 &&
                    `−${blankPageVerdictCut}: ${
                      wrongVerdict
                        ? 'you turned the supplier down, and there was nothing against them.'
                        : 'you asked for conditions, and there was nothing to mend.'
                    }`,
                  untestedCut > 0 &&
                    `−${untestedCut}: your board showed ${testedControls?.length || 'none'} of the ${solution.workingControls.length} controls at work. Each one needs pins from ${CONTROL_SOURCES} sources.`,
                ].filter((note) => note !== false)
              }
            >
              {untestedCut > 0 && (
                <div data-testid="debrief-untested">
                  <h4>What your board did not show</h4>
                  <ul>
                    {untested.map((control) => (
                      <li key={control.id}>
                        <strong>{control.title}.</strong> {control.explanation}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {blankPagePoints === MAX_FINDING_POINTS && (
                <p>
                  {state.findings.length === 0
                    ? 'There was nothing to report. Knowing that takes as much reading as finding something.'
                    : 'Your advice said so. What you reported is marked below.'}
                </p>
              )}
            </Marked>
          )}
          {wronglyAccused.map(({ playerFinding, penaltyPoints, reason }) => {
            const id = markId.wrong(playerFinding.id);
            const isSame = playerFinding === sameMistake;
            return (
              <React.Fragment key={playerFinding.id}>
              {isSame && (
                <li className="old-page old-page--clipped">
                  <OldPage page={oldPage!} />
                </li>
              )}
              <Marked
                id={id}
                itemRef={registerMarked(id)}
                isJumpTarget={openedJump?.targetId === id}
                onReturn={returnToSummary}
                mark="wrong"
                points={`−${penaltyPoints}`}
                said={playerFinding.confidence}
                title={`Your finding ${state.findings.indexOf(playerFinding) + 1}`}
                exhibits={ownWords(playerFinding)}
                pencil={isSame ? pencilled(oldPage!) : undefined}
              >
                <p>{reason}</p>
                <p className="marked__pins">
                  Your pins:{' '}
                  {places(playerFinding.pinIds)}
                </p>
              </Marked>
              </React.Fragment>
            );
          })}
          {duplicates.map(({ solutionFinding, playerFinding }) => {
            const id = markId.duplicate(playerFinding.id);
            return (
              <Marked
                key={playerFinding.id}
                id={id}
                itemRef={registerMarked(id)}
                isJumpTarget={openedJump?.targetId === id}
                onReturn={returnToSummary}
                mark="again"
                points="0"
                title={solutionFinding.title}
              >
                <p>
                  Another of your findings already covers this, so this one neither earned nor cost
                  points.
                </p>
              </Marked>
            );
          })}

          <Marked
            id={markId.verdict()}
            itemRef={registerMarked(markId.verdict())}
            isJumpTarget={openedJump?.targetId === markId.verdict()}
            onReturn={returnToSummary}
            mark={verdictStands ? 'stands' : evaluation.verdictAlignment}
            points={outOf(evaluation.verdictPoints, evaluation.maxVerdictPoints)}
            title={`Your verdict: ${VERDICT_LABELS[submission.verdict]}`}
            notes={verdictNotes}
            exhibits={
              askedForLine &&
              clippedLine && (
                <div className="line-read" data-testid="debrief-line">
                  {clipping(clippedLine)}
                  <p>
                    {decidingLine?.why ??
                      (submission.verdict === 'approve'
                        ? 'With this on the table, something could still need mending.'
                        : 'With this on the table, somebody could still ask for conditions.')}
                  </p>
                </div>
              )
            }
          >
            {verdictStands ? (
              <p className="in-pencil">Not what I’d have put. Leave it in.</p>
            ) : (
              askedForLine && evaluation.verdictAlignment === 'arguable' && <p className="in-pencil">Why, though?</p>
            )}
            {betterLine && (
              <div className="line-read" data-testid="debrief-better-line">
                <h4>{pinnedLine ? 'You had one on your board' : 'One that would have carried it'}</h4>
                {clipping(pinRegistry.get(betterLine.id)!)}
                <p>{betterLine.why}</p>
              </div>
            )}
            {verdictStands && (
              <details className="fold">
                <summary>What the committee would have said</summary>
                <p>
                  {VERDICT_LABELS[solution.verdict.recommended]}. {solution.verdict.caseForRecommended}
                </p>
              </details>
            )}
            {essentialsLeftOut.length + worstClauses.length > 0 && (
              <div className="line-read" data-testid="debrief-essential">
                <h4>What your conditions let through</h4>
                {essentialsLeftOut.map((c) => (
                  <div key={c.clauseId}>
                    <p>{c.without}</p>
                    <p>
                      <strong>{clauseText.get(c.clauseId)}</strong> {c.explanation}
                    </p>
                  </div>
                ))}
                {worstClauses.map((c) => (
                  <div key={c.clauseId}>
                    <p>“{worstLeftOpen.find((f) => f.id === c.findingId)?.title}” was waiting for this one:</p>
                    <p>
                      <strong>{clauseText.get(c.clauseId)}</strong> {c.explanation}
                    </p>
                  </div>
                ))}
              </div>
            )}
            {livedWith.length > 0 && (
              <div className="lived-with" data-testid="debrief-lived-with">
                <h4>Not in the conditions</h4>
                <p>You proved these as well, and no condition covers them. {caseDef.managerName} has read them, and has signed for them.</p>
                <dl>
                  {livedWith.map((f) => (
                    <div key={f.id}>
                      <dt>{f.title}</dt>
                      <dd>{f.livedWith}</dd>
                    </div>
                  ))}
                </dl>
                <p className="lived-with__signed">{caseDef.managerName}</p>
              </div>
            )}
            {submission.clauseIds && (
              <div data-testid="debrief-clauses" className="marked__clauses">
                <p>
                  You used {submission.clauseIds.length} of {MAX_CLAUSES} conditions.
                  {isClean && ' There was no real problem to fix, so it made no difference what you picked.'}
                  {wrongVerdict &&
                    ' Conditions were the wrong verdict here, so no pick could earn anything.'}
                </p>
                {clauseGroups.map(({ title, clauses: group, folded }) => {
                  const list = (
                    <ul>
                      {group.map((c) => (
                        <li key={c.clauseId}>
                          <strong>{clauseText.get(c.clauseId)}</strong> {c.explanation}
                        </li>
                      ))}
                    </ul>
                  );
                  return folded ? (
                    <details key={title} className="fold">
                      <summary>{title}</summary>
                      {list}
                    </details>
                  ) : (
                    <div key={title}>
                      <h4>{title}</h4>
                      {list}
                    </div>
                  );
                })}
              </div>
            )}
          </Marked>

          <li className="marked marked--total paper-surface">
            <header className="marked__head">
              <h3>Total</h3>
              <strong className="marked__points">
                {outOf(evaluation.totalScore, evaluation.maxPossibleScore)}
              </strong>
            </header>
            <p>
              Shown as a score out of 100
              {evaluation.cappedFrom !== undefined && `, capped at ${MISALIGNED_CAP}`}
              {openRiskCappedFrom !== undefined && `, held at ${OPEN_RISK_CAP} because of what your conditions left open`}.
              {evaluation.totalScore === 0 && ' A total never goes below 0.'}
            </p>
          </li>
        </ul>
        {oldPage?.returned && (
          <div className="old-page">
            <OldPage page={oldPage} />
            <Initialled>{pencilled(oldPage)}</Initialled>
          </div>
        )}
      </section>

      {doubts.length > 0 && (
        <section aria-labelledby="doubts-heading" data-testid="debrief-doubts">
          <h2 id="doubts-heading" className="section-title">
            Where your cup stood
          </h2>
          <p className="section-subtitle">
            You did not believe these files. A doubt is only a start: it counts once the report proves it.
          </p>
          <ul className="doubts">
            {doubts.map(({ docId, reported, missed: overlooked, elsewhere }) => (
              <li key={docId} className="marked paper-surface">
                <h3>{sourceNames.get(docId)}</h3>
                {reported.length > 0 && <p>You followed this doubt into the report: {titles(reported)}.</p>}
                {overlooked.length > 0 && (
                  <p>It was part of {titles(overlooked)}, and that never reached your report.</p>
                )}
                {elsewhere.length > 0 && <p>It was part of {titles(elsewhere)}, which you reported from other files.</p>}
                {reported.length + overlooked.length + elsewhere.length === 0 && (
                  <p>It held no part of a problem. Asking cost you nothing.</p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {home && (
        <section aria-labelledby="home-heading" data-testid="debrief-home">
          <h2 id="home-heading" className="section-title">
            {home.object.leftBy ? 'Still on your desk' : 'Back where it belongs'}
          </h2>
          <p className="section-subtitle">
            {home.object.leftBy
              ? `The ${home.object.name} is still where he left it.`
              : `The ${home.object.name} was only lent. It went home with your report.`}
          </p>
          <div className="gone-home paper-surface">
            <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: drawObject(home.object.art, state.objectLeft) }} />
            <blockquote>
              <p>“{home.text}”</p>
              <footer>{home.owner}</footer>
            </blockquote>
          </div>
        </section>
      )}

      {earlyShowings.length > 0 && (
        <section aria-labelledby="early-evidence-heading" data-testid="debrief-early-evidence">
          <h2 id="early-evidence-heading" className="section-title">
            Papers you showed too early
          </h2>
          <p className="section-subtitle">
            Ask first, so the person commits to an answer. Then show the paper that says something
            else.
          </p>
          <div className="early-papers">
            {earlyShowings.map(({ person, reaction, question, documentIds, recovered }) => (
              <article key={`${person.id}:${reaction.id}`} className="early-paper paper-surface">
                <div className="early-paper__face">
                  <Portrait look={person.look} />
                </div>
                <div>
                  <h3>{person.name}</h3>
                  <p>
                    You showed {documentIds.map((id) => documentTitle.get(id) ?? id).join(' and ')}{' '}
                    before you asked: “{question.prompt}”
                  </p>
                  <p>
                    <strong>
                      {recovered ? 'You recovered with another document:' : 'What you did not hear:'}
                    </strong>{' '}
                    “{reaction.reaction}”
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {summary && news && firstResult.verdict && (
        <section aria-labelledby="aftermath-heading">
          <h2 id="aftermath-heading" className="section-title debrief__post">
            What happened after your first report
          </h2>
          <AftermathEmail
            caseDef={summary}
            verdict={firstResult.verdict}
            news={news}
            showComparison
            isReplay={fresh || isReplay}
            fullCase={fresh ? undefined : caseDef}
          />
        </section>
      )}

      <section className="debrief__more" aria-label="More about this case">
        <details className="fold">
          <summary>Compare your reasons with the model answer</summary>
          <div className="reasons">
            <article className="paper-surface">
              <h3>What you wrote</h3>
              {submission.conditions.trim() && (
                <p>
                  <strong>{submission.clauseIds ? 'Your note' : 'Your conditions'}:</strong>{' '}
                  {submission.conditions}
                </p>
              )}
              <p className="reasons__words">
                {submission.rationale.trim() || 'You gave no reasons in writing.'}
              </p>
              <p className="reasons__small">Nobody marks this part. Compare it yourself.</p>
            </article>
            <article className="paper-surface">
              <h3>What a senior analyst wrote</h3>
              <p className="reasons__words">{solution.verdict.modelRationale}</p>
            </article>
            <article className="paper-surface">
              <h3>The strongest case for “{VERDICT_LABELS[solution.verdict.recommended]}”</h3>
              <p>{solution.verdict.caseForRecommended}</p>
              {solution.verdict.expectedConditions.length > 0 && (
                <>
                  <h4>The conditions that matter most</h4>
                  <ul>
                    {solution.verdict.expectedConditions.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </>
              )}
            </article>
            <article className="paper-surface">
              <h3>
                {solution.verdict.arguableAlternative
                  ? `The case for “${VERDICT_LABELS[solution.verdict.arguableAlternative]}”`
                  : verdictStands
                    ? `What the committee says against “${VERDICT_LABELS[submission.verdict]}”`
                    : 'Why the other verdicts fail'}
              </h3>
              <p>{solution.verdict.caseAgainstRecommended}</p>
            </article>
          </div>
        </details>

        <details className="fold" open={solution.falseAlarms.some((fa) => strings.has(fa.id))}>
          <summary>
            See what looked bad but was fine, and the controls that work (
            {solution.falseAlarms.length + solution.workingControls.length})
          </summary>
          <div className="reasons">
            {solution.falseAlarms.map((fa) => (
              <article key={fa.id} className="paper-surface">
                <span className="pill-tag pill-tag--amber">Looked bad, was fine</span>
                <h3>{fa.title}</h3>
                <p>{fa.explanation}</p>
                {strings.has(fa.id) && (
                  <p>{tied(fa.id)}, then left it out of the report. That is harder than it sounds.</p>
                )}
              </article>
            ))}
            {solution.workingControls.map((wc) => (
              <article key={wc.id} className="paper-surface">
                <span className="pill-tag pill-tag--mint">A control that works</span>
                <h3>{wc.title}</h3>
                <p>{wc.explanation}</p>
              </article>
            ))}
          </div>
        </details>
      </section>

      {lastTile && !lastTile.done && <FridayFolder tile={lastTile} onChooseCase={onChooseCase} />}

      {friday ? (
        <>
          <friday.TheGoodBiscuits caseId={caseDef.id} verdict={submission.verdict} />
          <friday.Monday verdict={submission.verdict} onShowCases={onShowCases} />
        </>
      ) : (
      <section id="next-case" className="next-case" aria-labelledby="next-case-heading">
        {step && step.opensArchive ? (
          <>
            <h2 id="next-case-heading" className="section-title">
              Your desk is clear
            </h2>
            <p className="section-subtitle">
              That was the last of the main cases. What you do with the Archive is up to you.
            </p>
            <button type="button" className="btn-mint" onClick={onOpenArchive}>
              Go to the Archive
            </button>
          </>
        ) : nextCase ? (
          <>
            <h2 id="next-case-heading" className="section-title">
              {nextCase.archived ? 'From the Archive, if you fancy another' : 'Next on your desk'}
            </h2>
            <div className="next-case__pair">
              <ul className="case-drawer case-drawer--desk">
                <li data-lean="13">
                  <CaseFolder
                    tile={readTile(cases, nextCase, completedIds, results)}
                    onChooseCase={onChooseCase}
                  />
                </li>
              </ul>
              <p className="next-case__hook">“{nextCase.briefLeadText}”</p>
            </div>
          </>
        ) : (
          <>
            <h2 id="next-case-heading" className="section-title">
              The cabinet is empty
            </h2>
            <p className="section-subtitle">
              You have finished every case. The intake tray, on the other hand, is never empty.
            </p>
            <button type="button" className="btn-mint" onClick={onOpenIntake}>
              Open the intake tray
            </button>
          </>
        )}
        <p className="debrief__note">
          Thought of something about this case or the game?{' '}
          <a href={feedbackUrl(caseDef.id)} target="_blank" rel="noreferrer">
            Leave a note
          </a>
        </p>
      </section>
      )}
    </main>
  );
};

/** One paper of the marked report: the stamp with the points, what was said and shown, and the reasons. */
const Marked: React.FC<{
  id?: string;
  itemRef?: (el: HTMLLIElement | null) => void;
  isJumpTarget?: boolean;
  onReturn?: () => void;
  mark: keyof typeof MARKS;
  points: string;
  said?: Confidence;
  /** The word that they took back when the committee asked */
  was?: Confidence;
  title: string;
  exhibits?: React.ReactNode;
  notes?: readonly string[];
  /** Written beside an old page that is clipped to this one */
  pencil?: string;
  children?: React.ReactNode;
}> = ({ id, itemRef, isJumpTarget, onReturn, mark, points, said, was, title, exhibits, notes = [], pencil, children }) => (
  <li
    id={id}
    ref={itemRef}
    tabIndex={isJumpTarget ? -1 : undefined}
    className={`marked paper-surface${isJumpTarget ? ' is-jump-target' : ''}${pencil ? ' marked--clipped' : ''}`}
    onKeyDown={
      isJumpTarget && onReturn
        ? (e) => {
            if (e.key === 'Escape') {
              e.preventDefault();
              onReturn();
            }
          }
        : undefined
    }
  >
    {isJumpTarget && onReturn && (
      <div className="marked__return-bar">
        <button type="button" className="quiet-text-btn marked__return" onClick={onReturn}>
          ← Back to score summary
        </button>
      </div>
    )}
    <header className="marked__head">
      <h3>{title}</h3>
      <span className={`ink marked__stamp marked__stamp--${mark} ${pressFor(title)}`}>
        {MARKS[mark]} <span className="marked__points">{points}</span>
      </span>
    </header>
    {exhibits}
    {said && (
      <p className="marked__said">
        You said: {pencil ? <Ringed>{said}</Ringed> : <SaidWord was={was}>{said}</SaidWord>}
      </p>
    )}
    {pencil && <PaperClip />}
    {pencil && <Initialled>{pencil}</Initialled>}
    {notes.map((note) => (
      <p key={note} className="marked__note">
        {note}
      </p>
    ))}
    {children}
  </li>
);

const Explained: React.FC<{
  finding: ReturnType<typeof decodeCaseSolution>['findings'][number];
  playerFinding?: PlayerFinding;
  verdict: VerdictChoice;
  version: number;
  sourceNames: ReadonlyMap<string, string>;
}> = ({ finding, playerFinding, verdict, version, sourceNames }) => {
  const treatmentNotes = playerFinding && !playerFinding.brief ? reviewTreatment(playerFinding, verdict) : [];
  const guide = CSF_GUIDE[finding.csfSubcategoryId];
  const accepted = acceptedViews(finding, version);
  const views = [
    {
      csfFunction: finding.csfFunction,
      reason: `${(accepted.length && finding.csfReason) || guide.why} (${finding.csfSubcategoryId}: ${finding.csfSubcategoryText})`,
    },
    ...accepted,
  ];
  // The player's own answer comes first, if it is one of them.
  views.sort((a, b) =>
    Number(b.csfFunction === playerFinding?.csfFunction) - Number(a.csfFunction === playerFinding?.csfFunction)
  );
  return (
    <>
      <p>
        <Glossed text={finding.debriefNarrative} />
      </p>
      <details className="fold">
        <summary>The evidence, the rating and the controls</summary>
        <h4>Where it showed</h4>
        <ul className="marked__trail">
          {finding.evidenceGroups.map((grp) => (
            <li key={grp.sourceId}>
              <strong>{sourceNames.get(grp.sourceId) ?? grp.sourceId}</strong> {grp.explanation}
            </li>
          ))}
        </ul>
        <dl className="debrief-reasons">
          <div>
            <dt>
              <Term name="likelihood">Likelihood</Term>: {finding.likelihood}
            </dt>
            <dd>
              <Glossed text={finding.likelihoodReason} />
            </dd>
          </div>
          <div>
            <dt>
              <Term name="impact">Impact</Term>: {finding.impact}
            </dt>
            <dd>
              <Glossed text={finding.impactReason} />
            </dd>
          </div>
          {views.map(({ csfFunction, reason }, i) => (
            <div key={csfFunction}>
              <dt>
                {i ? 'Also accepted:' : 'Why'} {CSF_FUNCTION_NAMES[csfFunction]}
              </dt>
              <dd>{reason}</dd>
            </div>
          ))}
          <div>
            <dt>
              Closest <Term name="ISO 27001">ISO 27001:2022</Term> controls
            </dt>
            <dd>{guide.iso.join('; ')}</dd>
          </div>
          {finding.ukGdpr && (
            <div>
              <dt>
                <Term name="UK GDPR">UK GDPR</Term>
              </dt>
              <dd>{finding.ukGdpr}</dd>
            </div>
          )}
          {playerFinding && treatmentNotes.length > 0 && (
            <div>
              <dt>
                Your <Term name="risk treatment">plan</Term>
              </dt>
              <dd>
                {playerFinding.treatment && `${TREATMENTS[playerFinding.treatment]}. `}
                {treatmentNotes.join(' ')}
              </dd>
            </div>
          )}
        </dl>
      </details>
    </>
  );
};
