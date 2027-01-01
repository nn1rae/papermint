import React from 'react';
import { createPortal } from 'react-dom';
import { VERDICT_LABELS } from '../engine/evaluator';
import { CSF_FUNCTION_NAMES } from '../engine/frameworks';
import { buildPinRegistry, pinLabel } from '../engine/pinRegistry';
import { DUE_DATES, riskLevel, RISK_OWNERS, TREATMENTS } from '../engine/treatment';
import { runOf, wordsIn } from '../engine/underline';
import type { CaseDefinition, GameState, PlayerFinding, PlayerSubmission } from '../engine/types';

interface RiskReportProps {
  caseDef: CaseDefinition;
  state: GameState;
  submission: PlayerSubmission;
}

const LEVELS = { high: 2, medium: 1, low: 0 } as const;

/**
 * The player's own report as a printable page with a summary and a risk register. It exists only
 * on paper: the screen hides it. It holds no model answers.
 */
export const RiskReport: React.FC<RiskReportProps> = ({ caseDef, state, submission }) => {
  const pinRegistry = buildPinRegistry(caseDef);
  const evidence = new Map(caseDef.statementParts.evidence.map((e) => [e.id, e.text]));
  const impacts = new Map(caseDef.statementParts.impacts.map((m) => [m.id, m.text]));
  const risks = state.findings
    .flatMap((f) => (f.brief ? [] : [{ ...f, level: riskLevel(f.likelihood, f.impact) }]))
    .sort((a, b) => LEVELS[b.level] - LEVELS[a.level]);
  const briefs = state.findings.filter((f) => f.brief);
  const sources = (pinIds: readonly string[]) =>
    [...new Set(pinIds.map((id) => pinRegistry.get(id)?.sourceTitle ?? id))].join('; ');
  const quotes = ({ pinIds, underlined }: PlayerFinding) =>
    pinIds.flatMap((id) => {
      const pin = pinRegistry.get(id);
      const run = pin && runOf(pin.text, underlined?.[id]);
      if (!run) return [];
      const words = wordsIn(pin.text);
      return (
        <small key={id}>
          “{run[0] > 0 && '… '}
          <u>{words.slice(run[0], run[1] + 1).join(' ')}</u>
          {run[1] < words.length - 1 && ' …'}” {pinLabel(pin)}
        </small>
      );
    });
  const hasQuotes = state.findings.some((f) => quotes(f).length > 0);
  const count = (level: keyof typeof LEVELS) => risks.filter((r) => r.level === level).length;
  const clauses = (caseDef.clauses ?? []).filter((c) => submission.clauseIds?.includes(c.id));
  const line = pinRegistry.get(submission.decidingPinId ?? '');
  const note = submission.verdict === 'approve_with_conditions' ? submission.conditions.trim() : '';

  return createPortal(
    <article className="risk-report" data-testid="risk-report">
      <p className="risk-report__notice">Fictional company, created for a training game (PaperMint)</p>
      <h1>Third-Party Risk Assessment: {caseDef.supplierName}</h1>
      {caseDef.replayVersion && <p>Fresh version · {caseDef.replayVersion}</p>}
      <p>
        <strong>Client:</strong> {caseDef.clientOrganisation}
        <br />
        <strong>Service:</strong> {caseDef.proposedService}
        <br />
        <strong>Data in scope:</strong> {caseDef.dataHeldSummary}
      </p>

      <h2>Executive summary</h2>
      <p>
        <strong>Recommendation: {VERDICT_LABELS[submission.verdict]}.</strong>{' '}
        {risks.length === 0
          ? 'The assessment recorded no risks.'
          : `The assessment recorded ${risks.length} risk${risks.length === 1 ? '' : 's'}: ${count('high')} high, ${count('medium')} medium and ${count('low')} low.`}
        {briefs.length > 0 && ` ${briefs.length} more ${briefs.length === 1 ? 'is' : 'are'} listed in brief, without a rating.`}
      </p>
      {submission.rationale.trim() && (
        <p style={{ whiteSpace: 'pre-wrap' }}>{submission.rationale.trim()}</p>
      )}

      {line && (
        <p>
          <strong>The line that decides it:</strong> {line.text} <small>{pinLabel(line)}</small>
        </p>
      )}

      {(clauses.length > 0 || note) && (
        <>
          <h2>Conditions</h2>
          <ul>
            {clauses.map((c) => (
              <li key={c.id}>{c.text}</li>
            ))}
            {note && <li>{note}</li>}
          </ul>
        </>
      )}

      {risks.length > 0 && (
        <>
          <h2>Risk register</h2>
          <table>
            <thead>
              <tr>
                <th>Ref</th>
                <th>Risk and evidence</th>
                <th>Rating</th>
                <th>NIST CSF 2.0</th>
                <th>Treatment</th>
                <th>Owner</th>
                <th>Due</th>
                <th>Residual</th>
              </tr>
            </thead>
            <tbody>
              {risks.map((r, i) => (
                <tr key={r.id}>
                  <td>R{i + 1}</td>
                  <td>
                    {evidence.get(r.evidencePartId)} {impacts.get(r.impactPartId)}
                    {quotes(r)}
                    <small>
                      Sources: {sources(r.pinIds)}
                    </small>
                  </td>
                  <td>
                    <strong>{r.level}</strong>
                    <small>
                      Likelihood {r.likelihood}, impact {r.impact}
                    </small>
                  </td>
                  <td>{CSF_FUNCTION_NAMES[r.csfFunction]}</td>
                  <td>{r.treatment ? TREATMENTS[r.treatment].split(':')[0] : 'Not decided'}</td>
                  <td>{r.owner ? RISK_OWNERS[r.owner] : 'Not decided'}</td>
                  <td>{r.due ? DUE_DATES[r.due] : 'Not decided'}</td>
                  <td>{r.residual ?? 'Not decided'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {briefs.length > 0 && (
        <>
          <h2>Also found, in brief</h2>
          <ul>
            {briefs.map((f) => (
              <li key={f.id}>
                {evidence.get(f.evidencePartId)} {quotes(f)}
                <small>Sources: {sources(f.pinIds)}</small>
              </li>
            ))}
          </ul>
        </>
      )}

      {hasQuotes && <p>Underlining ours. “…” marks words left out.</p>}
    </article>,
    document.body
  );
};
