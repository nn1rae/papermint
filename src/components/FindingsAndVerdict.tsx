import React, { useEffect, useState } from 'react';
import type {
  CaseDefinition,
  Confidence,
  GameState,
  NistCsfFunction,
  PlayerFinding,
  RiskLevel,
  StatementOption,
  VerdictChoice,
} from '../engine/types';
import { CLAUSE_STAKE, CONFIDENCE_STAKES, MAX_CLAUSES } from '../engine/evaluator';
import { PixelMintLeaf } from './PixelMintIcons';

interface FindingsAndVerdictProps {
  caseDef: CaseDefinition;
  state: GameState;
  preselectedPinIds: string[] | null;
  onClearPreselectedPins: () => void;
  onSaveFinding: (finding: PlayerFinding) => void;
  onDeleteFinding: (findingId: string) => void;
  onUpdateDraftDecision: (patch: {
    draftVerdict?: VerdictChoice;
    draftConditions?: string;
    draftClauseIds?: string[];
    draftRationale?: string;
  }) => void;
  onSubmitFinalReport: () => void;
  onGoToBoard: () => void;
}

const CSF_FUNCTIONS: { code: NistCsfFunction; label: string }[] = [
  { code: 'GV', label: 'GV · GOVERN' },
  { code: 'ID', label: 'ID · IDENTIFY' },
  { code: 'PR', label: 'PR · PROTECT' },
  { code: 'DE', label: 'DE · DETECT' },
  { code: 'RS', label: 'RS · RESPOND' },
  { code: 'RC', label: 'RC · RECOVER' },
];

const RISK_LEVELS: RiskLevel[] = ['low', 'medium', 'high'];

const CONFIDENCE_LEVELS: { value: Confidence; odds: string }[] = [
  { value: 'hunch', odds: 'Under 50% sure' },
  { value: 'likely', odds: '50 to 80% sure' },
  { value: 'certain', odds: 'Over 80% sure' },
];

// Clauses are sentences, so they drop the button font's capitals and centring.
const CLAUSE_BUTTON_STYLE: React.CSSProperties = {
  justifyContent: 'flex-start',
  padding: '12px 16px',
  textAlign: 'left',
  textTransform: 'none',
  whiteSpace: 'normal',
  fontFamily: 'inherit',
  fontSize: '0.95rem',
  letterSpacing: 'normal',
  lineHeight: 1.45,
};

// Cases list parts in matching topic order, so showing file order would hint at which parts belong together.
const alphabetical = (options: StatementOption[]) =>
  [...options].sort((a, b) => a.text.localeCompare(b.text, 'en'));

