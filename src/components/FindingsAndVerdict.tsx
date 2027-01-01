import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type {
  BriefFinding,
  CaseDefinition,
  FindingDraft,
  GameState,
  PlayerFinding,
  VerdictChoice,
} from '../engine/types';
import { soundEngine } from '../engine/audio';
import { CLAUSE_STAKE, CONTROL_SOURCES, decidingPinOf, ESSENTIAL_STAKE, LINE_STAKE, MAX_CLAUSES, OPEN_RISK_CAP } from '../engine/evaluator';
import { sealedBy } from '../engine/inkPad';
import { copyOf, FULL_PAGES, fullPages, hasLoosePages, inHand, isBlank, openPages, pageKey, swapPages, takePage, underlineInReport } from '../engine/loosePages';
import { freshPage, goToSpot, type FindingPlace, type ReportPlace } from '../engine/places';
import { getTotalSlots } from '../engine/storage';
import type { ConfirmRequest } from './ConfirmDialog';
import { BriefSheet, FindingForm, FindingSheet } from './FindingPage';
import { Fold } from './Fold';
import { FrontSheet } from './FrontSheet';
import { InkSeal } from './InkSeal';
import { OwnMarkOnReport } from './OwnStamp';
import { PageRow } from './PageRow';
import { Tray, usePinStrips } from './Tray';
import { useScreenFocus } from './useScreenFocus';
import { VerdictStamp } from './VerdictStamp';

interface FindingsAndVerdictProps {
  caseDef: CaseDefinition;
  state: GameState;
  bookmark?: React.RefObject<FindingPlace>;
  /** The page that lay open, and how far down each page was */
  reportPlace?: ReportPlace;
  onAskFirst: (request: ConfirmRequest) => void;
  onSaveFinding: (finding: PlayerFinding) => void;
  onDeleteFinding: (findingId: string) => void;
  /** The browser could not store the case, so no draft may be called saved. */
  saveFailed?: boolean;
  onUpdateDraft: (patch: {
    draftFinding?: FindingDraft;
    loosePages?: FindingDraft[];
    draftVerdict?: VerdictChoice;
    rubbedOut?: VerdictChoice[];
    draftConditions?: string;
    draftClauseIds?: string[];
    draftRationale?: string;
    draftDecidingPinId?: string;
    findings?: PlayerFinding[];
    faceDown?: string[];
  }) => void;
  onSubmitFinalReport: () => void;
  onNeedPins: () => void;
}

const VERDICTS: { value: VerdictChoice; title: string; means: string }[] = [
  { value: 'approve', title: 'Approve', means: 'The contract can go ahead as it is.' },
  {
    value: 'approve_with_conditions',
    title: 'Approve with conditions',
    means: 'It can go ahead if the supplier accepts your conditions.',
  },
  { value: 'reject', title: 'Reject', means: 'It should not go ahead.' },
];

/** Shorter than this and the player only looked, or passed it with the arrow keys. */
const PENCILLED_MS = 1000;

