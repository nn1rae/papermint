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

/** Flies an element to its place from where it, or the thing it came from, was before. */
export function flyFrom(el: HTMLElement, from: DOMRect, ms = 380) {
  if (prefersReducedMotion()) return;
  const to = el.getBoundingClientRect();
  el.animate?.(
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
