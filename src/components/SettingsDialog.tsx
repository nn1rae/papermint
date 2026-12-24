import React from 'react';
import type { Settings } from '../engine/storage';
import { HiddenButton } from './Secrets';
import { useCardDialog } from './useCardDialog';

interface SettingsDialogProps {
  settings: Settings;
  onChange: (patch: Partial<Settings>) => void;
  onClearData: () => void;
  onClose: () => void;
}

export const SettingsDialog: React.FC<SettingsDialogProps> = ({
  settings,
  onChange,
  onClearData,
  onClose,
}) => {
  const ref = useCardDialog();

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
