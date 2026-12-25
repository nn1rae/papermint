import React, { useEffect, useMemo, useRef, useState } from 'react';
import type {
  BoardPin,
  CaseDefinition,
  Confidence,
  FindingDraft,
  GameState,
  NistCsfFunction,
  PlayerFinding,
  RiskLevel,
  StatementOption,
  VerdictChoice,
} from '../engine/types';
import { soundEngine } from '../engine/audio';
import { CSF_FUNCTION_NAMES, CSF_FUNCTION_SCOPE } from '../engine/frameworks';
import { CLAUSE_STAKE, CONFIDENCE_STAKES, MAX_CLAUSES } from '../engine/evaluator';
import { buildPinRegistry, pinLabel, pinPlace } from '../engine/pinRegistry';
import { DUE_DATES, RISK_OWNERS, TREATMENTS } from '../engine/treatment';
import type { ConfirmRequest } from './ConfirmDialog';
import { Term } from './Glossary';
import { PixelMintLeaf } from './PixelMintIcons';
import { useScreenFocus } from './useScreenFocus';

interface FindingsAndVerdictProps {
  caseDef: CaseDefinition;
  state: GameState;
  onAskFirst: (request: ConfirmRequest) => void;
  onSaveFinding: (finding: PlayerFinding) => void;
  onDeleteFinding: (findingId: string) => void;
  onUpdateDraft: (patch: {
    draftFinding?: FindingDraft;
    draftVerdict?: VerdictChoice;
    draftConditions?: string;
    draftClauseIds?: string[];
    draftRationale?: string;
  }) => void;
  onSubmitFinalReport: () => void;
  onGoToBoard: () => void;
}

const CSF_FUNCTIONS = (Object.keys(CSF_FUNCTION_NAMES) as NistCsfFunction[]).map((code) => ({
  code,
  label: `${code} · ${CSF_FUNCTION_NAMES[code].toUpperCase()}: ${CSF_FUNCTION_SCOPE[code]}`,
}));

const RISK_LEVELS: RiskLevel[] = ['low', 'medium', 'high'];

// The same in every case, so the scale never hints at an answer.
const LIKELIHOOD_SCALE =
  'Low: unlikely as things are. Medium: it could happen, but not every time. High: it is happening, or nothing would stop it.';
const IMPACT_SCALE =
  'Low: a nuisance. Medium: real harm, but limited or able to be put right. High: people in danger, a loss that cannot be undone, or a failure at the main job.';

const CONFIDENCE_LEVELS: { value: Confidence; odds: string }[] = [
  { value: 'hunch', odds: 'Under 50% sure' },
  { value: 'likely', odds: '50 to 80% sure' },
  { value: 'certain', odds: 'Over 80% sure' },
];

const RESIDUAL_LEVELS = { low: 'Low', medium: 'Medium', high: 'High' } as const;

/** One part of the statement. It starts empty, so an untouched menu never answers for the player. */
const StatementSelect: React.FC<{
  id: string;
  label: string;
  value: string;
  options: StatementOption[];
  onChange: (value: string) => void;
}> = ({ id, label, value, options, onChange }) => {
  const [filter, setFilter] = useState('');
  const words = filter.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = options.filter((o) => words.every((w) => o.text.toLowerCase().includes(w)));
  // The choice stays listed, or the menu would look empty while the finding still holds it.
  const shown = options.filter((o) => o.id === value || matches.includes(o));
  return (
    <div>
      <label htmlFor={id} className="mono-kicker" style={{ display: 'block', marginBottom: '6px' }}>
        {label}
      </label>
      <input
        type="search"
        className="dd-input"
        style={{ marginBottom: '6px' }}
        aria-label={`Filter by word: ${label}`}
        placeholder="Filter by word"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        // Enter would submit the whole finding.
        onKeyDown={(e) => e.key === 'Enter' && e.preventDefault()}
      />
      <select
        id={id}
        className="dd-select"
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          setFilter('');
        }}
      >
        <option value="">
          {words.length === 0 ? 'Choose…' : `Choose… (${matches.length} of ${options.length} match)`}
        </option>
        {shown.map((option) => (
          <option key={option.id} value={option.id}>
            {option.text}
          </option>
        ))}
      </select>
    </div>
  );
};

