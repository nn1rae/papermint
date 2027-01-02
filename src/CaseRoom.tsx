import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { sealedBy, SURE_PRESS } from './engine/inkPad';
import { PLAYABLE_CASES } from './activeCase';
import { AftermathEmail, DeskPost, EmailBar, EmailDialog } from './components/AftermathEmail';
import { CommitteeReview } from './components/CommitteeReview';
import type { ConfirmRequest } from './components/ConfirmDialog';
import { DamagedSave } from './components/DamagedSave';
import { DayCard } from './components/DayCard';
import { DebriefScreen } from './components/DebriefScreen';
import { DeskClock } from './components/DeskClock';
import { DeskLines } from './components/DeskLines';
import { OutsideLight, RainLight } from './components/WindowLight';
import { DocumentSheet } from './components/DocumentSheet';
import { PageRow, PinToPage } from './components/PageRow';
import { EvidenceBoard } from './components/EvidenceBoard';
import { FindingsAndVerdict } from './components/FindingsAndVerdict';
import { GlossaryDialog } from './components/Glossary';
import { ObjectStudy } from './components/DeskObject';
import { InterviewRoom } from './components/InterviewRoom';
import { InvestigationDesk } from './components/InvestigationDesk';
import { MidweekEmail } from './components/MidweekEmail';
import { BriefDialog, OpeningCurtain } from './components/OpeningCurtain';
import { NoorSlip } from './components/NoorSlip';
import { ReportFiled } from './components/ReportFiled';
import { focusVisibleInMain, useScreenFocus } from './components/useScreenFocus';
import { VisitorsBook } from './components/VisitorsBook';
import { MintLogo, TeaMug } from './components/MintIcons';
import { emitFloatingChip, emitMintBurst } from './components/ReactiveWorldLayer';
import { AFTERMATH_SLOT, claimAftermath, markAftermathRead, readAftermath } from './engine/aftermath';
import { soundEngine, type Paper } from './engine/audio';
import { addHoles, freePlace } from './engine/board';
import { readCareer } from './engine/career';
import { caseNumber, folderColour, loadCaseResults, loadCompletedCaseIds, markCaseCompleted, raiseFirstResult, recordFirstResult } from './engine/caseSelector';
import type { CaseSummary } from './engine/caseSummary';
import { decodeCaseSolution } from './engine/codec';
import { downloadFile } from './engine/download';
import {
  decidingPinOf,
  linkedIssueMissed,
  evaluateCaseSubmission,
  exportInvestigationMarkdown,
} from './engine/evaluator';
import { objectOnDesk, showObject } from './engine/deskObject';
import { hasCatSlept } from './engine/catNight';
import { NOTHING_TO_ADD, replyToPin } from './engine/interview';
import { advanceMidweek, getDeparture, isRequestListed } from './engine/midweek';
import { prefersReducedMotion } from './engine/motion';
import { clipTo, hasLoosePages, namePage, openPages, pageKey, saveToReport, takeOff, takePage, withoutFinding } from './engine/loosePages';
import { buildPinRegistry, pinLabel } from './engine/pinRegistry';
import { freshPage, goToSpot, openPlaces, readSpot, savePlaces, type WorkspaceTab } from './engine/places';
import { findSecret } from './engine/secrets';
import { weatherAt } from './engine/weather';
import { liftMug, standMug } from './engine/mug';
import { nextTea } from './engine/week';
import { afterCaller, CALLER_DAY, callerFor, DEADLINE_NEWS, DESK_KEEPS, deskKeepsDay, newsFor } from './engine/office';
import {
  caseSlot,
  formatSlotTimestamp,
  getDayIndex,
  getTotalSlots,
  loadGameState,
  loadSavedGame,
  readDamagedSave,
  saveGameState,
  STORAGE_PREFIX,
} from './engine/storage';
import { clockAt, lightAt, readable, readableTime, shortTime, type Light } from './engine/workday';
import type {
  BoardGroup,
  BoardPin,
  CaseDefinition,
  EvidenceDocument,
  FindingDraft,
  GameState,
  PlayerFinding,
  PlayerSubmission,
  TimelineLogEntry,
  VerdictChoice,
} from './engine/types';

/** How many sips empty the mug. */
const SIPS_PER_MUG = 5;

const knock = () => soundEngine.playDoorKnock();

/** Goes by the type of a file only, so that the sound says nothing about its contents. */
const PAPER_BY_KIND: Partial<Record<EvidenceDocument['kind'], Paper>> = {
  certificate: 'card',
  log: 'thin',
  email: 'thin',
  policy: 'stack',
  questionnaire: 'stack',
  register: 'stack',
};

/** Keeps the score of a first report. Returns false when the browser refuses to store it. */
function recordReport(
  caseDef: CaseDefinition,
  { findings, connections }: GameState,
  submission: PlayerSubmission,
  isFirst = false
): boolean {
  // A fresh version earns marks in its own debrief only, even if an old backup lacks results.
  if (caseDef.replayVersion) return true;
  // The report is sealed, so the solution may be decoded.
  const solution = decodeCaseSolution(caseDef.encodedSolution);
  const evaluation = evaluateCaseSubmission(caseDef, solution, findings, submission);
  const recorded = recordFirstResult(
    caseDef.id,
    evaluation,
    submission,
    undefined,
    PLAYABLE_CASES,
    linkedIssueMissed(caseDef, evaluation, connections)
  );
  if (recorded) markCaseCompleted(caseDef.id);
  return recorded && (!isFirst || !submission.answer || raiseFirstResult(caseDef.id, evaluation));
}

/** By the third report the player has seen the stamp come down twice. */
const NOOR_OFFERS_AT = 3;

interface CaseRoomProps {
  caseDef: CaseDefinition;
  /** Only in the last case: its own scenes. */
  friday?: typeof import('./components/LastFriday');
  onAskFirst: (request: ConfirmRequest) => void;
  onDayLight: (day: Light) => void;
  saveFailed: boolean;
  onSaveFailed: (failed: boolean) => void;
  noorStamps?: boolean;
  onNoorStamps: (stamps: boolean) => void;
  onShowSettings: () => void;
  onShowCases: () => void;
  onOpenArchive: () => void;
  onChooseCase: (next: CaseSummary) => void;
  onRestartCase: () => void;
  onOpenIntake: () => void;
}

