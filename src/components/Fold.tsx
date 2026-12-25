import React, { useState } from 'react';

/** Opens once it holds something. It then stays open, so clearing a field does not hide it. */
export const Fold: React.FC<{ summary: string; filled: boolean; children: React.ReactNode }> = ({
  summary,
  filled,
  children,
}) => {
  const [wasFilled, setWasFilled] = useState(filled);
  if (filled && !wasFilled) setWasFilled(true);
  return (
    <details className="fold" open={wasFilled}>
      <summary>{summary}</summary>
      {children}
    </details>
  );
};
