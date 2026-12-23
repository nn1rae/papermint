import React, { useRef } from 'react';
import { soundEngine } from '../engine/audio';
import { PixelMintLeaf } from './PixelMintIcons';

interface InteractiveEvidenceCardProps {
  children: React.ReactNode;
  variant?: 'folder' | 'request';
}

/**
 * Tactile 2D/3D pointer-tracked parallax wrapper for Evidence Desk folders
 * and Data Room request cards. Fans stacked cotton-paper pages, a soft mint
 * aura, and a peeking pixel mint leaf out behind the card on hover/focus.
 * Applied uniformly to every card so motion never hints at evidence importance.
 */
export const InteractiveEvidenceCard: React.FC<InteractiveEvidenceCardProps> = ({
  children,
  variant = 'folder',
}) => {
  const stageRef = useRef<HTMLDivElement>(null);

  const handlePointerEnter = () => {
    soundEngine.playHoverPaper();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1; // -1..1
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1; // -1..1

    const clampedX = Math.max(-1, Math.min(1, nx));
    const clampedY = Math.max(-1, Math.min(1, ny));

    el.style.setProperty('--rx', `${(-clampedY * 7.5).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(clampedX * 8.5).toFixed(2)}deg`);
    el.style.setProperty('--px', `${(clampedX * 10).toFixed(2)}px`);
    el.style.setProperty('--py', `${(clampedY * 8).toFixed(2)}px`);
    el.style.setProperty('--glow-x', `${((clampedX + 1) * 50).toFixed(1)}%`);
    el.style.setProperty('--glow-y', `${((clampedY + 1) * 50).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--px', '0px');
    el.style.setProperty('--py', '0px');
    el.style.setProperty('--glow-x', '50%');
    el.style.setProperty('--glow-y', '30%');
  };

  return (
    <div
      ref={stageRef}
      className={`tilt-stage tilt-stage--${variant}`}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Layer 0: Soft mint underglow */}
      <div className="tilt-backdrop-glow" aria-hidden="true" />

      {/* Layer 1 & 2: Fanned cotton-paper sheets peeking behind */}
      <div className="tilt-paper-sheet tilt-paper-sheet--back" aria-hidden="true" />
      <div className="tilt-paper-sheet tilt-paper-sheet--mid" aria-hidden="true">
        <span className="tilt-paper-sheet__tab" />
        <span className="tilt-paper-sheet__rule" />
        <span className="tilt-paper-sheet__rule tilt-paper-sheet__rule--short" />
      </div>

      {/* Layer 3: Cozy pixel mint leaf peeking out from top-right */}
      <div className="tilt-leaf-peek" aria-hidden="true">
        <PixelMintLeaf size={22} />
      </div>

      {/* Layer 4: Foreground interactive 3D card */}
      <div className="tilt-card-shell">{children}</div>
    </div>
  );
};
