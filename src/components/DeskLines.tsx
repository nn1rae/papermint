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
const LIGHTS: { colour: string; patches: readonly Patch[] }[] = [
  {
    colour: '73, 57, 120',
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
let driftTiles: [string, string] | null = null;

/** Pre-renders each ambient light layer once into a seamless tile so the GPU compositor drifts it with zero idle JS. */
function getDriftTiles(): [string, string] {
  if (driftTiles) return driftTiles;
  const size = Math.ceil(DRIFT / ROUGH);
  const tiles = LIGHTS.map(({ colour, patches }) => {
    if (typeof document === 'undefined') return '';
    const tile = document.createElement('canvas');
    tile.width = size;
    tile.height = size;
    const pen = tile.getContext('2d');
    if (!pen) return '';
    const light = pen.createRadialGradient(0, 0, 0, 0, 0, 1);
    light.addColorStop(0, `rgba(${colour}, 1)`);
    light.addColorStop(0.45, `rgba(${colour}, 0.45)`);
    light.addColorStop(1, `rgba(${colour}, 0)`);
    pen.globalCompositeOperation = 'lighter';
    pen.fillStyle = light;
    for (const [x, y, rx, ry, turn, strength] of patches) {
      pen.globalAlpha = strength;
      const rad = (turn * Math.PI) / 180;
      for (const ox of [-DRIFT, 0, DRIFT]) {
        const px = x + ox;
        if (px + rx < 0 || px - rx > DRIFT) continue;
        for (const oy of [-DRIFT, 0, DRIFT]) {
          const py = y + oy;
          if (py + rx < 0 || py - rx > DRIFT) continue;
          pen.setTransform(1 / ROUGH, 0, 0, 1 / ROUGH, px / ROUGH, py / ROUGH);
          pen.rotate(rad);
          pen.scale(rx, ry);
          pen.fillRect(-1, -1, 2, 2);
        }
      }
    }
    try {
      return `url("${tile.toDataURL('image/png')}")`;
    } catch {
      return '';
    }
  });
  driftTiles = [tiles[0] ?? '', tiles[1] ?? ''];
  return driftTiles;
}

/** Faint lines behind a tab, and a slow light that makes them shine. The lines near the mouse shine too. */
export const DeskLines: React.FC<{ pattern: LinePattern; paused?: boolean }> = ({
  pattern,
  paused = false,
}) => {
  const { ink, shine } = useMemo(
    () => (pictures[pattern] ??= printLines(LINE_PATTERNS[pattern]())),
    [pattern]
  );
  const [tileA, tileB] = useMemo(() => getDriftTiles(), []);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const pen = canvas?.getContext('2d');
    if (!canvas || !pen) return;
    // The player can change this in the settings while the desk is open.
    const isStill = () => paused || prefersReducedMotion() || prefersLowGraphics();

    const glow = pen.createRadialGradient(0, 0, 0, 0, 0, 1);
    glow.addColorStop(0, 'rgba(138, 118, 224, 1)');
    glow.addColorStop(0.45, 'rgba(138, 118, 224, 0.45)');
    glow.addColorStop(1, 'rgba(138, 118, 224, 0)');

    /** Where the mouse was, and when it left that place. The last one is where it is now. */
    let trail: { x: number; y: number; from: number; left: number }[] = [];
    let frame = 0;
    let last = 0;

    const clear = () => {
      pen.setTransform(1, 0, 0, 1, 0, 0);
      pen.clearRect(0, 0, canvas.width, canvas.height);
    };

    const drawTrail = (now: number) => {
      clear();
      if (isStill()) {
        trail = [];
        return;
      }
      trail = trail.filter((place) => now - place.left < FADE_MS);
      if (trail.length === 0) return;
      // The strongest light wins, so that a slow mouse does not pile it up.
      pen.globalCompositeOperation = 'lighten';
      pen.fillStyle = glow;
      for (const { x, y, from, left } of trail) {
        const rise = Math.min(1, Math.max(0, now - from) / 260);
        const fall = 1 - Math.max(0, now - left) / FADE_MS;
        pen.globalAlpha = rise * fall * fall;
        pen.setTransform(1 / ROUGH, 0, 0, 1 / ROUGH, x / ROUGH, y / ROUGH);
        pen.scale(GLOW_RADIUS, GLOW_RADIUS);
        pen.fillRect(-1, -1, 2, 2);
      }
    };

    const tick = (now: number) => {
      frame = 0;
      if (isStill() || trail.length === 0) {
        clear();
        trail = [];
        return;
      }
      if (now - last >= FRAME_MS - 4) {
        last = now;
        drawTrail(now);
      }
      const animating = trail.some((place) => place.left < Infinity || now - place.from < 260);
      if (animating && !isStill()) {
        frame = requestAnimationFrame(tick);
      }
    };

    const wake = () => {
      if (!frame && trail.length > 0 && !isStill()) {
        frame = requestAnimationFrame(tick);
      }
    };

    const fit = () => {
      canvas.width = Math.ceil(window.innerWidth / ROUGH);
      canvas.height = Math.ceil(window.innerHeight / ROUGH);
      if (trail.length > 0) drawTrail(performance.now());
    };
    fit();
    window.addEventListener('resize', fit);

    const leave = () => {
      const place = trail.at(-1);
      if (place?.left === Infinity) {
        place.left = performance.now();
        wake();
      }
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || isStill() || document.querySelector('dialog[open]')) return leave();
      const place = trail.at(-1);
      if (place?.left === Infinity && Math.hypot(place.x - e.clientX, place.y - e.clientY) < 30) return;
      leave();
      trail.push({ x: e.clientX, y: e.clientY, from: performance.now(), left: Infinity });
      wake();
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      clear();
      window.removeEventListener('resize', fit);
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, [paused]);

  const size = `${LINES_TILE}px ${LINES_TILE}px`;
  return (
    <>
      <div className="desk-ink" aria-hidden="true" style={{ backgroundImage: ink, backgroundSize: size }} />
      <div
        className={`desk-light${paused ? ' desk-light--paused' : ''}`}
        aria-hidden="true"
        style={{ backgroundImage: shine, backgroundSize: size }}
      >
        <div className="desk-light__mask">
          {tileA && <div className="desk-light__drift desk-light__drift--a" style={{ backgroundImage: tileA }} />}
          {tileB && <div className="desk-light__drift desk-light__drift--b" style={{ backgroundImage: tileB }} />}
          <canvas ref={canvasRef} />
        </div>
      </div>
    </>
  );
};
