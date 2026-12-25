import React, { useEffect, useMemo, useState } from 'react';
import { readAftermath } from '../engine/aftermath';
import { soundEngine } from '../engine/audio';
import { DESK_TOOLS, formatPounds, noteAbout, readCareerStep } from '../engine/career';
import { loadCaseResults, loadCompletedCaseIds, pickNextCase } from '../engine/caseSelector';
import type { CaseSummary } from '../engine/caseSummary';
import { decodeCaseSolution } from '../engine/codec';
import {
  evaluateCaseSubmission,
  MAX_CLAUSES,
  MAX_FINDING_POINTS,
  MISALIGNED_CAP,
  tallyConfidence,
} from '../engine/evaluator';
import { CSF_FUNCTION_NAMES, CSF_GUIDE } from '../engine/frameworks';
import { listEarlyShowings } from '../engine/interview';
import { prefersReducedMotion } from '../engine/motion';
import { buildPinRegistry, pinPlace } from '../engine/pinRegistry';
import { buildShareText } from '../engine/shareText';
import { reviewTreatment, TREATMENTS } from '../engine/treatment';
import type {
  CaseDefinition,
  Confidence,
  GameState,
  PlayerFinding,
  VerdictChoice,
} from '../engine/types';
import { AftermathEmail } from './AftermathEmail';
import { CaseFolder, readTile } from './CaseSelect';
import { ColleagueQuote } from './ColleagueQuote';
import { ConfidenceTallyTags } from './ConfidenceTallyTags';
import { CopyNote, useCopyText } from './CopyText';
import { Glossed, Term } from './Glossary';
import { PixelMintLogo, PixelMintSparkle } from './PixelMintIcons';
import { RiskReport } from './RiskReport';
import { NewSouvenir } from './Souvenirs';

interface DebriefScreenProps {
  cases: readonly CaseSummary[];
  caseDef: CaseDefinition;
  state: GameState;
  onExportMarkdown: () => void;
  onShowTerms: () => void;
  onRestartCase: () => void;
  onShowCases: () => void;
  onChooseCase: (caseDef: CaseSummary) => void;
  onOpenIntake: () => void;
}

const VERDICT_DISPLAY: Record<VerdictChoice, string> = {
  approve: 'APPROVE',
  approve_with_conditions: 'APPROVE WITH CONDITIONS',
  reject: 'REJECT',
};

function scoreGrade(score: number): string {
  if (score >= 90) return 'OUTSTANDING';
  if (score >= 70) return 'SOLID WORK';
  if (score >= 40) return 'SOME GAPS';
  return 'LOOK AGAIN';
}

