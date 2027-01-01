import React, { useEffect, useState } from 'react';
import { loadCase } from '../activeCase';
import type { OldPage as Page } from '../engine/oldPage';
import type { CaseDefinition } from '../engine/types';

const CLIPPED = ['Same word. I had yours in the drawer.', 'Same word. They have a drawer of their own now.', 'Same word.'];
const RETURNED = ['You can have this.', 'And this one.'];

/** What he pencils beside it. The joke wears out, so he says less each time. */
export const pencilled = ({ returned, before }: Page) => {
  const lines = returned ? RETURNED : CLIPPED;
  return lines[Math.min(before, lines.length - 1)];
};

/** What the page says, once the papers of its case are here. Nothing if they never come. */
export function useOldPage(caseId: string | undefined, page: Page | undefined) {
  const [papers, setPapers] = useState<CaseDefinition>();
  useEffect(() => {
    if (!caseId) return;
    let isGone = false;
    loadCase(caseId).then((c) => !isGone && setPapers(c), () => {});
    return () => {
      isGone = true;
    };
  }, [caseId]);
  const words = papers?.id === caseId && papers?.statementParts.evidence.find((e) => e.id === page?.finding.evidencePartId)?.text;
  return page && papers && words ? { ...page, title: papers.title, words } : undefined;
}

/** A word with a pencil ring round it. Nobody draws the same ring twice. */
export const Ringed: React.FC<{ isOld?: boolean; children: React.ReactNode }> = ({ isOld, children }) => (
  <span className="ringed">
    {children}
    <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
      <path
        d={
          isOld
            ? 'M12 24C6 8 40 2 66 4s34 14 26 24-44 12-66 7S4 20 22 8'
            : 'M16 30C2 18 24 4 56 3s42 12 36 22-40 15-64 10S6 14 30 6'
        }
      />
    </svg>
  </span>
);

export const PaperClip = () => (
  <svg className="paper-clip" viewBox="0 0 20 56" aria-hidden="true">
    <path d="M5 16V44a5 5 0 0 0 10 0V10a4 4 0 0 0-8 0v30a2 2 0 0 0 4.5 0V16" />
  </svg>
);

export const Initialled: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="in-pencil">
    {children} <small>S.M.</small>
  </p>
);

export const OldPage: React.FC<{ page: NonNullable<ReturnType<typeof useOldPage>> }> = ({ page }) => (
  <>
    <p className="old-page__from">From your report on {page.title}</p>
    <p className="old-page__words">{page.words}</p>
    <p>
      You said: <Ringed isOld>{page.word}</Ringed>
    </p>
  </>
);
