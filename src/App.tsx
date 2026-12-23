import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { PLAYABLE_CASES } from './activeCase';
import { AftermathDialog } from './components/AftermathEmail';
import { CaseSelect } from './components/CaseSelect';
import { DebriefScreen } from './components/DebriefScreen';
import { DocumentSheet } from './components/DocumentSheet';
import { EvidenceBoard } from './components/EvidenceBoard';
import { FindingsAndVerdict } from './components/FindingsAndVerdict';
import { InterviewRoom } from './components/InterviewRoom';
import { InvestigationDesk } from './components/InvestigationDesk';
import { OpeningCurtain } from './components/OpeningCurtain';
import {
  PixelMintLeaf,
  PixelMintLogo,
  PixelMintSparkle,
  PixelMintTea,
} from './components/PixelMintIcons';
import {
  emitFloatingChip,
  emitMintBurst,
  ReactiveWorldLayer,
} from './components/ReactiveWorldLayer';
import { AFTERMATH_SLOT, claimAftermath, readAftermath } from './engine/aftermath';
import { soundEngine } from './engine/audio';
import {
  clearActiveCaseId,
  loadActiveCase,
  loadCaseResults,
  markCaseCompleted,
  recordFirstResult,
  saveActiveCaseId,
} from './engine/caseSelector';
import { decodeCaseSolution } from './engine/codec';
import { evaluateCaseSubmission, exportInvestigationMarkdown } from './engine/evaluator';
import { buildPinRegistry } from './engine/pinRegistry';
import {
  createInitialGameState,
  formatSlotTimestamp,
  getTotalSlots,
  loadGameState,
  loadSoundEnabled,
  saveGameState,
  saveSoundEnabled,
} from './engine/storage';
import type {
  BoardGroup,
  BoardPin,
  CaseDefinition,
  EvidenceDocument,
  GameState,
  PlayerFinding,
  PlayerSubmission,
  VerdictChoice,
} from './engine/types';

type WorkspaceTab = 'desk' | 'board' | 'interviews' | 'findings';

