import React, { useEffect, useMemo, useRef } from 'react';
import { LINE_PATTERNS, LINES_TILE, printLines, type LinePattern } from '../engine/deskLines';
import { prefersLowGraphics, prefersReducedMotion } from '../engine/motion';

/** The light is soft, so it is drawn this many times smaller than the page. */
const ROUGH = 8;
/** The light repeats after this many pixels, and each colour drifts over that distance in its own time. */
const DRIFT = 1000;
const FRAME_MS = 32;
const FADE_MS = 1800;
const GLOW_RADIUS = 150;

/** x, y, half length, half width, turn in degrees, strength */
type Patch = readonly [number, number, number, number, number, number];
const LIGHTS: { colour: string; seconds: number; patches: readonly Patch[] }[] = [
  {
    colour: '73, 57, 120',
    seconds: 90,
    patches: [
      [90, 140, 260, 50, -30, 1],
      [420, 60, 200, 60, -14, 0.8],
      [760, 210, 300, 40, -36, 1],
      [240, 430, 220, 64, -20, 0.7],
      [610, 520, 280, 46, -32, 1],
      [930, 640, 210, 56, -12, 0.8],
      [130, 760, 300, 42, -28, 0.9],
      [520, 880, 240, 60, -22, 1],
    ],
  },
  {
    colour: '43, 73, 113',
    seconds: -120,
    patches: [
      [200, 250, 280, 44, -24, 1],
      [650, 90, 220, 58, -34, 0.9],
      [900, 400, 260, 48, -16, 1],
      [380, 620, 300, 40, -30, 0.8],
      [780, 800, 230, 62, -20, 1],
      [60, 930, 250, 50, -34, 0.9],
    ],
  },
];

const pictures: Partial<Record<LinePattern, ReturnType<typeof printLines>>> = {};

/** Faint lines behind a tab, and a slow light that makes them shine. The lines near the mouse shine too. */
export const DeskLines: React.FC<{ pattern: LinePattern }> = ({ pattern }) => {
  const { ink, shine } = useMemo(
    () => (pictures[pattern] ??= printLines(LINE_PATTERNS[pattern]())),
    [pattern]
  );
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const pen = canvas?.getContext('2d');
    if (!canvas || !pen) return;
    // The player can change this in the settings while the desk is open.
    const isStill = () => prefersReducedMotion() || prefersLowGraphics();

    const soft = (colour: string) => {
      const light = pen.createRadialGradient(0, 0, 0, 0, 0, 1);
      light.addColorStop(0, `rgba(${colour}, 1)`);
      light.addColorStop(0.45, `rgba(${colour}, 0.45)`);
      light.addColorStop(1, `rgba(${colour}, 0)`);
      return light;
    };
    const lights = LIGHTS.map((light) => ({ ...light, paint: soft(light.colour) }));
    const glow = soft('138, 118, 224');

    /** Where the mouse was, and when it left that place. The last one is where it is now. */
    let trail: { x: number; y: number; from: number; left: number }[] = [];

    const spot = (x: number, y: number, rx: number, ry: number, turn: number) => {
      pen.setTransform(1 / ROUGH, 0, 0, 1 / ROUGH, x / ROUGH, y / ROUGH);
      pen.rotate((turn * Math.PI) / 180);
      pen.scale(rx, ry);
      pen.fillRect(-1, -1, 2, 2);
    };

    const draw = (now: number) => {
      const [width, height] = [window.innerWidth, window.innerHeight];
      pen.setTransform(1, 0, 0, 1, 0, 0);
      pen.globalCompositeOperation = 'source-over';
      pen.globalAlpha = 1;
      pen.fillStyle = '#000';
      pen.fillRect(0, 0, canvas.width, canvas.height);

      pen.globalCompositeOperation = 'lighter';
      for (const { paint, seconds, patches } of lights) {
        const moved = ((now / 1000 / seconds) % 1) * DRIFT;
        pen.fillStyle = paint;
        for (const [x, y, rx, ry, turn, strength] of patches) {
          pen.globalAlpha = strength;
          const [left, top] = [x + moved, y + moved].map((n) => (((n + rx) % DRIFT) + DRIFT) % DRIFT - rx);
          for (let px = left; px < width + rx; px += DRIFT) {
            for (let py = top; py < height + rx; py += DRIFT) spot(px, py, rx, ry, turn);
          }
        }
      }

      // The strongest light wins, so that a slow mouse does not pile it up.
      pen.globalCompositeOperation = 'lighten';
      pen.fillStyle = glow;
      trail = trail.filter((place) => now - place.left < FADE_MS);
      for (const { x, y, from, left } of trail) {
        const rise = Math.min(1, Math.max(0, now - from) / 260);
        const fall = 1 - Math.max(0, now - left) / FADE_MS;
        pen.globalAlpha = rise * fall * fall;
        spot(x, y, GLOW_RADIUS, GLOW_RADIUS, 0);
      }
    };

    const fit = () => {
      canvas.width = Math.ceil(window.innerWidth / ROUGH);
      canvas.height = Math.ceil(window.innerHeight / ROUGH);
      draw(performance.now());
    };
    fit();
    window.addEventListener('resize', fit);

    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < FRAME_MS - 4 || isStill()) return;
      last = now;
      draw(now);
    };
    frame = requestAnimationFrame(tick);

    const leave = () => {
      const place = trail.at(-1);
      if (place?.left === Infinity) place.left = performance.now();
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || isStill() || document.querySelector('dialog[open]')) return leave();
      const place = trail.at(-1);
      if (place?.left === Infinity && Math.hypot(place.x - e.clientX, place.y - e.clientY) < 30) return;
      leave();
      trail.push({ x: e.clientX, y: e.clientY, from: performance.now(), left: Infinity });
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', fit);
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, []);

  const size = `${LINES_TILE}px ${LINES_TILE}px`;
  return (
    <>
      <div className="desk-ink" aria-hidden="true" style={{ backgroundImage: ink, backgroundSize: size }} />
      <div className="desk-light" aria-hidden="true" style={{ backgroundImage: shine, backgroundSize: size }}>
        <canvas ref={canvasRef} />
      </div>
    </>
  );
};
