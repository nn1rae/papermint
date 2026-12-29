import { useEffect, useRef } from 'react';

/**
 * Moves focus to a visible heading or control inside `<main>` without jumping the scroll position.
 * Used when an overlay or floating notice disappears while the player is scrolled down.
 */
export function focusVisibleInMain(): void {
  const active = document.activeElement;
  if (active && active !== document.body && active !== document.documentElement) return;
  const main = document.querySelector<HTMLElement>('main');
  if (!main) return;
  const headerBottom = document.querySelector('.app-header')?.getBoundingClientRect().bottom ?? 0;
  const viewBottom = window.innerHeight;
  const candidates = main.querySelectorAll<HTMLElement>(
    'h1, h2, h3, button:not(:disabled), a[href], summary, input:not(:disabled), select:not(:disabled)'
  );
  for (const el of candidates) {
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) continue;
    if (rect.top >= headerBottom && rect.bottom <= viewBottom) {
      if (!el.matches('button, a[href], summary, input, select')) el.tabIndex = -1;
      el.focus({ preventScroll: true });
      if (document.activeElement === el) return;
    }
  }
  main.tabIndex = -1;
  main.focus({ preventScroll: true });
}

/**
 * Moves focus to the heading of a new screen when the control that opened it is gone. Without this,
 * a screen reader says nothing and Tab starts again from the top of the page.
 */
export function useScreenFocus(screen: string) {
  const shown = useRef(screen);
  useEffect(() => {
    if (shown.current === screen) return;
    shown.current = screen;
    if (document.activeElement && document.activeElement !== document.body) return;
    // The first heading may only show in print, or not until an animation ends. Then the next one gets it.
    const main = document.querySelector<HTMLElement>('main');
    for (const target of [...(main?.querySelectorAll<HTMLElement>('h1, h2') ?? []), main]) {
      if (!target) return;
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      if (document.activeElement === target) return;
    }
  }, [screen]);
}
