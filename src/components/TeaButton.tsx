import React, { lazy, Suspense, useState } from 'react';
import { createPortal } from 'react-dom';
import { haveTea, teaWith } from '../engine/week';

// Nobody needs the conversations until they sit down. A missing one must not take the page with it.
const TeaBreak = lazy(async () => {
  try {
    return { default: (await import('./TeaBreak')).TeaBreak };
  } catch {
    return { default: () => <span role="status"> The kettle is not answering. Reload to try again.</span> };
  }
});

export const TeaButton: React.FC<{
  n: number;
  className: string;
  onHad?: () => void;
  children?: React.ReactNode;
}> = ({ n, className, onHad, children }) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => {
          haveTea(n);
          setOpen(true);
        }}
      >
        {children ?? `Tea with ${teaWith(n).name.split(' ')[0]}`}
      </button>
      {/* Out of the planner, whose rules for a list would reach into it. */}
      {open &&
        createPortal(
          <Suspense fallback={null}>
            <TeaBreak
              n={n}
              onClose={() => {
                setOpen(false);
                onHad?.();
              }}
            />
          </Suspense>,
          document.body
        )}
    </>
  );
};
