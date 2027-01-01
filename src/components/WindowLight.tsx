import React, { useEffect, useRef } from 'react';
import { soundEngine } from '../engine/audio';
import { onOutsideEvent, type OutsideEvent } from '../engine/audio/outsideCues';
import { prefersLowGraphics, prefersReducedMotion } from '../engine/motion';
import { MARKS } from '../engine/weather';

/** Everything here is soft, so it is drawn at half size. */
const ROUGH = 2;
const FRAME_MS = 60;

function dice(seed: number): () => number {
  let s = seed;
  return () => (s = (s * 48271) % 2147483647) / 2147483647;
}

interface Run {
  x: number;
  /** Where its head is */
  y: number;
  length: number;
  speed: number;
  width: number;
  phase: number;
  bend: number;
}

/** Water that runs down the glass: it hangs, then slides. The same window each time. */
function wetGlass(width: number, height: number) {
  const r = dice(7);
  const runs = Array.from(
    { length: Math.round(width / 34) },
    (): Run => ({
      x: r() * width,
      y: r() * height * 1.3,
      length: 150 + r() * 330,
      speed: 14 + r() * 34,
      width: 1.4 + r() * 2.2,
      phase: r() * 9,
      bend: 0.004 + r() * 0.008,
    })
  );
  const beads = Array.from({ length: runs.length * 9 }, () => [r() * width, r() * height, 0.8 + r() * 2.1]);
  return { runs, beads };
}

const sway = (run: Run, y: number) =>
  run.x + Math.sin(y * run.bend * 2 + run.phase) * 7 + Math.sin(y * run.bend * 7 + run.phase * 3) * 2.4;

function drawRuns(pen: CanvasRenderingContext2D, runs: readonly Run[], colour: string, thick: number) {
  const parts = 16;
  pen.strokeStyle = colour;
  pen.fillStyle = colour;
  for (const run of runs) {
    const top = run.y - run.length;
    for (let i = 0; i < parts; i++) {
      const strength = ((i + 1) / parts) ** 1.3;
      const [a, b] = [top + (run.length * i) / parts, top + (run.length * (i + 1)) / parts];
      pen.globalAlpha = strength;
      pen.lineWidth = run.width * thick * (0.55 + 0.45 * strength);
      pen.beginPath();
      pen.moveTo(sway(run, a), a);
      pen.lineTo(sway(run, b), b);
      pen.stroke();
    }
    pen.globalAlpha = 1;
    pen.beginPath();
    pen.ellipse(sway(run, run.y), run.y, run.width * thick * 0.65, run.width * thick * 0.95, 0, 0, 7);
    pen.fill();
  }
}

/**
 * A lamp in the street, through a wet window. The light on the desk lies behind the papers, and only the
 * shade falls on them. The small drops stay off the papers, where they would look like stains.
 */
