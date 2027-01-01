import React, { useEffect, useRef, useState } from 'react';
import type { OutsideSounds } from '../engine/audio';
import { downloadBackup, readBackupFile, restoreBackup } from '../engine/backup';
import { DEFAULT_SETTINGS, isDefaultSettings, type Settings } from '../engine/storage';
import type { ConfirmRequest } from './ConfirmDialog';
import { HiddenButton } from './Secrets';
import { useCardDialog } from './useCardDialog';

interface SettingsDialogProps {
  settings: Settings;
  onChange: (patch: Partial<Settings>) => void;
  /** True while the browser refuses to store the game. */
  saveFailed: boolean;
  onAskFirst: (request: ConfirmRequest) => void;
  onClearData: () => void;
  onClose: () => void;
}

type BoolSettingKey =
  | 'soundOn'
  | 'ambience'
  | 'interviewVoices'
  | 'softerPeaks'
  | 'reduceMotion'
  | 'largeText'
  | 'lowGraphics'
  | 'noorStamps';

type VolumeSettingKey = 'volume' | 'deskVolume' | 'ambienceVolume' | 'voiceVolume';

function useSystemReducedMotion(): boolean {
  const [matches, setMatches] = useState(
    () => typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  );
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    const sync = () => setMatches(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);
  return matches;
}

