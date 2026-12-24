import React, { useEffect, useRef, useState } from 'react';

interface Copied {
  text: string;
  result: 'copied' | 'blocked';
}

export function useCopyText() {
  const [copied, setCopied] = useState<Copied | null>(null);
  const copy = async (text: string) => {
    try {
      // The clipboard is missing altogether on a page without HTTPS, which also lands in the catch.
      await navigator.clipboard.writeText(text);
      setCopied({ text, result: 'copied' });
    } catch {
      setCopied({ text, result: 'blocked' });
    }
  };
  return { copied, copy };
}

interface CopyNoteProps {
  copied: Copied | null;
  copiedNote: string;
  /** Names the box to copy from by hand. */
  label: string;
  rows: number;
}

/** Says whether the copy worked. When the browser blocks it, the text is shown, already selected. */
export const CopyNote: React.FC<CopyNoteProps> = ({
  copied,
  copiedNote,
  label,
  rows,
}) => {
  const noteRef = useRef<HTMLDivElement>(null);
  // The note opens below its button, which can be at the bottom of the screen.
  useEffect(() => {
    if (copied) noteRef.current?.scrollIntoView({ block: 'nearest' });
  }, [copied]);

  return (
    <>
      <div ref={noteRef} role="status">
        {copied && (
          <p className="saved-note">
            {copied.result === 'copied'
              ? copiedNote
              : 'Your browser blocked the copy. Select the text below and copy it yourself.'}
          </p>
        )}
      </div>
      {copied?.result === 'blocked' && (
        <textarea
          // Another text is a new box, so that it is selected too.
          key={copied.text}
          className="dd-textarea"
          aria-label={label}
          readOnly
          autoFocus
          rows={rows}
          value={copied.text}
          onFocus={(e) => {
            e.currentTarget.select();
            e.currentTarget.scrollIntoView({ block: 'nearest' });
          }}
        />
      )}
    </>
  );
};
