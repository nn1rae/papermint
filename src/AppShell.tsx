import React, { useCallback, useEffect, useState } from 'react';
import { FRIDAY_CASE, loadCase, PLAYABLE_CASES } from './activeCase';
import { ArchiveOpening, liftBox, type OpeningBox } from './components/ArchiveOpening';
import { allBoxes, type ArchiveFilter } from './components/ArchiveIndex';
import { CaseOpening, liftFolder, type OpeningFolder } from './components/CaseOpening';
import { CaseLoading } from './components/CaseLoading';
import { CaseSelect, readTile } from './components/CaseSelect';
import { ConfirmDialog, type ConfirmRequest } from './components/ConfirmDialog';
import { GlossaryTip } from './components/Glossary';
import { IntakeTray } from './components/IntakeTray';
import { SecretNote } from './components/Secrets';
import { SettingsDialog } from './components/SettingsDialog';
import { StartupLeaf } from './components/StartupLeaf';
import { useScreenFocus } from './components/useScreenFocus';
import { ReactiveWorldLayer } from './components/ReactiveWorldLayer';
import { soundEngine } from './engine/audio';
import { takeLinkedCaseId } from './engine/caseLink';
import { clearActiveCaseId, keepRank, loadActiveCase, saveActiveCaseId } from './engine/caseSelector';
import type { CaseSummary } from './engine/caseSummary';
import { prefersReducedMotion, whenCalm } from './engine/motion';
import {
  clearSavedData,
  createInitialGameState,
  isNewSession,
  loadSettings,
  markSeen,
  saveGameState,
  saveSettings,
  type Settings,
} from './engine/storage';
import type { Light } from './engine/workday';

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
  soundEngine.setDeskVolume(settings.deskVolume ?? 1);
  soundEngine.setAmbience(settings.ambience);
  soundEngine.setAmbienceVolume(settings.ambienceVolume ?? 1);
  soundEngine.setOutsideSounds(settings.outsideSounds ?? 'all');
  soundEngine.setInterviewVoices(settings.interviewVoices ?? true);
  soundEngine.setVoiceVolume(settings.voiceVolume ?? 1);
  soundEngine.setSofterPeaks(settings.softerPeaks ?? false);
  document.documentElement.classList.toggle('reduce-motion', settings.reduceMotion);
  document.documentElement.classList.toggle('large-text', settings.largeText);
  document.documentElement.classList.toggle('low-graphics', settings.lowGraphics);
}

const showDayLight = (day: Light) => showLight({ day });

// Start both downloads together, during the lift when there is one. Once inside,
// the whole investigation through to the report must work without a connection.
async function loadRoom(id: string, replayVersion?: number) {
  const [caseDef, { CaseDoor }, friday] = await Promise.all([
    loadCase(id, replayVersion),
    import('./CaseRoom'),
    id === FRIDAY_CASE.id ? import('./components/LastFriday') : undefined,
  ]);
  return { caseDef, CaseDoor, friday };
}

