import { useEffect, useRef } from 'react';
import { soundEngine } from '../engine/audio';

/** Opens a dialog as soon as it is on the page. It slides in and out like a small card. */
export function useCardDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    if (!dialog.open) {
      dialog.showModal();
      soundEngine.playCardSlide(true);
    }
    const slideOut = () => soundEngine.playCardSlide(false);
    // In the capture phase, because the dialog's own close handler takes it off the page.
    dialog.addEventListener('close', slideOut, true);
    return () => dialog.removeEventListener('close', slideOut, true);
  }, []);
  return ref;
}
