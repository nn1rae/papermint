import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AboutDialog } from '../../src/components/AboutDialog';
import { DebriefScreen } from '../../src/components/DebriefScreen';
import { DEMO_CASE } from '../../src/demoCase/demoCase';
import { FEEDBACK_URL, feedbackUrl } from '../../src/engine/shareText';
import { createInitialGameState } from '../../src/engine/storage';

beforeEach(() => vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true));
afterEach(() => vi.unstubAllGlobals());

describe('Feedback link', () => {
  it('builds a plain or tagged feedback URL', () => {
    expect(feedbackUrl()).toBe(FEEDBACK_URL);
    expect(feedbackUrl('about')).toBe(`${FEEDBACK_URL}?from=about`);
    expect(feedbackUrl('a case/1')).toBe(`${FEEDBACK_URL}?from=a%20case%2F1`);
  });

  it('shows a note link in About me beside LinkedIn and GitHub', () => {
    const container = document.createElement('div');
    container.innerHTML = renderToStaticMarkup(<AboutDialog onClose={() => {}} />);
    const link = container.querySelector<HTMLAnchorElement>(`a[href="${feedbackUrl('about')}"]`);
    expect(link).not.toBeNull();
    expect(link!.textContent).toBe('Leave a note');
    expect(link!.getAttribute('target')).toBe('_blank');
    expect(link!.getAttribute('rel')).toBe('noreferrer');
  });

  it('shows a quiet note link tagged with the case id at the bottom of the debrief', () => {
    const container = document.createElement('div');
    const root = createRoot(container);
    act(() =>
      root.render(
        <DebriefScreen
          cases={[DEMO_CASE]}
          caseDef={DEMO_CASE}
          state={{
            ...createInitialGameState(DEMO_CASE),
            submission: { verdict: 'reject', conditions: '', rationale: '', submittedAtSlot: 0, scoringVersion: 7 },
          }}
          onExportMarkdown={() => {}}
          onShowTerms={() => {}}
          onRestartCase={() => {}}
          onShowCases={() => {}}
          onOpenArchive={() => {}}
          onChooseCase={() => {}}
          onOpenIntake={() => {}}
        />
      )
    );
    const note = container.querySelector('.debrief__note');
    expect(note).not.toBeNull();
    const link = note!.querySelector<HTMLAnchorElement>('a');
    expect(link).not.toBeNull();
    expect(link!.getAttribute('href')).toBe(feedbackUrl(DEMO_CASE.id));
    expect(link!.getAttribute('target')).toBe('_blank');
    expect(link!.getAttribute('rel')).toBe('noreferrer');
    expect(container.querySelector('main')!.lastElementChild!.id).toBe('next-case');
    act(() => root.unmount());
  });
});
