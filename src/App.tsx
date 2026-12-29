import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { loadCase, PLAYABLE_CASES } from './activeCase';
import { AftermathEmail, EmailBar, EmailDialog } from './components/AftermathEmail';
import { CaseOpening, liftFolder, type OpeningFolder } from './components/CaseOpening';
import { CaseLoading } from './components/CaseLoading';
import { CaseSelect, readTile } from './components/CaseSelect';
import { CommitteeReview } from './components/CommitteeReview';
import { ConfirmDialog, type ConfirmRequest } from './components/ConfirmDialog';
import { DamagedSave } from './components/DamagedSave';
import { DayCard } from './components/DayCard';
import { DebriefScreen } from './components/DebriefScreen';
import { DeskClock } from './components/DeskClock';
import { DeskLines } from './components/DeskLines';
import { DocumentSheet } from './components/DocumentSheet';
import { EvidenceBoard, type BoardPlace } from './components/EvidenceBoard';
import { freshPage } from './components/FindingPage';
import { FindingsAndVerdict } from './components/FindingsAndVerdict';
import { GlossaryDialog, GlossaryTip } from './components/Glossary';
import { IntakeTray } from './components/IntakeTray';
import { InterviewRoom } from './components/InterviewRoom';
import { InvestigationDesk } from './components/InvestigationDesk';
import { MidweekEmail } from './components/MidweekEmail';
import { BriefDialog, OpeningCurtain } from './components/OpeningCurtain';
import { ReportFiled } from './components/ReportFiled';
import { SecretNote } from './components/Secrets';
import { SettingsDialog } from './components/SettingsDialog';
import { StartupLeaf } from './components/StartupLeaf';
import { focusVisibleInMain, useScreenFocus } from './components/useScreenFocus';
import { MintLogo, TeaMug } from './components/MintIcons';
import {
  emitFloatingChip,
  emitMintBurst,
  ReactiveWorldLayer,
} from './components/ReactiveWorldLayer';
import {
  AFTERMATH_SLOT,
  claimAftermath,
  markAftermathRead,
  readAftermath,
} from './engine/aftermath';
import { soundEngine, type Paper } from './engine/audio';
import { freePlace } from './engine/board';
import { takeLinkedCaseId } from './engine/caseLink';
import { readCareer } from './engine/career';
import {
  clearActiveCaseId,
  folderColour,
  loadActiveCase,
  loadCaseResults,
  markCaseCompleted,
  recordFirstResult,
  saveActiveCaseId,
} from './engine/caseSelector';
import type { CaseSummary } from './engine/caseSummary';
import { decodeCaseSolution } from './engine/codec';
import { downloadFile } from './engine/download';
import {
  countPaidStrings,
  linkedIssueMissed,
  evaluateCaseSubmission,
  exportInvestigationMarkdown,
} from './engine/evaluator';
import { NOTHING_TO_ADD, replyToPin } from './engine/interview';
import { advanceMidweek, getDeparture, isRequestListed } from './engine/midweek';
import { prefersReducedMotion } from './engine/motion';
import { buildPinRegistry, pinLabel } from './engine/pinRegistry';
import { findSecret } from './engine/secrets';
import { gossipFor } from './engine/office';
import {
  caseSlot,
  clearSavedData,
  createInitialGameState,
  formatSlotTimestamp,
  getDayIndex,
  getTotalSlots,
  isNewSession,
  loadGameState,
  loadSavedGame,
  loadSettings,
  markSeen,
  readDamagedSave,
  saveGameState,
  saveSettings,
  STORAGE_PREFIX,
  type Settings,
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

type WorkspaceTab = 'desk' | 'board' | 'interviews' | 'findings';

/** Goes by the type of a file only, so that the sound says nothing about its contents. */
const PAPER_BY_KIND: Partial<Record<EvidenceDocument['kind'], Paper>> = {
  certificate: 'card',
  log: 'thin',
  email: 'thin',
  policy: 'stack',
  questionnaire: 'stack',
  register: 'stack',
};

/** What the open case asks for, and what the player has chosen instead. */
const light: { day: Light; fixed?: Light } = { day: 'morning' };
function showLight(change: Partial<typeof light>): void {
  Object.assign(light, change);
  const current = light.fixed ?? light.day;
  if (document.documentElement.dataset.light === current) return;
  document.documentElement.dataset.light = current;
  soundEngine.setLight(current);
}

function applySettings(settings: Settings): void {
  showLight({ fixed: settings.light === 'follow' ? undefined : settings.light });
  soundEngine.setEnabled(settings.soundOn);
  soundEngine.setVolume(settings.volume);
  soundEngine.setAmbience(settings.ambience);
  soundEngine.setInterviewVoices(settings.interviewVoices ?? true);
  document.documentElement.classList.toggle('reduce-motion', settings.reduceMotion);
  document.documentElement.classList.toggle('large-text', settings.largeText);
  document.documentElement.classList.toggle('low-graphics', settings.lowGraphics);
}

/** Keeps the score of a first report. Returns false when the browser refuses to store it. */
function recordReport(
  caseDef: CaseDefinition,
  { findings, connections }: GameState,
  submission: PlayerSubmission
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
    countPaidStrings(caseDef, solution, evaluation, connections),
    PLAYABLE_CASES,
    linkedIssueMissed(caseDef, evaluation, connections)
  );
  if (recorded) markCaseCompleted(caseDef.id);
  return recorded;
}

