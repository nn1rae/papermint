import { useEffect, useRef } from 'react';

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