/** One optional choice in the treatment plan. */
function PlanSelect<Key extends string>({
  id,
  term,
  label,
  value,
  options,
  onChange,
}: {
  id: string;
  term?: string;
  label: string;
  value?: Key;
  options: Record<Key, string>;
  onChange: (value?: Key) => void;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mono-kicker"
        style={{ display: 'block', marginBottom: '6px' }}
      >
        {term ? <Term name={term}>{label}</Term> : label}
      </label>
      <select
        id={id}
        className="dd-select"
        value={value ?? ''}
        onChange={(e) => onChange((e.target.value || undefined) as Key | undefined)}
      >
        <option value="">Not decided</option>
        {(Object.keys(options) as Key[]).map((key) => (
          <option key={key} value={key}>
            {options[key]}
          </option>
        ))}
      </select>
    </div>
  );
}

/** Opens once it holds something. It then stays open, so clearing a field does not hide it. */
const Fold: React.FC<{ summary: string; filled: boolean; children: React.ReactNode }> = ({
  summary,
  filled,
  children,
}) => {
  const [wasFilled, setWasFilled] = useState(filled);
  if (filled && !wasFilled) setWasFilled(true);
  return (
    <details className="fold" open={wasFilled}>
      <summary>{summary}</summary>
      {children}
    </details>
  );
};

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
  onAskFirst,
  onSaveFinding,
  onDeleteFinding,
  onUpdateDraft,
  onSubmitFinalReport,
  onGoToBoard,
}) => {
  const claimOptions = alphabetical(caseDef.statementParts.claims);
  const evidenceOptions = alphabetical(caseDef.statementParts.evidence);
  const impactOptions = alphabetical(caseDef.statementParts.impacts);
  const clauseOptions = alphabetical(caseDef.clauses ?? []);
  const chosenClauseIds = state.draftClauseIds ?? [];
  const draft = state.draftFinding;
  const {
    id: editingId,
    pinIds: selectedPins = [],
    claimPartId = '',
    evidencePartId = '',
    impactPartId = '',
    likelihood,
    impact,
    csfFunction,
    confidence,
    treatment,
    owner,
    due,
    residual,
  } = draft ?? {};
  const updateDraft = (patch: FindingDraft) =>
    onUpdateDraft({ draftFinding: { ...draft, ...patch } });
  const resetForm = () => onUpdateDraft({ draftFinding: undefined });
  const [confirmingSubmit, setConfirmingSubmit] = useState<boolean>(false);
  const [step, setStep] = useState<'findings' | 'verdict'>('findings');
  const goToStep = (next: typeof step) => {
    setStep(next);
    setConfirmingSubmit(false);
    window.scrollTo({ top: 0 });
  };

  // An object, so that saving the same finding twice shows the notice again.
  const [saved, setSaved] = useState<{ id: string } | null>(null);
  const savedRef = useRef<HTMLElement>(null);
  useEffect(() => {
    savedRef.current?.scrollIntoView({ block: 'center' });
    savedRef.current?.focus({ preventScroll: true });
  }, [saved]);
  useScreenFocus(`${step} ${state.findings.length}`);

  // One button replaces the other, so the focus has to follow. The safe choice gets it.
  const submitRef = useRef<HTMLButtonElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const wasConfirming = useRef(false);
  useEffect(() => {
    if (confirmingSubmit) backRef.current?.focus();
    else if (wasConfirming.current) submitRef.current?.focus({ preventScroll: true });
    wasConfirming.current = confirmingSubmit;
  }, [confirmingSubmit]);

  const handleVerdictKeys = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!move) return;
    e.preventDefault();
    const radios = [...e.currentTarget.querySelectorAll('button')];
    const from = radios.indexOf(e.target as HTMLButtonElement);
    const next = radios[(from + move + radios.length) % radios.length];
    next.focus();
    next.click();
  };

  const noConditions =
    state.draftVerdict === 'approve_with_conditions' &&
    clauseOptions.length > 0 &&
    chosenClauseIds.length === 0;

  const claimMap = new Map(claimOptions.map((c) => [c.id, c.text]));
  const evidenceMap = new Map(evidenceOptions.map((e) => [e.id, e.text]));
  const impactMap = new Map(impactOptions.map((m) => [m.id, m.text]));
  const pinMap = new Map(state.pins.map((p) => [p.pinId, p]));

  const pinRegistry = useMemo(() => buildPinRegistry(caseDef), [caseDef]);
  // The registry goes file by file and line by line, so pins from one source stay together.
  const sortedPins = useMemo(() => {
    const place = new Map([...pinRegistry.keys()].map((id, i) => [id, i]));
    const placeOf = (pin: BoardPin) => place.get(pin.pinId) ?? place.size;
    return [...state.pins].sort((a, b) => placeOf(a) - placeOf(b));
  }, [pinRegistry, state.pins]);

  const togglePinForFinding = (pinId: string) =>
    updateDraft({
      pinIds: selectedPins.includes(pinId)
        ? selectedPins.filter((id) => id !== pinId)
        : [...selectedPins, pinId],
    });

  const handleLoadForEdit = (finding: PlayerFinding) => {
    const load = () =>
      onUpdateDraft({
        draftFinding: { ...finding, pinIds: finding.pinIds.filter((id) => pinMap.has(id)) },
      });
    if (!draft) return load();
    onAskFirst({
      title: 'Replace your unfinished finding?',
      detail: 'The builder holds a finding or an edit that you have not saved. It will be lost.',
      action: 'REPLACE IT',
      onConfirm: load,
    });
  };

  const pinsNeeded = 2 - selectedPins.length;
  const stillNeeded = [
    pinsNeeded > 0 && `${pinsNeeded} more pin${pinsNeeded === 1 ? '' : 's'} (1)`,
    !claimPartId && 'what was claimed (2A)',
    !evidencePartId && 'what the evidence shows (2B)',
    !impactPartId && 'why it matters (2C)',
    !likelihood && 'likelihood (3A)',
    !impact && 'impact (3B)',
    !csfFunction && 'NIST CSF function (3C)',
    !confidence && 'how sure you are (4)',
  ].filter(Boolean);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (stillNeeded.length > 0 || !likelihood || !impact || !csfFunction || !confidence) return;
    const id = editingId ?? `finding-${Date.now()}`;
    setSaved({ id });
    onSaveFinding({
      id,
      pinIds: selectedPins,
      claimPartId,
      evidencePartId,
      impactPartId,
      likelihood,
      impact,
      csfFunction,
      confidence,
      treatment,
      owner,
      due,
      residual,
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
      <nav className="report-steps" aria-label="Parts of your report">
        {(
          [
            ['findings', `1. FINDINGS (${state.findings.length})`],
            ['verdict', '2. VERDICT'],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            className={step === key ? 'btn-mint' : 'btn-slate'}
            aria-current={step === key ? 'step' : undefined}
            onClick={() => goToStep(key)}
          >
            {label}
          </button>
        ))}
      </nav>

      {step === 'findings' && (
        <>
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
                    ref={saved?.id === f.id ? savedRef : undefined}
                    tabIndex={-1}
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
                    {saved?.id === f.id && (
                      <p role="status" className="saved-note">
                        <strong>Finding {idx + 1} saved.</strong> Add another below, or{' '}
                        <button
                          type="button"
                          className="quiet-text-btn"
                          onClick={() => goToStep('verdict')}
                        >
                          go to the verdict
                        </button>
                      </p>
                    )}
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
                        {f.treatment && (
                          <span className="pill-tag pill-tag--outline">
                            TREATMENT: {f.treatment.toUpperCase()}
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
                            onClick={() =>
                              onAskFirst({
                                title: `Remove finding #${idx + 1}?`,
                                detail:
                                  'Its statement and ratings will be deleted. The pins stay on your board.',
                                action: 'REMOVE',
                                onConfirm: () => onDeleteFinding(f.id),
                              })
                            }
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
                        const p = pinRegistry.get(pid);
                        return (
                          <span key={pid} className="pill-tag pill-tag--outline">
                            {p ? `${p.sourceCode} · ${pinPlace(p)}` : pid}
                          </span>
                        );
                      })}
                      {f.pinIds.length < 2 && (
                        <span className="mono-timestamp" style={{ color: 'var(--accent-amber)' }}>
                          NEEDS AT LEAST 2 PINS
                        </span>
                      )}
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
                    <span id="attach-pins-label" className="mono-kicker">
                      1. ATTACH SUPPORTING PINS ({selectedPins.length} SELECTED — MINIMUM 2)
                    </span>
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
                      role="group"
                      aria-labelledby="attach-pins-label"
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
                        gap: '10px',
                        maxHeight: '60vh',
                        overflowY: 'auto',
                        padding: '4px',
                      }}
                    >
                      {sortedPins.map((pin) => {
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
                              {pinLabel(pin)}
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
                  <StatementSelect
                    id="claim-part-select"
                    label="2A. WHAT WAS CLAIMED"
                    value={claimPartId}
                    options={claimOptions}
                    onChange={(value) => updateDraft({ claimPartId: value })}
                  />
                  <StatementSelect
                    id="evidence-part-select"
                    label="2B. WHAT THE EVIDENCE SHOWS"
                    value={evidencePartId}
                    options={evidenceOptions}
                    onChange={(value) => updateDraft({ evidencePartId: value })}
                  />
                  <StatementSelect
                    id="impact-part-select"
                    label="2C. WHY IT MATTERS"
                    value={impactPartId}
                    options={impactOptions}
                    onChange={(value) => updateDraft({ impactPartId: value })}
                  />
                </div>

                {/* Live Statement Preview */}
                {(claimPartId || evidencePartId || impactPartId) && (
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
                )}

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
                      3A. <Term name="likelihood">LIKELIHOOD</Term>
                    </span>
                    <div
                      role="group"
                      aria-label="Likelihood"
                      aria-describedby="likelihood-scale"
                      style={{ display: 'flex', gap: '6px' }}
                    >
                      {RISK_LEVELS.map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          className={likelihood === lvl ? 'btn-mint' : 'btn-slate'}
                          aria-pressed={likelihood === lvl}
                          onClick={() => {
                            soundEngine.playPencil(RISK_LEVELS.indexOf(lvl) + 1);
                            updateDraft({ likelihood: lvl });
                          }}
                          style={{ flex: 1, padding: '8px 10px' }}
                        >
                          {lvl.toUpperCase()}
                        </button>
                      ))}
                    </div>
                    <p
                      id="likelihood-scale"
                      style={{ margin: '8px 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)' }}
                    >
                      {LIKELIHOOD_SCALE}
                    </p>
                  </div>

                  <div>
                    <span className="mono-kicker" style={{ display: 'block', marginBottom: '8px' }}>
                      3B. <Term name="impact">IMPACT</Term>
                    </span>
                    <div
                      role="group"
                      aria-label="Impact"
                      aria-describedby="impact-scale"
                      style={{ display: 'flex', gap: '6px' }}
                    >
                      {RISK_LEVELS.map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          className={impact === lvl ? 'btn-mint' : 'btn-slate'}
                          aria-pressed={impact === lvl}
                          onClick={() => {
                            soundEngine.playPencil(RISK_LEVELS.indexOf(lvl) + 1);
                            updateDraft({ impact: lvl });
                          }}
                          style={{ flex: 1, padding: '8px 10px' }}
                        >
                          {lvl.toUpperCase()}
                        </button>
                      ))}
                    </div>
                    <p
                      id="impact-scale"
                      style={{ margin: '8px 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)' }}
                    >
                      {IMPACT_SCALE}
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="csf-function-select"
                      className="mono-kicker"
                      style={{ display: 'block', marginBottom: '8px' }}
                    >
                      3C. <Term name="NIST CSF">NIST CSF 2.0</Term> FUNCTION
                    </label>
                    <select
                      id="csf-function-select"
                      className="dd-select"
                      value={csfFunction ?? ''}
                      onChange={(e) =>
                        updateDraft({
                          csfFunction: (e.target.value || undefined) as NistCsfFunction | undefined,
                        })
                      }
                    >
                      <option value="">Choose…</option>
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
                  <p style={{ margin: '0 0 10px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    A partly right finding earns a few points, and fewer the surer you were.
                  </p>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                      gap: '10px',
                    }}
                  >
                    {CONFIDENCE_LEVELS.map(({ value, odds }, idx) => (
                      <button
                        key={value}
                        type="button"
                        className={confidence === value ? 'btn-mint' : 'btn-slate'}
                        aria-pressed={confidence === value}
                        onClick={() => {
                          soundEngine.playPencil(idx + 1);
                          updateDraft({ confidence: value });
                        }}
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

                <Fold
                  summary="5. WHAT SHOULD HAPPEN NEXT? (OPTIONAL, NOT SCORED)"
                  filled={Boolean(treatment || owner || due || residual)}
                >
                  <p style={{ margin: '0 0 10px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    Your plan goes into the risk register in your report. The debrief comments on it.
                  </p>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                      gap: '16px',
                    }}
                  >
                    <PlanSelect
                      id="treatment-select"
                      term="risk treatment"
                      label="TREATMENT"
                      value={treatment}
                      options={TREATMENTS}
                      onChange={(value) => updateDraft({ treatment: value })}
                    />
                    <PlanSelect
                      id="owner-select"
                      term="risk owner"
                      label="RISK OWNER"
                      value={owner}
                      options={RISK_OWNERS}
                      onChange={(value) => updateDraft({ owner: value })}
                    />
                    <PlanSelect
                      id="due-select"
                      label="DONE BY"
                      value={due}
                      options={DUE_DATES}
                      onChange={(value) => updateDraft({ due: value })}
                    />
                    <PlanSelect
                      id="residual-select"
                      term="residual risk"
                      label="RESIDUAL RISK"
                      value={residual}
                      options={RESIDUAL_LEVELS}
                      onChange={(value) => updateDraft({ residual: value })}
                    />
                  </div>
                </Fold>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                  <button type="submit" className="btn-mint" disabled={stillNeeded.length > 0}>
                    {editingId ? 'UPDATE FINDING' : 'ADD FINDING TO REPORT'}
                  </button>
                  {draft && (
                    <button type="button" className="btn-slate" onClick={resetForm}>
                      {editingId ? 'CANCEL EDIT' : 'CLEAR FORM'}
                    </button>
                  )}
                  {stillNeeded.length > 0 && (
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                      Still needed: {stillNeeded.join(', ')}.
                    </span>
                  )}
                </div>
              </form>
            </section>
          )}

          <button
            type="button"
            className="btn-outline-mint"
            style={{ alignSelf: 'flex-start' }}
            onClick={() => goToStep('verdict')}
          >
            GO ON TO THE VERDICT →
          </button>
        </>
      )}

      {/* Final Decision & Submission Section */}
      {step === 'verdict' && (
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
            onKeyDown={handleVerdictKeys}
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
            ).map((opt, idx) => {
              const active = state.draftVerdict === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  tabIndex={active || (!state.draftVerdict && idx === 0) ? 0 : -1}
                  disabled={Boolean(state.submission)}
                  onClick={() => {
                    if (!active) soundEngine.playStampPickup();
                    onUpdateDraft({ draftVerdict: opt.value });
                  }}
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

          {/* Above the conditions, so that it does not move when they appear. */}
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
              onChange={(e) => onUpdateDraft({ draftRationale: e.target.value })}
            />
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
                            onUpdateDraft({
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
              <Fold
                summary="NOTE ON CONDITIONS (OPTIONAL, NOT SCORED)"
                filled={Boolean(state.draftConditions)}
              >
                <textarea
                  id="conditions-textarea"
                  aria-label="Note on conditions"
                  className="dd-textarea"
                  rows={3}
                  disabled={Boolean(state.submission)}
                  placeholder="Anything else the contract should say..."
                  value={state.draftConditions}
                  onChange={(e) => onUpdateDraft({ draftConditions: e.target.value })}
                />
              </Fold>
            </div>
          )}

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
                VERDICT: {state.draftVerdict?.replace(/_/g, ' ').toUpperCase() ?? 'NOT CHOSEN YET'}
                {draft && (
                  <span style={{ display: 'block', color: 'var(--accent-amber)' }}>
                    THE UNSAVED FINDING IN THE BUILDER WILL NOT BE SENT.
                  </span>
                )}
              </span>

              {!confirmingSubmit ? (
                <button
                  ref={submitRef}
                  type="button"
                  className="btn-mint"
                  disabled={!state.draftVerdict}
                  onClick={() => setConfirmingSubmit(true)}
                >
                  SUBMIT FINAL REPORT →
                </button>
              ) : (
                <div
                  role="group"
                  aria-labelledby="confirm-submit-label"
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
                  <span
                    id="confirm-submit-label"
                    className="mono-timestamp"
                    style={{ color: 'var(--accent-mint)' }}
                  >
                    {noConditions && (
                      <strong role="alert" style={{ display: 'block', color: 'var(--accent-amber)' }}>
                        YOU PICKED NO CONDITIONS. EACH EMPTY PICK COSTS {CLAUSE_STAKE} POINTS.
                      </strong>
                    )}
                    LOCK &amp; FILE REPORT? CANNOT BE UNDONE.
                  </span>
                  <button
                    type="button"
                    className="btn-mint"
                    // This appears where the last button was, so a double click must not file.
                    onClick={(e) => e.detail < 2 && onSubmitFinalReport()}
                  >
                    CONFIRM &amp; SEAL REPORT
                  </button>
                  <button
                    ref={backRef}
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
      )}
    </div>
  );
};
