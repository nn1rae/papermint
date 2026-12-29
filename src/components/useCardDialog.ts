import { useEffect, useRef } from 'react';
import { soundEngine } from '../engine/audio';

const TRIGGER_SELECTOR = 'button, a[href], summary, [role="button"], input, select, textarea';
let lastPointerTrigger: HTMLElement | null = null;
let trackingPointer = false;

function ensurePointerTracker() {
  if (trackingPointer || typeof document === 'undefined') return;
  trackingPointer = true;
  const remember = (e: Event) => {
    const el = e.target instanceof Element ? e.target.closest<HTMLElement>(TRIGGER_SELECTOR) : null;
    if (el) lastPointerTrigger = el;
  };
  document.addEventListener('pointerdown', remember, { capture: true, passive: true });
  document.addEventListener('click', remember, { capture: true, passive: true });
}

/** Captures the control that opened a modal, even in WebKit where clicking a button does not focus it. */
export function captureOpener(dialog?: Element | null): HTMLElement | null {
  ensurePointerTracker();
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

/** Opens a dialog as soon as it is on the page. It slides in and out like a small card. */
export function useCardDialog() {
  ensurePointerTracker();
  const ref = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  if (openerRef.current === null) openerRef.current = captureOpener();

  useEffect(() => {
    const dialog = ref.current!;
    const opener = openerRef.current;
    if (!dialog.open) {
      dialog.showModal();
      soundEngine.playCardSlide(true);
    }
    const slideOut = () => soundEngine.playCardSlide(false);
    // In the capture phase, because the dialog's own close handler takes it off the page.
    dialog.addEventListener('close', slideOut, true);
    return () => {
      dialog.removeEventListener('close', slideOut, true);
      queueMicrotask(() => restoreOpener(opener));
    };
  }, []);
  return ref;
}
