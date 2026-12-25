import React, { useEffect, useRef, useState } from 'react';
import { soundEngine } from '../engine/audio';
import { prefersReducedMotion } from '../engine/motion';

export type BurstKind = 'pin' | 'leaf' | 'tea' | 'spark';
export type ChipTone = 'mint' | 'amber' | 'white';

interface BurstDetail {
  x: number;
  y: number;
  kind: BurstKind;
}

interface FloatingChipDetail {
  x: number;
  y: number;
  label: string;
  tone: ChipTone;
}

const BURST_EVENT = 'papermint:burst';
const CHIP_EVENT = 'papermint:chip';

/**
 * Triggers a brief Stardew-style pixel sparkle/leaf micro-burst at screen coordinates.
 * Lives in a separate overlay portal so document DOM remains 100% neutral.
 */
export function emitMintBurst(x: number, y: number, kind: BurstKind = 'pin'): void {
  if (typeof window === 'undefined') return;
  if (prefersReducedMotion()) return;
  window.dispatchEvent(new CustomEvent<BurstDetail>(BURST_EVENT, { detail: { x, y, kind } }));
}

/**
 * Shows a small word that rises from a point (Pinned, Linked, 2 slots spent)
 * rising with elastic bounce from an interaction point.
 */
export function emitFloatingChip(
  x: number,
  y: number,
  label: string,
  tone: ChipTone = 'mint'
): void {
  if (typeof window === 'undefined') return;
  if (prefersReducedMotion()) return;
  window.dispatchEvent(
    new CustomEvent<FloatingChipDetail>(CHIP_EVENT, { detail: { x, y, label, tone } })
  );
}

interface FloatingChipItem {
  id: string;
  x: number;
  y: number;
  label: string;
  tone: ChipTone;
}

interface BurstParticle {
  id: string;
  x: number;
  y: number;
  dx: number;
  dy: number;
  color: string;
  size: number;
}

interface AmbientLeaf {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  scale: number;
  phase: number;
}

const LEAF_COUNT = 8;
/** How close a click must be to catch a leaf, in pixels. */
const CATCH_REACH = 30;
const GUST_KEYS =
  'ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a';

/**
 * Stardew-inspired living desk layer:
 * 1. Quiet drifting pixel mint leaves that physically sway & swirl away from
 *    the player's cursor wake (like brushing through grass).
 * 2. Transient pixel micro-bursts on tactile actions (pinning, logo rustle, tea clink).
 */
