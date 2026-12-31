import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { soundEngine, type ScheduledCue } from '../engine/audio';
import { rosette } from './artKit';
import { GoldName } from './Masthead';
import { MintLogo } from './MintIcons';

/** The lines on the printing plate */
const printingPlate = () => ({
  __html: [
    `<g opacity=".6">${rosette(480, 18, 14, 0.2, 'fill="none" stroke="#4d74a8" stroke-width=".8"', 460)}</g>`,
    `<g opacity=".38">${rosette(350, 16, 10, 0.3, 'fill="none" stroke="#e3cb96" stroke-width=".8"', 460)}</g>`,
  ].join(''),
});

/** Scraps of gold leaf in the air. A higher depth is closer: larger, and it moves further. */
const LOOSE_FOIL = [
  { left: 8, top: 18, depth: 0.9, turn: -30 },
  { left: 24, top: 74, depth: 0.45, turn: 50 },
  { left: 37, top: 12, depth: 0.25, turn: 110 },
  { left: 58, top: 84, depth: 1, turn: 15 },
  { left: 70, top: 20, depth: 0.55, turn: -70 },
  { left: 83, top: 62, depth: 0.3, turn: 35 },
  { left: 93, top: 30, depth: 0.8, turn: 140 },
];

const FLIGHT_MS = 2300;
/** On an upright screen the climb and the way home are long, which left the word too little time. */
const UPRIGHT_FLIGHT_MS = 3000;
const FRAMES = 138;

/** Where the sprig is on its way. A higher pace crosses that stretch faster. */
interface Pose {
  x: number;
  y: number;
  pace: number;
  scale: number;
  spin: number;
  /** Distance flown so far. */
  flown: number;
}

type Knot = [x: number, y: number, pace: number, scale: number, spin: number];

/**
 * The route, from the middle of the word's left edge. It comes up in a curl, shoots through the
 * word, hooks round slowly past the last letter, sweeps back and glides home.
 */
function planRoute(word: number, size: number, home: { x: number; y: number; scale: number }): Knot[] {
  const curl = Math.min(0.2 * window.innerHeight, 0.3 * word);
  const hook = Math.min(0.6 * size, (window.innerWidth - word) / 2 - 0.3 * size);
  return [
    [-1.6 * curl, window.innerHeight / 2 + size, 1.5, 0.6, 300],
    [0.5 * curl, 1.1 * curl, 1.5, 0.8, 300],
    [1.4 * curl, -0.3 * curl, 1.4, 0.95, 270],
    [1.1 * curl, -1.6 * curl, 1.3, 1, 210],
    [0.1 * curl, -2.1 * curl, 1.2, 1, 140],
    [-0.9 * curl, -1.4 * curl, 1.2, 1, 70],
    [-0.8 * curl, -0.2 * curl, 1.25, 1, 20],
    [0.25 * word, 0.08 * size, 1.3, 1, 0],
    [0.65 * word, 0.04 * size, 1.1, 1, 0],
    [word + 0.5 * hook, 0.06 * size, 0.6, 1, 0],
    [word + 1.15 * hook, -0.12 * size, 0.2, 1.04, 0],
    [word + 0.95 * hook, -0.42 * size, 0.2, 1.04, 0],
    [word + 0.4 * hook, -0.2 * size, 0.6, 1, 0],
    [0.7 * word, 0.08 * size, 1.3, 1, 0],
    [0.3 * word, 0.1 * size, 1.4, 0.95, 0],
    [0.15 * home.x, 0, 1.1, 0.8, 0],
    [0.8 * home.x - 0.15 * size, 0.3 * home.y, 0.7, 0.62, 0],
    [home.x - 0.12 * size, 0.75 * home.y, 0.35, home.scale * 1.15, 0],
    [home.x, home.y, 0.05, home.scale, 0],
  ];
}

