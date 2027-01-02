export function prefersReducedMotion(): boolean {
  return (
    document.documentElement.classList.contains('reduce-motion') ||
    (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false)
  );
}

/** True when the player asks for less to draw, because the device is slow. */
export function prefersLowGraphics(): boolean {
  return document.documentElement.classList.contains('low-graphics');
}

/**
 * Waits until the page keeps up again. An animation that starts while a new page still prints its pictures
 * is over before anybody sees it.
 */
export function whenCalm(onCalm: () => void): () => void {
  let last = 0;
  let calm = 0;
  // A slow device never gets calm, and has waited long enough by then.
  let left = 30;
  const look = (now: number) => {
    calm = last && now - last < 40 ? calm + 1 : 0;
    last = now;
    if (calm >= 6 || --left <= 0) onCalm();
    else frame = requestAnimationFrame(look);
  };
  let frame = requestAnimationFrame(look);
  return () => cancelAnimationFrame(frame);
}

export const FLY_MS = 380;
/** Touchdown fraction of flyFrom's offset:0.8 keyframe under cubic-bezier(0.4, 0, 0.2, 1). */
export const FLY_CONTACT_RATIO = 0.5203;
export const flyContactMs = (ms = FLY_MS): number => Math.round(ms * FLY_CONTACT_RATIO);

/** Contact times (ms after animationstart) shared with theme.css keyframes. */
export const SCORE_STAMP_CONTACT_MS = 169; // score-stamp 260ms, contact at 65%
export const EMAIL_DROP_CONTACT_MS = 210; // email-drop 420ms, lands at ~50%
export const ENVELOPE_TEAR_CONTACT_MS = 168; // envelope-tear 480ms, tears at 35%
export const INTAKE_STAMP_CONTACT_MS = 96; // intake-tool 400ms, contact at 24%
export const INTAKE_PUNCH_CONTACT_MS = 68; // intake-punch 200ms, crosses scale 1.0 at 67.5ms

/** Flies an element to its place from where it, or the thing it came from, was before. */
export function flyFrom(el: HTMLElement, from: DOMRect, ms = FLY_MS): Animation | undefined {
  if (prefersReducedMotion()) return undefined;
  const to = el.getBoundingClientRect();
  return el.animate?.(
    [
      {
        transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) rotate(-2deg)`,
        zIndex: 60,
      },
      { transform: 'translateY(4px) scale(1.01, 0.98)', zIndex: 60, offset: 0.8 },
      { transform: 'none', zIndex: 60 },
    ],
    { duration: ms, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }
  );
}
