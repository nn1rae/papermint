import { useEffect, useRef } from 'react';
import { soundEngine } from '../engine/audio';

const TRIGGER_SELECTOR = 'button, a[href], summary, [role="button"], input, select, textarea';
const MODIFIER_KEYS = new Set(['Shift', 'Control', 'Alt', 'Meta']);
let lastPointerTrigger: HTMLElement | null = null;
let trackingInput = false;

/**
 * Tracks whether the latest interaction came from a pointer or keyboard, and remembers the last
 * pointer-activated trigger (for WebKit, where clicking a button does not focus it).
 */
export function ensureInputTracker() {
  if (trackingInput || typeof document === 'undefined') return;
  trackingInput = true;
  const rememberTrigger = (e: Event) => {
    const el = e.target instanceof Element ? e.target.closest<HTMLElement>(TRIGGER_SELECTOR) : null;
    if (el) lastPointerTrigger = el;
  };
  document.addEventListener(
    'pointerdown',
    (e) => {
      document.documentElement.dataset.input = 'pointer';
      rememberTrigger(e);
    },
    { capture: true, passive: true }
  );
  document.addEventListener('click', rememberTrigger, { capture: true, passive: true });
  document.addEventListener(
    'keydown',
    (e) => {
      if (
        e.key === 'Tab' ||
        (e.key !== 'Escape' && !e.metaKey && !e.ctrlKey && !e.altKey && !MODIFIER_KEYS.has(e.key))
      ) {
        delete document.documentElement.dataset.input;
      }
    },
    { capture: true, passive: true }
  );
}

/** Captures the control that opened a modal, even in WebKit where clicking a button does not focus it. */
export function captureOpener(dialog?: Element | null): HTMLElement | null {
  ensureInputTracker();
  const active = document.activeElement;
  if (
    active instanceof HTMLElement &&
    active !== document.body &&
    active !== document.documentElement &&
    active !== dialog &&
    active.tagName !== 'DIALOG'
  ) {
    return active;
  }
  if (lastPointerTrigger?.isConnected && lastPointerTrigger !== dialog) {
    return lastPointerTrigger;
  }
  return null;
}

/** Returns focus to the opener if closing a modal left focus on body or an enclosing dialog. */
export function restoreOpener(opener: HTMLElement | null) {
  if (!opener?.isConnected) return;
  const active = document.activeElement;
  const dropped =
    !active ||
    active === document.body ||
    active === document.documentElement ||
    active.tagName === 'DIALOG';
  if (!dropped) return;
  if (opener.closest('[inert]')) return;
  opener.focus({ preventScroll: true });
}

/** Opens a dialog as soon as it is on the page. It slides in and out like a small card unless given its own sounds. */
export function useCardDialog(sound?: { open: () => void; close: () => void }) {
  ensureInputTracker();
  const ref = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const soundRef = useRef(sound);
  soundRef.current = sound;
  if (openerRef.current === null) openerRef.current = captureOpener();

  useEffect(() => {
    const dialog = ref.current!;
    const opener = openerRef.current;
    if (!dialog.open) {
      dialog.showModal();
      if (soundRef.current) soundRef.current.open();
      else soundEngine.playCardSlide(true);
    }
    const slideOut = () => {
      if (soundRef.current) soundRef.current.close();
      else soundEngine.playCardSlide(false);
    };
    // In the capture phase, because the dialog's own close handler takes it off the page.
    dialog.addEventListener('close', slideOut, true);
    return () => {
      dialog.removeEventListener('close', slideOut, true);
      queueMicrotask(() => restoreOpener(opener));
    };
  }, []);
  return ref;
}