export const RainLight: React.FC<{ paused: boolean }> = ({ paused }) => {
  const deskRef = useRef<HTMLCanvasElement>(null);
  const papersRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const [desk, papers] = [deskRef.current, papersRef.current];
    const [deskPen, papersPen] = [desk?.getContext('2d'), papers?.getContext('2d')];
    if (!desk || !papers || !deskPen || !papersPen) return;
    let [width, height] = [0, 0];
    let glass = wetGlass(0, 0);

    const draw = () => {
      for (const pen of [deskPen, papersPen]) {
        pen.setTransform(1, 0, 0, 1, 0, 0);
        pen.clearRect(0, 0, desk.width, desk.height);
        pen.setTransform(1 / ROUGH, 0, 0, 1 / ROUGH, 0, 0);
      }
      drawRuns(papersPen, glass.runs, '#0c0e28', 2.6);
      drawRuns(deskPen, glass.runs, '#0c0e28', 2.6);
      // A drop is a lens: dark at its edges, and bright in the middle.
      drawRuns(deskPen, glass.runs, '#c39c60', 0.8);
      deskPen.fillStyle = '#0c0e28';
      deskPen.beginPath();
      for (const [x, y, size] of glass.beads) {
        deskPen.moveTo(x + size, y);
        deskPen.arc(x, y, size, 0, 7);
      }
      deskPen.fill();
    };
    const fit = () => {
      if (desk.offsetWidth === width && desk.offsetHeight === height) return;
      [width, height] = [desk.offsetWidth, desk.offsetHeight];
      for (const canvas of [desk, papers]) {
        canvas.width = Math.ceil(width / ROUGH);
        canvas.height = Math.ceil(height / ROUGH);
      }
      glass = wetGlass(width, height);
      draw();
    };
    fit();
    window.addEventListener('resize', fit);

    let frame = 0;
    let last = 0;
    let gustUntil = 0;
    let gustDuration = 2200;
    const stopOutside = onOutsideEvent((evt) => {
      if (evt.kind !== 'gust') return;
      gustDuration = Math.max(800, evt.durationMs);
      gustUntil = performance.now() + gustDuration;
    });
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < FRAME_MS) return;
      const seconds = Math.min(0.1, (now - last) / 1000);
      last = now;
      // The player can change these in the settings while the desk is open.
      if (prefersReducedMotion() || prefersLowGraphics() || document.documentElement.dataset.light !== 'evening') return;
      const gustMul =
        gustUntil > now ? 1 + 1.5 * Math.sin(((gustUntil - now) / gustDuration) * Math.PI) : 1;
      for (const run of glass.runs) {
        run.y += run.speed * gustMul * Math.max(0, Math.sin(now * 0.00045 + run.phase * 5) + 0.45) * seconds;
        if (run.y - run.length > height) run.y = -20;
      }
      draw();
    };
    if (!paused) frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      stopOutside();
      window.removeEventListener('resize', fit);
    };
  }, [paused]);

  return (
    <>
      <div className="window-light window-light--rain" aria-hidden="true">
        <div className="window-light__glass">
          <canvas ref={deskRef} />
        </div>
      </div>
      <div className="window-shade window-shade--rain" aria-hidden="true">
        <div className="window-shade__glass">
          <canvas ref={papersRef} />
        </div>
      </div>
    </>
  );
};

/** One line of a finger, a little unsteady. */
function finger(r: () => number, points: readonly (readonly [number, number])[], shake: number): string {
  return points
    .map(([x, y], i) => `${i ? 'L' : 'M'}${(x + (r() - 0.5) * shake).toFixed(1)} ${(y + (r() - 0.5) * shake).toFixed(1)}`)
    .join('');
}

const straight = (x1: number, y1: number, x2: number, y2: number) =>
  Array.from({ length: 7 }, (_, i) => [x1 + ((x2 - x1) * i) / 6, y1 + ((y2 - y1) * i) / 6] as const);

/** Two people have drawn this. The crosses are neat, and the rounds were done with a wet thumb and run. */
function drawing(marks: number): string {
  const r = dice(21);
  const lines = [
    finger(r, straight(34, 1, 35, 98), 1.8),
    finger(r, straight(67, -3, 65, 95), 1.8),
    finger(r, straight(-2, 34, 100, 32), 1.8),
    finger(r, straight(1, 67, 103, 69), 1.8),
  ];
  MARKS.slice(0, marks).forEach((square, i) => {
    const x = ((square % 3) + 0.5) * 33.3 + (r() - 0.5) * 4;
    const y = (Math.floor(square / 3) + 0.5) * 33.3 + (r() - 0.5) * 4;
    if (i % 2 === 0) {
      lines.push(finger(r, straight(x - 9, y - 9, x + 9, y + 9), 0.8), finger(r, straight(x + 9, y - 8.5, x - 9, y + 9), 0.8));
      return;
    }
    const from = r() * 6;
    const round = Array.from({ length: 15 }, (_, k) => {
      const size = 9.6 * (1 + k * 0.012);
      return [x + Math.cos(from + k * 0.47) * size, y + Math.sin(from + k * 0.47) * size] as const;
    });
    lines.push(finger(r, round, 1), finger(r, straight(x + 4, y + 9, x + 4.5, y + 16 + r() * 6), 0.6));
  });
  return lines.join('');
}

/** Mist on the glass and a low sun. It lies beside the heading, so that no paper ever covers the drawing. */
export const MistLight: React.FC<{ marks: number }> = ({ marks }) => (
  <>
    <div className="window-light window-light--mist" aria-hidden="true">
      <div className="window-light__glass" />
      <svg className="window-drawing" viewBox="-6 -6 114 114">
        <path d={drawing(marks)} />
      </svg>
    </div>
    <div className="window-shade window-shade--mist" aria-hidden="true">
      <div className="window-shade__glass" />
    </div>
  </>
);

/**
 * Passing light and shadow from outside the window, strictly behind the papers on the desk.
 * Syncs with room audio when ambience is on, and keeps a sparse silent pulse when muted.
 */
