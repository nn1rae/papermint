import React from 'react';
import { emitFloatingChip, emitMintBurst } from './ReactiveWorldLayer';

interface PinnableProps {
  pinId: string;
  isPinned: boolean;
  isJumpTarget?: boolean;
  onTogglePin: (pinId: string) => void;
  as?: 'div' | 'span' | 'p';
  className?: string;
  children: React.ReactNode;
}

/**
 * Uniform, spoiler-neutral wrapper for every pinnable clause, cell, row, or note.
 * Renders identical DOM structure and class names for all evidence items regardless
 * of whether they relate to a finding, a benign red herring, or routine filler.
 */
export const Pinnable: React.FC<PinnableProps> = ({
  pinId,
  isPinned,
  isJumpTarget = false,
  onTogglePin,
  as: Tag = 'div',
  className = '',
  children,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!isPinned) {
        const rect = e.currentTarget.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;
        emitMintBurst(cx, cy, 'pin');
        emitFloatingChip(cx, cy - 10, '+1 PIN', 'mint');
      }
      onTogglePin(pinId);
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    if (!isPinned) {
      emitMintBurst(e.clientX, e.clientY, 'pin');
      emitFloatingChip(e.clientX, e.clientY - 12, '+1 PIN', 'mint');
    }
    onTogglePin(pinId);
  };

  const classes = [
    'pinnable-unit',
    isPinned ? 'is-pinned' : '',
    isJumpTarget ? 'is-jump-target' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag
      role="button"
      tabIndex={0}
      aria-pressed={isPinned}
      data-pin-id={pinId}
      className={classes}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      {children}
      <span className="pin-badge-affordance" aria-hidden="true">
        {isPinned ? '✓ PINNED' : '+ PIN'}
      </span>
    </Tag>
  );
};