export const DebriefScreen: React.FC<DebriefScreenProps> = ({
  cases,
  caseDef,
  state,
  onExportMarkdown,
  onShowTerms,
  onRestartCase,
  onShowCases,
  onChooseCase,
  onOpenIntake,
}) => {
  const submission = state.submission!;

  // Solution is decoded strictly here, after the player's report has been sealed.
  const { solution, evaluation, pinRegistry } = useMemo(() => {
    const sol = decodeCaseSolution(caseDef.encodedSolution);
    const ev = evaluateCaseSubmission(caseDef, sol, state.findings, submission);
    const reg = buildPinRegistry(caseDef);
    return { solution: sol, evaluation: ev, pinRegistry: reg };
  }, [caseDef, state.findings, submission]);

  const isClean = solution.findings.length === 0;
  const results = loadCaseResults();
  const completedIds = loadCompletedCaseIds();
  const nextCase = pickNextCase(cases, caseDef, completedIds);
  const firstResult = results[caseDef.id];
  const step = readCareerStep(cases, results, caseDef.id);
  const summary = cases.find((c) => c.id === caseDef.id);
  const news = summary && firstResult?.aftermathTold ? readAftermath(summary, firstResult) : null;

  const earlyShowings = listEarlyShowings(caseDef.people, state.triggeredReactionKeys);
  const documentTitle = new Map(caseDef.documents.map((d) => [d.id, d.title]));

  const clauseText = new Map((caseDef.clauses ?? []).map((c) => [c.id, c.text]));
  const clauseGroups = submission.clauseIds
    ? [
        {
          title: 'STRONG PICKS',
          color: 'var(--accent-mint)',
          clauses: solution.clauses?.filter(
            (c) => c.findingId && submission.clauseIds?.includes(c.clauseId)
          ),
        },
        {
          title: 'WEAK PICKS',
          color: 'var(--accent-amber)',
          clauses: solution.clauses?.filter(
            (c) => !c.findingId && submission.clauseIds?.includes(c.clauseId)
          ),
        },
        {
          title: 'STRONG CLAUSES YOU LEFT OUT',
          color: 'var(--text-secondary)',
          clauses: solution.clauses?.filter(
            (c) => c.findingId && !submission.clauseIds?.includes(c.clauseId)
          ),
        },
      ]
    : [];

  const claimMap = new Map(caseDef.statementParts.claims.map((c) => [c.id, c.text]));
  const evidenceMap = new Map(caseDef.statementParts.evidence.map((e) => [e.id, e.text]));

  const sourceNames = new Map([
    ...caseDef.documents.map((d) => [d.id, `${d.code} · ${d.title}`] as const),
    ...caseDef.people.map((p) => [`interview:${p.id}`, `Interview with ${p.name}`] as const),
  ]);

  // Says why the verdict line lost points. Each reason matches one deduction in the evaluator.
  const [strongPicks, , strongLeftOut] = clauseGroups.map((group) => group.clauses ?? []);
  const verdictNotes: string[] = [];
  if (evaluation.verdictAlignment !== 'recommended') {
    verdictNotes.push(
      `Strongest case for ${VERDICT_DISPLAY[solution.verdict.recommended]}: ${solution.verdict.caseForRecommended}`
    );
  }
  if (!isClean && evaluation.verdictAlignment !== 'misaligned') {
    if (strongPicks && strongPicks.length < MAX_CLAUSES) {
      verdictNotes.push(
        `Strong conditions you left out: ${strongLeftOut.map((c) => `“${clauseText.get(c.clauseId)}”`).join(' ')}`
      );
    }
    if (evaluation.caught.length + evaluation.misjudged.length === 0) {
      verdictNotes.push('With no real problem in your findings, 3 is the most that a verdict can earn.');
    }
  }

  const outOf = (points: number, most: number) => `${points} of ${most}`;
  const pointLines = [
    ...evaluation.caught.map((f) => ({
      key: f.playerFinding.id,
      text: `Caught: ${f.solutionFinding.title}`,
      points: outOf(f.pointsAwarded, MAX_FINDING_POINTS),
      notes: f.notes,
    })),
    ...evaluation.misjudged.map((f) => ({
      key: f.playerFinding.id,
      text: `Not quite: ${f.solutionFinding.title}`,
      points: outOf(f.pointsAwarded, MAX_FINDING_POINTS),
      notes: f.issues,
    })),
    ...evaluation.missed.map((f) => ({
      key: f.id,
      text: `Missed: ${f.title}`,
      points: outOf(0, MAX_FINDING_POINTS),
      notes: [],
    })),
    ...evaluation.wronglyAccused.map((f) => ({
      key: f.playerFinding.id,
      text: `False alarm: ${evidenceMap.get(f.playerFinding.evidencePartId)}`,
      points: `−${f.penaltyPoints}`,
      notes: [],
    })),
    {
      key: 'verdict',
      text: submission.clauseIds ? 'Verdict and conditions' : 'Verdict',
      points: outOf(evaluation.verdictPoints, evaluation.maxVerdictPoints),
      notes: verdictNotes,
    },
  ];

  const [shownScore, setShownScore] = useState(() =>
    prefersReducedMotion() ? evaluation.normalizedScore : 0
  );
  const [stamped, setStamped] = useState(prefersReducedMotion);

  const { copied, copy } = useCopyText();

  // The score counts up in time with the rising ticks, then the committee stamps it.
  useEffect(() => {
    const timers: number[] = [];
    const steps = Math.min(8, Math.max(4, evaluation.caught.length + 3));
    for (let i = 0; i < steps; i++) {
      timers.push(
        window.setTimeout(() => {
          soundEngine.playScoreEscalationTick(i);
          if (prefersReducedMotion()) return;
          setShownScore(Math.round((evaluation.normalizedScore * (i + 1)) / steps));
        }, 90 + i * 85)
      );
    }
    timers.push(
      window.setTimeout(() => {
        setStamped(true);
        soundEngine.playSealReport();
      }, 90 + steps * 85 + 160)
    );
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [evaluation.caught.length, evaluation.normalizedScore]);

  return (
    <main
      className="opening-curtain"
      aria-labelledby="debrief-hero-title"
      data-testid="debrief-screen"
    >
      <RiskReport caseDef={caseDef} state={state} submission={submission} />

      {/* Theatrical Debrief Masthead */}
      <header className="opening-masthead">
        <p className="whisper-eyebrow">
          PaperMint Risk Committee Review · {caseDef.supplierName}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <PixelMintLogo size={54} />
          <h1 id="debrief-hero-title" className="display-hero">
            CASE DEBRIEF
          </h1>
          <PixelMintSparkle size={18} />
        </div>
        <div className="debrief-score" data-testid="debrief-score">
          <span className="visually-hidden">
            SCORE: {evaluation.normalizedScore} / 100. {scoreGrade(evaluation.normalizedScore)}
          </span>
          <span className="debrief-score__number" aria-hidden="true">
            {shownScore}
          </span>
          <span className="debrief-score__total" aria-hidden="true">
            / 100
          </span>
          <span
            className={`debrief-score__stamp${stamped ? ' debrief-score__stamp--down' : ''}`}
            aria-hidden="true"
          >
            {scoreGrade(evaluation.normalizedScore)}
          </span>
        </div>
        {evaluation.cappedFrom !== undefined && (
          <p data-testid="score-cap" style={{ margin: 0, maxWidth: '60ch', lineHeight: 1.5 }}>
            <strong>Your score was capped at {MISALIGNED_CAP}.</strong> Your report earned{' '}
            {evaluation.cappedFrom}, but the evidence does not support your verdict. The verdict is
            what the client acts on, so a wrong one limits the whole report.
          </p>
        )}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
            flexWrap: 'wrap',
            marginTop: '8px',
          }}
        >
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <span className="pill-tag pill-tag--uv">
              YOUR VERDICT: {VERDICT_DISPLAY[submission.verdict]}
            </span>
            <span className="pill-tag pill-tag--outline">
              REFERENCE VERDICT: {VERDICT_DISPLAY[solution.verdict.recommended]}
            </span>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {nextCase && (
              <button type="button" className="btn-mint" onClick={() => onChooseCase(nextCase)}>
                NEXT CASE →
              </button>
            )}
            <button type="button" className="btn-slate" onClick={() => window.print()}>
              PRINT OR SAVE REPORT (PDF)
            </button>
            <button type="button" className="btn-slate" onClick={onExportMarkdown}>
              EXPORT MY NOTES (.MD)
            </button>
            <button type="button" className="btn-slate" onClick={() => copy(buildShareText(caseDef.title, evaluation))}>
              COPY MY RESULT
            </button>
            <button type="button" className="btn-slate" onClick={onShowTerms}>
              TERMS
            </button>
            <button type="button" className="btn-slate" onClick={onRestartCase}>
              PLAY AGAIN
            </button>
            <button type="button" className="btn-slate" onClick={onShowCases}>
              ALL CASES →
            </button>
          </div>
        </div>
        <CopyNote
          copied={copied}
          copiedNote="Result copied. It has no spoilers, so you can paste it anywhere."
          label="Your result, to copy by hand"
          rows={5}
        />
      </header>

      <section aria-labelledby="points-heading" data-testid="debrief-points">
        <h2 id="points-heading" className="section-title" style={{ marginBottom: '14px' }}>
          Where Your Points Went
        </h2>
        <ul className="points-list">
          {pointLines.map(({ key, text, points, notes }) => (
            <li key={key}>
              <span>
                {text}
                {notes.map((note) => (
                  <small key={note}>{note}</small>
                ))}
              </span>
              <strong>{points}</strong>
            </li>
          ))}
          <li className="points-list__total">
            <span>
              Total
              <small>
                Shown as a score out of 100
                {evaluation.cappedFrom !== undefined && `, capped at ${MISALIGNED_CAP}`}.
                {evaluation.totalScore === 0 && ' A total never goes below 0.'}
              </small>
            </span>
            <strong>
              {evaluation.totalScore} of {evaluation.maxPossibleScore}
            </strong>
          </li>
        </ul>
      </section>

      {/* Summary Colour Tile Strip */}
      <section
        aria-label="Outcome counts"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '16px',
        }}
      >
        <div className="color-tile color-tile--mint debrief-tile-pop" style={{ '--pop-delay': '60ms' } as React.CSSProperties}>
          <div className="mono-kicker">CAUGHT CLEANLY</div>
          <div className="display-section" style={{ marginTop: '6px' }}>
            {evaluation.caught.length}
          </div>
          <div style={{ fontSize: '0.88rem', marginTop: '6px' }}>
            Corroborated across independent sources
          </div>
        </div>

        <div className="color-tile color-tile--amber debrief-tile-pop" style={{ '--pop-delay': '150ms' } as React.CSSProperties}>
          <div className="mono-kicker">MISJUDGED</div>
          <div className="display-section" style={{ marginTop: '6px' }}>
            {evaluation.misjudged.length}
          </div>
          <div style={{ fontSize: '0.88rem', marginTop: '6px' }}>
            Spotted issue with partial proof or misrating
          </div>
        </div>

        <div className="color-tile color-tile--ultraviolet debrief-tile-pop" style={{ '--pop-delay': '240ms' } as React.CSSProperties}>
          <div className="mono-kicker">MISSED</div>
          <div className="display-section" style={{ marginTop: '6px' }}>
            {evaluation.missed.length}
          </div>
          <div style={{ fontSize: '0.88rem', marginTop: '6px' }}>
            Undisclosed gaps not included in report
          </div>
        </div>

        <div className="color-tile color-tile--coral debrief-tile-pop" style={{ '--pop-delay': '330ms' } as React.CSSProperties}>
          <div className="mono-kicker">WRONGLY ACCUSED</div>
          <div className="display-section" style={{ marginTop: '6px' }}>
            {evaluation.wronglyAccused.length}
          </div>
          <div style={{ fontSize: '0.88rem', marginTop: '6px' }}>
            False alarms or unsupported accusations
          </div>
        </div>
      </section>

      <ConfidenceTallyTags tally={tallyConfidence(evaluation)} />

      {step && (
        <section
          aria-labelledby="career-heading"
          data-testid="debrief-career"
          style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
        >
          <h2 id="career-heading" className="section-title">
            Your Career
          </h2>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <span className="pill-tag pill-tag--mint">
              {step.promotedTo ? 'PROMOTED TO' : 'JOB'}: {step.career.title}
            </span>
            <span className="pill-tag pill-tag--outline">
              SALARY: {formatPounds(step.career.salary)}
              {step.raise > 0 && ` (+${formatPounds(step.raise)})`}
            </span>
          </div>
          {step.newTool && (
            <p className="new-tool">
              <strong>New on your desk: {DESK_TOOLS[step.newTool].name}.</strong>{' '}
              {DESK_TOOLS[step.newTool].text}
            </p>
          )}
          <ColleagueQuote note={noteAbout(firstResult, step.career.solved - 1)} />
          <NewSouvenir caseId={caseDef.id} />
        </section>
      )}

      {news && firstResult.verdict && (
        <section aria-labelledby="aftermath-heading">
          <h2 id="aftermath-heading" className="section-title" style={{ marginBottom: '18px' }}>
            What Happened After Your First Report
          </h2>
          <AftermathEmail caseDef={caseDef} verdict={firstResult.verdict} news={news} />
        </section>
      )}

      {earlyShowings.length > 0 && (
        <section aria-labelledby="early-evidence-heading" data-testid="debrief-early-evidence">
          <h2 id="early-evidence-heading" className="section-title" style={{ marginBottom: '8px' }}>
            Evidence You Showed Too Early
          </h2>
          <p style={{ margin: '0 0 18px', color: 'var(--text-secondary)' }}>
            Ask first, so the person commits to an answer. Then show the document that contradicts
            it.
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
              gap: '18px',
            }}
          >
            {earlyShowings.map(({ person, reaction, question, documentIds, recovered }) => (
              <article
                key={`${person.id}:${reaction.id}`}
                style={{
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-card)',
                  padding: '24px',
                  backgroundColor: 'var(--bg-surface)',
                  lineHeight: 1.5,
                }}
              >
                <h3 style={{ margin: '0 0 10px', fontSize: '1.15rem' }}>{person.name}</h3>
                <p style={{ margin: '0 0 8px', color: 'var(--text-muted)' }}>
                  <strong>You showed:</strong>{' '}
                  {documentIds.map((id) => documentTitle.get(id) ?? id).join(' · ')}
                </p>
                <p style={{ margin: '0 0 8px', color: 'var(--text-muted)' }}>
                  <strong>Before asking:</strong> {question.prompt}
                </p>
                <p style={{ margin: 0, color: 'var(--text-muted)' }}>
                  <strong>
                    {recovered ? 'You recovered with another document:' : 'What you did not hear:'}
                  </strong>{' '}
                  “{reaction.reaction}”
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {submission.clauseIds && (
        <section aria-labelledby="clauses-heading" data-testid="debrief-clauses">
          <h2 id="clauses-heading" className="section-title" style={{ marginBottom: '8px' }}>
            Your Conditions
          </h2>
          <p style={{ margin: '0 0 18px', color: 'var(--text-secondary)' }}>
            You used {submission.clauseIds.length} of {MAX_CLAUSES} picks. Verdict and conditions
            together: {evaluation.verdictPoints} of {evaluation.maxVerdictPoints} points.
            {isClean && ' There was no real problem to fix, so your picks cost nothing.'}
            {evaluation.verdictAlignment === 'misaligned' &&
              ' Conditions were the wrong verdict here, so no pick could earn anything.'}
            {!isClean &&
              evaluation.verdictAlignment !== 'misaligned' &&
              evaluation.caught.length + evaluation.misjudged.length === 0 &&
              ' With no real problem in your findings, 3 is the most that they can earn.'}
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
              gap: '18px',
            }}
          >
            {clauseGroups.map(
              ({ title, color, clauses }) =>
                clauses &&
                clauses.length > 0 && (
                  <div
                    key={title}
                    style={{
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-card)',
                      padding: '24px',
                      backgroundColor: 'var(--bg-surface)',
                    }}
                  >
                    <h3 className="mono-kicker" style={{ margin: 0, color }}>
                      {title}
                    </h3>
                    {clauses.map((c) => (
                      <div key={c.clauseId} style={{ marginTop: '14px', lineHeight: 1.5 }}>
                        <strong>{clauseText.get(c.clauseId)}</strong>
                        <p style={{ margin: '4px 0 0', color: 'var(--text-muted)' }}>
                          {c.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                )
            )}
          </div>
        </section>
      )}

      {/* Arguable Verdict & Side-by-Side Rationale Comparison */}
      <section
        aria-labelledby="rationale-comparison-heading"
        style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
      >
        <h2 id="rationale-comparison-heading" className="section-title">
          Verdict Debate &amp; Rationale Comparison
        </h2>
        <details className="fold">
          <summary>COMPARE YOUR REASONS WITH THE MODEL ANSWER</summary>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: '18px',
            }}
          >
            <div
              style={{
                border: '1px solid var(--border-hairline)',
                borderRadius: 'var(--radius-card)',
                padding: '24px',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <div className="mono-kicker" style={{ color: 'var(--accent-mint)', marginBottom: '8px' }}>
                STRONGEST CASE FOR {VERDICT_DISPLAY[solution.verdict.recommended]}
              </div>
              <p style={{ margin: '0 0 16px', lineHeight: 1.55 }}>
                {solution.verdict.caseForRecommended}
              </p>
              {solution.verdict.expectedConditions.length > 0 && (
                <>
                  <div
                    className="mono-timestamp"
                    style={{ color: 'var(--text-secondary)', marginBottom: '6px' }}
                  >
                    KEY REMEDIATION CONDITIONS
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.9rem', lineHeight: 1.5 }}>
                    {solution.verdict.expectedConditions.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <div
              style={{
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-card)',
                padding: '24px',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <div className="mono-kicker" style={{ color: 'var(--accent-amber)', marginBottom: '8px' }}>
                {solution.verdict.arguableAlternative
                  ? `COUNTER-CASE FOR ${VERDICT_DISPLAY[solution.verdict.arguableAlternative]}`
                  : 'WHY THE OTHER VERDICTS FAIL'}
              </div>
              <p style={{ margin: 0, lineHeight: 1.55 }}>{solution.verdict.caseAgainstRecommended}</p>
            </div>
          </div>

          {/* Side-by-side Your Rationale vs Model Rationale */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: '18px',
            }}
          >
            <div
              style={{
                border: '1px solid var(--border-hairline)',
                borderRadius: 'var(--radius-card)',
                padding: '24px',
                backgroundColor: 'var(--bg-canvas)',
              }}
            >
              <div className="mono-kicker" style={{ color: 'var(--text-secondary)', marginBottom: '8px' }}>
                YOUR WRITTEN RATIONALE (SELF-COMPARISON — NOT AUTO-MARKED)
              </div>
              <div className="mono-timestamp" style={{ color: 'var(--accent-mint)', marginBottom: '10px' }}>
                VERDICT FILED: {VERDICT_DISPLAY[submission.verdict]}
              </div>
              {submission.conditions.trim() && (
                <p style={{ margin: '0 0 12px', fontSize: '0.92rem', color: 'var(--text-muted)' }}>
                  <strong>{submission.clauseIds ? 'Your Note' : 'Your Conditions'}:</strong> {submission.conditions}
                </p>
              )}
              <p
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.04rem',
                  lineHeight: 1.6,
                  whiteSpace: 'pre-wrap',
                }}
              >
                {submission.rationale.trim() || 'No written rationale entered.'}
              </p>
            </div>

            <div
              className="paper-surface"
              style={{
                border: '1px solid #cfc8b6',
                boxShadow: '0 3px 0 #dfd9c8, 0 6px 0 #c8c0ab',
                borderRadius: 'var(--radius-card)',
                padding: '24px',
              }}
            >
              <div
                className="mono-kicker"
                style={{ color: 'var(--sheet-ink-secondary)', marginBottom: '8px' }}
              >
                MODEL ANALYST RATIONALE
              </div>
              <div
                className="mono-timestamp"
                style={{ color: 'var(--sheet-ink-muted)', marginBottom: '10px' }}
              >
                REFERENCE CALL: {VERDICT_DISPLAY[solution.verdict.recommended]}
              </div>
              <p
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.04rem',
                  lineHeight: 1.6,
                }}
              >
                {solution.verdict.modelRationale}
              </p>
            </div>
          </div>
        </details>
      </section>

      {/* Detailed Findings Trail: Caught, Misjudged, Missed */}
      <section
        aria-labelledby="findings-trail-heading"
        style={{ overflowWrap: 'anywhere', display: 'flex', flexDirection: 'column', gap: '18px' }}
      >
        <h2 id="findings-trail-heading" className="section-title">
          Findings &amp; Trail of Evidence
        </h2>

        {isClean && (
          <p style={{ margin: 0, lineHeight: 1.55 }}>
            There was nothing to find. This supplier’s paperwork holds up, and a report with no
            findings was the right one.
          </p>
        )}

        {evaluation.caught.map(({ solutionFinding: sf, playerFinding, notes }) => (
          <FindingDebriefCard
            key={sf.id}
            badgeLabel="CAUGHT"
            badgeClass="pill-tag--mint"
            finding={sf}
            playerFinding={playerFinding}
            verdict={submission.verdict}
            sourceNames={sourceNames}
            extraNotes={notes}
          />
        ))}

        {evaluation.misjudged.map(({ solutionFinding: sf, playerFinding, issues }) => (
          <FindingDebriefCard
            key={sf.id}
            badgeLabel="MISJUDGED"
            badgeClass="pill-tag--amber"
            finding={sf}
            playerFinding={playerFinding}
            verdict={submission.verdict}
            sourceNames={sourceNames}
            extraNotes={issues}
          />
        ))}

        {evaluation.missed.map((sf) => (
          <FindingDebriefCard
            key={sf.id}
            badgeLabel="MISSED"
            badgeClass="pill-tag--uv"
            finding={sf}
            verdict={submission.verdict}
            sourceNames={sourceNames}
            extraNotes={[]}
          />
        ))}
      </section>

      {/* Wrongly Accused */}
      {evaluation.wronglyAccused.length > 0 && (
        <section
          aria-labelledby="wrongly-accused-heading"
          style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
        >
          <h2 id="wrongly-accused-heading" className="section-title">
            Wrongly Accused ({evaluation.wronglyAccused.length})
          </h2>
          {evaluation.wronglyAccused.map((wa, idx) => (
            <article
              key={wa.playerFinding.id}
              style={{
                border: '1px solid var(--accent-coral)',
                borderRadius: 'var(--radius-card)',
                padding: '20px 24px',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '10px' }}>
                <span className="pill-tag pill-tag--coral">FALSE ACCUSATION #{idx + 1}</span>
                <ConfidenceTag confidence={wa.playerFinding.confidence} />
                <span className="mono-timestamp" style={{ color: 'var(--text-secondary)' }}>
                  −{wa.penaltyPoints} PTS
                </span>
              </div>
              <p style={{ margin: '0 0 8px', fontSize: '0.93rem', color: 'var(--text-muted)' }}>
                <strong>Your claim:</strong> {claimMap.get(wa.playerFinding.claimPartId)} /{' '}
                {evidenceMap.get(wa.playerFinding.evidencePartId)}
              </p>
              <p style={{ margin: '0 0 8px', lineHeight: 1.5 }}>{wa.reason}</p>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {wa.playerFinding.pinIds.map((pid) => {
                  const meta = pinRegistry.get(pid);
                  return (
                    <span key={pid} className="pill-tag pill-tag--outline">
                      {meta ? `${meta.sourceCode} · ${pinPlace(meta)}` : pid}
                    </span>
                  );
                })}
              </div>
            </article>
          ))}
        </section>
      )}

      {evaluation.duplicates.length > 0 && (
        <section
          aria-labelledby="duplicates-heading"
          style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
        >
          <h2 id="duplicates-heading" className="section-title">
            Reported More Than Once ({evaluation.duplicates.length})
          </h2>
          {evaluation.duplicates.map(({ solutionFinding, playerFinding }) => (
            <article
              key={playerFinding.id}
              style={{
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-card)',
                padding: '20px 24px',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <span className="pill-tag pill-tag--outline">DUPLICATE · 0 PTS</span>
              <p style={{ margin: '10px 0 0', lineHeight: 1.5 }}>
                Another of your findings already covers <strong>{solutionFinding.title}</strong>, so
                this one neither earned nor cost points.
              </p>
            </article>
          ))}
        </section>
      )}

      {/* Benign Red Herrings & Working Controls */}
      <section
        aria-labelledby="controls-herrings-heading"
        style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
      >
        <h2 id="controls-herrings-heading" className="section-title">
          What Turned Out Fine &amp; Controls That Work
        </h2>
        <details className="fold">
          <summary>
            SHOW ALL {solution.falseAlarms.length + solution.workingControls.length}
          </summary>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
              gap: '16px',
            }}
          >
            {solution.falseAlarms.map((fa) => (
              <div
                key={fa.id}
                style={{
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-card)',
                  padding: '20px',
                  backgroundColor: 'var(--bg-surface)',
                }}
              >
                <span className="pill-tag pill-tag--amber">LOOKED BAD · TURNED OUT FINE</span>
                <h3 style={{ margin: '10px 0 8px', fontSize: '1.15rem' }}>{fa.title}</h3>
                <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.5, color: 'var(--text-muted)' }}>
                  {fa.explanation}
                </p>
              </div>
            ))}

            {solution.workingControls.map((wc) => (
              <div
                key={wc.id}
                style={{
                  border: '1px solid var(--accent-mint)',
                  borderRadius: 'var(--radius-card)',
                  padding: '20px',
                  backgroundColor: 'var(--bg-surface)',
                }}
              >
                <span className="pill-tag pill-tag--mint">VERIFIED WORKING CONTROL</span>
                <h3 style={{ margin: '10px 0 8px', fontSize: '1.15rem' }}>{wc.title}</h3>
                <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.5, color: 'var(--text-muted)' }}>
                  {wc.explanation}
                </p>
              </div>
            ))}
          </div>
        </details>
      </section>

      <section id="next-case" className="next-case" aria-labelledby="next-case-heading">
        {nextCase ? (
          <>
            <h2 id="next-case-heading" className="section-title">
              Next on Your Desk
            </h2>
            <p className="next-case__hook">{nextCase.briefLeadText}</p>
            <ul className="case-drawer">
              <li>
                <CaseFolder
                  tile={readTile(cases, nextCase, completedIds, results)}
                  onChooseCase={onChooseCase}
                />
              </li>
            </ul>
          </>
        ) : (
          <>
            <h2 id="next-case-heading" className="section-title">
              The Cabinet Is Empty
            </h2>
            <p className="next-case__hook">
              You have finished every case. The intake tray, on the other hand, is never empty.
            </p>
            <button type="button" className="btn-mint" onClick={onOpenIntake}>
              START A SHIFT AT THE TRAY
            </button>
          </>
        )}
      </section>
    </main>
  );
};

