import React from 'react';

interface CaseLoadingProps {
  title: string;
  failed: boolean;
  onShowCases: () => void;
}

/** Shown while a case downloads, and when it cannot. */
export const CaseLoading: React.FC<CaseLoadingProps> = ({ title, failed, onShowCases }) => (
  <main className="opening-curtain" style={{ width: '100%' }} aria-labelledby="case-loading-title">
    <h1 id="case-loading-title" className="section-title">
      {title}
    </h1>
    {failed ? (
      <>
        <p role="alert" style={{ margin: 0 }}>
          This case did not load. Check your internet connection, then try again. Your progress is
          safe.
        </p>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {/* Some browsers remember a failed download, and a new release renames the files, so only
              a fresh page is sure to work. It resumes this case. */}
          <button type="button" className="btn-mint" onClick={() => window.location.reload()}>
            TRY AGAIN
          </button>
          <button type="button" className="btn-slate" onClick={onShowCases}>
            ← ALL CASES
          </button>
        </div>
      </>
    ) : (
      <p role="status" style={{ margin: 0 }}>
        Opening the folder…
      </p>
    )}
  </main>
);
