import React from 'react';

interface CaseLoadingProps {
  title: string;
  failed: boolean;
  replayVersion?: number;
  onShowCases: () => void;
}

/** Shown while a case downloads, and when it cannot. */
export const CaseLoading: React.FC<CaseLoadingProps> = ({ title, failed, replayVersion, onShowCases }) => (
  <main className="notice paper-surface" aria-labelledby="case-loading-title">
    <h1 id="case-loading-title" className="section-title">
      {title}{replayVersion && ' · Fresh version'}
    </h1>
    {failed ? (
      <>
        <p role="alert">
          {replayVersion
            ? 'This version did not load. Your save is safe. Try again or open the original separately from All cases.'
            : 'This case did not load. Check your internet connection, then try again. Your progress is safe.'}
        </p>
        <div className="notice__actions">
          {/* Some browsers remember a failed download, and a new release renames the files, so only
              a fresh page is sure to work. It resumes this case. */}
          <button type="button" className="btn-mint" onClick={() => window.location.reload()}>
            Try again
          </button>
          <button type="button" className="btn-slate" onClick={onShowCases}>
            All cases
          </button>
        </div>
      </>
    ) : (
      <p role="status">
        Opening the folder…
      </p>
    )}
  </main>
);
