import React from 'react';
import { pressFor } from '../engine/inkPad';
import { InsidePinnableContext } from './Glossary';
import { emitFloatingChip, emitMintBurst } from './ReactiveWorldLayer';

/**
 * What makes any line, row, cell or shape pinnable. Every item gets the same markup, whether it
 * matters to a finding or not.
 */
export const pinProps = (
  pinId: string,
  isPinned: boolean,
  onTogglePin: (pinId: string) => void
) => {
  const toggle = (x: number, y: number) => {
    if (!isPinned) {
      emitMintBurst(x, y, 'pin');
      emitFloatingChip(x, y - 12, 'Pinned', 'mint');
    }
    onTogglePin(pinId);
  };
  return {
    role: 'button',
    tabIndex: 0,
    'aria-pressed': isPinned,
    'data-pin-id': pinId,
    onClick: (e: React.MouseEvent<Element>) => toggle(e.clientX, e.clientY),
    onKeyDown: (e: React.KeyboardEvent<Element>) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      if (e.repeat) return;
      const box = e.currentTarget.getBoundingClientRect();
      toggle(box.left + box.width / 2, box.top + box.height / 2);
    },
  };
};

interface PinnableProps {
  pinId: string;
  isPinned: boolean;
  isJumpTarget?: boolean;
  onTogglePin: (pinId: string) => void;
  className?: string;
  children: React.ReactNode;
}

export const Pinnable: React.FC<PinnableProps> = ({
  pinId,
  isPinned,
  isJumpTarget = false,
  onTogglePin,
  className = '',
  children,
}) => (
  <div
    {...pinProps(pinId, isPinned, onTogglePin)}
    className={[
      'pinnable-unit',
      isPinned ? 'is-pinned' : '',
      isJumpTarget ? 'is-jump-target' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ')}
  >
    <InsidePinnableContext value={true}>{children}</InsidePinnableContext>
    {/* A paper flag at the edge of the page. Where there is a margin, it is a stamp. */}
    <span className={`pin-badge-affordance${isPinned ? ` ${pressFor(pinId)}` : ''}`} aria-hidden="true" />
  </div>
);