export const ReactiveWorldLayer: React.FC = () => {
  const [bursts, setBursts] = useState<BurstParticle[]>([]);
  const [chips, setChips] = useState<FloatingChipItem[]>([]);
  const leafRefs = useRef<(HTMLDivElement | null)[]>([]);
  const leavesRef = useRef<AmbientLeaf[]>([]);
  const mouseRef = useRef<{ x: number; y: number; vx: number; vy: number; active: boolean }>({
    x: -999,
    y: -999,
    vx: 0,
    vy: 0,
    active: false,
  });

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const w = window.innerWidth;
    const h = window.innerHeight;
    leavesRef.current = Array.from({ length: LEAF_COUNT }, (_, i) => ({
      x: (w / LEAF_COUNT) * i + Math.random() * 80,
      y: Math.random() * h,
      vx: 0.14 + Math.random() * 0.16,
      vy: 0.18 + Math.random() * 0.18,
      rot: Math.random() * 360,
      vrot: (Math.random() - 0.5) * 0.45,
      scale: 0.8 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
    }));

    const onPointerMove = (e: PointerEvent) => {
      const prev = mouseRef.current;
      mouseRef.current = {
        x: e.clientX,
        y: e.clientY,
        vx: prev.active ? e.clientX - prev.x : 0,
        vy: prev.active ? e.clientY - prev.y : 0,
        active: true,
      };
    };

    const onPointerLeave = () => {
      mouseRef.current.active = false;
    };

    // A leaf shies away from the pointer, so catching one takes a quick hand.
    const onClick = (e: MouseEvent) => {
      const leaf = leavesRef.current.find(
        ({ x, y }) => Math.hypot(x + 6 - e.clientX, y + 6 - e.clientY) < CATCH_REACH
      );
      // A click from the keyboard has no detail and no real position.
      if (!leaf || e.detail === 0) return;
      // The leaves are hidden while something is open to read.
      if (!leafRefs.current[0]?.offsetWidth) return;
      leaf.y = -20;
      leaf.x = Math.random() * window.innerWidth;
      soundEngine.playLeafRustle();
      emitMintBurst(e.clientX, e.clientY, 'leaf');
      emitFloatingChip(e.clientX, e.clientY - 10, 'Caught a leaf', 'mint');
    };

    let keys: string[] = [];
    const onKeyDown = (e: KeyboardEvent) => {
      keys = [...keys, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-10);
      if (keys.join(' ') !== GUST_KEYS) return;
      soundEngine.playSoundEnabledChime();
      emitFloatingChip(window.innerWidth / 2, window.innerHeight / 2, 'In mint condition', 'mint');
      leavesRef.current.forEach((leaf) => {
        emitMintBurst(leaf.x, leaf.y, 'leaf');
        leaf.vx = 4.5;
        leaf.vy = -3.5;
        leaf.vrot = 40;
      });
    };

    window.addEventListener('click', onClick);
    // In the capture phase, because open dialogs keep their keys to themselves.
    window.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });

    let frameId = 0;
    let tick = 0;

    const step = () => {
      tick += 0.016;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const m = mouseRef.current;

      leavesRef.current.forEach((leaf, idx) => {
        // Gentle botanical breeze drift
        const breezeX = Math.sin(tick * 0.9 + leaf.phase) * 0.04;
        leaf.vx += breezeX * 0.15;
        leaf.vx *= 0.97;
        leaf.vy = leaf.vy * 0.96 + 0.012;

        // Cursor wake displacement ("walking through grass" physics!)
        if (m.active) {
          const dx = leaf.x - m.x;
          const dy = leaf.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0.1 && dist < 125) {
            const force = (1 - dist / 125) * 0.85;
            leaf.vx += (dx / dist) * force + m.vx * 0.035;
            leaf.vy += (dy / dist) * force + m.vy * 0.035;
            leaf.vrot += ((dx >= 0 ? 1 : -1) * force) * 1.4;
          }
        }

        // Clamp velocity so motion always feels calm and organic
        leaf.vx = Math.max(-4.5, Math.min(4.5, leaf.vx));
        leaf.vy = Math.max(-3.5, Math.min(4.5, leaf.vy));
        leaf.vrot *= 0.94;
        if (Math.abs(leaf.vrot) < 0.18) {
          leaf.vrot = leaf.vrot >= 0 ? 0.18 : -0.18;
        }

        leaf.x += leaf.vx;
        leaf.y += leaf.vy;
        leaf.rot += leaf.vrot;

        if (leaf.y > vh + 24) {
          leaf.y = -20;
          leaf.x = Math.random() * vw;
        }
        if (leaf.x > vw + 24) leaf.x = -20;
        if (leaf.x < -24) leaf.x = vw + 20;

        const el = leafRefs.current[idx];
        if (el) {
          el.style.transform = `translate3d(${leaf.x.toFixed(1)}px, ${leaf.y.toFixed(1)}px, 0) rotate(${leaf.rot.toFixed(1)}deg) scale(${leaf.scale.toFixed(2)})`;
        }
      });

      // Decay cursor velocity between pointer events
      m.vx *= 0.7;
      m.vy *= 0.7;

      frameId = window.requestAnimationFrame(step);
    };

    frameId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('click', onClick);
      window.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  useEffect(() => {
    const palettes: Record<BurstKind, string[]> = {
      pin: ['#8be3c2', '#2f9d78', '#fdf8ec', '#f0b63a'],
      leaf: ['#8be3c2', '#2f9d78', '#0b5743', '#fdf8ec'],
      tea: ['#fdf8ec', '#d9f5ea', '#8be3c2', '#e8dcc0'],
      spark: ['#f0b63a', '#8be3c2', '#fdf8ec', '#2f9d78'],
    };

    const onBurst = (evt: Event) => {
      const { x, y, kind } = (evt as CustomEvent<BurstDetail>).detail;
      const colors = palettes[kind] ?? palettes.pin;
      const count = kind === 'tea' ? 5 : 6;
      const stamp = `${Date.now()}-${Math.random()}`;
      const newParticles: BurstParticle[] = Array.from({ length: count }, (_, i) => {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
        const speed = kind === 'tea' ? 16 + Math.random() * 14 : 20 + Math.random() * 20;
        return {
          id: `${stamp}-${i}`,
          x,
          y,
          dx: Math.round(Math.cos(angle) * speed),
          dy: Math.round(
            kind === 'tea' ? -Math.abs(Math.sin(angle) * speed) - 10 : Math.sin(angle) * speed
          ),
          color: colors[i % colors.length],
          size: i % 2 === 0 ? 5 : 4,
        };
      });

      setBursts((prev) => [...prev.slice(-24), ...newParticles]);
      window.setTimeout(() => {
        const ids = new Set(newParticles.map((p) => p.id));
        setBursts((prev) => prev.filter((p) => !ids.has(p.id)));
      }, 520);
    };

    const onChip = (evt: Event) => {
      const { x, y, label, tone } = (evt as CustomEvent<FloatingChipDetail>).detail;
      const item: FloatingChipItem = {
        id: `chip-${Date.now()}-${Math.random()}`,
        x,
        y,
        label,
        tone,
      };
      setChips((prev) => [...prev.slice(-6), item]);
      window.setTimeout(() => {
        setChips((prev) => prev.filter((c) => c.id !== item.id));
      }, 760);
    };

    window.addEventListener(BURST_EVENT, onBurst);
    window.addEventListener(CHIP_EVENT, onChip);
    return () => {
      window.removeEventListener(BURST_EVENT, onBurst);
      window.removeEventListener(CHIP_EVENT, onChip);
    };
  }, []);

  return (
    <>
    {/* Behind the page, so that nothing drifts over the text */}
    <div className="leaf-layer" aria-hidden="true">
      {Array.from({ length: LEAF_COUNT }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            leafRefs.current[i] = el;
          }}
          className="ambient-mint-leaf"
        >
          <svg viewBox="0 0 10 10" width="12" height="12" shapeRendering="crispEdges">
            <rect x="5" y="1" width="3" height="2" fill="#3cffd0" />
            <rect x="3" y="3" width="5" height="3" fill="#24c99b" />
            <rect x="2" y="5" width="4" height="2" fill="#189370" />
            <rect x="6" y="2" width="1" height="1" fill="#d9fff4" />
            <rect x="1" y="7" width="2" height="1" fill="#3cffd0" />
          </svg>
        </div>
      ))}
    </div>
    <div className="reactive-world-layer" aria-hidden="true">
      {/* Transient pixel sparkle/petal bursts */}
      {bursts.map((p) => (
        <span
          key={p.id}
          className="reactive-burst-pixel"
          style={
            {
              left: `${p.x}px`,
              top: `${p.y}px`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              '--dx': `${p.dx}px`,
              '--dy': `${p.dy}px`,
            } as React.CSSProperties
          }
        />
      ))}

      {/* Balatro-style floating micro-chips */}
      {chips.map((c) => (
        <span
          key={c.id}
          className={`floating-juice-chip floating-juice-chip--${c.tone}`}
          style={{ left: `${c.x}px`, top: `${c.y}px` }}
        >
          {c.label}
        </span>
      ))}
    </div>
    </>
  );
};