/** Flies a smooth curve (a cubic B-spline) along the route and samples it at even times. */
function fly(route: Knot[]): Pose[] {
  const first = route[0];
  const last = route[route.length - 1];
  const knots = [first, first, ...route, last, last];
  const curve: (Pose & { at: number })[] = [];
  for (let i = 0; i + 3 < knots.length; i++) {
    for (let step = 0; step < 24; step++) {
      const t = step / 24;
      const weights = [(1 - t) ** 3, 3 * t ** 3 - 6 * t * t + 4, -3 * t ** 3 + 3 * t * t + 3 * t + 1, t ** 3];
      const [x, y, pace, scale, spin] = first.map(
        (_, key) => weights.reduce((sum, w, n) => sum + w * knots[i + n][key], 0) / 6
      );
      const before = curve[curve.length - 1];
      const moved = before ? Math.hypot(x - before.x, y - before.y) : 0;
      curve.push({
        x, y, pace, scale, spin,
        flown: (before?.flown ?? 0) + moved,
        at: (before?.at ?? 0) + moved / pace,
      });
    }
  }
  const end = curve[curve.length - 1].at;
  let n = 1;
  return Array.from({ length: FRAMES + 1 }, (_, frame) => {
    const at = (frame / FRAMES) * end;
    while (n < curve.length - 1 && curve[n].at < at) n++;
    const [a, b] = [curve[n - 1], curve[n]];
    const part = b.at > a.at ? Math.min(1, (at - a.at) / (b.at - a.at)) : 1;
    const mix = (key: keyof Pose) => a[key] + (b[key] - a[key]) * part;
    return {
      x: mix('x'), y: mix('y'), pace: mix('pace'),
      scale: mix('scale'), spin: mix('spin'), flown: mix('flown'),
    };
  });
}

/** How far it leans into its movement, a little late, as if it had weight. */
function leanAt(poses: Pose[], frame: number, size: number): number {
  const from = poses[Math.max(0, frame - 9)];
  const speed = (poses[frame].x - from.x) / size;
  return 24 * Math.tanh(speed);
}

/**
 * The gold sprig prints the name as it passes, wipes it away, then flies to its place in the page's heading.
 * Any click or key skips it. It is silent in browsers that block sound until the first click.
 */
