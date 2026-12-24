// @vitest-environment jsdom
import { expect, it, vi } from 'vitest';
import { soundEngine } from '../../src/engine/audio';

it('plays in silent mode and wakes at the end of a touch on an iPhone', () => {
  const param = { setValueAtTime: vi.fn() };
  const node = {
    connect: vi.fn(), gain: param, threshold: param, knee: param, ratio: param, attack: param, release: param,
  };
  const resume = vi.fn(() => Promise.resolve());
  vi.stubGlobal('AudioContext', class {
    state = 'interrupted';
    currentTime = 0;
    resume = resume;
    createGain = () => node;
    createDynamicsCompressor = () => node;
  });
  const audioSession = { type: 'auto' };
  Object.assign(navigator, { audioSession });

  soundEngine.setEnabled(true);
  window.dispatchEvent(new Event('touchend'));

  expect(audioSession.type).toBe('playback');
  expect(resume).toHaveBeenCalledOnce();
});