export const App: React.FC = () => {
  const [caseDef, setCaseDef] = useState<CaseDefinition>(
    () => loadActiveCase(PLAYABLE_CASES) ?? PLAYABLE_CASES[0]
  );
  const [choosingCase, setChoosingCase] = useState<boolean>(
    () => loadActiveCase(PLAYABLE_CASES) === null
  );
  const pinRegistry = useMemo(() => buildPinRegistry(caseDef), [caseDef]);
  const totalSlots = getTotalSlots(caseDef.schedule);

  const [state, setState] = useState<GameState>(() => loadGameState(caseDef));
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('desk');
  const [openDocumentId, setOpenDocumentId] = useState<string | null>(null);
  const [highlightPinId, setHighlightPinId] = useState<string | null>(null);
  const [activePersonId, setActivePersonId] = useState<string | null>(
    caseDef.people[0]?.id ?? null
  );
  const [preselectedFindingPins, setPreselectedFindingPins] = useState<string[] | null>(
    null
  );
  const [readingAftermath, setReadingAftermath] = useState<boolean>(false);
  const [showSealTheatre, setShowSealTheatre] = useState<boolean>(false);
  const [logoWiggling, setLogoWiggling] = useState<boolean>(false);
  const [teaWiggling, setTeaWiggling] = useState<boolean>(false);
  const [soundOn, setSoundOn] = useState<boolean>(() => {
    const initial = loadSoundEnabled();
    soundEngine.setEnabled(initial);
    return initial;
  });

  useEffect(() => {
    saveGameState(state);
  }, [state]);

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    soundEngine.setEnabled(next);
    saveSoundEnabled(next);
    if (next) soundEngine.playSoundEnabledChime();
  };

  const handleRustleLogo = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    emitMintBurst(rect.left + rect.width * 0.35, rect.top + rect.height * 0.5, 'leaf');
    soundEngine.playLeafRustle();
    setLogoWiggling(false);
    window.requestAnimationFrame(() => setLogoWiggling(true));
    window.setTimeout(() => setLogoWiggling(false), 460);
  };

  const handleSipTea = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    emitMintBurst(rect.left + rect.width * 0.5, rect.top + 4, 'tea');
    soundEngine.playTeaClink();
    setTeaWiggling(false);
    window.requestAnimationFrame(() => setTeaWiggling(true));
    window.setTimeout(() => setTeaWiggling(false), 460);
  };

  const switchTab = (tab: WorkspaceTab) => {
    if (tab !== activeTab) {
      soundEngine.playGlassTap();
      setActiveTab(tab);
      window.scrollTo({ top: 0 });
    }
  };

  const handleExportMarkdown = useCallback(() => {
    const md = exportInvestigationMarkdown(caseDef, state);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${caseDef.id}-assessment-notes.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }, [caseDef, state]);

  const openCase = (nextCase: CaseDefinition, nextState: GameState) => {
    soundEngine.playGlassTap();
    saveActiveCaseId(nextCase.id);
    setCaseDef(nextCase);
    setState(nextState);
    setActivePersonId(nextCase.people[0]?.id ?? null);
    setPreselectedFindingPins(null);
    setOpenDocumentId(null);
    setHighlightPinId(null);
    setActiveTab('desk');
    setReadingAftermath(false);
    setShowSealTheatre(false);
    setChoosingCase(false);
    window.scrollTo({ top: 0 });
  };

  const handleShowCases = () => {
    soundEngine.playGlassTap();
    clearActiveCaseId();
    setChoosingCase(true);
    window.scrollTo({ top: 0 });
  };

  const handleStartInvestigation = () => {
    soundEngine.playSheetOpen();
    setState((prev) => ({ ...prev, hasCompletedIntro: true }));
    window.scrollTo({ top: 0 });
  };

  const handleOpenDocument = (doc: EvidenceDocument, targetPinId?: string | null) => {
    soundEngine.playSheetOpen();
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

      setState((prev) => {
        const exists = prev.pins.some((p) => p.pinId === pinId);
        soundEngine.playPin(!exists);
        if (exists) {
          return {
            ...prev,
            pins: prev.pins.filter((p) => p.pinId !== pinId),
            connections: prev.connections.filter(
              (c) => c.fromPinId !== pinId && c.toPinId !== pinId
            ),
          };
        }
        const idx = prev.pins.length;
        const col = idx % 4;
        const row = Math.floor(idx / 4);
        const newPin: BoardPin = {
          pinId,
          sourceId: meta.sourceId,
          sourceCode: meta.sourceCode,
          sourceTitle: meta.sourceTitle,
          contextLabel: meta.contextLabel,
          text: meta.text,
          x: 52 + col * 316,
          y: 82 + row * 272,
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
    [pinRegistry, state.submission]
  );

  /** News of an earlier case arrives with the work that takes this one past the third slot. */
  const aftermathAfterSpending = (slotCost: number): Partial<GameState> => {
    if (state.aftermathCaseId || state.slotsSpent + slotCost < AFTERMATH_SLOT) return {};
    const aftermathCaseId = claimAftermath(PLAYABLE_CASES, caseDef.id);
    return aftermathCaseId ? { aftermathCaseId } : {};
  };

  const handleRequestDocument = (requestId: string) => {
    if (state.submission) return;
    const req = caseDef.documentRequests.find((r) => r.id === requestId);
    if (!req) return;
    const remaining = totalSlots - state.slotsSpent;
    if (remaining < req.slotCost || state.completedRequestIds.includes(req.id)) return;

    soundEngine.playSlotAdvance();
    emitFloatingChip(
      window.innerWidth * 0.5,
      110,
      `-${req.slotCost} SLOT${req.slotCost === 1 ? '' : 'S'}`,
      'amber'
    );
    const aftermath = aftermathAfterSpending(req.slotCost);
    setState((prev) => {
      const nextSlots = prev.slotsSpent + req.slotCost;
      const ts = formatSlotTimestamp(caseDef.schedule, nextSlots);
      return {
        ...prev,
        ...aftermath,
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
            kicker: `DATA ROOM · −${req.slotCost} SLOT${req.slotCost === 1 ? '' : 'S'}`,
            headline: `Obtained ${req.title}`,
            detail: `Delivered by ${req.providerName} and placed on your Evidence Desk.`,
            accent: 'mint',
          },
        ],
      };
    });
  };

  const handleBookInterview = (personId: string) => {
    if (state.submission) return;
    const person = caseDef.people.find((p) => p.id === personId);
    if (!person) return;
    const remaining = totalSlots - state.slotsSpent;
    if (remaining < person.slotCost || state.unlockedPersonIds.includes(personId)) return;

    soundEngine.playSlotAdvance();
    emitFloatingChip(
      window.innerWidth * 0.5,
      110,
      `-${person.slotCost} SLOT${person.slotCost === 1 ? '' : 'S'}`,
      'amber'
    );
    const aftermath = aftermathAfterSpending(person.slotCost);
    setState((prev) => {
      const nextSlots = prev.slotsSpent + person.slotCost;
      const ts = formatSlotTimestamp(caseDef.schedule, nextSlots);
      return {
        ...prev,
        ...aftermath,
        slotsSpent: nextSlots,
        unlockedPersonIds: [...prev.unlockedPersonIds, person.id],
        timelineLog: [
          ...prev.timelineLog,
          {
            id: `log-int-${Date.now()}`,
            slotIndex: nextSlots,
            timestampLabel: ts,
            kicker: `INTERVIEW · −${person.slotCost} SLOT${person.slotCost === 1 ? '' : 'S'}`,
            headline: `Met with ${person.name}`,
            detail: `${person.role}, ${person.organisation}`,
            accent: 'ultraviolet',
          },
        ],
      };
    });
  };

  const handleAskQuestion = (personId: string, questionId: string) => {
    if (state.submission) return;
    const person = caseDef.people.find((p) => p.id === personId);
    const q = person?.questions.find((item) => item.id === questionId);
    if (!person || !q) return;

    soundEngine.playDialogueBlip(person.portraitVariant);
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

    const matchedReaction = person.pinReactions.find((r) =>
      r.triggerPinIds.includes(pin.pinId)
    );
    const reactionKey = `${personId}:${matchedReaction ? matchedReaction.id : `default:${pin.pinId}`}`;

    soundEngine.playDialogueBlip(person.portraitVariant);
    setState((prev) => {
      if (prev.triggeredReactionKeys.includes(reactionKey)) return prev;
      const existing = prev.transcripts[personId] ?? [];
      return {
        ...prev,
        triggeredReactionKeys: [...prev.triggeredReactionKeys, reactionKey],
        transcripts: {
          ...prev.transcripts,
          [personId]: [
            ...existing,
            {
              id: `tr-r-${Date.now()}`,
              personId,
              speakerPrompt: `Put [${pin.sourceCode}] ${pin.contextLabel} on the table.`,
              presentedPinId: pin.pinId,
              presentedPinExcerpt: pin.text,
              response: matchedReaction
                ? matchedReaction.reaction
                : person.defaultPinReaction,
              responsePinId: matchedReaction?.reactionPinId,
              responseContextLabel: matchedReaction?.reactionContextLabel,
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
      setOpenDocumentId(null);
      setActiveTab('interviews');
      return;
    }
    const doc = caseDef.documents.find((d) => d.id === pin.sourceId);
    if (doc) {
      handleOpenDocument(doc, pin.pinId);
    }
  };

  const handleSubmitFinalReport = () => {
    if (state.submission) return;
    soundEngine.playSealReport();
    const submission: PlayerSubmission = {
      verdict: state.draftVerdict,
      conditions: state.draftConditions,
      clauseIds:
        caseDef.clauses && state.draftVerdict === 'approve_with_conditions'
          ? state.draftClauseIds ?? []
          : undefined,
      rationale: state.draftRationale,
      submittedAtSlot: state.slotsSpent,
    };
    // The report is sealed from here on, so the solution may be decoded.
    recordFirstResult(
      caseDef.id,
      evaluateCaseSubmission(
        caseDef,
        decodeCaseSolution(caseDef.encodedSolution),
        state.findings,
        submission
      ),
      submission
    );
    markCaseCompleted(caseDef.id);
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
          kicker: 'REPORT FILED',
          headline: `Submitted recommendation: ${submission.verdict.replace(/_/g, ' ').toUpperCase()}`,
          accent: 'mint',
        },
      ],
    }));
  };

  const openDocument = openDocumentId
    ? caseDef.documents.find((d) => d.id === openDocumentId) ?? null
    : null;
  const aftermathCase = PLAYABLE_CASES.find((c) => c.id === state.aftermathCaseId);
  const aftermathResult = aftermathCase && loadCaseResults()[aftermathCase.id];
  const aftermathNews = aftermathCase && readAftermath(aftermathCase, aftermathResult);
  const pinnedIdSet = useMemo(() => new Set(state.pins.map((p) => p.pinId)), [state.pins]);

  // 0. Case Selection
  if (choosingCase) {
    return (
      <>
        <ReactiveWorldLayer />
        <CaseSelect
          cases={PLAYABLE_CASES}
          soundOn={soundOn}
          onToggleSound={handleToggleSound}
          onChooseCase={(next) => openCase(next, loadGameState(next))}
        />
      </>
    );
  }

  // 1. Opening Assignment Theatre
  if (!state.hasCompletedIntro && !state.submission) {
    return (
      <>
        <ReactiveWorldLayer />
        <OpeningCurtain
          caseDef={caseDef}
          soundOn={soundOn}
          onToggleSound={handleToggleSound}
          onShowCases={handleShowCases}
          onStartInvestigation={handleStartInvestigation}
        />
      </>
    );
  }

  // 2. Submission Sealing Theatre Beat
  if (showSealTheatre && state.submission) {
    return (
      <>
        <ReactiveWorldLayer />
        <main
          className="opening-curtain"
          style={{
            minHeight: '85vh',
            justifyContent: 'center',
            alignItems: 'flex-start',
          }}
        >
          <span className="pill-tag pill-tag--mint">
            <PixelMintSparkle size={13} /> ASSESSMENT SEALED · SENT TO COMMITTEE
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
            <PixelMintLogo size={58} />
            <h1 className="display-hero">REPORT FILED</h1>
          </div>
          <div
            className="color-tile color-tile--ultraviolet"
            style={{ maxWidth: '680px', width: '100%' }}
          >
            <div className="mono-kicker" style={{ marginBottom: '8px' }}>
              {caseDef.supplierName} · FINAL RECOMMENDATION
            </div>
            <div style={{ fontSize: '1.65rem', fontWeight: 700, marginBottom: '8px' }}>
              {state.submission.verdict.replace(/_/g, ' ').toUpperCase()}
            </div>
            <div className="mono-timestamp">
              {state.findings.length} RECORDED FINDING
              {state.findings.length === 1 ? '' : 'S'} · {state.pins.length} EVIDENCE PIN
              {state.pins.length === 1 ? '' : 'S'}
            </div>
          </div>
          <button
            type="button"
            className="btn-mint"
            onClick={() => {
              soundEngine.playGlassTap();
              setShowSealTheatre(false);
            }}
          >
            REVEAL COMMITTEE DEBRIEF →
          </button>
        </main>
      </>
    );
  }

  // 3. Debrief Screen
  if (state.submission) {
    return (
      <>
        <ReactiveWorldLayer />
        <DebriefScreen
          caseDef={caseDef}
          state={state}
          onExportMarkdown={handleExportMarkdown}
          onRestartCase={() => openCase(caseDef, createInitialGameState(caseDef))}
          onShowCases={handleShowCases}
        />
      </>
    );
  }

  const remainingSlots = Math.max(0, totalSlots - state.slotsSpent);
  const slotRatio = totalSlots > 0 ? Math.max(0, Math.min(1, remainingSlots / totalSlots)) : 0;

  // 4. Main Investigation Workspace (Streamlined Single-Bar Liquid Glass Header)
  return (
    <>
      <ReactiveWorldLayer />
      <header className="app-header">
        <div className="app-header__inner">
          <div className="brand-cluster">
            <button
              type="button"
              className={`brand-mark brand-mark--interactive ${logoWiggling ? 'mint-wiggle' : ''}`}
              title="Rustle the PaperMint leaves"
              onClick={handleRustleLogo}
            >
              <PixelMintLogo size={19} />
              PAPERMINT
            </button>

            <nav className="nav-tabs" aria-label="Investigation views">
              <button
                type="button"
                className={`nav-tab ${activeTab === 'desk' ? 'nav-tab--active' : ''}`}
                onClick={() => switchTab('desk')}
              >
                EVIDENCE DESK
                <span key={`desk-${state.unlockedDocumentIds.length}`} className="nav-count counter-balloon-pop">
                  {state.unlockedDocumentIds.length}
                </span>
              </button>
              <button
                type="button"
                className={`nav-tab ${activeTab === 'board' ? 'nav-tab--active' : ''}`}
                onClick={() => switchTab('board')}
              >
                <PixelMintLeaf size={12} />
                EVIDENCE BOARD
                <span key={`board-${state.pins.length}`} className="nav-count counter-balloon-pop">
                  {state.pins.length}
                </span>
              </button>
              <button
                type="button"
                className={`nav-tab ${activeTab === 'interviews' ? 'nav-tab--active' : ''}`}
                onClick={() => switchTab('interviews')}
              >
                INTERVIEWS
                <span key={`int-${state.unlockedPersonIds.length}`} className="nav-count counter-balloon-pop">
                  {state.unlockedPersonIds.length}/{caseDef.people.length}
                </span>
              </button>
              <button
                type="button"
                className={`nav-tab ${activeTab === 'findings' ? 'nav-tab--active' : ''}`}
                onClick={() => switchTab('findings')}
              >
                FINDINGS &amp; VERDICT
                <span key={`find-${state.findings.length}`} className="nav-count counter-balloon-pop">
                  {state.findings.length}
                </span>
              </button>
            </nav>
          </div>

          <div className="header-utilities">
            <div
              className="slot-meter"
              aria-label={`${remainingSlots} of ${totalSlots} time slots remaining`}
            >
              <button
                type="button"
                className={`cozy-prop-btn ${teaWiggling ? 'mint-wiggle' : ''}`}
                aria-label="Clink desk mint tea mug"
                title="Fresh mint tea on your desk"
                onClick={handleSipTea}
              >
                <PixelMintTea size={16} />
              </button>
              <div className="slot-bar-track" aria-hidden="true">
                <div
                  className="slot-bar-fill"
                  style={{ width: `${Math.round(slotRatio * 100)}%` }}
                />
              </div>
              <span
                key={`slots-${remainingSlots}`}
                className="mono-timestamp counter-balloon-pop"
                style={{ color: 'var(--accent-mint)' }}
              >
                {remainingSlots}/{totalSlots} LEFT
              </span>
            </div>

            <button
              type="button"
              className="quiet-header-btn"
              aria-pressed={soundOn}
              onClick={handleToggleSound}
            >
              {soundOn ? 'SOUND ON' : 'SOUND OFF'}
            </button>

            <button
              type="button"
              className="quiet-header-btn"
              onClick={handleExportMarkdown}
            >
              EXPORT
            </button>

            <button
              type="button"
              className="quiet-header-btn"
              onClick={() => {
                soundEngine.playGlassTap();
                setState((prev) => ({ ...prev, hasCompletedIntro: false }));
              }}
            >
              BRIEF
            </button>
          </div>
        </div>
      </header>

      <main className="workspace-container">
        {activeTab === 'desk' && (
          <InvestigationDesk
            caseDef={caseDef}
            state={state}
            onOpenDocument={(doc, targetPinId) => handleOpenDocument(doc, targetPinId ?? null)}
            onRequestDocument={handleRequestDocument}
          />
        )}

        {activeTab === 'board' && (
          <EvidenceBoard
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
                  title: `CLUSTER ${idx + 1}`,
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
              soundEngine.playConnect();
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
                      label: 'CONTRADICTS',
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
            onDraftFindingFromPins={(pinIds) => {
              setPreselectedFindingPins(pinIds);
              setActiveTab('findings');
            }}
          />
        )}

        {activeTab === 'interviews' && (
          <InterviewRoom
            caseDef={caseDef}
            state={state}
            activePersonId={activePersonId}
            onSelectPerson={setActivePersonId}
            onBookInterview={handleBookInterview}
            onAskQuestion={handleAskQuestion}
            onPresentPin={handlePresentPin}
            onTogglePin={handleTogglePin}
          />
        )}

        {activeTab === 'findings' && (
          <FindingsAndVerdict
            caseDef={caseDef}
            state={state}
            preselectedPinIds={preselectedFindingPins}
            onClearPreselectedPins={() => setPreselectedFindingPins(null)}
            onSaveFinding={(finding: PlayerFinding) => {
              soundEngine.playFindingSaved();
              emitFloatingChip(window.innerWidth * 0.5, 130, 'FINDING LOGGED', 'mint');
              emitMintBurst(window.innerWidth * 0.5, 140, 'spark');
              setState((prev) => {
                const exists = prev.findings.some((f) => f.id === finding.id);
                const nextFindings = exists
                  ? prev.findings.map((f) => (f.id === finding.id ? finding : f))
                  : [...prev.findings, finding];
                return { ...prev, findings: nextFindings };
              });
            }}
            onDeleteFinding={(findingId) =>
              setState((prev) => ({
                ...prev,
                findings: prev.findings.filter((f) => f.id !== findingId),
              }))
            }
            onUpdateDraftDecision={(patch: {
              draftVerdict?: VerdictChoice;
              draftConditions?: string;
              draftClauseIds?: string[];
              draftRationale?: string;
            }) => setState((prev) => ({ ...prev, ...patch }))}
            onSubmitFinalReport={handleSubmitFinalReport}
            onGoToBoard={() => setActiveTab('desk')}
          />
        )}
      </main>

      {aftermathCase && aftermathNews && !state.aftermathRead && !readingAftermath && (
        <div className="aftermath-bar color-tile--coral" role="status">
          <span>
            <span className="mono-timestamp">EMAIL ABOUT AN EARLIER CASE</span>
            <strong className="aftermath-bar__subject">{aftermathNews.subject}</strong>
          </span>
          <button
            type="button"
            className="btn-slate"
            onClick={() => {
              soundEngine.playSheetOpen();
              setReadingAftermath(true);
            }}
          >
            READ EMAIL
          </button>
        </div>
      )}

      {aftermathCase && aftermathNews && aftermathResult?.verdict && readingAftermath && (
        <AftermathDialog
          caseDef={aftermathCase}
          verdict={aftermathResult.verdict}
          news={aftermathNews}
          onClose={() => {
            soundEngine.playSheetClose();
            setReadingAftermath(false);
            setState((prev) => ({ ...prev, aftermathRead: true }));
          }}
        />
      )}

      {openDocument && (
        <DocumentSheet
          document={openDocument}
          pinnedIds={pinnedIdSet}
          highlightPinId={highlightPinId}
          onTogglePin={handleTogglePin}
          onClose={() => {
            soundEngine.playSheetClose();
            setOpenDocumentId(null);
            setHighlightPinId(null);
          }}
          onOpenBoard={() => {
            soundEngine.playGlassTap();
            setOpenDocumentId(null);
            setHighlightPinId(null);
            setActiveTab('board');
          }}
        />
      )}
    </>
  );
};
