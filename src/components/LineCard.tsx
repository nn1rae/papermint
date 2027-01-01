import React, { useEffect, useRef, useState } from 'react';
import { findLine } from '../engine/places';

/**
 * A plain card under the line that the player touched last, as people keep their place in a long table.
 * It goes by their hand only, so it says nothing about the line. It slips away as soon as they read on.
 * Give it a key, because it lies there only when the player comes back to a page.
 */
export const LineCard: React.FC<{ pinId?: string; page: React.RefObject<HTMLElement | null> }> = ({ pinId, page }) => {
  const [lineId] = useState(pinId);
  const ref = useRef<HTMLSpanElement>(null);
  const [place, setPlace] = useState<React.CSSProperties>();
  const [isGone, setIsGone] = useState(false);

  useEffect(() => {
    if (!lineId) return;
    const leave = () => setIsGone(true);
    // The page finds its place first, and the scrolling that this takes must not move the card.
    let frame = requestAnimationFrame(() => {
      const line = findLine(page.current, lineId)?.getBoundingClientRect();
      const sheet = ref.current?.offsetParent;
      if (!line || !sheet) return;
      const box = sheet.getBoundingClientRect();
      if (line.top < Math.max(0, box.top) || line.bottom > Math.min(window.innerHeight, box.bottom)) return;
      setPlace({ top: line.bottom - box.top + sheet.scrollTop, width: line.right - box.left });
      frame = requestAnimationFrame(() => {
        document.addEventListener('scroll', leave, { capture: true, passive: true });
        document.addEventListener('click', leave, true);
      });
    });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('scroll', leave, true);
      document.removeEventListener('click', leave, true);
    };
  }, [lineId, page]);

  if (!lineId) return null;
  return (
    <span
      ref={ref}
      className={`line-card${place ? ' line-card--laid' : ''}${isGone ? ' line-card--gone' : ''}`}
      style={place}
      aria-hidden="true"
    />
  );
};