export const OutsideLight: React.FC<{ paused: boolean }> = ({ paused }) => {
  const headlightRef = useRef<HTMLDivElement>(null);
  const birdRef = useRef<SVGSVGElement>(null);
  const cloudRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const active = new Set<Animation>();
    const track = (anim: Animation | undefined) => {
      if (!anim) return;
      active.add(anim);
      anim.onfinish = () => active.delete(anim);
      anim.oncancel = () => active.delete(anim);
    };
    const cancelAll = () => {
      for (const a of active) a.cancel();
      active.clear();
    };

    const runPass = (evt: OutsideEvent) => {
      if (paused || document.hidden || prefersReducedMotion() || prefersLowGraphics()) return;
      const roomLight = document.documentElement.dataset.light || 'morning';

      if (evt.kind === 'car' && roomLight === 'evening') {
        const beam = headlightRef.current;
        if (!beam || typeof beam.animate !== 'function') return;
        const from = evt.dir > 0 ? '-52%' : '116%';
        const to = evt.dir > 0 ? '116%' : '-52%';
        track(
          beam.animate(
            [
              { left: from, opacity: 0 },
              { opacity: 0.92, offset: 0.44 },
              { left: to, opacity: 0 },
            ],
            { duration: Math.max(2200, Math.min(4400, evt.durationMs)), easing: 'cubic-bezier(0.35, 0.05, 0.65, 0.95)' }
          )
        );
        return;
      }

      if (evt.kind === 'pigeon' && roomLight !== 'evening') {
        const bird = birdRef.current;
        if (!bird || typeof bird.animate !== 'function') return;
        const from = evt.dir > 0 ? '-28%' : '112%';
        const to = evt.dir > 0 ? '112%' : '-28%';
        const flip = evt.dir < 0 ? -1 : 1;
        track(
          bird.animate(
            [
              { left: from, top: '47%', opacity: 0, transform: `scaleX(${flip}) scale(0.88) rotate(-5deg)` },
              { opacity: 0.72, offset: 0.3 },
              { left: to, top: '33%', opacity: 0, transform: `scaleX(${flip}) scale(1.1) rotate(4deg)` },
            ],
            { duration: Math.max(700, Math.min(1400, evt.durationMs)), easing: 'ease-out' }
          )
        );
        return;
      }

      if (evt.kind === 'cloud' && roomLight !== 'evening') {
        const cloud = cloudRef.current;
        if (!cloud || typeof cloud.animate !== 'function') return;
        track(
          cloud.animate(
            [{ opacity: 0 }, { opacity: 0.85, offset: 0.42 }, { opacity: 0 }],
            { duration: Math.max(4500, Math.min(8500, evt.durationMs)), easing: 'ease-in-out' }
          )
        );
      }
    };

    if (paused) {
      cancelAll();
      return;
    }

    const stopListening = onOutsideEvent(runPass);

    // When room ambience is muted/off, keep a very sparse silent visual pulse so the window still lives.
    let silentTimer = 0;
    const scheduleSilent = () => {
      silentTimer = window.setTimeout(() => {
        if (!soundEngine.isRoomRunning() && !document.hidden) {
          const roomLight = document.documentElement.dataset.light;
          const dir: -1 | 1 = Math.random() < 0.5 ? -1 : 1;
          if (roomLight === 'evening') {
            runPass({ kind: 'car', dir, durationMs: 3400, light: 'evening', audible: false });
          } else {
            const kind = Math.random() < 0.35 ? 'pigeon' : 'cloud';
            runPass({
              kind,
              dir,
              durationMs: kind === 'pigeon' ? 950 : 6500,
              light: roomLight === 'noon' ? 'noon' : 'morning',
              audible: false,
            });
          }
        }
        scheduleSilent();
      }, 130_000 + Math.random() * 90_000);
    };
    scheduleSilent();

    return () => {
      window.clearTimeout(silentTimer);
      stopListening();
      cancelAll();
    };
  }, [paused]);

  return (
    <div className="window-pass" aria-hidden="true">
      <div className="window-pass__glass">
        <div ref={headlightRef} className="window-pass__headlight" />
        <svg ref={birdRef} className="window-pass__bird" viewBox="0 0 150 84">
          <path d="M12 48 Q46 18 75 40 Q104 18 138 48 Q106 38 75 56 Q44 38 12 48 Z" />
        </svg>
        <div ref={cloudRef} className="window-pass__cloud" />
      </div>
    </div>
  );
};