/** The report is a booklet: a page for each finding, a blank page, and the verdict at the end. */
export const FindingsAndVerdict: React.FC<FindingsAndVerdictProps> = ({
  caseDef,
  state,
  bookmark,
  reportPlace,
  saveFailed = false,
  onAskFirst,
  onSaveFinding,
  onDeleteFinding,
  onUpdateDraft,
  onSubmitFinalReport,
  onNeedPins,
}) => {
  const local = useRef(freshPage());
  const [revision, setRevision] = useState(0);
  const place = bookmark ?? local;
  const { findings, draftFinding: draft, submission } = state;
  const isFiled = Boolean(submission);
  /** The id of a finding, the sheet with those in brief, or one of the two other pages. */
  const [page, setPage] = useState<string>(() => {
    if (isFiled) return 'verdict';
    const last = reportPlace?.page;
    const isThere =
      last === 'verdict' || last === 'new' || findings.some((f) => (last === 'brief' ? f.brief : f.id === last));
    return last && isThere ? last : (draft?.id ?? 'new');
  });
  /** A page that the player turns to opens where they left it. One that the game opens starts at the top. */
  const isTurned = useRef(Boolean(reportPlace));
  useLayoutEffect(() => {
    if (!reportPlace) return;
    reportPlace.page = page;
    if (isTurned.current) goToSpot({ top: reportPlace.tops[page] ?? 0 }, null);
    isTurned.current = false;
  }, [page, reportPlace]);
  const turnTo = (next: string) => {
    soundEngine.playPageTurn();
    isTurned.current = next !== page;
    setPage(next);
    window.scrollTo({ top: 0 });
  };
  const shown = findings.find((f) => f.id === page);

  // An object, so that saving the same finding twice shows the notice again.
  const [saved, setSaved] = useState<{ id: string } | null>(null);
  const savedRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    savedRef.current?.focus({ preventScroll: true });
  }, [saved]);
  useScreenFocus(`${page} ${findings.length} ${Boolean(draft?.id)} ${revision} ${Boolean(draft?.brief)}`);

  // A full case has room for several open pages. Taking one up puts down the one in hand.
  const hasPages = hasLoosePages(caseDef) && !isFiled;
  const pages = hasPages ? openPages(state) : [];
  const hand = inHand(state);
  const briefs = findings.flatMap((finding, i) => (finding.brief ? [{ finding, number: i + 1 }] : []));
  const take = (next?: string | FindingDraft) => {
    const taken = takePage(state, next);
    setSaved(null);
    onUpdateDraft(taken);
    soundEngine.playPageTurn();
    setPage(taken.draftFinding?.id ?? 'new');
  };
  /** From the top of a page. In a drawer, the player keeps their place in it. */
  const openAfresh = (next?: string | FindingDraft) => {
    place.current = freshPage();
    setRevision((n) => n + 1);
    take(next);
    window.scrollTo({ top: 0 });
  };

  // A quick case has room for one draft at a time. Returns false when asking for confirmation first.
  const replaceDraft = (next?: FindingDraft): boolean => {
    const replace = () => {
      place.current = freshPage();
      window.scrollTo({ top: 0 });
      setSaved(null);
      onUpdateDraft({ draftFinding: next });
    };
    if (!draft) {
      replace();
      return true;
    }
    onAskFirst({
      title: 'Replace your unfinished finding?',
      detail: 'You have a draft that is not in the report. It will be lost.',
      action: 'Replace it',
      onConfirm: replace,
    });
    return false;
  };
  const isBeingChanged = Boolean(shown && draft?.id === shown.id);
  const showsBrief = briefs.length > 0 && (page === 'brief' || Boolean(shown?.brief && !isBeingChanged));
  const lettered = pages.filter((p) => !p.id);
  const openTab = (id: string) => {
    if (!hasPages || id === 'verdict' || id === 'brief') return turnTo(id);
    if (id === 'new') return openAfresh();
    const open = pages.find((p) => pageKey(p) === id);
    if (open && draft !== open && pageKey(hand) !== id) return openAfresh(id);
    turnTo(open && !open.id ? 'new' : id);
  };
  const currentTab = showsBrief || shown?.brief ? 'brief' : shown?.id ?? (page === 'new' && hasPages && !isBlank(draft) ? pageKey(hand) : page);

  const tabs = [
    ...findings.map((f, i) => f.brief ? undefined : ({
      id: f.id,
      label: (
        <>
          <span className="report__word">Finding </span>
          {i + 1}
        </>
      ),
      isOpen: draft?.id === f.id || pages.some((p) => p.id === f.id),
    })).filter((tab) => tab !== undefined),
    ...(briefs.length > 0
      ? [{ id: 'brief', label: 'In brief', isOpen: pages.some((p) => briefs.some(({ finding }) => finding.id === p.id)) }]
      : []),
    ...lettered.map((p) => ({
      id: pageKey(p),
      label: (
        <>
          <span className="report__word">Page </span>
          {p.page}
        </>
      ),
      isOpen: false,
    })),
    ...(isFiled
      ? []
      : [
          hasPages
            ? { id: 'new', label: 'New page', isOpen: false }
            : { id: 'new', label: 'New finding', isOpen: !draft?.id && !isBlank(draft) },
        ]),
    { id: 'verdict', label: 'Verdict', isOpen: false },
  ];

  // Two findings that change places leave one of them open.
  const [unfinished] = pages;
  const onward = (
    <>
      {unfinished && (
        <button type="button" className="btn-mint" onClick={() => openTab(pageKey(unfinished))}>
          Go on with {unfinished.id ? `finding ${findings.findIndex((f) => f.id === unfinished.id) + 1}` : `page ${unfinished.page}`}
        </button>
      )}
      <button type="button" className={unfinished ? 'btn-slate' : 'btn-mint'} onClick={() => openTab('new')}>
        Write another
      </button>
      <button type="button" className="btn-mint" onClick={() => turnTo('verdict')}>
        Go to the verdict
      </button>
    </>
  );
  const actions = (finding: PlayerFinding, then?: string) => (
    <>
      <button
        type="button"
        className="btn-slate"
        onClick={() => {
          const copy = {
            ...copyOf(finding),
            pinIds: finding.pinIds.filter((id) => state.pins.some((p) => p.pinId === id)),
          };
          if (hasPages) openAfresh(copy);
          else replaceDraft(copy);
        }}
      >
        Change
      </button>
      <button
        type="button"
        className="btn-slate"
        onClick={() =>
          onAskFirst({
            title: `Take out finding ${findings.indexOf(finding) + 1}?`,
            detail: 'Its page goes in the bin. The pins stay on your board.',
            action: 'Take it out',
            onConfirm: () => {
              onDeleteFinding(finding.id);
              setPage(then ?? (finding.brief && briefs.length > 1 ? 'brief' : 'new'));
            },
          })
        }
      >
        Take out
      </button>
    </>
  );

  return (
    <div className="report">
      <nav className="report__tabs" aria-label="Pages of your report">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`report__tab${tab.id === 'verdict' ? ' report__tab--verdict' : ''}`}
            aria-current={currentTab === tab.id ? 'page' : undefined}
            onClick={() => openTab(tab.id)}
          >
            {tab.label}
            {tab.isOpen && <span className="report__unsaved"> ({saveFailed ? 'draft not saved' : 'draft saved'})</span>}
          </button>
        ))}
      </nav>

      {page === 'verdict' ? (
        <Verdict
          deciding={reportPlace?.deciding}
          caseDef={caseDef}
          state={state}
          onUpdateDraft={onUpdateDraft}
          onSubmit={onSubmitFinalReport}
          onOpenPage={openTab}
          onNeedPins={onNeedPins}
          actions={(finding) => actions(finding, 'verdict')}
          onSwap={(id, insteadOf) => {
            const next = swapPages(state, id, insteadOf);
            onUpdateDraft(next);
            soundEngine.playPageTurn();
            // It was never on a full page, so the rest has to be written first.
            if (next.findings !== state.findings) return;
            place.current = freshPage();
            setRevision((n) => n + 1);
            setSaved(null);
            setPage(id);
            window.scrollTo({ top: 0 });
          }}
        />
      ) : showsBrief ? (
        <BriefSheet
          caseDef={caseDef}
          findings={briefs}
          pins={state.pins}
          notice={
            briefs.some(({ finding }) => finding.id === saved?.id) && (
              <p ref={savedRef} tabIndex={-1} role="status" className="finding__saved">
                Finding {findings.findIndex((f) => f.id === saved?.id) + 1} is in the report, in brief.
              </p>
            )
          }
          actions={(finding: BriefFinding) => !isFiled && <div className="also-found__actions">{actions(finding)}</div>}
        >
          {!isFiled && <footer className="finding__foot">{onward}</footer>}
        </BriefSheet>
      ) : shown && !shown.brief && !isBeingChanged ? (
        <FindingSheet
          key={shown.id}
          caseDef={caseDef}
          number={findings.indexOf(shown) + 1}
          finding={shown}
          pins={state.pins}
          onUnderline={isFiled ? undefined : (pinId, line) => onUpdateDraft(underlineInReport(state, shown.id, pinId, line))}
          notice={
            saved?.id === shown.id && (
              <p ref={savedRef} tabIndex={-1} role="status" className="finding__saved">
                Finding {findings.indexOf(shown) + 1} is in the report.
              </p>
            )
          }
        >
          {!isFiled && (
            <footer className="finding__foot">
              {onward}
              {actions(shown)}
            </footer>
          )}
        </FindingSheet>
      ) : (
        <FindingForm
          // In a full case the drawer stays open while the player turns from page to page.
          key={hasPages ? revision : `${page}-${revision}`}
          place={!isBeingChanged && draft?.id ? local.current : place.current}
          saveFailed={saveFailed}
          caseDef={caseDef}
          number={shown ? findings.indexOf(shown) + 1 : findings.length + 1}
          pins={state.pins}
          findings={findings}
          draft={isBeingChanged || !draft?.id ? draft : undefined}
          letter={hasPages && !shown ? hand.page : undefined}
          others={pages.filter((p) => pageKey(p) !== pageKey(hand))}
          brief={hasPages && hand.brief}
          hasName={hasPages}
          faceDown={state.faceDown}
          onTurn={(partId) => {
            const down = state.faceDown ?? [];
            onUpdateDraft({ faceDown: down.includes(partId) ? down.filter((id) => id !== partId) : [...down, partId] });
          }}
          canSwitch={
            hasPages &&
            (hand.brief
              ? fullPages(state, hand) < FULL_PAGES
              : fullPages(state, hand) >= FULL_PAGES || briefs.length > 0 || pages.some((p) => p.brief))
          }
          pageRow={
            hasPages && (
              <PageRow
                caseDef={caseDef}
                state={state}
                label="Open pages of your report"
                withBlank
                isOn={(key) => key === pageKey(hand)}
                onPick={(key) => key !== pageKey(hand) && take(key)}
                onNew={() => take()}
              />
            )
          }
          onChange={(next) => {
            if (!isBeingChanged && draft?.id) return replaceDraft(next);
            if (!next) {
              place.current = freshPage();
              setRevision((n) => n + 1);
              window.scrollTo({ top: 0 });
            }
            // Its letter and its kind are fixed as soon as something is on it.
            onUpdateDraft({
              draftFinding:
                next && hasPages && !next.id
                  ? { ...next, page: hand.page, ...(isBlank(draft) && hand.brief && { brief: true }) }
                  : next,
            });
          }}
          onSave={(finding) => {
            place.current = freshPage();
            onSaveFinding(finding);
            setSaved({ id: finding.id });
            setPage(finding.brief ? 'brief' : finding.id);
            window.scrollTo({ top: 0 });
          }}
          onNeedPins={onNeedPins}
        />
      )}
    </div>
  );
};