export const FindingsAndVerdict: React.FC<FindingsAndVerdictProps> = ({
  caseDef,
  state,
  preselectedPinIds,
  onClearPreselectedPins,
  onSaveFinding,
  onDeleteFinding,
  onUpdateDraftDecision,
  onSubmitFinalReport,
  onGoToBoard,
}) => {
  const claimOptions = alphabetical(caseDef.statementParts.claims);
  const evidenceOptions = alphabetical(caseDef.statementParts.evidence);
  const impactOptions = alphabetical(caseDef.statementParts.impacts);
  const clauseOptions = alphabetical(caseDef.clauses ?? []);
  const chosenClauseIds = state.draftClauseIds ?? [];
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedPins, setSelectedPins] = useState<string[]>([]);
  const [claimPartId, setClaimPartId] = useState<string>(
    claimOptions[0]?.id ?? ''
  );
  const [evidencePartId, setEvidencePartId] = useState<string>(
    evidenceOptions[0]?.id ?? ''
  );
  const [impactPartId, setImpactPartId] = useState<string>(
    impactOptions[0]?.id ?? ''
  );
  const [likelihood, setLikelihood] = useState<RiskLevel>('medium');
  const [impact, setImpact] = useState<RiskLevel>('high');
  const [csfFunction, setCsfFunction] = useState<NistCsfFunction>('PR');
  const [confidence, setConfidence] = useState<Confidence>('likely');
  const [confirmingSubmit, setConfirmingSubmit] = useState<boolean>(false);

  useEffect(() => {
    if (preselectedPinIds && preselectedPinIds.length > 0) {
      setEditingId(null);
      setSelectedPins(preselectedPinIds);
      onClearPreselectedPins();
    }
  }, [preselectedPinIds, onClearPreselectedPins]);

  const claimMap = new Map(claimOptions.map((c) => [c.id, c.text]));
  const evidenceMap = new Map(evidenceOptions.map((e) => [e.id, e.text]));
  const impactMap = new Map(impactOptions.map((m) => [m.id, m.text]));
  const pinMap = new Map(state.pins.map((p) => [p.pinId, p]));

  const togglePinForFinding = (pinId: string) => {
    setSelectedPins((prev) =>
      prev.includes(pinId) ? prev.filter((id) => id !== pinId) : [...prev, pinId]
    );
  };

  const resetForm = () => {
    setEditingId(null);
    setSelectedPins([]);
    setClaimPartId(claimOptions[0]?.id ?? '');
    setEvidencePartId(evidenceOptions[0]?.id ?? '');
    setImpactPartId(impactOptions[0]?.id ?? '');
    setLikelihood('medium');
    setImpact('high');
    setCsfFunction('PR');
    setConfidence('likely');
  };

  const handleLoadForEdit = (finding: PlayerFinding) => {
    setEditingId(finding.id);
    setSelectedPins(finding.pinIds.filter((id) => pinMap.has(id)));
    setClaimPartId(finding.claimPartId);
    setEvidencePartId(finding.evidencePartId);
    setImpactPartId(finding.impactPartId);
    setLikelihood(finding.likelihood);
    setImpact(finding.impact);
    setCsfFunction(finding.csfFunction);
    setConfidence(finding.confidence ?? 'likely');
  };

  const canSaveFinding =
    selectedPins.length >= 2 &&
    Boolean(claimPartId) &&
    Boolean(evidencePartId) &&
    Boolean(impactPartId) &&
    !state.submission;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSaveFinding) return;
    onSaveFinding({
      id: editingId ?? `finding-${Date.now()}`,
      pinIds: selectedPins,
      claimPartId,
      evidencePartId,
      impactPartId,
      likelihood,
      impact,
      csfFunction,
      confidence,
    });
    resetForm();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
      {/* Recorded Findings List */}
      <section aria-labelledby="recorded-findings-heading">
        <div className="section-header-row">
          <div>
            <h2 id="recorded-findings-heading" className="section-title">
              Recorded Findings ({state.findings.length})
            </h2>
            <p className="section-subtitle">
              Each finding joins at least two supporting pins to a structured statement, risk
              rating, and NIST CSF 2.0 function.
            </p>
          </div>
        </div>

        {state.findings.length === 0 ? (
          <div
            style={{
              border: '1px solid var(--border-quiet)',
              borderRadius: 'var(--radius-card)',
              padding: '24px',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-secondary)',
            }}
          >
            No findings recorded yet. Use the builder below to join two or more pins to an
            assembled risk statement, or submit zero findings if you believe the supplier’s
            paperwork is completely accurate.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {state.findings.map((f, idx) => (
              <article
                key={f.id}
                style={{
                  border: '1px solid var(--border-hairline)',
                  borderRadius: 'var(--radius-card)',
                  padding: '20px 24px',
                  backgroundColor: 'var(--bg-surface)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '10px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <span className="pill-tag pill-tag--mint">FINDING #{idx + 1}</span>
                    <span className="pill-tag pill-tag--uv">NIST CSF 2.0 · {f.csfFunction}</span>
                    <span className="pill-tag pill-tag--outline">
                      LIKELIHOOD: {f.likelihood.toUpperCase()} · IMPACT: {f.impact.toUpperCase()}
                    </span>
                    {f.confidence && (
                      <span className="pill-tag pill-tag--outline">
                        CONFIDENCE: {f.confidence.toUpperCase()}
                      </span>
                    )}
                  </div>

                  {!state.submission && (
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        type="button"
                        className="btn-slate"
                        onClick={() => handleLoadForEdit(f)}
                      >
                        EDIT
                      </button>
                      <button
                        type="button"
                        className="btn-slate"
                        onClick={() => onDeleteFinding(f.id)}
                      >
                        REMOVE
                      </button>
                    </div>
                  )}
                </div>

                <div style={{ fontSize: '0.95rem', lineHeight: 1.55 }}>
                  <p style={{ margin: '0 0 6px' }}>
                    <strong>Claimed:</strong> {claimMap.get(f.claimPartId)}
                  </p>
                  <p style={{ margin: '0 0 6px' }}>
                    <strong>Evidence shows:</strong> {evidenceMap.get(f.evidencePartId)}
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>Why it matters:</strong> {impactMap.get(f.impactPartId)}
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    gap: '8px',
                    flexWrap: 'wrap',
                    paddingTop: '10px',
                    borderTop: '1px solid var(--border-quiet)',
                  }}
                >
                  {f.pinIds.map((pid) => {
                    const p = pinMap.get(pid);
                    return (
                      <span key={pid} className="pill-tag pill-tag--outline">
                        {p ? `${p.sourceCode} · ${p.contextLabel}` : pid}
                      </span>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Finding Assembly Form */}
      {!state.submission && (
        <section
          aria-labelledby="finding-builder-heading"
          className="liquid-glass"
          style={{
            borderRadius: 'var(--radius-feature)',
            padding: '28px',
          }}
        >
          <div className="mono-kicker" style={{ color: 'var(--accent-mint)' }}>
            <PixelMintLeaf size={12} />{' '}
            {editingId ? 'EDITING EXISTING FINDING' : 'ASSEMBLE NEW FINDING'}
          </div>
          <h2 id="finding-builder-heading" className="section-title" style={{ margin: '4px 0 20px' }}>
            Finding Statement Builder
          </h2>

          <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
            {/* Step 1: Select >= 2 Pins */}
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  marginBottom: '10px',
                  flexWrap: 'wrap',
                  gap: '8px',
                }}
              >
                <label className="mono-kicker">
                  1. ATTACH SUPPORTING PINS ({selectedPins.length} SELECTED — MINIMUM 2)
                </label>
                {state.pins.length < 2 && (
                  <button type="button" className="btn-slate" onClick={onGoToBoard}>
                    NEED MORE PINS? OPEN EVIDENCE →
                  </button>
                )}
              </div>

              {state.pins.length === 0 ? (
                <div
                  style={{
                    padding: '16px',
                    border: '1px dashed var(--border-subtle)',
                    borderRadius: 'var(--radius-input)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  You have no pins on your Evidence Board yet. Pin at least two items from
                  documents or interviews to assemble a finding.
                </div>
              ) : (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                    gap: '10px',
                    maxHeight: '240px',
                    overflowY: 'auto',
                    padding: '4px',
                  }}
                >
                  {state.pins.map((pin) => {
                    const checked = selectedPins.includes(pin.pinId);
                    return (
                      <button
                        key={pin.pinId}
                        type="button"
                        aria-pressed={checked}
                        onClick={() => togglePinForFinding(pin.pinId)}
                        style={{
                          textAlign: 'left',
                          padding: '12px',
                          borderRadius: '12px',
                          border: checked
                            ? '2px solid var(--accent-mint)'
                            : '1px solid var(--border-quiet)',
                          backgroundColor: checked ? 'var(--bg-slate)' : 'var(--bg-canvas)',
                          color: 'var(--text-primary)',
                          cursor: 'pointer',
                        }}
                      >
                        <div className="mono-timestamp" style={{ color: 'var(--accent-mint)' }}>
                          {checked ? '✓ ATTACHED · ' : '+ '}
                          [{pin.sourceCode}] {pin.contextLabel}
                        </div>
                        <div
                          style={{
                            fontSize: '0.82rem',
                            color: 'var(--text-muted)',
                            marginTop: '4px',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                          }}
                        >
                          {pin.text}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Step 2: 3 Statement Parts */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label
                  htmlFor="claim-part-select"
                  className="mono-kicker"
                  style={{ display: 'block', marginBottom: '6px' }}
                >
                  2A. WHAT WAS CLAIMED
                </label>
                <select
                  id="claim-part-select"
                  className="dd-select"
                  value={claimPartId}
                  onChange={(e) => setClaimPartId(e.target.value)}
                >
                  {claimOptions.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.text}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="evidence-part-select"
                  className="mono-kicker"
                  style={{ display: 'block', marginBottom: '6px' }}
                >
                  2B. WHAT THE EVIDENCE SHOWS
                </label>
                <select
                  id="evidence-part-select"
                  className="dd-select"
                  value={evidencePartId}
                  onChange={(e) => setEvidencePartId(e.target.value)}
                >
                  {evidenceOptions.map((ev) => (
                    <option key={ev.id} value={ev.id}>
                      {ev.text}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="impact-part-select"
                  className="mono-kicker"
                  style={{ display: 'block', marginBottom: '6px' }}
                >
                  2C. WHY IT MATTERS
                </label>
                <select
                  id="impact-part-select"
                  className="dd-select"
                  value={impactPartId}
                  onChange={(e) => setImpactPartId(e.target.value)}
                >
                  {impactOptions.map((im) => (
                    <option key={im.id} value={im.id}>
                      {im.text}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Live Statement Preview */}
            <div
              style={{
                padding: '16px 20px',
                backgroundColor: 'var(--bg-canvas)',
                borderLeft: '3px solid var(--accent-mint)',
                fontFamily: 'var(--font-serif)',
                fontSize: '1.02rem',
                lineHeight: 1.55,
              }}
            >
              <div
                className="mono-timestamp"
                style={{ color: 'var(--text-secondary)', marginBottom: '6px' }}
              >
                ASSEMBLED STATEMENT PREVIEW
              </div>
              {claimMap.get(claimPartId)} {evidenceMap.get(evidencePartId)}{' '}
              {impactMap.get(impactPartId)}
            </div>

            {/* Step 3: Risk Rating & NIST CSF 2.0 Function */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                gap: '16px',
              }}
            >
              <div>
                <span className="mono-kicker" style={{ display: 'block', marginBottom: '8px' }}>
                  3A. LIKELIHOOD
                </span>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {RISK_LEVELS.map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      className={likelihood === lvl ? 'btn-mint' : 'btn-slate'}
                      onClick={() => setLikelihood(lvl)}
                      style={{ flex: 1, padding: '8px 10px' }}
                    >
                      {lvl.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="mono-kicker" style={{ display: 'block', marginBottom: '8px' }}>
                  3B. IMPACT
                </span>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {RISK_LEVELS.map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      className={impact === lvl ? 'btn-mint' : 'btn-slate'}
                      onClick={() => setImpact(lvl)}
                      style={{ flex: 1, padding: '8px 10px' }}
                    >
                      {lvl.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="csf-function-select"
                  className="mono-kicker"
                  style={{ display: 'block', marginBottom: '8px' }}
                >
                  3C. NIST CSF 2.0 FUNCTION
                </label>
                <select
                  id="csf-function-select"
                  className="dd-select"
                  value={csfFunction}
                  onChange={(e) => setCsfFunction(e.target.value as NistCsfFunction)}
                >
                  {CSF_FUNCTIONS.map((fn) => (
                    <option key={fn.code} value={fn.code}>
                      {fn.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div role="group" aria-labelledby="confidence-label">
              <span
                id="confidence-label"
                className="mono-kicker"
                style={{ display: 'block', marginBottom: '8px' }}
              >
                4. HOW SURE ARE YOU?
              </span>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                  gap: '10px',
                }}
              >
                {CONFIDENCE_LEVELS.map(({ value, odds }) => (
                  <button
                    key={value}
                    type="button"
                    className={confidence === value ? 'btn-mint' : 'btn-slate'}
                    aria-pressed={confidence === value}
                    onClick={() => setConfidence(value)}
                    style={{ flexDirection: 'column', gap: '4px', padding: '10px' }}
                  >
                    <span>{value.toUpperCase()}</span>
                    <span style={{ fontSize: '0.75rem', textTransform: 'none' }}>
                      {odds} · right +{CONFIDENCE_STAKES[value].right}, wrong −
                      {CONFIDENCE_STAKES[value].wrong}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
              <button type="submit" className="btn-mint" disabled={!canSaveFinding}>
                {editingId ? 'UPDATE FINDING' : 'ADD FINDING TO REPORT'}
              </button>
              {editingId && (
                <button type="button" className="btn-slate" onClick={resetForm}>
                  CANCEL EDIT
                </button>
              )}
              {selectedPins.length < 2 && (
                <span className="mono-timestamp" style={{ color: 'var(--text-secondary)' }}>
                  SELECT AT LEAST {2 - selectedPins.length} MORE PIN
                  {2 - selectedPins.length === 1 ? '' : 'S'} TO ENABLE SAVE
                </span>
              )}
            </div>
          </form>
        </section>
      )}

      {/* Final Decision & Submission Section */}
      <section
        aria-labelledby="final-decision-heading"
        style={{
          border: '2px solid var(--border-hairline)',
          borderRadius: 'var(--radius-feature)',
          padding: '32px',
          backgroundColor: 'var(--bg-canvas)',
        }}
      >
        <div className="mono-kicker" style={{ color: 'var(--accent-mint)' }}>
          FINAL COMMITTEE RECOMMENDATION · SUBMITTED ONCE
        </div>
        <h2 id="final-decision-heading" className="section-title" style={{ margin: '6px 0 20px' }}>
          Supplier Verdict &amp; Executive Rationale
        </h2>

        <div
          role="radiogroup"
          aria-label="Supplier risk verdict"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '14px',
            marginBottom: '22px',
          }}
        >
          {(
            [
              {
                value: 'approve',
                title: 'APPROVE',
                desc: 'Controls meet risk appetite without blocking pre-conditions.',
              },
              {
                value: 'approve_with_conditions',
                title: 'APPROVE WITH CONDITIONS',
                desc: 'Proceed only subject to binding remediation milestones.',
              },
              {
                value: 'reject',
                title: 'REJECT',
                desc: 'Unacceptable risk exposure or material misrepresentation.',
              },
            ] as const
          ).map((opt) => {
            const active = state.draftVerdict === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                role="radio"
                aria-checked={active}
                disabled={Boolean(state.submission)}
                onClick={() => onUpdateDraftDecision({ draftVerdict: opt.value })}
                style={{
                  textAlign: 'left',
                  padding: '20px',
                  borderRadius: 'var(--radius-card)',
                  border: active
                    ? '2px solid var(--accent-mint)'
                    : '1px solid var(--border-subtle)',
                  backgroundColor: active ? 'var(--accent-mint)' : 'var(--bg-surface)',
                  color: active ? 'var(--text-black)' : 'var(--text-primary)',
                  cursor: 'pointer',
                }}
              >
                <div className="mono-kicker" style={{ marginBottom: '6px' }}>
                  {active ? '● SELECTED VERDICT' : '○ SELECT'}
                </div>
                <div style={{ fontWeight: 700, fontSize: '1.15rem', marginBottom: '6px' }}>
                  {opt.title}
                </div>
                <div
                  style={{
                    fontSize: '0.85rem',
                    color: active ? 'var(--text-inverted)' : 'var(--text-secondary)',
                  }}
                >
                  {opt.desc}
                </div>
              </button>
            );
          })}
        </div>

        {state.draftVerdict === 'approve_with_conditions' && (
          <div style={{ marginBottom: '20px' }}>
            {clauseOptions.length > 0 && (
              <div role="group" aria-labelledby="clauses-label" style={{ marginBottom: '20px' }}>
                <span
                  id="clauses-label"
                  className="mono-kicker"
                  style={{ display: 'block', color: 'var(--accent-mint)' }}
                >
                  BINDING CONDITIONS · {chosenClauseIds.length} OF {MAX_CLAUSES} PICKED
                </span>
                <p
                  style={{
                    margin: '8px 0 12px',
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  The supplier will accept up to {MAX_CLAUSES} clauses. A strong one fixes a real
                  problem in a way you can check. Each pick that is weak or left empty costs{' '}
                  {CLAUSE_STAKE} points.
                </p>
                <div style={{ display: 'grid', gap: '8px' }}>
                  {clauseOptions.map((clause) => {
                    const chosen = chosenClauseIds.includes(clause.id);
                    return (
                      <button
                        key={clause.id}
                        type="button"
                        className={chosen ? 'btn-mint' : 'btn-slate'}
                        aria-pressed={chosen}
                        disabled={
                          Boolean(state.submission) ||
                          (!chosen && chosenClauseIds.length >= MAX_CLAUSES)
                        }
                        onClick={() =>
                          onUpdateDraftDecision({
                            draftClauseIds: chosen
                              ? chosenClauseIds.filter((id) => id !== clause.id)
                              : [...chosenClauseIds, clause.id],
                          })
                        }
                        style={CLAUSE_BUTTON_STYLE}
                      >
                        {clause.text}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            <label
              htmlFor="conditions-textarea"
              className="mono-kicker"
              style={{ display: 'block', marginBottom: '8px' }}
            >
              NOTE ON CONDITIONS (OPTIONAL, NOT SCORED)
            </label>
            <textarea
              id="conditions-textarea"
              className="dd-textarea"
              rows={3}
              disabled={Boolean(state.submission)}
              placeholder="Anything else the contract should say..."
              value={state.draftConditions}
              onChange={(e) => onUpdateDraftDecision({ draftConditions: e.target.value })}
            />
          </div>
        )}

        <div style={{ marginBottom: '24px' }}>
          <label
            htmlFor="rationale-textarea"
            className="mono-kicker"
            style={{ display: 'block', marginBottom: '8px' }}
          >
            WRITTEN EXECUTIVE RATIONALE (COMPARED BESIDE MODEL ANSWER IN DEBRIEF)
          </label>
          <textarea
            id="rationale-textarea"
            className="dd-textarea"
            rows={5}
            disabled={Boolean(state.submission)}
            placeholder="Summarise the key risks, verified controls, and why your verdict is proportionate..."
            value={state.draftRationale}
            onChange={(e) => onUpdateDraftDecision({ draftRationale: e.target.value })}
          />
        </div>

        {!state.submission && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '16px',
              paddingTop: '18px',
              borderTop: '1px solid var(--border-quiet)',
            }}
          >
            <span className="mono-timestamp" style={{ color: 'var(--text-secondary)' }}>
              {state.findings.length} FINDING{state.findings.length === 1 ? '' : 'S'} ATTACHED ·
              VERDICT: {state.draftVerdict.replace(/_/g, ' ').toUpperCase()}
            </span>

            {!confirmingSubmit ? (
              <button
                type="button"
                className="btn-mint"
                onClick={() => setConfirmingSubmit(true)}
              >
                SUBMIT FINAL REPORT →
              </button>
            ) : (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  flexWrap: 'wrap',
                  padding: '10px 14px',
                  border: '1px solid var(--accent-mint)',
                  borderRadius: 'var(--radius-card)',
                }}
              >
                <span className="mono-timestamp" style={{ color: 'var(--accent-mint)' }}>
                  LOCK &amp; FILE REPORT? CANNOT BE UNDONE.
                </span>
                <button type="button" className="btn-mint" onClick={onSubmitFinalReport}>
                  CONFIRM &amp; SEAL REPORT
                </button>
                <button
                  type="button"
                  className="btn-slate"
                  onClick={() => setConfirmingSubmit(false)}
                >
                  BACK
                </button>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
