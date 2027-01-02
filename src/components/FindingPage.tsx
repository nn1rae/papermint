import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { pressFor, SURE_PRESS } from '../engine/inkPad';
import type {
  BoardPin,
  CaseDefinition,
  Confidence,
  BriefFinding,
  FindingDraft,
  FullFinding,
  NistCsfFunction,
  PlayerFinding,
  RiskLevel,
  StatementOption,
  Underline,
} from '../engine/types';
import { soundEngine, type ScheduledCue } from '../engine/audio';
import { CSF_FUNCTION_NAMES, CSF_FUNCTION_SCOPE } from '../engine/frameworks';
import { CONFIDENCE_STAKES } from '../engine/evaluator';
import { flyContactMs, flyFrom, prefersReducedMotion } from '../engine/motion';
import type { FindingPlace } from '../engine/places';
import { DUE_DATES, RISK_OWNERS, TREATMENTS, riskLevel } from '../engine/treatment';
import { FULL_PAGES, inBrief, isBlank, onPages, underlinePin } from '../engine/loosePages';
import { inPieces, searchDrawer } from '../engine/drawerWords';
import { Claim } from './Claim';
import { Clip } from './Clip';
import { Fold } from './Fold';
import { Term } from './Glossary';
import { PencilName } from './PageRow';
import { Tray, usePinStrips, useTraySearch, type ProofPick } from './Tray';

/** The three gaps in the sentence. `id` marks the gap on the page. */
export const GAPS = [
  { key: 'claimPartId', list: 'claims', id: 'gap-claim', lead: 'They told us' },
  { key: 'evidencePartId', list: 'evidence', id: 'gap-evidence', lead: 'The evidence shows' },
  { key: 'impactPartId', list: 'impacts', id: 'gap-impact', lead: 'It matters because' },
] as const;
type Gap = (typeof GAPS)[number];
/** While it is written, the page starts from the proof. The other two drawers would suggest what to look for. */
const WRITING_ORDER: readonly Gap[] = [GAPS[1], GAPS[0], GAPS[2]];

/** What fills a gap: the claim is theirs, so it is on gold. The rest is the player's own, in violet ink. */
export const Filling: React.FC<{ gap: Gap; children: React.ReactNode }> = ({ gap, children }) => {
  const words = <span className="strip">{children}</span>;
  return gap.key === 'claimPartId' ? (
    <Claim>{words}</Claim>
  ) : (
    <span className="proof">{words}</span>
  );
};

const LEVELS: RiskLevel[] = ['low', 'medium', 'high'];

// The same in every case, so the scale never hints at an answer.
const LIKELIHOOD_SCALE: Record<RiskLevel, string> = {
  low: 'unlikely as things are',
  medium: 'it could happen, but not every time',
  high: 'it is happening, or nothing would stop it',
};
// Measured on the client and the people around it. A product that fails at its own job is not high for that alone.
const IMPACT_SCALE: Record<RiskLevel, string> = {
  low: 'a nuisance',
  medium: 'real harm, but limited or able to be put right',
  high: 'people in danger, a loss that cannot be undone, or a client that cannot do its main job',
};

export const CONFIDENCE_LEVELS: { value: Confidence; odds: string }[] = [
  { value: 'hunch', odds: 'under 50% sure' },
  { value: 'likely', odds: '50 to 80% sure' },
  { value: 'certain', odds: 'over 80% sure' },
];

const RESIDUAL_LEVELS = { low: 'Low', medium: 'Medium', high: 'High' } as const;

const capital = (word: string) => word[0].toUpperCase() + word.slice(1);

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
      <label htmlFor={id}>{term ? <Term name={term}>{label}</Term> : label}</label>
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

// Cases list parts in matching topic order, so showing file order would hint at which parts belong together.
const alphabetical = (options: StatementOption[]) =>
  [...options].sort((a, b) => a.text.localeCompare(b.text, 'en'));

const besidePage = () => window.matchMedia?.('(min-width: 1108px)').matches ?? false;