/** The case list and everything around the open case, which downloads when it is chosen. */
export const App: React.FC = () => {
  const [active, setActive] = useState<CaseSummary | null>(() => {
    keepRank(PLAYABLE_CASES);
    return loadActiveCase([...PLAYABLE_CASES, FRIDAY_CASE]);
  });
  const [lastCaseId, setLastCaseId] = useState<string | null>(active?.id ?? null);
  const [room, setRoom] = useState<Awaited<ReturnType<typeof loadRoom>> | null>(null);
  const [loadFailed, setLoadFailed] = useState<boolean>(false);
  /** Goes up each time a case is opened, so that its room starts afresh. */
  const [visit, setVisit] = useState<number>(0);
  const [confirmRequest, setConfirmRequest] = useState<ConfirmRequest | null>(null);
  const [saveFailed, setSaveFailed] = useState<boolean>(false);
  const [sortingIntake, setSortingIntake] = useState<boolean>(false);
  const [enteringArchive, setEnteringArchive] = useState<boolean>(false);
  /** Kept here, because the case list goes away while a case is open. */
  const [archiveFilter, setArchiveFilter] = useState<ArchiveFilter>(allBoxes);
  const [badLink, setBadLink] = useState<boolean>(false);
  const [openingFolder, setOpeningFolder] = useState<OpeningFolder | OpeningBox | null>(null);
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
  const ready = room && room.caseDef.id === activeId && room.caseDef.replayVersion === replayVersion;
  useEffect(() => {
    if (!activeId) return;
    let wanted = true;
    setLoadFailed(false);
    loadRoom(activeId, replayVersion).then(
      (loaded) => wanted && setRoom(loaded),
      () => wanted && setLoadFailed(true)
    );
    return () => {
      wanted = false;
    };
  }, [activeId, replayVersion]);

  const isLaidOut = folderIsOpen && Boolean(ready);
  /** The new page has printed its pictures, so the opening can go on without a stop. */
  const [isCalm, setIsCalm] = useState<boolean>(false);
  useEffect(() => {
    setIsCalm(false);
    return isLaidOut ? whenCalm(() => setIsCalm(true)) : undefined;
  }, [isLaidOut]);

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
    if (patch.lowGraphics !== undefined && patch.lowGraphics !== settings.lowGraphics) {
      window.dispatchEvent(new Event('resize'));
    }
    if (Object.keys(patch).length > 1) {
      if (!settings.soundOn && next.soundOn) soundEngine.playSoundReady();
      else soundEngine.playControlTap();
      return;
    }
    if (patch.soundOn) soundEngine.playSoundReady();
    else if (patch.volume !== undefined) {
      if ((next.deskVolume ?? 1) > 0) soundEngine.playVolumeCheck();
      else if ((next.interviewVoices ?? true) && (next.voiceVolume ?? 1) > 0) soundEngine.playVoiceCheck();
      else if (next.ambience && (next.ambienceVolume ?? 1) > 0) void soundEngine.wake();
    } else if (patch.deskVolume !== undefined) {
      if (patch.deskVolume > 0) soundEngine.playVolumeCheck();
    } else if (patch.voiceVolume !== undefined || patch.interviewVoices === true) {
      if ((next.voiceVolume ?? 1) > 0) soundEngine.playVoiceCheck();
    } else if (patch.ambienceVolume !== undefined || patch.outsideSounds !== undefined || patch.ambience === true) {
      if (next.ambience && (next.ambienceVolume ?? 1) > 0) void soundEngine.wake();
    } else if (patch.soundOn === undefined) {
      soundEngine.playControlTap();
    }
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

  const handleChooseCase = (next: CaseSummary, outCard?: HTMLElement) => {
    const folder = prefersReducedMotion() ? null : liftBox(next, outCard) ?? liftFolder(next, PLAYABLE_CASES);
    if (!folder) return openCase(next);
    // The download starts now. If it fails, the case page asks again and says so.
    loadRoom(next.id, next.replayVersion).catch(() => undefined);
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
    setEnteringArchive(false);
    setBadLink(false);
    setActive(null);
    window.scrollTo({ top: 0 });
  };

  const handleOpenArchive = () => {
    handleShowCases();
    setEnteringArchive(true);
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

  const opening = {
    isReady: isLaidOut && isCalm,
    onDark: showChosenCase,
    onDone: () => {
      showChosenCase();
      setOpeningFolder(null);
    },
  };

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
        'place' in openingFolder
          ? <ArchiveOpening box={openingFolder} {...opening} />
          : <CaseOpening folder={openingFolder} {...opening} />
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
          enteringArchive={enteringArchive}
          archiveFilter={archiveFilter}
          onFilterArchive={setArchiveFilter}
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

  const { CaseDoor, caseDef, friday } = room;
  return (
    <>
      {overlays}
      <CaseDoor
        key={visit}
        caseDef={caseDef}
        friday={friday}
        onAskFirst={setConfirmRequest}
        onDayLight={showDayLight}
        saveFailed={saveFailed}
        onSaveFailed={setSaveFailed}
        noorStamps={settings.noorStamps}
        onNoorStamps={(noorStamps) => handleChangeSettings({ noorStamps })}
        onShowSettings={() => setShowSettings(true)}
        onShowCases={handleShowCases}
        onOpenArchive={handleOpenArchive}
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