export const SettingsDialog: React.FC<SettingsDialogProps> = ({
  settings,
  onChange,
  saveFailed,
  onAskFirst,
  onClearData,
  onClose,
}) => {
  const ref = useCardDialog();
  const fileRef = useRef<HTMLInputElement>(null);
  const restoreBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [backupNote, setBackupNote] = useState<{ text: string; failed: boolean } | null>(null);
  const [resetNote, setResetNote] = useState<string | null>(null);
  const systemReducedMotion = useSystemReducedMotion();
  const showFailure = (text: string) => setBackupNote({ text, failed: true });
  const atDefaults = isDefaultSettings(settings);

  const change = (patch: Partial<Settings>) => {
    setResetNote(null);
    onChange(patch);
  };

  const handleReset = () => {
    const patch: Partial<Settings> = {
      ...DEFAULT_SETTINGS,
      ...(settings.noorStamps !== undefined && { noorStamps: false }),
    };
    onChange(patch);
    setResetNote('Settings returned to defaults.');
    closeBtnRef.current?.focus({ preventScroll: true });
  };

  const handleSaveBackup = () => {
    try {
      const complete = downloadBackup();
      if (saveFailed) {
        showFailure('Your backup misses your newest work, because this browser could not store it.');
      } else if (!complete) {
        showFailure('Your backup misses some saved data that is damaged and cannot be read.');
      } else {
        setBackupNote({ text: 'Your backup is in your downloads.', failed: false });
      }
    } catch {
      showFailure('This browser is blocking the game’s storage, so there is nothing to back up.');
    }
  };

  const handlePickBackup = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    setBackupNote(null);
    try {
      const data = await readBackupFile(file);
      onAskFirst({
        title: 'Replace your progress?',
        detail: `This replaces every case in progress, your scores, your track record and your settings with the ones in “${file.name}”. You cannot undo it.`,
        action: 'Replace everything',
        onConfirm: () => {
          try {
            restoreBackup(data);
            window.location.reload();
          } catch (error) {
            showFailure((error as Error).message);
          }
        },
      });
    } catch (error) {
      showFailure(`${(error as Error).message} Your progress has not changed.`);
      // In WebKit, closing the native file picker leaves focus on the dialog instead of the button.
      const active = document.activeElement;
      if (!active || active === document.body || active === ref.current) {
        restoreBtnRef.current?.focus({ preventScroll: true });
      }
    } finally {
      // Otherwise picking the same file again would do nothing.
      input.value = '';
    }
  };

  const rowClass = (opts?: { sub?: boolean; hasSub?: boolean; disabled?: boolean }) =>
    [
      'settings-row',
      opts?.sub && 'settings-row--sub',
      opts?.hasSub && 'settings-row--has-sub',
      opts?.disabled && 'settings-row--disabled',
    ]
      .filter(Boolean)
      .join(' ');

  const toggle = (
    key: BoolSettingKey,
    label: string,
    hint: React.ReactNode,
    opts?: { disabled?: boolean; hasSub?: boolean }
  ) => (
    <div className={rowClass({ disabled: opts?.disabled, hasSub: opts?.hasSub })}>
      <div>
        <label htmlFor={`setting-${key}`}>{label}</label>
        <p id={`setting-${key}-hint`}>{hint}</p>
      </div>
      <input
        id={`setting-${key}`}
        type="checkbox"
        aria-describedby={`setting-${key}-hint`}
        disabled={opts?.disabled}
        checked={key === 'interviewVoices' ? (settings.interviewVoices ?? true) : (settings[key] ?? false)}
        onChange={(e) => change({ [key]: e.target.checked })}
      />
    </div>
  );

  const slider = (
    key: VolumeSettingKey,
    label: string,
    opts?: { hint?: string; disabled?: boolean; sub?: boolean; hasSub?: boolean }
  ) => {
    const percent = Math.round((settings[key] ?? 1) * 100);
    return (
      <div className={rowClass({ sub: opts?.sub, hasSub: opts?.hasSub, disabled: opts?.disabled })}>
        <div>
          <label htmlFor={`setting-${key}`}>{label}</label>
          {opts?.hint && <p id={`setting-${key}-hint`}>{opts.hint}</p>}
        </div>
        <div className="settings-slider">
          <input
            id={`setting-${key}`}
            type="range"
            min={0}
            max={100}
            step={5}
            disabled={opts?.disabled}
            aria-describedby={opts?.hint ? `setting-${key}-hint` : undefined}
            value={percent}
            aria-valuetext={`${percent}%`}
            onChange={(e) => change({ [key]: Number(e.target.value) / 100 })}
          />
          <span className="settings-slider__value" aria-hidden="true">
            {percent}%
          </span>
        </div>
      </div>
    );
  };

  const soundOff = !settings.soundOn;
  const voicesOn = settings.interviewVoices ?? true;

  return (
    <dialog
      ref={ref}
      className="aftermath-dialog paper-surface"
      aria-labelledby="settings-title"
      onClose={onClose}
      onKeyDown={(e) => e.stopPropagation()}
    >
      <div className="aftermath-dialog__body">
        <h2 id="settings-title" className="section-title">
          Settings
        </h2>

        <section className="settings-group" aria-labelledby="settings-audio-heading">
          <h3 id="settings-audio-heading" className="settings-group__heading">
            Audio
          </h3>
          {toggle('soundOn', 'Sound', 'All office and desk audio.')}
          {slider('volume', 'Volume', { disabled: soundOff, hasSub: true })}
          {slider('deskVolume', 'At the desk', {
            hint: 'Paper, pens, pins and stamps.',
            disabled: soundOff,
            sub: true,
          })}
          {toggle(
            'ambience',
            'Room atmosphere',
            <>
              A quiet office behind the game: a{' '}
              <HiddenButton secret="radiator">radiator</HiddenButton>, passing rain and distant thunder.
            </>,
            { disabled: soundOff, hasSub: settings.ambience }
          )}
          {settings.ambience && (
            <>
              {slider('ambienceVolume', 'Atmosphere level', {
                disabled: soundOff,
                sub: true,
                hasSub: true,
              })}
              <div className={rowClass({ sub: true, disabled: soundOff || (settings.ambienceVolume ?? 1) <= 0 })}>
                <div>
                  <label htmlFor="setting-outsideSounds">Outside the window</label>
                  <p id="setting-outsideSounds-hint">What carries through the sash while you work.</p>
                </div>
                <select
                  id="setting-outsideSounds"
                  className="dd-select"
                  disabled={soundOff || (settings.ambienceVolume ?? 1) <= 0}
                  aria-describedby="setting-outsideSounds-hint"
                  value={settings.outsideSounds ?? 'all'}
                  onChange={(e) => change({ outsideSounds: e.target.value as OutsideSounds })}
                >
                  <option value="all">Weather and street</option>
                  <option value="no-thunder">Rain, no thunder</option>
                  <option value="inside">Inside the office only</option>
                </select>
              </div>
            </>
          )}
          {toggle('interviewVoices', 'Interview voices', 'Quiet wooden murmurs when people speak in interviews.', {
            disabled: soundOff,
            hasSub: voicesOn,
          })}
          {voicesOn &&
            slider('voiceVolume', 'Voice level', {
              disabled: soundOff,
              sub: true,
            })}
          {toggle(
            'softerPeaks',
            'Softer stamps and thunder',
            'Brings down heavy stamps and close thunder for quiet or headphone listening.',
            { disabled: soundOff }
          )}
        </section>

        <section className="settings-group" aria-labelledby="settings-office-heading">
          <h3 id="settings-office-heading" className="settings-group__heading">
            The office and reading
          </h3>
          <div className="settings-row">
            <div>
              <label htmlFor="setting-light">Light in the office</label>
              <p id="setting-light-hint">As a day gets late, the lamp comes on and the room turns dark.</p>
            </div>
            <select
              id="setting-light"
              className="dd-select"
              aria-describedby="setting-light-hint"
              value={settings.light}
              onChange={(e) => change({ light: e.target.value as Settings['light'] })}
            >
              <option value="follow">Follow the day</option>
              <option value="morning">Always daylight</option>
              <option value="evening">Always lamplight</option>
            </select>
          </div>
          {toggle('largeText', 'Larger text', 'Makes all the text in the game bigger.')}
          {toggle(
            'reduceMotion',
            'Reduce motion',
            <>
              Turns off the animations. They are always off if your device asks for less motion.
              {systemReducedMotion && !settings.reduceMotion && (
                <span className="settings-os-note">Off already — your device asks for less motion.</span>
              )}
            </>
          )}
          {toggle(
            'lowGraphics',
            'Simpler graphics',
            'For slow devices. Simpler shadows, plain paper, less sharp pictures, and lights that stay still.'
          )}
          {toggle(
            'noorStamps',
            'Noor stamps your reports',
            'Filed reports come back stamped, without the wait. You can still stamp one yourself.'
          )}
        </section>

        <section className="settings-group" aria-labelledby="settings-data-heading">
          <h3 id="settings-data-heading" className="settings-group__heading">
            Backup and data
          </h3>
          <div className="settings-row settings-backup">
            <div>
              <strong>Backup</strong>
              <p>Keep all your progress in one file, or bring it back from one.</p>
            </div>
            <button type="button" className="btn-slate" onClick={handleSaveBackup}>
              Save a backup
            </button>
            <button
              ref={restoreBtnRef}
              type="button"
              className="btn-slate"
              onClick={() => fileRef.current?.click()}
            >
              Restore a backup
            </button>
            <input
              ref={fileRef}
              type="file"
              accept=".json,application/json"
              aria-label="Backup file"
              hidden
              onChange={handlePickBackup}
            />
            {backupNote && (
              <p
                role={backupNote.failed ? 'alert' : 'status'}
                className={backupNote.failed ? 'settings-backup__failed' : undefined}
              >
                {backupNote.text}
              </p>
            )}
          </div>
          <div className="settings-row">
            <div>
              <strong>Your data</strong>
              <p>Your cases, scores and settings are saved only in this browser.</p>
            </div>
            <button type="button" className="btn-slate settings-clear" onClick={onClearData}>
              Clear data
            </button>
          </div>
        </section>
      </div>
      <div className="aftermath-dialog__footer settings-footer">
        <div className="settings-footer__left">
          <button
            type="button"
            className="btn-slate settings-reset"
            disabled={atDefaults}
            onClick={handleReset}
          >
            Reset settings
          </button>
          {resetNote && (
            <span role="status" className="settings-reset__note">
              {resetNote}
            </span>
          )}
        </div>
        <button ref={closeBtnRef} type="button" className="btn-mint" onClick={() => ref.current?.close()}>
          Close
        </button>
      </div>
    </dialog>
  );
};