/** A finding while it is being written: a page with gaps, and the strips that could fill them. */
export const FindingForm: React.FC<{
  caseDef: CaseDefinition;
  number: number;
  pins: BoardPin[];
  findings: PlayerFinding[];
  draft?: FindingDraft;
  place: FindingPlace;
  onChange: (draft?: FindingDraft) => boolean | void;
  onSave: (finding: PlayerFinding) => void;
  onNeedPins: () => void;
  /** The letter of a page that lies among others */
  letter?: string;
  saveFailed?: boolean;
  /** The other open pages */
  others?: readonly FindingDraft[];
  /** The open pages, for the top of each drawer */
  pageRow?: React.ReactNode;
  /** It asks only for the evidence, the proof and how sure the player is. */
  brief?: boolean;
  /** The other kind of page is free for this finding. */
  canSwitch?: boolean;
  /** A report of one page needs no names. */
  hasName?: boolean;
  faceDown?: readonly string[];
  onTurn: (partId: string) => void;
}> = ({ caseDef, number, pins, findings, draft = {}, place: bookmark, onChange, onSave, onNeedPins, saveFailed = false, letter, others = [], pageRow, brief = false, canSwitch = false, hasName = false, faceDown = [], onTurn }) => {
  const { id: editingId, pinIds = [], likelihood, impact, csfFunction, confidence } = draft;
  const update = (patch: FindingDraft) => onChange({ ...draft, ...patch });
  const pinStrips = usePinStrips(caseDef, pins);
  const clipped = pinStrips.filter((pin) => pinIds.includes(pin.id));
  const filedPinIds = useMemo(
    () => [...new Set(findings.filter((f) => f.id !== editingId).flatMap((f) => f.pinIds))],
    [findings, editingId]
  );
  const parts = useMemo(
    () => ({
      claims: alphabetical(caseDef.statementParts.claims),
      evidence: alphabetical(caseDef.statementParts.evidence),
      impacts: alphabetical(caseDef.statementParts.impacts),
    }),
    [caseDef]
  );

  const gaps = brief ? WRITING_ORDER.slice(0, 1) : WRITING_ORDER;
  const firstGap = (from: FindingDraft) =>
    (from.pinIds?.length ?? 0) < 2 ? 'gap-pins' : gaps.find((gap) => !from[gap.key])?.id;
  const [chosenGap, setOpenGap] = useState(() => bookmark.gap ?? firstGap(draft) ?? 'gap-pins');
  const pageId = letter ?? editingId ?? '';
  const [turnedOut, setTurnedOut] = useState(bookmark.turnedOut ?? []);
  const turnOut = () => {
    bookmark.turnedOut = [...turnedOut, pageId];
    setTurnedOut(bookmark.turnedOut);
  };
  // The player may come from a page that has more gaps.
  const openGap = chosenGap === 'gap-pins' || gaps.some((gap) => gap.id === chosenGap) ? chosenGap : 'gap-evidence';
  const formRef = useRef<HTMLFormElement>(null);
  const evidenceSearch = useTraySearch(bookmark.trays['gap-evidence']);
  const asks = !turnedOut.includes(pageId);
  const canAsk = asks && (openGap === 'gap-evidence' || !draft.evidencePartId);

  // The next gap opens by itself. On a computer the cursor waits in its filter.
  const moved = useRef(false);
  const goToGap = (id: string) => {
    bookmark.gap = id;
    moved.current = true;
    setOpenGap(id);
  };
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    const gap = formRef.current?.querySelector<HTMLElement>(`#${openGap}`);
    const canType = window.matchMedia?.('(hover: hover)').matches;
    const field = formRef.current?.querySelector<HTMLElement>('.tray input');
    (canType ? field : gap)?.focus({ preventScroll: true });
    gap?.scrollIntoView({
      block: besidePage() ? 'nearest' : 'start',
      behavior: prefersReducedMotion() ? 'instant' : 'smooth',
    });
  }, [openGap]);

  // Another page has more or less above the drawer. The drawer stays under the pointer.
  const rowBefore = useRef<{ top: number; page?: string }>(undefined);
  const rowRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const before = rowBefore.current;
    rowBefore.current = undefined;
    if (!before || before.page === letter || !rowRef.current) return;
    window.scrollBy({ top: rowRef.current.getBoundingClientRect().top - before.top, behavior: 'instant' });
  });
  const pages = pageRow && (
    <div ref={rowRef} onClickCapture={(e) => {
      rowBefore.current = { top: e.currentTarget.getBoundingClientRect().top, page: letter };
    }}>
      {pageRow}
    </div>
  );

  // A chosen strip flies from the tray to the page.
  const flight = useRef<{
    target: string;
    from: DOMRect;
    land: () => void;
    label: string;
  } | null>(null);
  const pendingRef = useRef<Set<ScheduledCue>>(new Set());
  useEffect(() => {
    const pending = pendingRef.current;
    return () => {
      pending.forEach((h) => h.cancel());
      pending.clear();
    };
  }, []);
  useLayoutEffect(() => {
    const landing = flight.current;
    flight.current = null;
    if (!landing) return;
    const strip = formRef.current?.querySelector<HTMLElement>(landing.target);
    if (!strip) {
      landing.land();
      return;
    }
    const anim = flyFrom(strip, landing.from);
    if (!anim) {
      landing.land();
      return;
    }
    const handle = soundEngine.scheduleOnAnimation(anim, flyContactMs(), landing.land, landing.label);
    pendingRef.current.add(handle);
    void anim.finished?.then(
      () => pendingRef.current.delete(handle),
      () => pendingRef.current.delete(handle)
    );
  });

  const openGapByUser = (id: string) => {
    if (openGap !== id) soundEngine.playGapOpen();
    goToGap(id);
  };

  const askFromCard = (pick: ProofPick) => {
    const line = pick.line ? clipped.find((pin) => pin.id === pick.line) : undefined;
    const asked = line?.text || pick.word;
    const hasMatches = Boolean(asked && searchDrawer(parts.evidence, asked, Boolean(line)).length > 0);
    evidenceSearch.ask(pick, hasMatches);
    if (openGap !== 'gap-evidence') {
      goToGap('gap-evidence');
    } else if (!besidePage() && (pick.word || pick.line)) {
      const gap = formRef.current?.querySelector<HTMLElement>('#gap-evidence');
      gap?.focus({ preventScroll: true });
      gap?.scrollIntoView({ block: 'start', behavior: prefersReducedMotion() ? 'instant' : 'smooth' });
    }
  };

  const backToProof = () => {
    const cards = formRef.current?.querySelector('.clips');
    const target = cards?.querySelector<HTMLElement>('[aria-pressed="true"]') ??
      cards?.querySelector<HTMLElement>('.clip button[tabindex="0"], .clip__tools button, .clip__remove');
    target?.focus({ preventScroll: true });
    target?.closest('.clip')?.scrollIntoView({
      block: 'start', behavior: prefersReducedMotion() ? 'instant' : 'smooth',
    });
  };

  const usedIn = (editing: string | undefined, uses: (f: FindingDraft) => boolean) => {
    const numbers = findings.flatMap((f, i) => (f.id !== editing && uses(f) ? [i + 1] : []));
    const filed = numbers.length === 0
      ? ''
      : `In finding${numbers.length === 1 ? '' : 's'} ${numbers.join(', ')}`;
    return [onPages(others, uses), filed].filter(Boolean).join(' · ');
  };

  const place = (gap: Gap, partId: string, strip?: HTMLElement) => {
    if (!parts[gap.list].some((part) => part.id === partId)) return;
    const wasEmpty = !draft[gap.key];
    const { word, filter } = evidenceSearch;
    const isAsked =
      gap.list === 'evidence' && word && !filter.trim() && asks &&
      clipped.some((pin) => inPieces(pin.text).includes(word));
    const next = { ...draft, [gap.key]: partId, ...(isAsked && { askedWord: word }) };
    // A pending confirmation (replaceDraft) keeps the current strip and gap intact if cancelled.
    if (onChange(next) === false) return;
    // A strip that is in the report is not ruled out.
    if (faceDown.includes(partId)) onTurn(partId);
    const isClaim = gap.key === 'claimPartId';
    const land = () => (isClaim ? soundEngine.playClaimStripLand() : soundEngine.playProofStripLand());
    if (strip && !prefersReducedMotion()) {
      soundEngine.playStripTakeoff();
      flight.current = {
        target: `#${gap.id} > *`,
        from: strip.getBoundingClientRect(),
        land,
        label: isClaim ? 'FindingPage:claim-strip' : 'FindingPage:proof-strip',
      };
    } else {
      land();
    }
    // With several pages open, the player goes through one drawer for all of them.
    if (wasEmpty && !others.length) goToGap(firstGap(next) ?? gap.id);
  };

  const togglePin = (pinId: string, strip?: HTMLElement) => {
    if (!pinStrips.some((pin) => pin.id === pinId)) return;
    const adding = !pinIds.includes(pinId);
    if (update({ pinIds: adding ? [...pinIds, pinId] : pinIds.filter((id) => id !== pinId) }) === false) return;
    if (adding && strip && !prefersReducedMotion()) {
      soundEngine.playStripTakeoff();
      flight.current = {
        target: `[data-clip="${CSS.escape(pinId)}"]`,
        from: strip.getBoundingClientRect(),
        land: () => soundEngine.playPin(true),
        label: 'FindingPage:pin-clip',
      };
    } else {
      soundEngine.playPin(adding);
    }
  };

  // Or a report could be nothing but findings in brief.
  const waits =
    brief &&
    !findings.find((f) => f.id === editingId)?.brief &&
    findings.filter((f) => !f.brief && f.id !== editingId).length < FULL_PAGES;
  const pinsNeeded = 2 - pinIds.length;
  const stillNeeded = [
    pinsNeeded > 0 && `${pinsNeeded} more pin${pinsNeeded === 1 ? '' : 's'}`,
    ...gaps.filter((gap) => !draft[gap.key]).map((gap) => `“${gap.lead}”`),
    !brief && (!likelihood || !impact) && 'the risk',
    !brief && !csfFunction && 'the kind of control',
    !confidence && 'how sure you are',
    waits && 'three full pages in the report first',
  ].filter(Boolean);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const { claimPartId, evidencePartId, impactPartId } = draft;
    if (stillNeeded.length > 0 || !evidencePartId || !confidence) return;
    const id = editingId ?? `finding-${Date.now()}`;
    const name = draft.name?.trim() || undefined;
    if (brief) return onSave(inBrief({ ...draft, id, name, pinIds, evidencePartId, confidence }));
    if (!claimPartId || !impactPartId || !likelihood || !impact || !csfFunction) return;
    onSave({
      id,
      ...(name && { name }),
      pinIds,
      claimPartId,
      evidencePartId,
      impactPartId,
      likelihood,
      impact,
      csfFunction,
      confidence,
      ...(draft.underlined && { underlined: draft.underlined }),
      ...(draft.askedWord && { askedWord: draft.askedWord }),
      treatment: draft.treatment,
      owner: draft.owner,
      due: draft.due,
      residual: draft.residual,
    });
  };

  const isTouched = !isBlank(draft);
  const givesWay = findings.findIndex((f) => f.id === draft.insteadOf && !f.brief) + 1;

  return (
    <form ref={formRef} className="finding paper-surface" onSubmit={handleSave}>
      <header className="finding__head">
        <h2>
          {letter ? `Page ${letter}` : `Finding ${number}`}
          {brief && ', in brief'}
        </h2>
        <span className="mono-timestamp">
          {!isBlank(draft) && (saveFailed ? 'Draft not saved. ' : 'Draft saved. ')}
          {editingId ? 'The report keeps the last version' : 'Not in the report yet'}
        </span>
      </header>

      {hasName && (
        <PencilName
          className="finding__name"
          label="Your name for this finding"
          value={draft.name}
          onChange={(name) => update({ name })}
        />
      )}

      {!brief && givesWay > 0 && (
        <p className="finding__saved">
          It takes the full page of finding {givesWay}, which goes in brief when you save this one.
        </p>
      )}

      {letter && (
        <p className="finding__hint finding__hint--kind">
          {brief
            ? 'In brief, the committee needs only the evidence, the proof and how sure you are. It rates the risk itself.'
            : 'The committee reads three full pages. Any more findings go in brief.'}
        </p>
      )}

      <div className="gap-row">
        <span className="gap-row__lead">
          <span id="gap-pins-lead">The proof</span>
          {canAsk && clipped.length > 0 && (
            <span className="gap-row__key">Ask the drawer with <u>a word</u></span>
          )}
        </span>
        <div className="clips">
          {clipped.map((pin) => (
            <Clip
              key={pin.id}
              pin={pin}
              finding={draft}
              onUnderline={(id, line) => onChange(underlinePin(draft, id, line))}
              onAsk={canAsk ? askFromCard : undefined}
              pick={openGap === 'gap-evidence' && !evidenceSearch.filter.trim() ? evidenceSearch : undefined}
            >
              <button
                type="button"
                className="clip__remove"
                aria-label={`Take off ${pin.source}`}
                onClick={(e) => {
                  const next = e.currentTarget.parentElement?.nextElementSibling;
                  (next?.querySelector<HTMLElement>('.clip__remove') ?? formRef.current?.querySelector<HTMLElement>('#gap-pins'))
                    ?.focus({ preventScroll: true });
                  togglePin(pin.id);
                }}
              >×</button>
            </Clip>
          ))}
          <button
            id="gap-pins"
            type="button"
            className={`gap hole${openGap === 'gap-pins' ? ' hole--open' : ''}`}
            aria-expanded={openGap === 'gap-pins'}
            aria-describedby="gap-pins-lead"
            onClick={() => openGapByUser('gap-pins')}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const pinId = e.dataTransfer.getData('text/plain');
              if (!pinIds.includes(pinId)) togglePin(pinId);
            }}
          >
            <span className="gap__empty">
              {pinIds.length === 0 ? 'Clip two or more pins here' : 'Clip another pin'}
            </span>
          </button>
        </div>
        {openGap === 'gap-pins' &&
          (pins.length > 0 ? (
            <Tray
              title="Your pins"
              place={bookmark.trays['gap-pins']}
              strips={pinStrips}
              chosen={pinIds}
              inFindings={filedPinIds}
              usedIn={(id) => usedIn(editingId, (f) => Boolean(f.pinIds?.includes(id)))}
              onChoose={togglePin}
            >
              {pages}
            </Tray>
          ) : (
            <div className="tray">
              <div className="tray__box">
                <p className="tray__none">
                  You have no pins yet. Open a file on your desk and select the lines that matter.
                </p>
                <button type="button" className="btn-slate" onClick={onNeedPins}>
                  Go to the desk
                </button>
              </div>
            </div>
          ))}
      </div>

      {gaps.map((gap) => {
        const part = parts[gap.list].find((p) => p.id === draft[gap.key]);
        const isOpen = openGap === gap.id;
        const isEvidence = gap.list === 'evidence';
        const isShut = !isEvidence && !part && !draft.evidencePartId;
        return (
          <div key={gap.id} className={`gap-row gap-row--${gap.id}`}>
            <span className="gap-row__lead">
              <span id={`${gap.id}-lead`}>{gap.lead}</span>
              {isOpen && clipped.length > 0 && (
                <button type="button" className="gap-row__back" onClick={backToProof}>
                  Back to proof
                </button>
              )}
            </span>
            <button
              id={gap.id}
              type="button"
              className={`gap${part && !isOpen ? '' : ' hole'}${isOpen ? ' hole--open' : ''}`}
              aria-expanded={isOpen}
              aria-describedby={`${gap.id}-lead`}
              onClick={() => openGapByUser(gap.id)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                place(gap, e.dataTransfer.getData('text/plain'));
              }}
            >
              {part ? (
                <Filling gap={gap}>{part.text}</Filling>
              ) : (
                <span className="gap__empty">{isOpen && !isShut ? 'Pick a strip' : 'Choose…'}</span>
              )}
            </button>
            {isOpen && isShut && (
              <div className="tray" role="group" aria-label={gap.lead}>
                <div className="tray__box">
                  {pages}
                  <p className="tray__none">This drawer opens when you have said what the evidence shows.</p>
                </div>
              </div>
            )}
            {isOpen && !isShut && (
              <Tray
                title={gap.lead}
                place={bookmark.trays[gap.id]}
                strips={parts[gap.list]}
                chosen={part ? [part.id] : []}
                usedIn={(id) => usedIn(editingId, (f) => f[gap.key] === id)}
                onChoose={(id, strip) => place(gap, id, strip)}
                faceDown={faceDown}
                onTurn={onTurn}
                proof={isEvidence && asks ? clipped : undefined}
                evidenceSearch={isEvidence ? evidenceSearch : undefined}
                onTurnOut={turnOut}
              >
                {pages}
              </Tray>
            )}
          </div>
        );
      })}

      {!brief && (
        <>
          <div className="finding__block" role="group" aria-labelledby="risk-label">
            <h3 id="risk-label">How big is the risk?</h3>
            <div className="matrix">
              <span className="matrix__corner">
                <Term name="likelihood">Likelihood</Term>
              </span>
              {[...LEVELS].reverse().map((l) => (
                <React.Fragment key={l}>
                  <span className="matrix__row">
                    <b>{capital(l)}</b>
                    <small>{LIKELIHOOD_SCALE[l]}</small>
                  </span>
                  {LEVELS.map((i) => (
                    <button
                      key={i}
                      type="button"
                      className={`matrix__cell matrix__cell--${riskLevel(l, i)}`}
                      aria-pressed={likelihood === l && impact === i}
                      aria-label={`Likelihood ${l}, impact ${i}`}
                      onClick={() => {
                        soundEngine.playPencil(LEVELS.indexOf(riskLevel(l, i)) + 1, 'circle');
                        update({ likelihood: l, impact: i });
                      }}
                    >
                      {capital(riskLevel(l, i))}
                    </button>
                  ))}
                </React.Fragment>
              ))}
              <span className="matrix__corner">
                <Term name="impact">Impact</Term>
              </span>
              {LEVELS.map((i) => (
                <span key={i} className="matrix__column">
                  <b>{capital(i)}</b>
                  <small>{IMPACT_SCALE[i]}</small>
                </span>
              ))}
            </div>
            <p className="finding__hint">
              Impact is the harm to the client, and to anybody else who could be hurt or lose by it. A product that
              does not work is not high by itself. Ask what follows if they go on relying on it.
            </p>
          </div>

          <div className="finding__block" role="group" aria-labelledby="csf-label">
            <h3 id="csf-label">
              Which kind of control failed? <Term name="NIST CSF">NIST CSF 2.0</Term>
            </h3>
            <div className="choices choices--pairs">
              {(Object.keys(CSF_FUNCTION_NAMES) as NistCsfFunction[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  className="choice"
                  aria-pressed={csfFunction === code}
                  onClick={() => {
                    soundEngine.playPencil(1);
                    update({ csfFunction: code });
                  }}
                >
                  <b>{CSF_FUNCTION_NAMES[code]}</b>
                  <small>{CSF_FUNCTION_SCOPE[code]}</small>
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      <div className="finding__block" role="group" aria-labelledby="confidence-label">
        <h3 id="confidence-label">How sure are you?</h3>
        <div className="choices choices--rows">
          {CONFIDENCE_LEVELS.map(({ value, odds }, idx) => (
            <button
              key={value}
              type="button"
              className="choice"
              aria-pressed={confidence === value}
              onClick={() => {
                soundEngine.playPencil(idx + 1);
                update({ confidence: value });
              }}
            >
              <b>{capital(value)}</b>
              <small>
                {odds}
                {value === 'certain' && caseDef.asksForLine && ', and a line says so'}. Right +
                {CONFIDENCE_STAKES[value].right}, wrong −{CONFIDENCE_STAKES[value].wrong}
              </small>
            </button>
          ))}
        </div>
        <p className="finding__hint">
          A partly right finding earns a few points, and fewer the surer you were.
        </p>
      </div>

      {!brief && (
        <Fold
          summary="What should happen next? (Optional, not scored)"
          filled={Boolean(draft.treatment || draft.owner || draft.due || draft.residual)}
        >
          <p className="finding__hint">
            Your plan goes into the risk register in your report. The debrief comments on it.
          </p>
          <div className="plan-grid">
            <PlanSelect
              id="treatment-select"
              term="risk treatment"
              label="Treatment"
              value={draft.treatment}
              options={TREATMENTS}
              onChange={(treatment) => update({ treatment })}
            />
            <PlanSelect
              id="owner-select"
              term="risk owner"
              label="Risk owner"
              value={draft.owner}
              options={RISK_OWNERS}
              onChange={(owner) => update({ owner })}
            />
            <PlanSelect
              id="due-select"
              label="Done by"
              value={draft.due}
              options={DUE_DATES}
              onChange={(due) => update({ due })}
            />
            <PlanSelect
              id="residual-select"
              term="residual risk"
              label="Residual risk"
              value={draft.residual}
              options={RESIDUAL_LEVELS}
              onChange={(residual) => update({ residual })}
            />
          </div>
        </Fold>
      )}

      <footer className="finding__foot">
        <button type="submit" className="btn-mint" disabled={stillNeeded.length > 0}>
          {editingId ? 'Save the change' : 'Add to the report'}
        </button>
        {isTouched && (
          <button
            type="button"
            className="btn-slate"
            onClick={() => {
              if (onChange(undefined) !== false) soundEngine.playSheetClose();
            }}
          >
            {editingId ? 'Cancel the change' : 'Clear the page'}
          </button>
        )}
        {canSwitch && isTouched && (
          <button
            type="button"
            className="btn-slate"
            onClick={() => {
              if (update({ brief: !brief }) !== false) soundEngine.playPageTurn();
            }}
          >
            {brief ? 'Give it a full page' : 'Put it in brief'}
          </button>
        )}
        {stillNeeded.length > 0 && <p>Still needed: {stillNeeded.join(', ')}.</p>}
      </footer>
    </form>
  );
};

/** A finding that is in the report. */
export const FindingSheet: React.FC<{
  caseDef: CaseDefinition;
  number: number;
  finding: FullFinding;
  pins: BoardPin[];
  notice?: React.ReactNode;
  /** Missing once the report is filed */
  onUnderline?: (pinId: string, line?: Underline) => void;
  children?: React.ReactNode;
}> = ({ caseDef, number, finding, pins, notice, onUnderline, children }) => {
  const strips = usePinStrips(caseDef, pins).filter((pin) => finding.pinIds.includes(pin.id));
  const { likelihood, impact, confidence, treatment } = finding;
  return (
    <article className="finding paper-surface">
      <header className="finding__head">
        <h2>Finding {number}</h2>
        <span className={`ink finding__stamp ${confidence ? `press--${SURE_PRESS[confidence]}` : pressFor(finding.id)}`} aria-hidden="true">
          Added to report
        </span>
      </header>
      {finding.name && <p className="pencilled">{finding.name}</p>}
      {notice}
      {GAPS.map((gap) => (
        <p key={gap.id} className={`gap-row gap-row--${gap.id}`}>
          <span className="gap-row__lead">{gap.lead}</span>
          <Filling gap={gap}>
            {caseDef.statementParts[gap.list].find((p) => p.id === finding[gap.key])?.text}
          </Filling>
        </p>
      ))}
      <div className="gap-row">
        <span className="gap-row__lead">The proof</span>
        <div className="clips">
          {strips.map((pin) => (
            <Clip key={pin.id} pin={pin} finding={finding} onUnderline={onUnderline} />
          ))}
        </div>
      </div>
      <dl className="finding__facts">
        <div>
          <dt>Risk</dt>
          <dd>
            {capital(riskLevel(likelihood, impact))} (likelihood {likelihood}, impact {impact})
          </dd>
        </div>
        <div>
          <dt>Control</dt>
          <dd>{CSF_FUNCTION_NAMES[finding.csfFunction]}</dd>
        </div>
        {confidence && (
          <div>
            <dt>Sure?</dt>
            <dd>{capital(confidence)}</dd>
          </div>
        )}
        {treatment && (
          <div>
            <dt>Next</dt>
            <dd>{TREATMENTS[treatment]}</dd>
          </div>
        )}
      </dl>
      {children}
    </article>
  );
};

/** Every finding that is in the report in brief, on one sheet. */
export const BriefSheet: React.FC<{
  caseDef: CaseDefinition;
  findings: { finding: BriefFinding; number: number }[];
  pins: BoardPin[];
  notice?: React.ReactNode;
  /** What the player can still do with one of them */
  actions: (finding: BriefFinding) => React.ReactNode;
  children?: React.ReactNode;
}> = ({ caseDef, findings, pins, notice, actions, children }) => {
  const strips = usePinStrips(caseDef, pins);
  return (
    <article className="finding paper-surface">
      <header className="finding__head">
        <h2>Also found, in brief</h2>
      </header>
      {notice}
      <ul className="also-found">
        {findings.map(({ finding, number }) => (
          <li key={finding.id} aria-labelledby={`brief-${number}`}>
            <h3 id={`brief-${number}`}>Finding {number}</h3>
            {finding.name && <p className="pencilled">{finding.name}</p>}
            <p className="proof">
              {caseDef.statementParts.evidence.find((p) => p.id === finding.evidencePartId)?.text}
            </p>
            <p className="also-found__pins">
              {strips.filter((pin) => finding.pinIds.includes(pin.id)).map((pin) => pin.source).join('; ')}
            </p>
            <p>Sure? <b>{capital(finding.confidence)}</b></p>
            {actions(finding)}
          </li>
        ))}
      </ul>
      {children}
    </article>
  );
};
