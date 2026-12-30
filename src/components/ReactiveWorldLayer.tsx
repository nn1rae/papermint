import React, { useEffect, useRef, useState } from 'react';
import { soundEngine } from '../engine/audio';
import { nextPress, type Press } from '../engine/inkPad';
import { prefersLowGraphics, prefersReducedMotion } from '../engine/motion';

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
  press: Press;
}

const BURST_EVENT = 'papermint:burst';
const CHIP_EVENT = 'papermint:chip';

/**
 * Throws a few small pieces of foil and paper into the air at a point on the screen.
 * They live in a layer of their own, so the papers themselves never show what was pressed.
 */
export function emitMintBurst(x: number, y: number, kind: BurstKind = 'pin'): void {
  if (typeof window === 'undefined') return;
  if (prefersReducedMotion()) return;
  window.dispatchEvent(new CustomEvent<BurstDetail>(BURST_EVENT, { detail: { x, y, kind } }));
}

/** Shows a small stamp that rises from a point (Pinned, Linked, 2 slots spent). */
export function emitFloatingChip(
  x: number,
  y: number,
  label: string,
  tone: ChipTone = 'mint',
  press: Press = nextPress()
): void {
  if (typeof window === 'undefined') return;
  if (prefersReducedMotion()) return;
  window.dispatchEvent(
    new CustomEvent<FloatingChipDetail>(CHIP_EVENT, { detail: { x, y, label, tone, press } })
  );
}

interface FloatingChipItem {
  id: string;
  x: number;
  y: number;
  label: string;
  tone: ChipTone;
  press: Press;
  tilt: number;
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

const SECRET_KEYS =
  'ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a';

/**
 * The small things that move over the desk:
 * 1. An ultraviolet lamp under the pointer. In its light the desk asks SAYS WHO? and PROVE IT.
 * 2. Short bursts and stamps for what the player just did.
 */
export const ReactiveWorldLayer: React.FC = () => {
  const [bursts, setBursts] = useState<BurstParticle[]>([]);
  const [chips, setChips] = useState<FloatingChipItem[]>([]);
  const lampRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // The lamp lies on the page, so the browser scrolls it together with the desk.
    const placeLamp = (x: number, y: number) => {
      const lamp = lampRef.current;
      if (!lamp) return;
      lamp.style.transform = `translate(${x}px, ${y}px)`;
      // The writing goes back by the same distance, less whole tiles of --uv-words (380 by 320).
      (lamp.firstElementChild as HTMLElement).style.transform =
        `translate(${-(x % 380)}px, ${-(y % 320)}px)`;
    };
    placeLamp(
      Math.round(window.innerWidth * 0.88),
      Math.round(window.scrollY + window.innerHeight * 0.62)
    );
    // The in-game setting remounts the lamp. The system setting can change between moves.
    if (document.documentElement.classList.contains('reduce-motion')) return;
    const systemMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    // A mouse stays still when the page scrolls under it. A finger moves with the page.
    let mouse: { x: number; y: number } | null = null;
    const isLampShown = () =>
      Boolean(document.getElementById('case-select-title')) &&
      !systemMotion?.matches && !prefersLowGraphics() && !document.querySelector('dialog[open]');
    const moveLamp = (e: PointerEvent) => {
      mouse = e.pointerType === 'mouse' ? { x: e.clientX, y: e.clientY } : null;
      if (!isLampShown()) return;
      placeLamp(e.pageX, e.pageY);
    };
    // Not during the scroll: the browser moves the page first, and the lamp would fall behind.
    const onScrollEnd = () => {
      if (mouse && isLampShown()) placeLamp(mouse.x + window.scrollX, mouse.y + window.scrollY);
    };

    let keys: string[] = [];
    const onKeyDown = (e: KeyboardEvent) => {
      keys = [...keys, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-10);
      if (keys.join(' ') !== SECRET_KEYS) return;
      const [x, y] = [window.innerWidth / 2, window.innerHeight / 2];
      soundEngine.playSecretFound();
      emitFloatingChip(x, y, 'In mint condition', 'mint');
      emitMintBurst(x, y, 'leaf');
    };

    // In the capture phase, because open dialogs keep their keys to themselves.
    window.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('pointermove', moveLamp, { passive: true });
    window.addEventListener('pointerdown', moveLamp, { passive: true });
    window.addEventListener('scrollend', onScrollEnd);
    return () => {
      window.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('pointermove', moveLamp);
      window.removeEventListener('pointerdown', moveLamp);
      window.removeEventListener('scrollend', onScrollEnd);
    };
  }, []);

  useEffect(() => {
    const palettes: Record<BurstKind, string[]> = {
      pin: ['#e3cb96', '#8f80ff', '#c99c42', '#4a3ac0'],
      leaf: ['#e3cb96', '#a37d3e', '#f1ead8', '#c99f58'],
      tea: ['#f1ead8', '#dfe3ea', '#c9c2ff', '#dcd4c1'],
      spark: ['#e3cb96', '#8f80ff', '#f1ead8', '#4a3ac0'],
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
      const { x, y, label, tone, press } = (evt as CustomEvent<FloatingChipDetail>).detail;
      const item: FloatingChipItem = {
        id: `chip-${Date.now()}-${Math.random()}`,
        x,
        y,
        label,
        tone,
        press,
        tilt: Math.round(Math.random() * 12 - 6),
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
    {/* Behind the page, so that the papers cover it */}
    <div className="uv-desk" aria-hidden="true">
      <div ref={lampRef} className="uv-lamp">
        <div className="uv-lamp__words" />
      </div>
    </div>
    <div className="reactive-world-layer" aria-hidden="true">
      {/* Pieces of foil and paper */}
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

      {/* What the player just did, as a stamp */}
      {chips.map((c) => (
        <span
          key={c.id}
          className={`floating-juice-chip floating-juice-chip--${c.tone}`}
          style={{ left: `${c.x}px`, top: `${c.y}px`, rotate: `${c.tilt}deg` }}
        >
          <span className={`ink press--${c.press}`}>{c.label}</span>
        </span>
      ))}
    </div>
    </>
  );
};