/** One open case, from its brief to its debrief. */
const CaseRoom: React.FC<CaseRoomProps> = ({
  caseDef,
  friday,
  onAskFirst,
  onDayLight,
  saveFailed,
  onSaveFailed,
  noorStamps,
  onNoorStamps,
  onShowSettings,
  onShowCases,
  onOpenArchive,
  onChooseCase,
  onRestartCase,
  onOpenIntake,
}) => {
  const pinRegistry = useMemo(() => buildPinRegistry(caseDef), [caseDef]);
  const totalSlots = getTotalSlots(caseDef.schedule);

  const [state, setState] = useState<GameState>(() => loadGameState(caseDef));
  const isOpen = state.hasCompletedIntro && !state.submission;
  const [places] = useState(() => openPlaces(caseDef.id, caseDef.replayVersion, isOpen));
  const [selection, setSelection] = useState(() =>
    (places.board.selection ?? []).filter((id) => state.pins.some((pin) => pin.pinId === id))
  );
  /** The line that was pinned last, until the player goes somewhere else */
  const [lastPinId, setLastPinId] = useState<string>();
  const findingPlace = useRef(places.report.finding ?? freshPage());
  const [activeTab, setActiveTab] = useState<WorkspaceTab>(places.tab ?? 'desk');
  // Resume only a file already read in this edition. A restored search hit marks the line
  // without jumping back to it if the player has since read further down the page.
  const [file, setFile] = useState<{ id: string; markedLine?: string } | null>(() => {
    const { documentId: id, highlightPinId } = places;
    if (!id || !state.openedDocumentIds.includes(id) || !state.unlockedDocumentIds.includes(id)) return null;
    if (!caseDef.documents.some((doc) => doc.id === id)) return null;
    const markedLine = highlightPinId && pinRegistry.get(highlightPinId)?.sourceId === id ? highlightPinId : undefined;
    return { id, markedLine };
  });
  const openDocumentId = file?.id;
  const [highlightPinId, setHighlightPinId] = useState<string | null>(null);
  /** The object is in the player's hand, turned to this reading if there is one. */
  const [heldObject, setHeldObject] = useState<{ pinId?: string } | null>(null);
  const [activePersonId, setActivePersonId] = useState<string | null>(
    () => (caseDef.people.find((p) => p.id === places.personId) ?? caseDef.people[0])?.id ?? null
  );
  const [showTerms, setShowTerms] = useState<boolean>(false);
  const [showBrief, setShowBrief] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const moreButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  /** Moves focus out of the menu before it is hidden. On wide screens the button is hidden, so focus stays. */
  const closeMenu = useCallback(() => {
    moreButtonRef.current?.focus();
    setMenuOpen(false);
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu();
      }
    };
    const dismissOutside = (e: Event) => {
      if (e.target instanceof Node && (menuRef.current?.contains(e.target) || moreButtonRef.current?.contains(e.target))) return;
      setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', dismissOutside, true);
    document.addEventListener('focusin', dismissOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', dismissOutside, true);
      document.removeEventListener('focusin', dismissOutside);
    };
  }, [menuOpen, closeMenu]);
  const [readingEmail, setReadingEmail] = useState<'midweek' | 'aftermath' | null>(null);
  const [showSealTheatre, setShowSealTheatre] = useState<boolean>(false);
  const [tea, setTea] = useState(0);
  /** Whether Noor stamped this folder, and whether the player took the stamp back for this report. */
  const [noorStamped, setNoorStamped] = useState<boolean>(false);
  const [byHand, setByHand] = useState<boolean>(false);
  const [reviewing, setReviewing] = useState<boolean>(false);
  const [sitting, setSitting] = useState<boolean>(false);
  useScreenFocus(
    !state.submission
      ? state.hasCompletedIntro
        ? activeTab
        : 'brief'
      : showSealTheatre
        ? byHand ? 'filed by hand' : 'filed'
        : sitting
          ? 'sitting'
          : reviewing
          ? 'review'
          : 'debrief'
  );
  const [logoWiggling, setLogoWiggling] = useState<boolean>(false);
  const [teaWiggling, setTeaWiggling] = useState<boolean>(false);

  // Finishing a case can bring a promotion, and with it a tool.
  const tools = useMemo(
    () => readCareer(PLAYABLE_CASES, loadCaseResults(), loadCompletedCaseIds()).tools,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state.submission]
  );

  const filing = showSealTheatre || sitting || reviewing;
  const dayLight = state.submission
    ? // The committee meets in the evening. The debrief is the next morning.
      filing
      ? 'evening'
      : 'morning'
    : lightAt(caseDef.schedule, state.hasCompletedIntro ? state.slotsSpent : 0);
  useEffect(() => {
    onDayLight(dayLight);
  }, [dayLight, onDayLight]);
  // Only leaving the case brings back morning. A false sunrise also stops the rain.
  useEffect(() => () => onDayLight('morning'), [onDayLight]);
  const weather =
    state.submission || !state.hasCompletedIntro ? null : weatherAt(caseDef.id, caseDef.schedule, state.slotsSpent);
  const isWet = weather?.kind === 'rain';
  // The rain that the player sees is also the rain that they hear.
  useEffect(() => {
    soundEngine.setWet(isWet);
    return () => soundEngine.setWet(false);
  }, [isWet]);

  // The deadline counts as one more day.
  const day =
    state.slotsSpent >= totalSlots
      ? caseDef.schedule.days.length
      : getDayIndex(caseDef.schedule, state.slotsSpent);
  // Decided once, because filing the report must not hide what came of the caller.
  const [caller] = useState(() => callerFor(caseDef, Boolean(loadCaseResults()[caseDef.id])));
  const [keepsDay] = useState(() => {
    const done = loadCompletedCaseIds();
    const isFirstFull = !friday && !PLAYABLE_CASES.some((c) => !c.isShort && done.includes(c.id));
    return isFirstFull ? deskKeepsDay(caller) : null;
  });
  const lastDay = useRef(day);
  const [newDay, setNewDay] = useState<number | null>(null);
  useEffect(() => {
    const isLater = day > lastDay.current;
    lastDay.current = day;
    if (!isLater || state.submission) return;
    // The card is still with less motion, and this one has something to say.
    if (prefersReducedMotion() && day !== keepsDay) {
      soundEngine.playDayTear();
      return;
    }
    // A requested file lands on the desk first. DayCard plays playDayTear on page-tears animationstart.
    const timer = window.setTimeout(() => {
      setNewDay(day);
    }, 700);
    return () => window.clearTimeout(timer);
  }, [day, keepsDay, state.submission]);

  const newsPlace = PLAYABLE_CASES.filter((c) => !c.isShort).findIndex((c) => c.id === caseDef.id);
  const [showVisitors, setShowVisitors] = useState(false);
  /** Nobody knocks during a meeting, or before the new day has shown its card. */
  const canKnock =
    Boolean(caller) && day === CALLER_DAY && !state.caller && newDay === null && activeTab !== 'interviews';
  const [atDoor, setAtDoor] = useState(false);
  useEffect(() => {
    if (!canKnock) return;
    // Longer than the wait for a day card, which goes first.
    const timer = window.setTimeout(() => setAtDoor(true), 900);
    return () => window.clearTimeout(timer);
  }, [canKnock]);

  /** The report that was just filed is the one that counts in the track record. */
  const isFirstReport = useRef(false);
  const unsaved = useRef(false);
  /** The state that another copy of the game saved. Saving it again could undo something newer. */
  const adopted = useRef<GameState | null>(null);
  useEffect(() => {
    if (state === adopted.current) return;
    const { submission } = state;
    const saved = saveGameState(state);
    // Tries again if there was no room for the score when the report was filed.
    const recorded = !submission || recordReport(caseDef, state, submission, isFirstReport.current);
    unsaved.current = !saved || !recorded;
    onSaveFailed(unsaved.current);
  }, [caseDef, state, onSaveFailed]);

  // Without this, an old copy of the case would save itself over newer work, even a filed report.
  useEffect(() => {
    const adopt = () => {
      if (unsaved.current || !loadSavedGame(caseDef.id, caseDef.replayVersion)) return;
      adopted.current = loadGameState(caseDef);
      setState(adopted.current);
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === `${STORAGE_PREFIX}${caseSlot(caseDef.id, caseDef.replayVersion)}`) adopt();
    };
    // The Back button can show a page again as it was when the player left it.
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted) adopt();
    };
    window.addEventListener('storage', onStorage);
    window.addEventListener('pageshow', onShow);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('pageshow', onShow);
    };
  }, [caseDef]);

  // The office grows quieter and closer over the last third of the week.
  const timeLeft = 1 - state.slotsSpent / totalSlots;
  const working = !state.submission;
  useEffect(() => {
    soundEngine.setUrgency(working ? Math.max(0, 1 - timeLeft * 3) : 0);
    return () => soundEngine.setUrgency(0);
  }, [working, timeLeft]);

  const handleRustleLogo = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    emitMintBurst(rect.left + rect.width * 0.35, rect.top + rect.height * 0.5, 'leaf');
    soundEngine.playLogoFoil();
    setLogoWiggling(false);
    window.requestAnimationFrame(() => setLogoWiggling(true));
    window.setTimeout(() => setLogoWiggling(false), 460);
  };

  const [mugInHand, setMugInHand] = useState(false);
  const putMugBack = useCallback(() => {
    soundEngine.playMugReturn();
    setMugInHand(false);
  }, []);
  useEffect(() => {
    // Escape closes an open file first.
    if (!mugInHand || openDocumentId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !e.defaultPrevented) putMugBack();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mugInHand, openDocumentId, putMugBack]);
  const takeMug = () => {
    soundEngine.playMugLift();
    setState((prev) => ({ ...prev, ...liftMug(prev) }));
    setMugInHand(true);
  };
  const handleStandMug = (docId: string) => {
    soundEngine.playMugSetOnFile();
    setState((prev) => ({ ...prev, ...standMug(prev, docId) }));
    setMugInHand(false);
  };

  const sips = useRef(0);
  const handleMug = (e: React.MouseEvent<HTMLButtonElement>) => {
    sips.current++;
    if (sips.current % SIPS_PER_MUG === 0) findSecret('pound');
    const rect = e.currentTarget.getBoundingClientRect();
    emitMintBurst(rect.left + rect.width * 0.5, rect.top + 4, 'tea');
    if (mugInHand) putMugBack();
    else {
      if (activeTab !== 'desk') switchTab('desk');
      takeMug();
    }
    setTeaWiggling(false);
    window.requestAnimationFrame(() => setTeaWiggling(true));
    window.setTimeout(() => setTeaWiggling(false), 460);
  };

  const mugLabel = mugInHand ? 'Put your cup back' : 'Pick up your cup';

  const goToTab = (tab: WorkspaceTab) => {
    soundEngine.playSection(tab);
    setMugInHand(false);
    setLastPinId(undefined);
    setActiveTab(tab);
  };

  const switchTab = (tab: WorkspaceTab) => {
    if (tab !== activeTab) {
      setHighlightPinId(null);
      goToTab(tab);
    } else if (tab === 'desk' && notice) {
      // What waits lies at the top of the desk.
      window.scrollTo({ top: 0 });
    }
  };

  const clipToPage = (key: string | undefined, pinIds: string[]) => {
    soundEngine.playPin(true);
    setState((prev) => ({ ...prev, ...clipTo(prev, key, pinIds) }));
  };

  const pinToPage = (
    <PinToPage
      caseDef={caseDef}
      state={state}
      pinId={lastPinId}
      onClip={(key, isOn) => {
        if (!lastPinId) return;
        if (isOn) return clipToPage(key, [lastPinId]);
        soundEngine.playPin(false);
        setState((prev) => ({ ...prev, ...takeOff(prev, lastPinId, key) }));
      }}
      onName={(key, name) => setState((prev) => ({ ...prev, ...namePage(prev, key, name) }))}
    />
  );

  /** The report opens at the draft, whichever page lay open before. */
  const openDraft = () => {
    delete places.report.page;
    delete places.report.tops.new;
  };

  const draftFromBoard = (pinIds: string[]) => {
    if (hasLoosePages(caseDef)) {
      setSelection([]);
      findingPlace.current = freshPage();
      openDraft();
      setState((prev) => ({ ...prev, ...clipTo({ ...prev, ...takePage(prev) }, undefined, pinIds) }));
      switchTab('findings');
      return;
    }
    const draft = state.draftFinding;
    const start = (keep: boolean) => {
      setSelection([]);
      if (!keep) findingPlace.current = freshPage();
      openDraft();
      setState((prev) => {
        const base = keep ? prev.draftFinding : undefined;
        const available = new Set(prev.pins.map((pin) => pin.pinId));
        const pins = [...new Set([...(base?.pinIds ?? []), ...pinIds])].filter((id) => available.has(id));
        return { ...prev, draftFinding: { ...base, pinIds: pins } };
      });
      switchTab('findings');
    };
    if (!draft) return start(false);
    const editing = state.findings.findIndex((f) => f.id === draft.id);
    const count = pinIds.filter((id) => !draft.pinIds?.includes(id)).length;
    onAskFirst({
      title: editing < 0 ? 'You have an unfinished finding' : `You are changing finding ${editing + 1}`,
      detail: (count
        ? `${count} new pin${count === 1 ? '' : 's'} to clip to the draft.`
        : 'All the selected pins are already on this draft.') +
        ' Starting afresh keeps only the selected pins. Any saved pages stay in the report.',
      cancel: 'Back to the board',
      action: count ? 'Add to the draft' : 'Resume the draft',
      onConfirm: () => start(true),
      alternative: { action: 'Discard draft and start afresh', onConfirm: () => start(false) },
    });
  };

  const touchLine = (pinId: string) => {
    const sourceId = pinRegistry.get(pinId)?.sourceId;
    if (sourceId) places.sources[sourceId] = { ...places.sources[sourceId], touched: pinId };
  };

  // The places follow the scrolling, because a screen that is left has already lost its own.
  useEffect(() => {
    if (!isOpen) return;
    const keep = (sourceId: string, box: Element, page: Element | null) => {
      places.sources[sourceId] = { ...places.sources[sourceId], spot: readSpot(box, page) };
    };
    const onScroll = ({ target }: Event) => {
      if (target === document) {
        if (activeTab === 'board') places.board.top = window.scrollY;
        else if (activeTab !== 'findings') places[activeTab] = readSpot(null);
        else if (places.report.page) places.report.tops[places.report.page] = window.scrollY;
      } else if (target instanceof Element) {
        if (openDocumentId && target.matches('.sheet-backdrop--pair')) places.comparison.top = target.scrollTop;
        else if (openDocumentId && target.matches('.sheet-beside > .white-sheet')) places.comparison.spot = readSpot(target, target);
        else if (openDocumentId && target.matches('.sheet-backdrop')) keep(openDocumentId, target, target.querySelector('.white-sheet'));
        else if (openDocumentId && target.matches('.sheet-backdrop > .white-sheet')) keep(openDocumentId, target, target);
        else if (activePersonId && target.matches('.record__pages')) keep(`interview:${activePersonId}`, target, target);
      }
    };
    document.addEventListener('scroll', onScroll, { capture: true, passive: true });
    return () => document.removeEventListener('scroll', onScroll, true);
  }, [isOpen, places, activeTab, openDocumentId, activePersonId]);

  useLayoutEffect(() => {
    places.tab = activeTab;
    places.documentId = file?.id;
    if (!file) places.comparison = {};
    places.highlightPinId = file ? file.markedLine ?? highlightPinId ?? undefined : undefined;
    places.personId = activePersonId ?? undefined;
    places.board.selection = selection;
  }, [places, activeTab, file, highlightPinId, activePersonId, selection]);

  useEffect(() => {
    const save = () => {
      places.report.finding = findingPlace.current;
      savePlaces(isOpen ? places : null, caseDef.id, caseDef.replayVersion);
    };
    // A phone may close a page in the background without another word.
    window.addEventListener('pagehide', save);
    document.addEventListener('visibilitychange', save);
    return () => {
      save();
      window.removeEventListener('pagehide', save);
      document.removeEventListener('visibilitychange', save);
    };
  }, [isOpen, places, caseDef]);

  // The board and the report find their own place. What waits lies at the top of the desk.
  const hasNotice = useRef(false);
  useLayoutEffect(() => {
    if (!isOpen || activeTab === 'board' || activeTab === 'findings' || highlightPinId) return;
    goToSpot(activeTab === 'desk' && hasNotice.current ? undefined : places[activeTab], null);
    // Only when the player comes to another screen
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, activeTab]);

  const handleExportMarkdown = useCallback(() => {
    const md = exportInvestigationMarkdown(caseDef, state);
    downloadFile(`${caseSlot(caseDef.id, caseDef.replayVersion)}-assessment-notes.md`, md, 'text/markdown');
  }, [caseDef, state]);

  const handleStartInvestigation = () => {
    soundEngine.playSheetOpen();
    setState((prev) => ({ ...prev, hasCompletedIntro: true }));
    window.scrollTo({ top: 0 });
  };

  const handleOpenDocument = (doc: EvidenceDocument, targetPinId?: string | null) => {
    soundEngine.playSheetOpen(PAPER_BY_KIND[doc.kind]);
    setLastPinId(undefined);
    setFile({ id: doc.id });
    setHighlightPinId(targetPinId ?? null);
    // A new file starts at the top, even if an older save had it open.
    if (!state.openedDocumentIds.includes(doc.id)) delete places.sources[doc.id];
    if (targetPinId) touchLine(targetPinId);
    setState((prev) => {
      const isNew = !prev.openedDocumentIds.includes(doc.id);
      const isTidied = hasCatSlept(caseDef, prev.slotsSpent) && !prev.tidied?.includes(doc.id);
      if (!isNew && !isTidied) return prev;
      return {
        ...prev,
        ...(isNew && { openedDocumentIds: [...prev.openedDocumentIds, doc.id] }),
        ...(isTidied && { tidied: [...(prev.tidied ?? []), doc.id] }),
      };
    });
  };

  const decidingPinId = decidingPinOf(caseDef, state);
  const handleTogglePin = useCallback(
    (pinId: string) => {
      if (state.submission) return;
      const meta = pinRegistry.get(pinId);
      if (!meta) return;

      const existing = state.pins.find((p) => p.pinId === pinId);
      if (existing) {
        const without = (pinIds: string[]) => pinIds.filter((id) => id !== pinId);
        const unpin = () => {
          soundEngine.playPin(false);
          setSelection(without);
          setState((prev) => ({
            ...prev,
            pins: prev.pins.filter((p) => p.pinId !== pinId),
            pinHoles: addHoles(prev.pinHoles, prev.pins.filter((p) => p.pinId === pinId)),
            connections: prev.connections.filter(
              (c) => c.fromPinId !== pinId && c.toPinId !== pinId
            ),
            findings: prev.findings.map((f) => ({ ...f, pinIds: without(f.pinIds) })),
            ...takeOff(prev, pinId),
            draftDecidingPinId: prev.draftDecidingPinId === pinId ? undefined : prev.draftDecidingPinId,
          }));
        };
        const losses = [
          ...openPages(state).map(
            (page) =>
              page.pinIds?.includes(pinId) &&
              (page.page && hasLoosePages(caseDef)
                ? `Page ${page.page} will lose this evidence.`
                : 'Your unfinished finding will lose this evidence.')
          ),
          decidingPinId === pinId && 'Your verdict will lose the line that decides it.',
          existing.note.trim() && 'Its note will be deleted.',
          state.connections.some((c) => c.fromPinId === pinId || c.toPinId === pinId) &&
            'Its strings on the board will be deleted.',
          ...state.findings.map(
            (f, idx) => f.pinIds.includes(pinId) && `Finding ${idx + 1} will lose this evidence.`
          ),
        ].filter(Boolean);
        if (losses.length === 0) {
          unpin();
        } else {
          onAskFirst({
            title: 'Unpin this evidence?',
            detail: losses.join(' '),
            action: 'Unpin it',
            onConfirm: unpin,
          });
        }
        return;
      }

      soundEngine.playPin(true);
      setLastPinId(pinId);
      setState((prev) => {
        const newPin: BoardPin = {
          pinId,
          sourceId: meta.sourceId,
          sourceCode: meta.sourceCode,
          sourceTitle: meta.sourceTitle,
          contextLabel: meta.contextLabel,
          text: meta.text,
          ...freePlace(prev.pins, prev.groups),
          groupId: null,
          note: '',
          pinnedAtSlot: prev.slotsSpent,
        };
        return {
          ...prev,
          pins: [...prev.pins, newPin],
        };
      });
    },
    [caseDef, pinRegistry, state, decidingPinId, onAskFirst]
  );

  /**
   * News arrives with the work that spends enough slots: an event in this case, or word of an
   * earlier one. An event goes first, and the earlier case waits for the next paid work.
   */
  const newsAfterSpending = (slotCost: number, bookedPersonId?: string): Partial<GameState> => {
    const midweek = advanceMidweek(caseDef, state, state.slotsSpent + slotCost, bookedPersonId);
    if (midweek === 'unread') return { midweek };
    return { ...aftermathAfterSpending(slotCost), ...(midweek && { midweek }) };
  };

  const midweekEvent = caseDef.midweek;
  /** Keeps the event in the investigation log after its email is closed. */
  const midweekLog = (news: Partial<GameState>, slotIndex: number): TimelineLogEntry[] =>
    midweekEvent && news.midweek === 'unread'
      ? [
          {
            id: `log-midweek-${Date.now()}`,
            slotIndex,
            timestampLabel: formatSlotTimestamp(caseDef.schedule, slotIndex),
            kicker: 'Email',
            headline: midweekEvent.email.subject,
            detail: `From ${caseDef.managerName}.`,
            accent: 'amber',
          },
        ]
      : [];

  const aftermathAfterSpending = (slotCost: number): Partial<GameState> => {
    // Nobody writes to the firm this week. It is the client.
    if (friday || caseDef.replayVersion || state.aftermathCaseId || state.slotsSpent + slotCost < AFTERMATH_SLOT) return {};
    const aftermathCaseId = claimAftermath(PLAYABLE_CASES, caseDef.id);
    if (!aftermathCaseId) return {};
    const aftermathLater = Boolean(loadCaseResults()[aftermathCaseId]?.laterTold) || undefined;
    return { aftermathCaseId, ...(aftermathLater && { aftermathLater }) };
  };

  const handleRequestDocument = (requestId: string) => {
    if (state.submission) return;
    const req = caseDef.documentRequests.find((r) => r.id === requestId);
    if (!req || !isRequestListed(caseDef, state, req.id)) return;
    const remaining = totalSlots - state.slotsSpent;
    if (remaining < req.slotCost || state.completedRequestIds.includes(req.id)) return;

    soundEngine.playSlotAdvance();
    emitFloatingChip(
      window.innerWidth * 0.5,
      110,
      `${req.slotCost} slot${req.slotCost === 1 ? '' : 's'} spent`,
      'amber'
    );
    const news = newsAfterSpending(req.slotCost);
    setState((prev) => {
      const nextSlots = prev.slotsSpent + req.slotCost;
      const ts = formatSlotTimestamp(caseDef.schedule, nextSlots);
      return {
        ...prev,
        ...news,
        slotsSpent: nextSlots,
        completedRequestIds: [...prev.completedRequestIds, req.id],
        unlockedDocumentIds: prev.unlockedDocumentIds.includes(req.documentId)
          ? prev.unlockedDocumentIds
          : [...prev.unlockedDocumentIds, req.documentId],
        timelineLog: [
          ...prev.timelineLog,
          {
            id: `log-req-${Date.now()}`,
            slotIndex: nextSlots,
            timestampLabel: ts,
            kicker: `${req.isPublicSearch ? 'Public search' : 'Data room'}, ${req.slotCost} slot${req.slotCost === 1 ? '' : 's'}`,
            headline: `${req.isPublicSearch ? 'Searched' : 'Obtained'} ${req.title}`,
            detail: req.isPublicSearch
              ? 'Results placed on your desk.'
              : `Delivered by ${req.providerName} and placed on your desk.`,
            accent: 'mint',
          },
          ...midweekLog(news, nextSlots),
        ],
      };
    });
  };

  const handleBookInterview = (personId: string) => {
    if (state.submission) return;
    const person = caseDef.people.find((p) => p.id === personId);
    if (!person || getDeparture(caseDef, state, personId) === 'left') return;
    const remaining = totalSlots - state.slotsSpent;
    if (remaining < person.slotCost || state.unlockedPersonIds.includes(personId)) return;

    soundEngine.playMeetingBooked();
    emitFloatingChip(
      window.innerWidth * 0.5,
      110,
      `${person.slotCost} slot${person.slotCost === 1 ? '' : 's'} spent`,
      'amber'
    );
    const news = newsAfterSpending(person.slotCost, person.id);
    setState((prev) => {
      const nextSlots = prev.slotsSpent + person.slotCost;
      const ts = formatSlotTimestamp(caseDef.schedule, nextSlots);
      return {
        ...prev,
        ...news,
        slotsSpent: nextSlots,
        unlockedPersonIds: [...prev.unlockedPersonIds, person.id],
        timelineLog: [
          ...prev.timelineLog,
          {
            id: `log-int-${Date.now()}`,
            slotIndex: nextSlots,
            timestampLabel: ts,
            kicker: `Interview, ${person.slotCost} slot${person.slotCost === 1 ? '' : 's'}`,
            headline: `Met with ${person.name}`,
            detail: `${person.role}, ${person.organisation}`,
            accent: 'ultraviolet',
          },
          ...midweekLog(news, nextSlots),
        ],
      };
    });
  };

  const handleAskQuestion = (personId: string, questionId: string) => {
    if (state.submission) return;
    const person = caseDef.people.find((p) => p.id === personId);
    const q = person?.questions.find((item) => item.id === questionId);
    if (!person || !q) return;

    setState((prev) => {
      if (prev.askedQuestionIds.includes(questionId)) return prev;
      const existing = prev.transcripts[personId] ?? [];
      return {
        ...prev,
        askedQuestionIds: [...prev.askedQuestionIds, questionId],
        transcripts: {
          ...prev.transcripts,
          [personId]: [
            ...existing,
            {
              id: `tr-q-${questionId}`,
              personId,
              speakerPrompt: q.prompt,
              response: q.response,
              responsePinId: q.responsePinId,
              responseContextLabel: q.responseContextLabel,
              slotIndex: prev.slotsSpent,
            },
          ],
        },
      };
    });
  };

  const handlePresentPin = (personId: string, pin: BoardPin) => {
    if (state.submission) return;
    const person = caseDef.people.find((p) => p.id === personId);
    if (!person) return;

    const cellIds = pinRegistry.get(pin.pinId)?.cellIds;
    setState((prev) => {
      const reply = replyToPin(person, pin, prev, cellIds);
      const existing = prev.transcripts[personId] ?? [];
      return {
        ...prev,
        triggeredReactionKeys: reply
          ? [...prev.triggeredReactionKeys, reply.key]
          : prev.triggeredReactionKeys,
        transcripts: {
          ...prev.transcripts,
          [personId]: [
            ...existing,
            {
              id: `tr-r-${Date.now()}`,
              personId,
              speakerPrompt: `Put ${pinLabel(pin)} on the table.`,
              presentedPinId: pin.pinId,
              presentedPinExcerpt: pin.text,
              response: reply?.response ?? NOTHING_TO_ADD,
              responsePinId: reply?.responsePinId,
              responseContextLabel: reply?.responseContextLabel,
              slotIndex: prev.slotsSpent,
            },
          ],
        },
      };
    });
  };

  const handleShowObject = (personId: string) => {
    if (state.submission) return;
    setState((prev) => {
      const entry = showObject(caseDef, prev, personId);
      if (!entry) return prev;
      return {
        ...prev,
        transcripts: { ...prev.transcripts, [personId]: [...(prev.transcripts[personId] ?? []), entry] },
      };
    });
  };

  const handleJumpToSource = (pin: BoardPin) => {
    if (pin.sourceId.startsWith('interview:')) {
      const pid = pin.sourceId.replace('interview:', '');
      setActivePersonId(pid);
      setHighlightPinId(pin.pinId);
      touchLine(pin.pinId);
      setFile(null);
      goToTab('interviews');
      return;
    }
    if (pin.sourceId === caseDef.deskObject?.id) return setHeldObject({ pinId: pin.pinId });
    const doc = caseDef.documents.find((d) => d.id === pin.sourceId);
    if (doc) {
      handleOpenDocument(doc, pin.pinId);
    }
  };

  const handleSubmitFinalReport = () => {
    const verdict = state.draftVerdict;
    if (state.submission || !verdict) return;
    const submission: PlayerSubmission = {
      verdict,
      conditions: state.draftConditions,
      clauseIds:
        caseDef.clauses && verdict === 'approve_with_conditions'
          ? state.draftClauseIds ?? []
          : undefined,
      rationale: state.draftRationale,
      submittedAtSlot: state.slotsSpent,
      decidingPinId,
      boardPinIds: state.pins.map((p) => p.pinId),
      scoringVersion: 16,
    };
    // Only a first report earns a tea, so this counts before the report is recorded.
    setTea(caseDef.replayVersion ? 0 : nextTea(PLAYABLE_CASES, caseDef.id));
    isFirstReport.current = !loadCaseResults()[caseDef.id] && !loadCompletedCaseIds().includes(caseDef.id);
    recordReport(caseDef, state, submission);
    // A past client writes after each report, unless one already did during this case.
    if (!friday && !caseDef.replayVersion && !state.aftermathCaseId) claimAftermath(PLAYABLE_CASES, caseDef.id);
    setNoorStamped(Boolean(noorStamps) && !friday);
    setByHand(false);
    setShowSealTheatre(true);
    const ts = formatSlotTimestamp(caseDef.schedule, state.slotsSpent);
    setState((prev) => ({
      ...prev,
      submission,
      ...(objectOnDesk(caseDef, prev)?.home && { objectLeft: prev.objectLeft ?? null }),
      timelineLog: [
        ...prev.timelineLog,
        {
          id: `log-submit-${Date.now()}`,
          slotIndex: prev.slotsSpent,
          timestampLabel: ts,
          kicker: 'Report filed',
          headline: `Submitted recommendation: ${submission.verdict.replace(/_/g, ' ').toUpperCase()}`,
          accent: 'mint',
        },
      ],
    }));
  };

  const openDocument = openDocumentId
    ? caseDef.documents.find((d) => d.id === openDocumentId) ?? null
    : null;
  // An open document covers the rest of the page, so Tab and screen readers must not reach it.
  const covered = openDocument !== null;
  const aftermathCase = PLAYABLE_CASES.find((c) => c.id === state.aftermathCaseId);
  const aftermathResult = aftermathCase && loadCaseResults()[aftermathCase.id];
  const aftermathNews = aftermathCase && readAftermath(aftermathCase, aftermathResult);
  const aftermathUnread = state.aftermathLater
    ? Boolean(aftermathNews?.later && !aftermathResult?.laterRead)
    : Boolean(aftermathNews && !aftermathResult?.aftermathRead);
  const pinnedIdSet = useMemo(() => new Set(state.pins.map((p) => p.pinId)), [state.pins]);

  const dialogs = (
    <>
      {showTerms && <GlossaryDialog onClose={() => setShowTerms(false)} />}
      {showBrief && (
        <BriefDialog
          caseDef={caseDef}
          folder={folderColour(PLAYABLE_CASES, caseDef)}
          onShowCases={onShowCases}
          onClose={() => setShowBrief(false)}
        />
      )}
    </>
  );

  // 1. Opening Assignment Theatre
  if (!state.hasCompletedIntro && !state.submission) {
    return (
      <>
        {dialogs}
        <OpeningCurtain
          caseDef={caseDef}
          folder={folderColour(PLAYABLE_CASES, caseDef)}
          onShowSettings={onShowSettings}
          onShowCases={onShowCases}
          onStartInvestigation={handleStartInvestigation}
        />
      </>
    );
  }

  // 2. Submission Sealing Theatre Beat
  if (showSealTheatre && state.submission) {
    return (
      <>
        {dialogs}
        <ReportFiled
          key={String(byHand)}
          colour={folderColour(PLAYABLE_CASES, caseDef)}
          verdict={state.submission.verdict}
          supplier={caseDef.supplierName}
          label={friday ? 'Friday' : `${caseDef.isShort ? 'Quick' : 'Case'} ${String(caseNumber(PLAYABLE_CASES, caseDef) + 1).padStart(2, '0')}`}
          sealedBy={sealedBy(caseDef)}
          summary={`${caseDef.supplierName}. ${state.findings.length} finding${
            state.findings.length === 1 ? '' : 's'
          }, ${state.pins.length} pin${state.pins.length === 1 ? '' : 's'}. Sent to the committee.`}
          gossip={[
            ...(caller && (day === CALLER_DAY || (day > CALLER_DAY && prefersReducedMotion()))
              ? [afterCaller(caller, state.caller)]
              : []),
            ...(state.submission.submittedAtSlot < totalSlots || prefersReducedMotion() ? [DEADLINE_NEWS] : []),
          ]}
          tea={tea}
          byNoor={noorStamped}
          slip={
            (noorStamps !== undefined || Object.keys(loadCaseResults()).length >= NOOR_OFFERS_AT) && (
              <NoorSlip
                stamps={noorStamps}
                isLast={Boolean(friday)}
                hasStamped={noorStamped}
                byHand={byHand}
                onChange={onNoorStamps}
                onStampMyself={() => {
                  setNoorStamped(false);
                  setByHand(true);
                }}
              />
            )
          }
          onReveal={(sawSlip) => {
            // Passed over, her offer is only a plain button from now on.
            if (sawSlip && noorStamps === undefined && !friday) onNoorStamps(false);
            else soundEngine.playControlTap();
            setShowSealTheatre(false);
            setSitting(Boolean(friday));
            setReviewing(state.findings.length > 0);
            window.scrollTo({ top: 0 });
          }}
        />
      </>
    );
  }

  if (sitting && friday) {
    return (
      <>
        {dialogs}
        <friday.CommitteeSits
          look={caseDef.people.at(-1)!.look}
          onDone={() => {
            soundEngine.playFolderHandover();
            setSitting(false);
            window.scrollTo({ top: 0 });
          }}
        />
      </>
    );
  }

  if (reviewing && state.submission) {
    return (
      <>
        {dialogs}
        <CommitteeReview
          caseDef={caseDef}
          state={state}
          submission={state.submission}
          byNoor={Boolean(noorStamps) && !friday && !byHand}
          onAnswer={(answer) =>
            setState((prev) => (prev.submission ? { ...prev, submission: { ...prev.submission, answer } } : prev))
          }
          onDone={() => {
            soundEngine.playControlTap();
            setReviewing(false);
            window.scrollTo({ top: 0 });
          }}
        />
      </>
    );
  }

  // 3. Debrief Screen
  if (state.submission) {
    return (
      <>
        {dialogs}
        <DebriefScreen
          cases={PLAYABLE_CASES}
          caseDef={caseDef}
          friday={friday}
          state={state}
          onExportMarkdown={handleExportMarkdown}
          onShowTerms={() => setShowTerms(true)}
          onRestartCase={() =>
            onAskFirst({
              title: caseDef.replayVersion ? 'Play the fresh version again?' : 'Play this case again?',
              detail:
                'This deletes your board, findings, notes and this debrief. Your first score stays in your track record. To keep your notes, export them first.',
              action: 'Delete and play again',
              onConfirm: onRestartCase,
            })
          }
          onShowCases={onShowCases}
          onOpenArchive={onOpenArchive}
          onChooseCase={onChooseCase}
          onOpenIntake={onOpenIntake}
        />
      </>
    );
  }

  const remainingSlots = Math.max(0, totalSlots - state.slotsSpent);
  const slotsLeft = `${remainingSlots} slot${remainingSlots === 1 ? '' : 's'} left`;
  const now = readableTime(formatSlotTimestamp(caseDef.schedule, state.slotsSpent));
  const views: { tab: WorkspaceTab; name: string; count: string }[] = [
    { tab: 'desk', name: 'Desk', count: `${state.unlockedDocumentIds.length}` },
    { tab: 'board', name: 'Board', count: `${state.pins.length}` },
    {
      tab: 'interviews',
      name: 'Interviews',
      count: `${state.unlockedPersonIds.length}/${caseDef.people.length}`,
    },
    { tab: 'findings', name: 'Report', count: `${state.findings.length}` },
  ];

  const atDesk = activeTab === 'desk';
  const notice = readingEmail
    ? null
    : midweekEvent && state.midweek === 'unread'
      ? 'midweek'
      : caller && canKnock && atDoor
        ? 'door'
        : aftermathNews && aftermathUnread && !state.aftermathRead
          ? 'aftermath'
          : null;

  hasNotice.current = Boolean(notice);

  /** Room for the caller all Thursday, from the work that starts it. */
  const isCallerExpected = !notice && !readingEmail && day === CALLER_DAY && !state.caller;

  // 4. Main Investigation Workspace
  return (
    <>
      {dialogs}
      {/* It waits until the player leaves the meeting that ended the day. */}
      {newDay !== null && activeTab !== 'interviews' && (
        <DayCard
          yesterday={readable(caseDef.schedule.days[newDay - 1])}
          slots={newDay < caseDef.schedule.days.length ? caseDef.schedule.slotsPerDay : 0}
          today={
            newDay < caseDef.schedule.days.length
              ? readable(caseDef.schedule.days[newDay])
              : 'Time is up'
          }
          detail={
            newDay < caseDef.schedule.days.length
              ? `Day ${newDay + 1} of ${caseDef.schedule.days.length}. ${slotsLeft}.`
              : 'All your slots are spent. Your report is due.'
          }
          gossip={
            newDay === caseDef.schedule.days.length
              ? DEADLINE_NEWS
              : newDay === keepsDay
                ? DESK_KEEPS
                : newsFor(newsPlace, newDay, caller, state.caller)
          }
          onDone={() => setNewDay(null)}
        />
      )}
      <header className="app-header" inert={covered}>
        <div className="app-header__inner">
          <div className="brand-cluster">
            <button
              type="button"
              className={`brand-mark brand-mark--interactive ${logoWiggling ? 'mint-wiggle' : ''}`}
              title="Rustle the PaperMint leaves"
              onClick={handleRustleLogo}
            >
              <MintLogo size={22} />
              PaperMint
            </button>

            <nav className="nav-tabs" aria-label="Investigation views">
              {views.map(({ tab, name, count }) => (
                <button
                  key={tab}
                  type="button"
                  className={`nav-tab ${activeTab === tab ? 'nav-tab--active' : ''}`}
                  aria-current={activeTab === tab ? 'page' : undefined}
                  onClick={() => switchTab(tab)}
                >
                  {name}
                  {tab === 'desk' && notice && <DeskPost />}
                  <span key={count} className="nav-count counter-balloon-pop">
                    {count}
                  </span>
                </button>
              ))}
            </nav>
          </div>

          <div className="header-utilities">
            <div
              className="slot-meter"
              role="group"
              aria-label={`${now}. ${remainingSlots} of ${totalSlots} time slots remaining`}
            >
              <button
                type="button"
                className={`cozy-prop-btn ${teaWiggling ? 'mint-wiggle' : ''}`}
                aria-label={mugLabel}
                title={mugInHand ? undefined : 'Your mint tea. Stand it on a file that you do not believe.'}
                onClick={handleMug}
              >
                <TeaMug size={20} away={mugInHand || Boolean(state.mugOn)} />
              </button>
              <DeskClock {...clockAt(caseDef.schedule, state.slotsSpent, caseDef.decisionDeadlineSummary)} />
              <span className="slot-meter__when">
                {shortTime(caseDef.schedule, state.slotsSpent)}
              </span>
              <strong key={remainingSlots} className="counter-balloon-pop">
                {remainingSlots}
                <span className="slot-meter__rest">
                  {' '}
                  slot{remainingSlots === 1 ? '' : 's'} left
                </span>
              </strong>
            </div>

            <button
              ref={moreButtonRef}
              type="button"
              className="quiet-header-btn header-menu-btn"
              aria-expanded={menuOpen}
              aria-controls="header-menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              More
            </button>

            {/* On narrow screens these fold into the menu. Choosing one closes it. */}
            <div
              ref={menuRef}
              id="header-menu"
              className={`header-menu${menuOpen ? ' header-menu--open' : ''}`}
              onClick={closeMenu}
            >
              <button
                type="button"
                className="quiet-header-btn"
                onClick={() => setShowBrief(true)}
              >
                Brief
              </button>
              <button type="button" className="quiet-header-btn menu-mug" onClick={handleMug}>
                {mugLabel}
              </button>
              <button type="button" className="quiet-header-btn" onClick={() => setShowTerms(true)}>
                Terms
              </button>
              <button type="button" className="quiet-header-btn" onClick={handleExportMarkdown}>
                Export
              </button>
              <button id="desk-settings" type="button" className="quiet-header-btn" onClick={onShowSettings}>
                Settings
              </button>
              <button type="button" className="quiet-header-btn" onClick={onShowCases}>
                All cases
              </button>
            </div>
          </div>
        </div>
      </header>

      <DeskLines pattern={activeTab} paused={covered} />
      {isWet && atDesk && <RainLight paused={covered} />}
      {atDesk && !friday && !state.submission && state.hasCompletedIntro && <OutsideLight paused={covered} />}
      {/* One notice at a time: news about this case goes first. */}
      {notice === 'midweek' && midweekEvent ? (
        <EmailBar
          inert={covered}
          away={!atDesk}
          kicker="Email about this case"
          subject={midweekEvent.email.subject}
          onRead={() => setReadingEmail('midweek')}
          // The investigation log can open it again.
          onDismiss={() => {
            soundEngine.playCardSlide(false);
            setState((prev) => ({ ...prev, midweek: 'read' }));
            requestAnimationFrame(() => focusVisibleInMain());
          }}
        />
      ) : (notice === 'door' || isCallerExpected) && caller ? (
        <EmailBar
          key="door"
          inert={covered}
          away={!atDesk}
          isExpected={isCallerExpected}
          kicker="Not about this case"
          subject={caller.note}
          readLabel="Open the book"
          dismissLabel="Leave it to Noor"
          onArrive={knock}
          onRead={() => setShowVisitors(true)}
          onDismiss={() => {
            soundEngine.playCardSlide(false);
            setState((prev) => ({ ...prev, caller: 'noor' }));
            requestAnimationFrame(() => focusVisibleInMain());
          }}
        />
      ) : (
        notice === 'aftermath' &&
        aftermathNews && (
          <EmailBar
            inert={covered}
            away={!atDesk}
            kicker={state.aftermathLater ? 'Follow-up on an earlier case' : 'Email about an earlier case'}
            subject={state.aftermathLater ? aftermathNews.later!.subject : aftermathNews.subject}
            onRead={() => setReadingEmail('aftermath')}
            // It stays unread in the inbox on the case list.
            onDismiss={() => {
              soundEngine.playCardSlide(false);
              setState((prev) => ({ ...prev, aftermathRead: true }));
              requestAnimationFrame(() => focusVisibleInMain());
            }}
          />
        )
      )}

      <main className="workspace-container" inert={covered}>
        {caseDef.replayVersion && (
          <p className="replay-banner">
            <span className="ink">Fresh version</span> {caseDef.title}
          </p>
        )}
        {activeTab === 'desk' && (
          <InvestigationDesk
            fileSearch={places.fileSearch}
            caseDef={caseDef}
            state={state}
            tools={tools}
            mistMarks={weather?.kind === 'mist' ? weather.marks : undefined}
            mugInHand={mugInHand}
            onStandMug={handleStandMug}
            onLiftMug={takeMug}
            onPutMugBack={putMugBack}
            onOpenDocument={(doc, targetPinId) => handleOpenDocument(doc, targetPinId ?? null)}
            onOrderFiles={(deskOrder) => setState((prev) => ({ ...prev, deskOrder }))}
            onPickUpObject={() => {
              setHeldObject({});
              // Something left behind can be shown to people from now on.
              if (caseDef.deskObject?.leftBy && state.objectLeft === undefined && !state.submission) {
                setState((prev) => ({ ...prev, objectLeft: null }));
              }
            }}
            onRequestDocument={handleRequestDocument}
            onReadEmail={() => setReadingEmail('midweek')}
          />
        )}

        {activeTab === 'board' && (
          <EvidenceBoard
            place={places.board}
            selection={selection}
            onSelect={setSelection}
            caseDef={caseDef}
            pins={state.pins}
            holes={state.pinHoles}
            groups={state.groups}
            connections={state.connections}
            findings={state.findings}
            isReadOnly={Boolean(state.submission)}
            onLeaveHoles={(places) =>
              setState((prev) => ({ ...prev, pinHoles: addHoles(prev.pinHoles, places) }))
            }
            onMovePin={(pinId, x, y, autoGroupId) =>
              setState((prev) => ({
                ...prev,
                pins: prev.pins.map((p) =>
                  p.pinId === pinId
                    ? {
                        ...p,
                        x,
                        y,
                        groupId: autoGroupId !== undefined ? autoGroupId : p.groupId,
                      }
                    : p
                ),
              }))
            }
            onUpdatePinNote={(pinId, note) =>
              setState((prev) => ({
                ...prev,
                pins: prev.pins.map((p) => (p.pinId === pinId ? { ...p, note } : p)),
              }))
            }
            onSetPinGroup={(pinId, groupId) =>
              setState((prev) => ({
                ...prev,
                pins: prev.pins.map((p) => (p.pinId === pinId ? { ...p, groupId } : p)),
              }))
            }
            onRemovePin={(pinId) => handleTogglePin(pinId)}
            onAddGroup={() =>
              setState((prev) => {
                const idx = prev.groups.length;
                const newGrp: BoardGroup = {
                  id: `grp-${Date.now()}`,
                  title: `Group ${idx + 1}`,
                  accent: idx % 2 === 0 ? 'mint' : 'amber',
                  x: 32 + (idx % 2) * 660,
                  y: 22 + Math.floor(idx / 2) * 330,
                  width: 636,
                  height: 316,
                };
                return { ...prev, groups: [...prev.groups, newGrp] };
              })
            }
            onUpdateGroup={(groupId, patch) =>
              setState((prev) => ({
                ...prev,
                groups: prev.groups.map((g) => (g.id === groupId ? { ...g, ...patch } : g)),
              }))
            }
            onMoveGroupWithPins={(groupId, dx, dy) =>
              setState((prev) => ({
                ...prev,
                groups: prev.groups.map((g) =>
                  g.id === groupId
                    ? { ...g, x: Math.max(8, g.x + dx), y: Math.max(8, g.y + dy) }
                    : g
                ),
                pins: prev.pins.map((p) =>
                  p.groupId === groupId
                    ? { ...p, x: Math.max(16, p.x + dx), y: Math.max(16, p.y + dy) }
                    : p
                ),
              }))
            }
            onRemoveGroup={(groupId) =>
              setState((prev) => ({
                ...prev,
                groups: prev.groups.filter((g) => g.id !== groupId),
                pins: prev.pins.map((p) =>
                  p.groupId === groupId ? { ...p, groupId: null } : p
                ),
              }))
            }
            onToggleConnection={(fromPinId, toPinId) => {
              const hasLink = state.connections.some(
                (c) =>
                  (c.fromPinId === fromPinId && c.toPinId === toPinId) ||
                  (c.fromPinId === toPinId && c.toPinId === fromPinId)
              );
              if (hasLink) soundEngine.playDisconnect();
              else soundEngine.playConnect();
              setState((prev) => {
                const existing = prev.connections.find(
                  (c) =>
                    (c.fromPinId === fromPinId && c.toPinId === toPinId) ||
                    (c.fromPinId === toPinId && c.toPinId === fromPinId)
                );
                if (existing) {
                  return {
                    ...prev,
                    connections: prev.connections.filter((c) => c.id !== existing.id),
                  };
                }
                return {
                  ...prev,
                  connections: [
                    ...prev.connections,
                    {
                      id: `conn-${Date.now()}`,
                      fromPinId,
                      toPinId,
                      label: 'Compare these',
                    },
                  ],
                };
              });
            }}
            onUpdateConnectionLabel={(connectionId, label) =>
              setState((prev) => ({
                ...prev,
                connections: prev.connections.map((c) =>
                  c.id === connectionId ? { ...c, label } : c
                ),
              }))
            }
            onRemoveConnection={(connectionId) =>
              setState((prev) => ({
                ...prev,
                connections: prev.connections.filter((c) => c.id !== connectionId),
              }))
            }
            onJumpToSource={handleJumpToSource}
            onDraftFindingFromPins={draftFromBoard}
            pages={hasLoosePages(caseDef) && !state.submission ? openPages(state) : []}
            pageRow={
              hasLoosePages(caseDef) && openPages(state).length > 0 && (
                <div className="pin-to-page">
                  <span className="pin-to-page__word">Or put on</span>
                  <PageRow
                    caseDef={caseDef}
                    state={state}
                    label="Put the selected pins on a page of your report"
                    isIdle={!selection.length}
                    isOn={(key) =>
                      selection.length > 0 && openPages(state).some((page) => pageKey(page) === key && selection.every((id) => page.pinIds?.includes(id)))
                    }
                    onPick={(key) => {
                      clipToPage(key, selection);
                      setSelection([]);
                    }}
                  />
                </div>
              )
            }
          />
        )}

        {activeTab === 'interviews' && (
          <InterviewRoom
            trayPlace={places.interviewTray}
            caseDef={caseDef}
            state={state}
            activePersonId={activePersonId}
            highlightPinId={highlightPinId}
            place={places.sources[`interview:${activePersonId}`]}
            pinToPage={pinToPage}
            onSelectPerson={(pid) => {
              setHighlightPinId(null);
              setLastPinId(undefined);
              setActivePersonId(pid);
            }}
            onBookInterview={handleBookInterview}
            onAskQuestion={handleAskQuestion}
            onPresentPin={handlePresentPin}
            onShowObject={handleShowObject}
            onTogglePin={(pinId) => {
              touchLine(pinId);
              handleTogglePin(pinId);
            }}
          />
        )}

        {activeTab === 'findings' && (
          <FindingsAndVerdict
            bookmark={findingPlace}
            reportPlace={places.report}
            caseDef={caseDef}
            state={state}
            saveFailed={saveFailed}
            onAskFirst={onAskFirst}
            onSaveFinding={(finding: PlayerFinding) => {
              soundEngine.playFindingSaved();
              emitFloatingChip(window.innerWidth * 0.5, 130, 'Added to report', 'mint', finding.confidence && SURE_PRESS[finding.confidence]);
              emitMintBurst(window.innerWidth * 0.5, 140, 'spark');
              setState((prev) => ({ ...prev, ...saveToReport(prev, finding) }));
            }}
            onDeleteFinding={(findingId) =>
              setState((prev) => ({
                ...prev,
                findings: prev.findings.filter((f) => f.id !== findingId),
                // Without its original, an edit in progress becomes a new finding.
                ...withoutFinding(prev, findingId),
              }))
            }
            onUpdateDraft={(patch: {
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
            }) => setState((prev) => ({ ...prev, ...patch }))}
            onSubmitFinalReport={handleSubmitFinalReport}
            onNeedPins={() => switchTab('desk')}
          />
        )}
      </main>

      {caller && showVisitors && (
        <VisitorsBook
          caller={caller}
          days={caseDef.schedule.days}
          onAnswer={(answer) => setState((prev) => ({ ...prev, caller: answer }))}
          onClose={() => {
            setShowVisitors(false);
            requestAnimationFrame(() => focusVisibleInMain());
          }}
        />
      )}

      {midweekEvent && readingEmail === 'midweek' && (
        <EmailDialog
          labelledBy="midweek-subject"
          note="This is about the case you are working on."
          onClose={() => {
            soundEngine.playSheetClose();
            setReadingEmail(null);
            setState((prev) => ({ ...prev, midweek: 'read' }));
            requestAnimationFrame(() => focusVisibleInMain());
          }}
        >
          <MidweekEmail caseDef={caseDef} event={midweekEvent} />
        </EmailDialog>
      )}

      {aftermathCase && aftermathNews && aftermathResult?.verdict && readingEmail === 'aftermath' && (
        <EmailDialog
          labelledBy="aftermath-subject"
          note="This is about an earlier case. A copy is kept with its debrief."
          onClose={() => {
            soundEngine.playSheetClose();
            setReadingEmail(null);
            markAftermathRead(aftermathCase.id);
            setState((prev) => ({ ...prev, aftermathRead: true }));
            requestAnimationFrame(() => focusVisibleInMain());
          }}
        >
          <AftermathEmail
            caseDef={aftermathCase}
            verdict={aftermathResult.verdict}
            news={aftermathNews}
          />
        </EmailDialog>
      )}

      {heldObject && caseDef.deskObject && (
        <ObjectStudy
          object={caseDef.deskObject}
          startPinId={heldObject.pinId}
          pinnedIds={pinnedIdSet}
          isReadOnly={Boolean(state.submission)}
          onTogglePin={handleTogglePin}
          left={state.objectLeft}
          onLeave={(left) => {
            if (!state.submission) setState((prev) => (prev.objectLeft === left ? prev : { ...prev, objectLeft: left }));
          }}
          onClose={() => setHeldObject(null)}
        />
      )}

      {openDocument && (
        <DocumentSheet
          caseDef={caseDef}
          document={openDocument}
          markedLine={file?.markedLine}
          comparison={places.comparison}
          pinnedIds={pinnedIdSet}
          highlightPinId={highlightPinId}
          compareWith={
            !caseDef.isShort || tools.includes('compare')
              ? caseDef.documents.filter(
                  (d) => d.id !== openDocument.id && state.openedDocumentIds.includes(d.id) && state.unlockedDocumentIds.includes(d.id)
                )
              : undefined
          }
          nextUnread={caseDef.documents.find(
            (d) =>
              state.unlockedDocumentIds.includes(d.id) && !state.openedDocumentIds.includes(d.id)
          )}
          onOpenNext={(doc) => handleOpenDocument(doc)}
          place={places.sources[openDocument.id]}
          onTogglePin={(pinId) => {
            touchLine(pinId);
            handleTogglePin(pinId);
          }}
          onClose={() => {
            soundEngine.playSheetClose();
            setFile(null);
            setHighlightPinId(null);
          }}
          onOpenBoard={() => {
            setFile(null);
            setHighlightPinId(null);
            goToTab('board');
          }}
          pinToPage={pinToPage}
          underneath={friday && ((docId) => <friday.YourOwnWords docId={docId} />)}
        />
      )}
    </>
  );
};

/** Opens the case, unless that would replace a save that cannot be read. */
export const CaseDoor: React.FC<CaseRoomProps> = (props) => {
  const [damaged, setDamaged] = useState(() => readDamagedSave(props.caseDef.id, props.caseDef.replayVersion));
  if (damaged === null) return <CaseRoom {...props} />;
  return (
    <DamagedSave
      caseDef={props.caseDef}
      raw={damaged}
      onAskFirst={props.onAskFirst}
      onStartAgain={() => setDamaged(null)}
      onShowCases={props.onShowCases}
    />
  );
};