/** One pin that the whole advice rests on. The words go by the verdict and never by the case, so they are no hint. */
const DecidingLineGap: React.FC<{
  place?: ReportPlace['deciding'];
  caseDef: CaseDefinition;
  state: GameState;
  onUpdateDraft: FindingsAndVerdictProps['onUpdateDraft'];
  onNeedPins: () => void;
}> = ({ place, caseDef, state, onUpdateDraft, onNeedPins }) => {
  const isFiled = Boolean(state.submission);
  const strips = usePinStrips(caseDef, state.pins);
  const lineId = decidingPinOf(caseDef, state);
  const line = strips.find((strip) => strip.id === lineId);
  const [isOpen, setIsOpen] = useState(!isFiled && strips.length > 0 && Boolean(place?.open));
  useLayoutEffect(() => {
    // The empty prompt to go and collect pins has no search to resume.
    if (place) place.open = isOpen && strips.length > 0;
  }, [place, isOpen, strips.length]);
  const gapRef = useRef<HTMLButtonElement>(null);
  const clip = (pinId?: string) => {
    soundEngine.playPin(Boolean(pinId));
    onUpdateDraft({ draftDecidingPinId: pinId });
    setIsOpen(false);
    // The strip or the cross that was clicked is gone.
    gapRef.current?.focus({ preventScroll: true });
    gapRef.current?.scrollIntoView({ block: 'nearest' });
  };

  return (
    <div className="finding__block" role="group" aria-labelledby="line-label" aria-describedby="line-hint">
      <h3 id="line-label">The line that decides it</h3>
      <p id="line-hint" className="finding__hint">
        Clip the one pin that shows why{' '}
        {state.draftVerdict === 'approve' ? 'it needs no conditions' : 'conditions would not be enough'}. If it does, the
        advice stands, even where the committee would have said something else. If it does not, that costs {LINE_STAKE} points.
      </p>
      <div className="clips clips--line">
        {line && (
          <div className={`clip clipping ${line.paper}`}>
            <span className="strip__source">{line.source}</span>
            <span className="clip__text">{line.text}</span>
            {!isFiled && (
              <button type="button" className="clip__remove" aria-label={`Take off ${line.source}`} onClick={() => clip()}>
                ×
              </button>
            )}
          </div>
        )}
        {!isFiled && (
          <button
            ref={gapRef}
            type="button"
            className={`gap hole${isOpen ? ' hole--open' : ''}`}
            aria-expanded={isOpen}
            onClick={() => {
              if (!isOpen) soundEngine.playGapOpen();
              setIsOpen(!isOpen);
            }}
          >
            <span className="gap__empty">{line ? 'Clip another line in its place' : 'Clip one line here'}</span>
          </button>
        )}
        {isFiled && !line && <p>No line was clipped here.</p>}
      </div>
      {isOpen &&
        (strips.length > 0 ? (
          <Tray place={place} title="Your pins" strips={strips} chosen={line ? [line.id] : []} usedIn={() => undefined} onChoose={clip} />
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
  );
};

const Verdict: React.FC<{
  deciding?: ReportPlace['deciding'];
  caseDef: CaseDefinition;
  state: GameState;
  onUpdateDraft: FindingsAndVerdictProps['onUpdateDraft'];
  onSubmit: () => void;
  onOpenPage: (id: string) => void;
  onNeedPins: () => void;
  actions: (finding: PlayerFinding) => React.ReactNode;
  onSwap: (id: string, insteadOf?: string) => void;
}> = ({ deciding, caseDef, state, onUpdateDraft, onSubmit, onOpenPage, onNeedPins, actions, onSwap }) => {
  const { findings, draftVerdict, rubbedOut = [], draftClauseIds: chosen = [] } = state;
  /** When the verdict was chosen. One from an earlier visit has stood long enough. */
  const chosenAt = useRef(-Infinity);
  const isFiled = Boolean(state.submission);
  const clauses = [...(caseDef.clauses ?? [])].sort((a, b) => a.text.localeCompare(b.text, 'en'));
  const slotsLeft = getTotalSlots(caseDef.schedule) - state.slotsSpent;
  const asksForLine =
    caseDef.asksForLine &&
    draftVerdict &&
    draftVerdict !== 'approve_with_conditions' &&
    // A report from before there was such a gap has none to show.
    (!state.submission || (state.submission.scoringVersion ?? 1) >= 8);
  const hasLine = Boolean(decidingPinOf(caseDef, state));
  const unfiled = openPages(state).length;

  // One button replaces the other, so the focus has to follow. The safe choice gets it.
  const [confirming, setConfirming] = useState(false);
  const submitRef = useRef<HTMLButtonElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const wasConfirming = useRef(false);
  useEffect(() => {
    if (confirming) backRef.current?.focus();
    else if (wasConfirming.current) submitRef.current?.focus({ preventScroll: true });
    wasConfirming.current = confirming;
  }, [confirming]);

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

  return (
    <section className="finding verdict paper-surface" aria-labelledby="final-decision-heading">
      <InkSeal by={sealedBy(caseDef)} half="right" />
      <header className="finding__head">
        <h2 id="final-decision-heading">Our advice on {caseDef.supplierName}</h2>
        <span className="mono-timestamp">To {caseDef.clientOrganisation}</span>
      </header>

      <div className="finding__block">
        <h3>What we found</h3>
        {findings.length === 0 ? (
          <p className="finding__hint">
            Nothing yet. If you think that the supplier’s papers are sound, you can file a report
            without findings. It then rests on your board: pin every control that you checked, from{' '}
            {CONTROL_SOURCES} different sources.
          </p>
        ) : (
          <FrontSheet
            caseDef={caseDef}
            state={state}
            onUpdateDraft={onUpdateDraft}
            onOpenPage={onOpenPage}
            actions={actions}
            onSwap={onSwap}
          />
        )}
      </div>

      <div className="finding__block">
        <h3>So our advice is to</h3>
        <div
          className="verdict__stamps"
          role="radiogroup"
          aria-label="Verdict"
          onKeyDown={handleVerdictKeys}
        >
          {VERDICTS.map((option, idx) => {
            const active = draftVerdict === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={active}
                tabIndex={active || (!draftVerdict && idx === 0) ? 0 : -1}
                disabled={isFiled}
                className={`verdict__stamp${!active && rubbedOut.includes(option.value) ? ' verdict__stamp--rubbed' : ''}`}
                onClick={() => {
                  if (active) return;
                  soundEngine.playStampPickup();
                  const stood = draftVerdict && performance.now() - chosenAt.current > PENCILLED_MS;
                  chosenAt.current = performance.now();
                  onUpdateDraft({
                    draftVerdict: option.value,
                    ...(stood && { rubbedOut: [...new Set([...rubbedOut, draftVerdict])] }),
                  });
                }}
              >
                <b className="visually-hidden">{option.title}</b>
                <VerdictStamp verdict={option.value} />
                <small>{option.means}</small>
              </button>
            );
          })}
        </div>
      </div>

      {/* Above the conditions, so that it does not move when they appear. */}
      <div className="finding__block">
        <label htmlFor="rationale-textarea">
          <h3>Because</h3>
        </label>
        <textarea
          id="rationale-textarea"
          className="dd-textarea"
          rows={4}
          disabled={isFiled}
          placeholder="Say in your own words why this is the right advice."
          aria-describedby="rationale-hint"
          value={state.draftRationale}
          onChange={(e) => onUpdateDraft({ draftRationale: e.target.value })}
        />
        <p id="rationale-hint" className="finding__hint">
          Not scored. The debrief shows a model answer beside yours.
        </p>
      </div>

      {asksForLine && (
        <DecidingLineGap place={deciding} caseDef={caseDef} state={state} onUpdateDraft={onUpdateDraft} onNeedPins={onNeedPins} />
      )}

      {draftVerdict === 'approve_with_conditions' && (
        <div className="finding__block">
          {clauses.length > 0 && (
            <div role="group" aria-labelledby="clauses-label">
              <h3 id="clauses-label">
                On these conditions ({chosen.length} of {MAX_CLAUSES})
              </h3>
              <p className="finding__hint">
                The supplier will accept up to {MAX_CLAUSES}. A strong one fixes a real problem in a
                way you can check. Each pick that is weak or left empty costs {CLAUSE_STAKE} points.
              </p>
              <p className="finding__hint">
                <strong>Worst first.</strong> In some cases one or two are essential, or there are more
                problems than places. Leaving out an essential one, or a problem that is high for both
                likelihood and impact when you had a place for it, costs {ESSENTIAL_STAKE} more, and the
                report cannot score above {OPEN_RISK_CAP}.
              </p>
              <ul className="verdict__clauses">
                {clauses.map((clause) => {
                  const isChosen = chosen.includes(clause.id);
                  return (
                    <li key={clause.id}>
                      <button
                        type="button"
                        className="strip"
                        aria-pressed={isChosen}
                        disabled={isFiled || (!isChosen && chosen.length >= MAX_CLAUSES)}
                        onClick={() => {
                          soundEngine.playPencil(isChosen ? 1 : 2);
                          onUpdateDraft({
                            draftClauseIds: isChosen
                              ? chosen.filter((id) => id !== clause.id)
                              : [...chosen, clause.id],
                          });
                        }}
                      >
                        {clause.text}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
          <Fold
            summary="A note on the conditions (optional, not scored)"
            filled={Boolean(state.draftConditions)}
          >
            <textarea
              id="conditions-textarea"
              aria-label="Note on conditions"
              className="dd-textarea"
              rows={3}
              disabled={isFiled}
              placeholder="Anything else the contract should say…"
              value={state.draftConditions}
              onChange={(e) => onUpdateDraft({ draftConditions: e.target.value })}
            />
          </Fold>
        </div>
      )}

      {!isFiled && (
        <footer className="finding__foot">
          {!confirming ? (
            <button
              ref={submitRef}
              type="button"
              className="btn-mint"
              disabled={!draftVerdict}
              onClick={() => {
                soundEngine.playControlTap();
                setConfirming(true);
              }}
            >
              File the report
            </button>
          ) : (
            <div className="verdict__confirm" role="group" aria-labelledby="confirm-submit-label">
              <p id="confirm-submit-label">
                <strong>File it now? You cannot change it afterwards.</strong>
                {slotsLeft > 0 && ` You still have ${slotsLeft} slot${slotsLeft === 1 ? '' : 's'}.`}
                {unfiled === 1 && ' Your draft is not in the report, and stays out.'}
                {unfiled > 1 && ` The ${unfiled} pages that are not in the report yet stay out.`}
                {draftVerdict === 'approve_with_conditions' &&
                  clauses.length > 0 &&
                  chosen.length === 0 && (
                    <span role="alert">
                      {' '}
                      You picked no conditions, and each empty pick costs {CLAUSE_STAKE} points.
                    </span>
                  )}
                {/* It goes by the board and never by the case, so it is no hint. */}
                {findings.length === 0 && new Set(state.pins.map((p) => p.sourceId)).size < CONTROL_SOURCES && (
                  <span role="alert"> You found nothing, and your board does not show that you checked.</span>
                )}
                {asksForLine && !hasLine && (
                  <span role="alert"> No line decides it yet, and an empty gap can cost {LINE_STAKE} points.</span>
                )}
              </p>
              <button
                type="button"
                className="btn-mint"
                // This appears where the last button was, so a double click must not file.
                onClick={(e) => e.detail < 2 && onSubmit()}
              >
                Yes, file it
              </button>
              <button
                ref={backRef}
                type="button"
                className="btn-slate"
                onClick={() => {
                  soundEngine.playControlTap();
                  setConfirming(false);
                }}
              >
                Not yet
              </button>
            </div>
          )}
          {!draftVerdict && <p>Still needed: your verdict.</p>}
          <OwnMarkOnReport caseId={caseDef.id} />
        </footer>
      )}
    </section>
  );
};
