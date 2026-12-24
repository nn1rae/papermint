import React, { useRef, useState } from 'react';
import { downloadBackup, readBackupFile, restoreBackup } from '../engine/backup';
import type { Settings } from '../engine/storage';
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
  const [backupNote, setBackupNote] = useState<{ text: string; failed: boolean } | null>(null);
  const showFailure = (text: string) => setBackupNote({ text, failed: true });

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
        action: 'REPLACE EVERYTHING',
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
    } finally {
      // Otherwise picking the same file again would do nothing.
      input.value = '';
    }
  };

  const toggle = (
    key: 'soundOn' | 'ambience' | 'reduceMotion' | 'largeText',
    label: string,
    hint: React.ReactNode,
    disabled = false
  ) => (
    <div className="settings-row">
      <div>
        <label htmlFor={`setting-${key}`}>{label}</label>
        <p id={`setting-${key}-hint`}>{hint}</p>
      </div>
      <input
        id={`setting-${key}`}
        type="checkbox"
        aria-describedby={`setting-${key}-hint`}
        disabled={disabled}
        checked={settings[key]}
        onChange={(e) => onChange({ [key]: e.target.checked })}
      />
    </div>
  );

  return (
    <dialog
      ref={ref}
      className="aftermath-dialog"
      aria-labelledby="settings-title"
      onClose={onClose}
      onKeyDown={(e) => e.stopPropagation()}
    >
      <div style={{ padding: '28px 28px 8px' }}>
        <h2 id="settings-title" className="section-title" style={{ marginBottom: '16px' }}>
          Settings
        </h2>
        {toggle('soundOn', 'Sound', 'Paper, pens and stamps.')}
        <div className="settings-row">
          <label htmlFor="setting-volume">Volume</label>
          <input
            id="setting-volume"
            type="range"
            min={10}
            max={100}
            step={10}
            disabled={!settings.soundOn}
            value={Math.round(settings.volume * 100)}
            aria-valuetext={`${Math.round(settings.volume * 100)}%`}
            onChange={(e) => onChange({ volume: Number(e.target.value) / 100 })}
          />
        </div>
        {toggle(
          'ambience',
          'Room atmosphere',
          <>
            A quiet office behind the game: a clock, a{' '}
            <HiddenButton secret="radiator">radiator</HiddenButton> and some rain.
          </>,
          !settings.soundOn
        )}
        {toggle(
          'reduceMotion',
          'Reduce motion',
          'Turns off the animations. They are always off if your device asks for less motion.'
        )}
        {toggle('largeText', 'Larger text', 'Makes all the text in the game bigger.')}
        <div className="settings-row settings-backup">
          <div>
            <strong>Backup</strong>
            <p>Keep all your progress in one file, or bring it back from one.</p>
          </div>
          <button type="button" className="btn-slate" onClick={handleSaveBackup}>
            SAVE A BACKUP
          </button>
          <button type="button" className="btn-slate" onClick={() => fileRef.current?.click()}>
            RESTORE A BACKUP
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
            CLEAR DATA
          </button>
        </div>
      </div>
      <div className="aftermath-dialog__footer">
        <button type="button" className="btn-mint" onClick={() => ref.current?.close()}>
          CLOSE
        </button>
      </div>
    </dialog>
  );
};
