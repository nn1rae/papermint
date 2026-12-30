import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CASE_POOL, FRIDAY } from '../../case/all';
import { MAIN_GAME } from '../../case/index';
import { ARCHIVE_KEY, COLLEAGUES } from '../../src/components/colleagueArt';
import { Portrait } from '../../src/components/Portrait';
import { portraitArt } from '../../src/components/portraitArt';
import { NOOR, SELWYN, WILBUR } from '../../src/engine/career';
import { COMPLETED_CASES_STORAGE_KEY } from '../../src/engine/caseSelector';

vi.mock('../../src/components/Engraving', () => ({ Engraving: ({ art }: { art: string }) => <pre>{art}</pre> }));

const drawn = (look = NOOR.look) => {
  const page = document.createElement('div');
  page.innerHTML = renderToStaticMarkup(<Portrait look={look} />);
  return page.textContent;
};
const finish = (count: number) => {
  const done = JSON.stringify(CASE_POOL.slice(0, count).map((c) => c.id));
  vi.stubGlobal('localStorage', { getItem: (key: string) => (key === COMPLETED_CASES_STORAGE_KEY ? done : null) });
};

describe('The three colleagues', () => {
  beforeEach(() => finish(0));

  it('look the same in the last case as in the office', () => {
    for (const { name, look } of [NOOR, SELWYN, WILBUR]) {
      expect(FRIDAY.people.find((p) => p.name === name)?.look).toEqual(look);
    }
  });

  it('are clipped with a single path in every pose, because Safari can lose a clip with more', () => {
    for (const { look } of [NOOR, SELWYN, WILBUR]) {
      const { gaze } = COLLEAGUES[look.colleague!];
      for (const pose of ['still', 'blink', 'talk', 'read'] as const) {
        const art = portraitArt(look, { pose, glance: gaze });
        expect(art).not.toMatch(/NaN|undefined/);
        for (const [, shapes] of art.matchAll(/<clipPath[^>]*>(.*?)<\/clipPath>/g)) expect(shapes.match(/<path/g)).toHaveLength(1);
      }
    }
  });

  it('Noor wears the key to the archive until it is the player’s', () => {
    expect(drawn()).toContain(ARCHIVE_KEY);
    finish(MAIN_GAME.length - 1);
    expect(drawn()).toContain(ARCHIVE_KEY);
    finish(MAIN_GAME.length);
    expect(drawn()).not.toContain(ARCHIVE_KEY);
    expect(drawn(WILBUR.look)).not.toContain(ARCHIVE_KEY);
  });
});
