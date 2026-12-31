import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { DayCard } from '../../src/components/DayCard';
import { InterviewRoom } from '../../src/components/InterviewRoom';
import { ReportFiled } from '../../src/components/ReportFiled';
import { DEMO_CASE } from '../../src/demoCase/demoCase';
import { soundEngine } from '../../src/engine/audio';
import { createInitialGameState } from '../../src/engine/storage';

vi.mock('../../src/components/Portrait', () => ({ Portrait: () => null, Sitter: () => null }));

let root: Root;
let page: HTMLElement;
beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  vi.stubGlobal('scrollTo', vi.fn());
  page = document.body.appendChild(document.createElement('div'));
  root = createRoot(page);
});
afterEach(() => {
  act(() => root.unmount());
  page.remove();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function start(selector: string, animationName: string) {
  const event = Object.assign(new Event('animationstart', { bubbles: true }), { animationName });
  act(() => { page.querySelector(selector)!.dispatchEvent(event); });
}

for (const filing of [false, true]) {
  const name = filing ? 'stamp' : 'tear';
  it.each([false, true])(`skips to one ${name} without cutting its tail (started=%s)`, (started) => {
    const cancel = vi.fn();
    const schedule = vi.spyOn(soundEngine, 'scheduleFromAnimationEvent')
      .mockReturnValue({ cancel, hasStarted: () => started });
    const play = vi.spyOn(soundEngine, filing ? 'playVerdictStamp' : 'playDayTear').mockImplementation(() => {});
    act(() => root.render(filing
      ? <ReportFiled colour="mint" verdict="approve" supplier="" label="" sealedBy="Noor Haddad" summary="" onReveal={vi.fn()} />
      : <DayCard yesterday="Mon" today="Tue" slots={2} detail="" gossip="" onDone={() => root.render(null)} />
    ));
    if (filing) start('.filing__stamp', 'filing-stamp');
    else start('.day-card', 'day-card-in');
    expect(schedule).toHaveBeenCalledOnce();
    act(() => { window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); });
    expect(cancel).toHaveBeenCalledTimes(started ? 0 : 1);
    expect(play).toHaveBeenCalledTimes(started ? 0 : 1);
  });
}

it('discards a tear still waiting for audio to wake when the card closes itself', () => {
  vi.useFakeTimers();
  const cancel = vi.fn();
  vi.spyOn(soundEngine, 'scheduleFromAnimationEvent').mockReturnValue({ cancel, hasStarted: () => false });
  const play = vi.spyOn(soundEngine, 'playDayTear').mockImplementation(() => {});
  act(() => root.render(
    <DayCard yesterday="Mon" today="Tue" slots={2} detail="" gossip="" onDone={() => root.render(null)} />
  ));
  start('.day-card', 'day-card-in');
  act(() => { vi.advanceTimersByTime(2600); });
  expect(cancel).toHaveBeenCalledOnce();
  expect(play).not.toHaveBeenCalled();
});

it.each([false, true])('gives clicks to the desk while it shows through the leaving card (less motion=%s)', (still) => {
  vi.useFakeTimers();
  document.documentElement.classList.toggle('reduce-motion', still);
  try {
    act(() => root.render(
      <DayCard yesterday="Mon" today="Tue" slots={2} detail="" gossip="" onDone={vi.fn()} />
    ));
    const card = page.querySelector<HTMLElement>('.day-card')!;
    act(() => { vi.advanceTimersByTime(2300); });
    expect(card.style.pointerEvents).toBe('');
    act(() => { vi.advanceTimersByTime(100); });
    expect(card.style.pointerEvents).toBe(still ? '' : 'none');
  } finally {
    document.documentElement.classList.remove('reduce-motion');
  }
});

it('times speech to the first word, including the delay before the room goes quiet', () => {
  const cancel = vi.fn();
  const schedule = vi.spyOn(soundEngine, 'scheduleFromAnimationEvent')
    .mockReturnValue({ cancel, hasStarted: () => false });
  const personId = DEMO_CASE.people[0].id;
  const state = { ...createInitialGameState(DEMO_CASE), unlockedPersonIds: [personId] };
  const room = () => <InterviewRoom caseDef={DEMO_CASE} state={{ ...state }} activePersonId={personId}
    onBookInterview={vi.fn()} onSelectPerson={vi.fn()} onAskQuestion={vi.fn()}
    onPresentPin={vi.fn()} onShowObject={vi.fn()} onTogglePin={vi.fn()} />;
  act(() => root.render(room()));
  state.transcripts[personId] = [{
    personId, id: 'reply', presentedPinId: 'paper', speakerPrompt: '', response: 'Yes.',
    responsePinId: 'statement', slotIndex: 0,
  }];
  act(() => root.render(room()));
  start('.room-hush', 'room-hush');
  const voice = schedule.mock.calls.find((call) => call[3] === 'InterviewRoom:voice-hush')!;
  const firstWord = page.querySelector<HTMLElement>('.interview-entry .typed-word')!;
  expect(700 + voice[1]).toBe(parseFloat(firstWord.style.animationDelay));
  act(() => root.render(null));
  expect(cancel).toHaveBeenCalledTimes(2);
});

it.each(['approve', 'approve_with_conditions', 'reject'] as const)('closes the same seal over a report that says %s', (verdict) => {
  act(() => root.render(
    <ReportFiled colour="mint" verdict={verdict} supplier="A & B Ltd" label="Case 01" sealedBy="Noor Haddad" summary="" onReveal={vi.fn()} />
  ));
  const [brief, report] = ['brief', 'report'].map((name) => page.querySelector(`.filing__sheet--${name} .ink-seal`)!);
  expect(brief.classList).toContain('ink-seal--noor');
  expect(report.getAttribute('class')).toBe(brief.getAttribute('class'));
  expect(page.querySelector('.filing__mark')!.textContent).toContain('A & B LTD');
});