export const StartupLeaf: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const [plate] = useState(printingPlate);
  const rootRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const sprigRef = useRef<HTMLDivElement>(null);
  const turnRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    let live = true;
    const font = document.fonts.load("600 1em 'PaperMint Title'", 'PAPERMINT').catch(() => {});
    // A slow or missing font must not hold up the game.
    const fontOrTimeout = Promise.race([font, new Promise((r) => window.setTimeout(r, 1000))]);
    void Promise.all([soundEngine.wake(), fontOrTimeout]).then(() => {
      if (live) setPlaying(true);
    });
    return () => {
      live = false;
    };
  }, []);

  const handlesRef = useRef<ScheduledCue[]>([]);
  const landAtRef = useRef<number>(Infinity);

  const handlePress = useCallback(() => {
    for (const h of handlesRef.current) h.cancel();
    handlesRef.current = [];
    if (performance.now() < landAtRef.current) {
      landAtRef.current = 0;
      soundEngine.playStartupLand();
    }
    onDone();
  }, [onDone]);

  useEffect(() => {
    const press = (e: KeyboardEvent) => {
      if (!e.repeat) handlePress();
    };
    const look = (e: PointerEvent) => {
      rootRef.current?.style.setProperty('--look-x', String(e.clientX / window.innerWidth - 0.5));
      rootRef.current?.style.setProperty('--look-y', String(e.clientY / window.innerHeight - 0.5));
    };
    window.addEventListener('keydown', press);
    // On the window, because the page gets the clicks once it is in sight, and they skip the rest too.
    window.addEventListener('click', handlePress, true);
    window.addEventListener('pointermove', look);
    return () => {
      window.removeEventListener('keydown', press);
      window.removeEventListener('click', handlePress, true);
      window.removeEventListener('pointermove', look);
    };
  }, [handlePress]);

  useLayoutEffect(() => {
    if (!playing) return;
    const flightMs = window.innerHeight > window.innerWidth ? UPRIGHT_FLIGHT_MS : FLIGHT_MS;
    const [clip, word, sprig, turn] = [clipRef, wordRef, sprigRef, turnRef].map((r) => r.current!);
    const size = sprig.offsetWidth;
    const width = word.offsetWidth;
    const start = sprig.parentElement!.getBoundingClientRect();
    const logo = [...document.querySelectorAll('[data-mint-logo]')].find(
      (el) => !rootRef.current!.contains(el)
    );
    const to = logo?.getBoundingClientRect();
    const home = to?.width
      ? {
          x: to.left + to.width / 2 - start.left,
          y: to.top + to.height / 2 - start.top - start.height / 2,
          scale: to.width / size,
        }
      : { x: -window.innerWidth, y: -window.innerHeight, scale: 0.4 };

    const poses = fly(planRoute(width, size, home));
    const furthest = poses.reduce((best, p, i) => (p.x > poses[best].x ? i : best), 0);
    // The curl also crosses the word, so uncovering starts at the last way in from the left.
    const reveal = poses.reduce((last, p, i) => (i < furthest && p.x <= 0 ? i : last), 0);
    const wipe = poses.findIndex((p, i) => i > furthest && p.x < width);
    const leave = poses.findIndex((p, i) => i > furthest && p.x <= 0);
    const time = (frame: number) => (frame / FRAMES) * flightMs;

    // The window onto the word ends at the sprig. The word moves the other way, so it stays still.
    const clipWidth = clip.offsetWidth;
    const hidden = poses.map((p, i) =>
      i < reveal || i > leave ? -clipWidth : Math.min(0, p.x - clipWidth)
    );
    const play = (el: Element, keyframes: PropertyIndexedKeyframes, delay = 0) =>
      el.animate(keyframes, { duration: flightMs - delay, delay, fill: 'both' });
    const flight = play(sprig, {
      transform: poses.map((p) => `translate(${p.x}px, ${p.y}px) scale(${p.scale})`),
    });
    const trails = [...stageRef.current!.querySelectorAll('.startup__trail path')].map((path, i) => {
      path.setAttribute('d', `M${poses.map((p) => `${p.x} ${p.y}`).join('L')}`);
      // The tail is where the sprig was a moment ago, so it is long only at speed.
      const tail = (frame: number) => poses[Math.max(0, frame - (i ? 7 : 15))].flown;
      return play(path, {
        strokeDasharray: poses.map((p, n) => `${p.flown - tail(n)} 99999`),
        strokeDashoffset: poses.map((_, n) => `${-tail(n)}`),
      });
    });
    const animations = [
      flight,
      ...trails,
      play(clip, { transform: hidden.map((x) => `translateX(${x}px)`) }),
      play(word, { transform: hidden.map((x) => `translateX(${-x}px)`) }),
      play(turn, {
        transform: poses.map((p, i) => {
          // The lean and the shade behind fade out as it lands, to match the flat logo.
          const air = Math.max(0.01, Math.min(1, (p.scale - home.scale) / (1 - home.scale)));
          const lean = leanAt(poses, i, size) * Math.min(1, air * 2);
          return `perspective(700px) rotateY(${-0.8 * lean}deg) rotateZ(${lean + p.spin}deg) scaleZ(${air})`;
        }),
      }),
      play(backdropRef.current!, { opacity: [1, 0, 0], easing: 'ease-in-out' }, time(leave) - 80),
      // The same curve, so the page can be used from the moment that the backdrop is half gone.
      play(rootRef.current!, { pointerEvents: ['auto', 'none', 'none'], easing: 'ease-in-out' }, time(leave) - 80),
    ];
    const land = poses.findIndex((p, i) => i > leave && Math.hypot(p.x - home.x, p.y - home.y) < 10);
    const landMs = land >= 0 ? time(land) : flightMs - 60;
    landAtRef.current = performance.now() + landMs;
    flight.onfinish = onDone;
    const sounds: [atMs: number, play: () => void, label: string][] = [
      [0, () => soundEngine.playStartupRise(), 'StartupLeaf:rise'],
      [time(reveal), () => soundEngine.playStartupReveal(), 'StartupLeaf:reveal'],
      [time(wipe), () => soundEngine.playStartupWipe(), 'StartupLeaf:wipe'],
      [time(leave), () => soundEngine.playStartupFlight(), 'StartupLeaf:flight'],
      [landMs, () => soundEngine.playStartupLand(), 'StartupLeaf:land'],
    ];
    handlesRef.current = sounds.map(([at, sound, label]) =>
      soundEngine.scheduleOnAnimation(flight, at, sound, label)
    );
    return () => {
      animations.forEach((a) => a.cancel());
      for (const h of handlesRef.current) h.cancel();
      handlesRef.current = [];
    };
  }, [playing, onDone]);

  return (
    <div
      ref={rootRef}
      className="startup"
      aria-hidden="true"
    >
      <div ref={backdropRef} className="startup__backdrop">
        <svg
          className="startup__plate"
          viewBox="-500 -500 1000 1000"
          preserveAspectRatio="xMidYMid slice"
          dangerouslySetInnerHTML={plate}
        />
        {LOOSE_FOIL.map(({ left, top, depth, turn }) => (
          <span
            key={left}
            className="startup__loose"
            style={
              {
                left: `${left}%`,
                top: `${top}%`,
                '--depth': depth,
                '--turn': `${turn}deg`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
      {playing && (
        <div ref={stageRef} className="startup__stage">
          <div ref={clipRef} className="startup__clip">
            <div ref={wordRef} className="gold-title startup__word">
              <GoldName />
            </div>
          </div>
          <svg className="startup__trail">
            <path />
            <path />
          </svg>
          <div ref={sprigRef} className="startup__sprig">
            <div ref={turnRef} className="startup__turn">
              <span className="startup__shade">
                <MintLogo shade />
              </span>
              <span>
                <MintLogo />
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