interface CaseRoomProps {
  caseDef: CaseDefinition;
  onAskFirst: (request: ConfirmRequest) => void;
  onSaveFailed: (failed: boolean) => void;
  onShowSettings: () => void;
  onShowCases: () => void;
  onChooseCase: (next: CaseSummary) => void;
  onRestartCase: () => void;
  onOpenIntake: () => void;
}

/** One open case, from its brief to its debrief. */
const CaseRoom: React.FC<CaseRoomProps> = ({
  caseDef,
  onAskFirst,
  onSaveFailed,
  onShowSettings,
  onShowCases,
  onChooseCase,
  onRestartCase,
  onOpenIntake,
}) => {
  const pinRegistry = useMemo(() => buildPinRegistry(caseDef), [caseDef]);
  const totalSlots = getTotalSlots(caseDef.schedule);

  const [state, setState] = useState<GameState>(() => loadGameState(caseDef));
  const boardPlace = useRef<BoardPlace>({});
  const [selection, setSelection] = useState<string[]>([]);
  const findingPlace = useRef(freshPage());
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('desk');
  const [openDocumentId, setOpenDocumentId] = useState<string | null>(null);
  const [highlightPinId, setHighlightPinId] = useState<string | null>(null);
  const [activePersonId, setActivePersonId] = useState<string | null>(
    caseDef.people[0]?.id ?? null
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
  const [reviewing, setReviewing] = useState<boolean>(false);
  useScreenFocus(
    !state.submission
      ? state.hasCompletedIntro
        ? activeTab
        : 'brief'
      : showSealTheatre
        ? 'filed'
        : reviewing
          ? 'review'
          : 'debrief'
  );
  const [logoWiggling, setLogoWiggling] = useState<boolean>(false);
  const [teaWiggling, setTeaWiggling] = useState<boolean>(false);

  // Finishing a case can bring a promotion, and with it a tool.
  const tools = useMemo(
    () => readCareer(PLAYABLE_CASES, loadCaseResults()).tools,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state.submission]
  );

  const filing = showSealTheatre || reviewing;
  const dayLight = state.submission
    ? // The committee meets in the evening. The debrief is the next morning.
      filing
      ? 'evening'
      : 'morning'
    : lightAt(caseDef.schedule, state.hasCompletedIntro ? state.slotsSpent : 0);
  useEffect(() => {
    showLight({ day: dayLight });
  }, [dayLight]);
  // Only leaving the case brings back morning. A false sunrise also stops the rain.
  useEffect(() => () => showLight({ day: 'morning' }), []);

  // The deadline counts as one more day.
  const day =
    state.slotsSpent >= totalSlots
      ? caseDef.schedule.days.length
      : getDayIndex(caseDef.schedule, state.slotsSpent);
  const lastDay = useRef(day);
  const [newDay, setNewDay] = useState<number | null>(null);
  useEffect(() => {
    const isLater = day > lastDay.current;
    lastDay.current = day;
    if (!isLater || state.submission) return;
    if (prefersReducedMotion()) {
      soundEngine.playDayTear();
      return;
    }
    // A requested file lands on the desk first. DayCard plays playDayTear on page-tears animationstart.
    const timer = window.setTimeout(() => {
      setNewDay(day);
    }, 700);
    return () => window.clearTimeout(timer);
  }, [day, state.submission]);

  const unsaved = useRef(false);
  /** The state that another copy of the game saved. Saving it again could undo something newer. */
  const adopted = useRef<GameState | null>(null);
  useEffect(() => {
    if (state === adopted.current) return;
    const { submission } = state;
    const saved = saveGameState(state);
    // Tries again if there was no room for the score when the report was filed.
    const recorded = !submission || recordReport(caseDef, state, submission);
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

  const sips = useRef(0);
  const handleSipTea = (e: React.MouseEvent<HTMLButtonElement>) => {
    sips.current++;
    if (sips.current % SIPS_PER_MUG === 0) findSecret('pound');
    const rect = e.currentTarget.getBoundingClientRect();
    emitMintBurst(rect.left + rect.width * 0.5, rect.top + 4, 'tea');
    soundEngine.playTeaClink();
    setTeaWiggling(false);
    window.requestAnimationFrame(() => setTeaWiggling(true));
    window.setTimeout(() => setTeaWiggling(false), 460);
  };

  const goToTab = (tab: WorkspaceTab) => {
    if (activeTab === 'board') boardPlace.current.top = window.scrollY;
    soundEngine.playSection(tab);
    setActiveTab(tab);
  };

  const switchTab = (tab: WorkspaceTab) => {
    if (tab !== activeTab) {
      setHighlightPinId(null);
      goToTab(tab);
      if (tab !== 'board') window.scrollTo({ top: 0 });
    }
  };

  const draftFromBoard = (pinIds: string[]) => {
    const draft = state.draftFinding;
    const start = (keep: boolean) => {
      setSelection([]);
      if (!keep) findingPlace.current = freshPage();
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
    setOpenDocumentId(doc.id);
    setHighlightPinId(targetPinId ?? null);
    setState((prev) => {
      if (prev.openedDocumentIds.includes(doc.id)) return prev;
      return {
        ...prev,
        openedDocumentIds: [...prev.openedDocumentIds, doc.id],
      };
    });
  };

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
            connections: prev.connections.filter(
              (c) => c.fromPinId !== pinId && c.toPinId !== pinId
            ),
            findings: prev.findings.map((f) => ({ ...f, pinIds: without(f.pinIds) })),
            draftFinding: prev.draftFinding?.pinIds
              ? { ...prev.draftFinding, pinIds: without(prev.draftFinding.pinIds) }
              : prev.draftFinding,
          }));
        };
        const losses = [
          state.draftFinding?.pinIds?.includes(pinId) && 'Your unfinished finding will lose this evidence.',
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
    [pinRegistry, state.submission, state.pins, state.connections, state.findings, state.draftFinding, onAskFirst]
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
    if (caseDef.replayVersion || state.aftermathCaseId || state.slotsSpent + slotCost < AFTERMATH_SLOT) return {};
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

    soundEngine.playNoteTaking();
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

  const handleJumpToSource = (pin: BoardPin) => {
    if (pin.sourceId.startsWith('interview:')) {
      const pid = pin.sourceId.replace('interview:', '');
      setActivePersonId(pid);
      setHighlightPinId(pin.pinId);
      setOpenDocumentId(null);
      goToTab('interviews');
      return;
    }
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
      scoringVersion: 5,
    };
    recordReport(caseDef, state, submission);
    // A past client writes after each report, unless one already did during this case.
    if (!caseDef.replayVersion && !state.aftermathCaseId) claimAftermath(PLAYABLE_CASES, caseDef.id);
    setShowSealTheatre(true);
    const ts = formatSlotTimestamp(caseDef.schedule, state.slotsSpent);
    setState((prev) => ({
      ...prev,
      submission,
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
          colour={folderColour(PLAYABLE_CASES, caseDef)}
          verdict={state.submission.verdict.replace(/_/g, ' ').toUpperCase()}
          summary={`${caseDef.supplierName}. ${state.findings.length} finding${
            state.findings.length === 1 ? '' : 's'
          }, ${state.pins.length} pin${state.pins.length === 1 ? '' : 's'}. Sent to the committee.`}
          onReveal={() => {
            soundEngine.playControlTap();
            setShowSealTheatre(false);
            setReviewing(state.findings.length > 0);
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

  // 4. Main Investigation Workspace
  return (
    <>
      {dialogs}
      {newDay !== null && (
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
          gossip={gossipFor(caseDef.id, newDay, newDay === caseDef.schedule.days.length)}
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
                aria-label="Drink some tea"
                title="Your mint tea"
                onClick={handleSipTea}
              >
                <TeaMug size={20} />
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
      <main className="workspace-container" inert={covered}>
        {caseDef.replayVersion && (
          <p className="replay-banner">
            <span className="ink">Fresh version</span> {caseDef.title}
          </p>
        )}
        {activeTab === 'desk' && (
          <InvestigationDesk
            caseDef={caseDef}
            state={state}
            tools={tools}
            onOpenDocument={(doc, targetPinId) => handleOpenDocument(doc, targetPinId ?? null)}
            onRequestDocument={handleRequestDocument}
            onReadEmail={() => setReadingEmail('midweek')}
          />
        )}

        {activeTab === 'board' && (
          <EvidenceBoard
            place={boardPlace.current}
            selection={selection}
            onSelect={setSelection}
            caseDef={caseDef}
            pins={state.pins}
            groups={state.groups}
            connections={state.connections}
            findings={state.findings}
            isReadOnly={Boolean(state.submission)}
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
          />
        )}

        {activeTab === 'interviews' && (
          <InterviewRoom
            caseDef={caseDef}
            state={state}
            activePersonId={activePersonId}
            highlightPinId={highlightPinId}
            onSelectPerson={(pid) => {
              setHighlightPinId(null);
              setActivePersonId(pid);
            }}
            onBookInterview={handleBookInterview}
            onAskQuestion={handleAskQuestion}
            onPresentPin={handlePresentPin}
            onTogglePin={handleTogglePin}
          />
        )}

        {activeTab === 'findings' && (
          <FindingsAndVerdict
            bookmark={findingPlace}
            caseDef={caseDef}
            state={state}
            onAskFirst={onAskFirst}
            onSaveFinding={(finding: PlayerFinding) => {
              soundEngine.playFindingSaved();
              emitFloatingChip(window.innerWidth * 0.5, 130, 'In the report', 'mint');
              emitMintBurst(window.innerWidth * 0.5, 140, 'spark');
              setState((prev) => {
                const exists = prev.findings.some((f) => f.id === finding.id);
                const nextFindings = exists
                  ? prev.findings.map((f) => (f.id === finding.id ? finding : f))
                  : [...prev.findings, finding];
                return { ...prev, findings: nextFindings, draftFinding: undefined };
              });
            }}
            onDeleteFinding={(findingId) =>
              setState((prev) => ({
                ...prev,
                findings: prev.findings.filter((f) => f.id !== findingId),
                // Without its original, an edit in progress becomes a new finding.
                draftFinding:
                  prev.draftFinding?.id === findingId
                    ? { ...prev.draftFinding, id: undefined }
                    : prev.draftFinding,
              }))
            }
            onUpdateDraft={(patch: {
              draftFinding?: FindingDraft;
              draftVerdict?: VerdictChoice;
              draftConditions?: string;
              draftClauseIds?: string[];
              draftRationale?: string;
            }) => setState((prev) => ({ ...prev, ...patch }))}
            onSubmitFinalReport={handleSubmitFinalReport}
            onNeedPins={() => switchTab('desk')}
          />
        )}
      </main>

      {/* One notice at a time: news about this case goes first. */}
      {midweekEvent && state.midweek === 'unread' && !readingEmail ? (
        <EmailBar
          inert={covered}
          kicker="Email about this case"
          subject={midweekEvent.email.subject}
          onRead={() => setReadingEmail('midweek')}
          // The investigation log can open it again.
          onDismiss={() => {
            setState((prev) => ({ ...prev, midweek: 'read' }));
            requestAnimationFrame(() => focusVisibleInMain());
          }}
        />
      ) : (
        aftermathNews &&
        aftermathUnread &&
        !state.aftermathRead &&
        !readingEmail && (
          <EmailBar
            inert={covered}
            kicker={state.aftermathLater ? 'Follow-up on an earlier case' : 'Email about an earlier case'}
            subject={state.aftermathLater ? aftermathNews.later!.subject : aftermathNews.subject}
            onRead={() => setReadingEmail('aftermath')}
            // It stays unread in the inbox on the case list.
            onDismiss={() => {
              setState((prev) => ({ ...prev, aftermathRead: true }));
              requestAnimationFrame(() => focusVisibleInMain());
            }}
          />
        )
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

      {openDocument && (
        <DocumentSheet
          document={openDocument}
          pinnedIds={pinnedIdSet}
          highlightPinId={highlightPinId}
          compareWith={
            tools.includes('compare')
              ? caseDef.documents.filter(
                  (d) => d.id !== openDocument.id && state.openedDocumentIds.includes(d.id)
                )
              : undefined
          }
          nextUnread={caseDef.documents.find(
            (d) =>
              state.unlockedDocumentIds.includes(d.id) && !state.openedDocumentIds.includes(d.id)
          )}
          onOpenNext={(doc) => handleOpenDocument(doc)}
          onTogglePin={handleTogglePin}
          onClose={() => {
            soundEngine.playSheetClose();
            setOpenDocumentId(null);
            setHighlightPinId(null);
          }}
          onOpenBoard={() => {
            setOpenDocumentId(null);
            setHighlightPinId(null);
            goToTab('board');
          }}
        />
      )}
    </>
  );
};

/** Opens the case, unless that would replace a save that cannot be read. */
const CaseDoor: React.FC<CaseRoomProps> = (props) => {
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

/** The case list and everything around the open case, which downloads when it is chosen. */
export const App: React.FC = () => {
  const [active, setActive] = useState<CaseSummary | null>(() => loadActiveCase(PLAYABLE_CASES));
  const [lastCaseId, setLastCaseId] = useState<string | null>(() => loadActiveCase(PLAYABLE_CASES)?.id ?? null);
  const [caseDef, setCaseDef] = useState<CaseDefinition | null>(null);
  const [loadFailed, setLoadFailed] = useState<boolean>(false);
  /** Goes up each time a case is opened, so that its room starts afresh. */
  const [visit, setVisit] = useState<number>(0);
  const [confirmRequest, setConfirmRequest] = useState<ConfirmRequest | null>(null);
  const [saveFailed, setSaveFailed] = useState<boolean>(false);
  const [sortingIntake, setSortingIntake] = useState<boolean>(false);
  const [badLink, setBadLink] = useState<boolean>(false);
  const [openingFolder, setOpeningFolder] = useState<OpeningFolder | null>(null);
  /** The page behind the opening folder is already the new case. */
  const [folderIsOpen, setFolderIsOpen] = useState<boolean>(false);
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [settings, setSettings] = useState<Settings>(() => {
    const initial = loadSettings();
    applySettings(initial);
    return initial;
  });
  // After the settings, which can ask for less motion.
  const [startingUp, setStartingUp] = useState<boolean>(
    () => isNewSession() && !prefersReducedMotion()
  );
  // After the key that skipped it, or an Escape would also close a question that was waiting.
  const endStartup = useCallback(() => void window.setTimeout(() => setStartingUp(false)), []);

  useEffect(() => {
    if (!markSeen()) setSaveFailed(true);
    // Fires when the tab is left or closed, so the time away counts from then.
    document.addEventListener('visibilitychange', markSeen);
    return () => document.removeEventListener('visibilitychange', markSeen);
  }, []);

  useEffect(() => {
    const scribble = (e: Event) => {
      if (e.target instanceof HTMLElement && e.target.matches('textarea, input[type="text"]')) {
        soundEngine.playScribble();
      }
    };
    document.addEventListener('input', scribble);
    return () => document.removeEventListener('input', scribble);
  }, []);

  useEffect(() => {
    const title = document.title;
    const callBack = () => {
      document.title = document.hidden ? 'Your tea is going cold' : title;
    };
    document.addEventListener('visibilitychange', callBack);
    return () => document.removeEventListener('visibilitychange', callBack);
  }, []);

  const activeId = active?.id;
  const replayVersion = active?.replayVersion;
  const ready = caseDef && caseDef.id === activeId && caseDef.replayVersion === replayVersion;
  useEffect(() => {
    if (!activeId) return;
    let wanted = true;
    setLoadFailed(false);
    loadCase(activeId, replayVersion).then(
      (loaded) => wanted && setCaseDef(loaded),
      () => wanted && setLoadFailed(true)
    );
    return () => {
      wanted = false;
    };
  }, [activeId, replayVersion]);

  useScreenFocus(
    sortingIntake
      ? 'intake'
      : !active
        ? 'cases'
        : ready
          ? `case-${visit}`
          : 'loading'
  );

  const handleChangeSettings = (patch: Partial<Settings>) => {
    const next = { ...settings, ...patch };
    setSettings(next);
    applySettings(next);
    saveSettings(next);
    // The engravings print again at their new sharpness.
    if (patch.lowGraphics !== undefined) window.dispatchEvent(new Event('resize'));
    if (patch.soundOn) soundEngine.playSoundReady();
    if (patch.volume) soundEngine.playVolumeCheck();
  };

  const showCase = (next: CaseSummary) => {
    setBadLink(false);
    // Before the download, so that a reload comes back to this case.
    saveActiveCaseId(next.id, next.replayVersion);
    setLastCaseId(next.id);
    setActive(next);
    setVisit((n) => n + 1);
    window.scrollTo({ top: 0 });
  };

  const openCase = (next: CaseSummary) => {
    soundEngine.playSheetOpen('card');
    showCase(next);
  };

  const handleChooseCase = (next: CaseSummary) => {
    const folder = prefersReducedMotion() ? null : liftFolder(next);
    if (!folder) return openCase(next);
    // The download starts now. If it fails, the case page asks again and says so.
    loadCase(next.id, next.replayVersion).catch(() => undefined);
    setFolderIsOpen(false);
    setOpeningFolder(folder);
  };

  /** The page changes once, in the dark or when the player skips the opening. */
  const showChosenCase = () => {
    if (!openingFolder || folderIsOpen) return;
    setFolderIsOpen(true);
    showCase(openingFolder.next);
  };

  const handleShowCases = () => {
    setOpeningFolder(null);
    soundEngine.playControlTap();
    clearActiveCaseId();
    setBadLink(false);
    setActive(null);
    window.scrollTo({ top: 0 });
  };

  const handleOpenIntake = () => {
    handleShowCases();
    setSortingIntake(true);
  };

  const followLink = () => {
    const linkedId = takeLinkedCaseId();
    if (linkedId === null || (linkedId === activeId && !replayVersion)) return;
    const linked = PLAYABLE_CASES.find((c) => c.id === linkedId);
    const follow = () => {
      setConfirmRequest(null);
      setShowSettings(false);
      setSortingIntake(false);
      setOpeningFolder(null);
      if (linked) {
        openCase(linked);
      } else {
        handleShowCases();
        setBadLink(true);
      }
    };
    const working = active && readTile(PLAYABLE_CASES, active, [], {}).inProgress;
    if (active && (saveFailed || (working && linked))) {
      setConfirmRequest({
        title: 'Leave this case?',
        detail: `${linked ? `The link opens ${replayVersion ? 'the original version of ' : ''}“${linked.title}”.` : 'The link does not match any case.'} ${
          saveFailed
            ? `Your progress is not being saved, so you would lose your work on “${active.title}”.`
            : `Your work on “${active.title}” stays saved, and you can return to it from the case list.`
        }`,
        action: 'Leave it',
        onConfirm: follow,
      });
    } else {
      follow();
    }
  };

  // Every render, so that it knows the open case. A link pasted into an open game does not reload it.
  useEffect(() => {
    followLink();
    window.addEventListener('hashchange', followLink);
    return () => window.removeEventListener('hashchange', followLink);
  });

  const overlays = (
    <>
      {/* The key restarts the lamp when the motion setting changes. */}
      <ReactiveWorldLayer key={String(settings.reduceMotion)} />
      {startingUp && <StartupLeaf onDone={endStartup} />}
      <GlossaryTip />
      <SecretNote />
      {showSettings && (
        <SettingsDialog
          settings={settings}
          onChange={handleChangeSettings}
          saveFailed={saveFailed}
          onAskFirst={setConfirmRequest}
          onClearData={() =>
            setConfirmRequest({
              title: 'Clear all your data?',
              detail:
                'This deletes every case in progress, your scores, your track record and your settings from this browser. You cannot undo it.',
              action: 'Delete everything',
              onConfirm: () => {
                clearSavedData();
                window.location.reload();
              },
            })
          }
          onClose={() => {
            setShowSettings(false);
            // Changing text size can fold Settings into More, or unfold it, while the card is open.
            const visible = [...document.querySelectorAll<HTMLElement>('.header-menu-btn, #desk-settings')]
              .find((button) => button.getClientRects().length);
            visible?.focus({ preventScroll: true });
          }}
        />
      )}
      {openingFolder && !(folderIsOpen && loadFailed) && (
        <CaseOpening
          folder={openingFolder}
          isReady={folderIsOpen && Boolean(ready)}
          onDark={showChosenCase}
          onDone={() => {
            showChosenCase();
            setOpeningFolder(null);
          }}
        />
      )}
      {saveFailed && (
        <p role="alert" className="save-warning">
          <strong>Your progress is not being saved.</strong> This browser’s storage is full or
          blocked. Keep this tab open until you finish the case, and export your notes before you
          close it.
        </p>
      )}
      {/* A question from a link waits for the startup, which any key would skip. */}
      {confirmRequest && !startingUp && (
        <ConfirmDialog request={confirmRequest} onClose={() => setConfirmRequest(null)} />
      )}
    </>
  );

  if (sortingIntake) {
    return (
      <>
        {overlays}
        <IntakeTray
          onShowSettings={() => setShowSettings(true)}
          onLeave={() => {
            setSortingIntake(false);
            handleShowCases();
          }}
        />
      </>
    );
  }

  if (!active) {
    return (
      <>
        {overlays}
        <CaseSelect
          cases={PLAYABLE_CASES}
          badLink={badLink}
          lastCaseId={lastCaseId}
          onShowSettings={() => setShowSettings(true)}
          onChooseCase={handleChooseCase}
          onOpenIntake={handleOpenIntake}
        />
      </>
    );
  }

  if (!ready) {
    return (
      <>
        {overlays}
        <CaseLoading
          title={active.title}
          replayVersion={replayVersion}
          failed={loadFailed}
          onShowCases={handleShowCases}
        />
      </>
    );
  }

  return (
    <>
      {overlays}
      <CaseDoor
        key={visit}
        caseDef={caseDef}
        onAskFirst={setConfirmRequest}
        onSaveFailed={setSaveFailed}
        onShowSettings={() => setShowSettings(true)}
        onShowCases={handleShowCases}
        onChooseCase={handleChooseCase}
        onRestartCase={() => {
          saveGameState(createInitialGameState(caseDef));
          openCase(active);
        }}
        onOpenIntake={handleOpenIntake}
      />
    </>
  );
};
