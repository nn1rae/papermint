import React, { useRef, useState } from 'react';
import { soundEngine } from '../engine/audio';

/** Opens once it holds something. It then stays open, so clearing a field does not hide it. */
export const Fold: React.FC<{ summary: string; filled: boolean; children: React.ReactNode }> = ({
  summary,
  filled,
  children,
}) => {
  const [wasFilled, setWasFilled] = useState(filled);
  if (filled && !wasFilled) setWasFilled(true);
  const wasOpen = useRef(wasFilled);
  return (
    <details
      className="fold"
      open={wasFilled}
      onToggle={(e) => {
        const next = e.currentTarget.open;
        if (next !== wasOpen.current) {
          wasOpen.current = next;
          soundEngine.playCardSlide(next);
        }
      }}
    >
      <summary>{summary}</summary>
      {children}
    </details>
  );
};
