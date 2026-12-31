import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { ColleagueQuote } from '../../src/components/ColleagueQuote';
import { TEA_PICTURES } from '../../src/components/teaArt';
import { NOOR, PRAISE, SELWYN, WILBUR, type Colleague } from '../../src/engine/career';
import { INVITATIONS } from '../../src/story/invitations';

vi.mock('../../src/components/Engraving', () => ({ Engraving: () => null }));

const paper = (from: Colleague, text: string) => {
  const page = document.createElement('div');
  page.innerHTML = renderToStaticMarkup(<ColleagueQuote note={{ from, text }} />);
  return page;
};
const ticked = (page: Element) => page.querySelector('.is-ticked')?.textContent;

describe('The papers of the colleagues', () => {
  it('only Noor writes on the telephone pad, and nothing printed there is read aloud', () => {
    for (const from of [WILBUR, SELWYN]) expect(paper(from, 'Stet.').querySelector('[class^="phone-pad"]')).toBeNull();
    const page = paper(NOOR, 'Filed.');
    for (const print of page.querySelectorAll('[class^="phone-pad"]')) expect(print.getAttribute('aria-hidden')).toBe('true');
    expect(page.querySelector('blockquote')?.textContent).toBe('Filed.');
  });

  it('she crosses out “Telephone” when nobody has rung', () => {
    const lines = Object.values(PRAISE).flatMap(({ story, after }) => [...story, ...after]).filter(({ from }) => from === NOOR);
    const calls = lines.filter(({ text }) => ticked(paper(NOOR, text)) === 'Telephoned').map(({ text }) => text.slice(0, 15));
    expect(calls).toEqual(['The client rang', 'The client rang', 'The client rang', 'They rang. Good']);
    const quiet = paper(NOOR, 'Nobody has rung about your report.');
    expect(quiet.querySelector('s')?.textContent).toBe('Telephone');
    expect(ticked(quiet)).toBe('No need to reply');
  });

  it('every invitation to tea has a picture, in light lines and in ink', () => {
    expect(TEA_PICTURES).toHaveLength(INVITATIONS.length);
    for (const { art } of TEA_PICTURES) {
      for (const lit of [true, false]) expect(art(lit)).not.toMatch(/NaN|undefined|false|\[object/);
    }
  });
});