const ConfidenceTag: React.FC<{ confidence?: Confidence }> = ({ confidence }) =>
  confidence ? (
    <span className="pill-tag pill-tag--outline">YOU SAID: {confidence.toUpperCase()}</span>
  ) : null;

const FindingDebriefCard: React.FC<{
  badgeLabel: string;
  badgeClass: string;
  finding: ReturnType<typeof decodeCaseSolution>['findings'][number];
  playerFinding?: PlayerFinding;
  verdict: VerdictChoice;
  sourceNames: ReadonlyMap<string, string>;
  extraNotes: string[];
}> = ({
  badgeLabel,
  badgeClass,
  finding,
  playerFinding,
  verdict,
  sourceNames,
  extraNotes,
}) => {
  const treatmentNotes = playerFinding ? reviewTreatment(playerFinding, verdict) : [];
  return (
  <article
    style={{
      border: '1px solid var(--border-hairline)',
      borderRadius: 'var(--radius-card)',
      padding: '24px',
      backgroundColor: 'var(--bg-surface)',
      display: 'flex',
      flexDirection: 'column',
      gap: '14px',
    }}
  >
    <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
      <span className={`pill-tag ${badgeClass}`}>{badgeLabel}</span>
      <ConfidenceTag confidence={playerFinding?.confidence} />
      <span className="pill-tag pill-tag--outline">
        RISK: {finding.likelihood.toUpperCase()} / {finding.impact.toUpperCase()}
      </span>
      <span className="pill-tag pill-tag--uv">
        NIST CSF 2.0 · {finding.csfSubcategoryId}
      </span>
    </div>

    <h3 style={{ margin: 0, fontSize: '1.35rem' }}>{finding.title}</h3>

    <p style={{ margin: 0, lineHeight: 1.55 }}><Glossed text={finding.debriefNarrative} /></p>

    {extraNotes.length > 0 && (
      <ul
        style={{
          margin: 0,
          paddingLeft: '20px',
          color: 'var(--accent-amber)',
          fontSize: '0.9rem',
        }}
      >
        {extraNotes.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    )}

    <details className="fold">
      <summary>THE EVIDENCE, THE RATING AND THE CONTROLS</summary>
      <div
        style={{
          padding: '12px 16px',
          backgroundColor: 'var(--bg-canvas)',
          borderLeft: '3px solid var(--accent-mint)',
          fontSize: '0.9rem',
        }}
      >
        <strong>{finding.csfSubcategoryId}:</strong> {finding.csfSubcategoryText}
      </div>

      <dl className="debrief-reasons">
        <div>
          <dt>
            <Term name="likelihood">LIKELIHOOD</Term>
          </dt>
          <dd>
            <Glossed text={finding.likelihoodReason} />
          </dd>
        </div>
        <div>
          <dt>
            <Term name="impact">IMPACT</Term>
          </dt>
          <dd>
            <Glossed text={finding.impactReason} />
          </dd>
        </div>
        <div>
          <dt>WHY {CSF_FUNCTION_NAMES[finding.csfFunction].toUpperCase()}</dt>
          <dd>{CSF_GUIDE[finding.csfSubcategoryId].why}</dd>
        </div>
        <div>
          <dt>
            CLOSEST <Term name="ISO 27001">ISO 27001:2022</Term> CONTROLS
          </dt>
          <dd>{CSF_GUIDE[finding.csfSubcategoryId].iso.join('; ')}</dd>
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
              YOUR <Term name="risk treatment">PLAN</Term>
            </dt>
            <dd>
              {playerFinding.treatment && `${TREATMENTS[playerFinding.treatment]}. `}
              {treatmentNotes.join(' ')}
            </dd>
          </div>
        )}
      </dl>

      <div>
        <div className="mono-timestamp" style={{ color: 'var(--text-secondary)', marginBottom: '8px' }}>
          INDEPENDENT EVIDENCE TRAIL
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '10px',
          }}
        >
          {finding.evidenceGroups.map((grp) => (
            <div
              key={grp.sourceId}
              style={{
                padding: '12px',
                borderRadius: '12px',
                border: '1px solid var(--border-quiet)',
                backgroundColor: 'var(--bg-canvas)',
                fontSize: '0.86rem',
                lineHeight: 1.45,
              }}
            >
              <div className="mono-timestamp" style={{ color: 'var(--accent-mint)', marginBottom: '4px' }}>
                {sourceNames.get(grp.sourceId) ?? grp.sourceId}
              </div>
              {grp.explanation}
            </div>
          ))}
        </div>
      </div>
    </details>
  </article>
  );
};
