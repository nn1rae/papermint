import React, { useEffect, useRef, useState } from 'react';
import { soundEngine, type ScheduledCue } from '../engine/audio';
import { findFriends, FRIENDS, loadMet, saveMet } from '../engine/friends';
import { prefersReducedMotion } from '../engine/motion';
import { findSecret } from '../engine/secrets';
import {
  CALM_STEPS,
  isCalm,
  layOut,
  settle,
  STEP_MS,
  stepShelf,
  type Hit,
  type Thing,
} from '../engine/shelf';
import { emitMintBurst } from './ReactiveWorldLayer';
import { SOUVENIRS } from './souvenirArt';

export const souvenirName = (caseId: string): string | undefined => SOUVENIRS[caseId]?.name;

/** On a narrow screen they are smaller, so that the shelf does not fill it. */
const NARROW = 500;
const NARROW_SCALE = 0.75;
const CLICKS_FOR_NOOR = 5;
const HOP_SPEED = 4.6;
const NUDGE_SPEED = 3.5;

type SouvenirProps = Omit<React.ComponentProps<'button'>, 'onClick'> & {
  id: string;
  open: boolean;
  onToggle: () => void;
  /** True for the click that ends a drag. */
  ignoreClick?: () => boolean;
};

const Souvenir: React.FC<SouvenirProps> = ({ id, open, onToggle, ignoreClick, ...rest }) => {
  const clicks = useRef(0);
  const { name, sound, size, art } = SOUVENIRS[id];
  return (
    <button
      type="button"
      className="hidden-button souvenir"
      title={name}
      aria-pressed={open}
      onClick={(e) => {
        // A key press has no click count, and is never the end of a drag.
        if (e.detail > 0 && ignoreClick?.()) return;
        soundEngine.playSouvenir(sound);
        onToggle();
        clicks.current++;
        if (clicks.current === CLICKS_FOR_NOOR) findSecret('souvenir');
      }}
      {...rest}
    >
      <svg viewBox={`0 0 ${size[0]} ${size[1]}`} width={size[0]} height={size[1]} aria-hidden="true">
        {art}
      </svg>
      <span className="visually-hidden">{name}</span>
    </button>
  );
};

/** Every souvenir is cast in gold: this turns the light and dark of its colours into metal. */
const GoldCast: React.FC = () => (
  <svg width="0" height="0" className="gold-cast" aria-hidden="true">
    <filter id="gold-cast" colorInterpolationFilters="sRGB">
      <feColorMatrix values=".3 .55 .15 0 0 .3 .55 .15 0 0 .3 .55 .15 0 0 0 0 0 1 0" />
      <feComponentTransfer>
        <feFuncR type="table" tableValues=".05 .33 .66 .88 .98" />
        <feFuncG type="table" tableValues=".07 .27 .51 .78 .93" />
        <feFuncB type="table" tableValues=".19 .25 .27 .55 .78" />
      </feComponentTransfer>
    </filter>
  </svg>
);

/** The souvenir that a case has just brought in. */
export const NewSouvenir: React.FC<{ caseId: string }> = ({ caseId }) => {
  const [open, setOpen] = useState(false);
  if (!SOUVENIRS[caseId]) return null;
  return (
    <div className="new-souvenir">
      <GoldCast />
      <Souvenir id={caseId} open={open} onToggle={() => setOpen(!open)} />
      <span role="status">{open ? SOUVENIRS[caseId].line : SOUVENIRS[caseId].name}</span>
    </div>
  );
};

/** The shelf: souvenirs can be picked up, thrown and stacked, and some of them know each other. */
export const Souvenirs: React.FC<{ caseIds: readonly string[] }> = ({ caseIds }) => {
  const shelf = useRef<HTMLUListElement>(null);
  const things = useRef(new Map<string, Thing>());
  const wake = useRef(() => {});
  const grip = useRef({ x: 0, y: 0, dx: 0, dy: 0, moved: false });
  /** What the player has moved since everything last lay still. Only these can meet a friend. */
  const touched = useRef(new Set<string>());
  const [met, setMet] = useState(loadMet);
  const [openIds, setOpenIds] = useState<readonly string[]>([]);
  const [line, setLine] = useState('');

  const owned = caseIds.filter(souvenirName);
  const ownedKey = owned.join();

  useEffect(() => {
    const list = shelf.current!;
    const items = new Map([...list.children].map((li) => [(li as HTMLElement).dataset.souvenir!, li as HTMLElement]));
    const all = [...items.keys()].map((id): Thing => {
      const [w, h] = SOUVENIRS[id].size;
      return { id, x: 0, y: 0, w, h, vx: 0, vy: 0, held: null };
    });
    things.current = new Map(all.map((t) => [t.id, t]));

    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let calm = 0;
    let lastKnock = 0;
    const pendingAudio: ScheduledCue[] = [];

    const draw = () => {
      const still = prefersReducedMotion();
      for (const t of all) {
        const lean = still || Math.abs(t.vx) < 0.3 ? 0 : t.vx * 2.5;
        items.get(t.id)!.style.transform = `translate(${t.x}px, ${t.y}px) rotate(${lean}deg)`;
      }
    };

    const react = (hits: Hit[]) => {
      for (const { a, b, speed } of hits) {
        if (speed > 1.5 && performance.now() - lastKnock > 85) {
          lastKnock = performance.now();
          soundEngine.playKnock(speed / 11);
        }
        const friends = b && findFriends(a.id, b.id);
        if (!friends || !(touched.current.has(a.id) || touched.current.has(b.id))) continue;
        touched.current.delete(a.id);
        touched.current.delete(b.id);
        soundEngine.playSouvenir(SOUVENIRS[a.id].sound);
        pendingAudio.push(soundEngine.schedule(70, () => soundEngine.playSouvenir(SOUVENIRS[b.id].sound)));
        setOpenIds((ids) => [...new Set([...ids, a.id, b.id])]);
        setLine(friends.text);
        const known = loadMet();
        if (known.includes(friends.id)) continue;
        saveMet([...known, friends.id]);
        setMet(loadMet());
        pendingAudio.push(soundEngine.schedule(150, () => soundEngine.playSecretFound()));
        const at = list.getBoundingClientRect();
        emitMintBurst(at.left + (a.x + a.w / 2 + b.x + b.w / 2) / 2, at.top + Math.min(a.y, b.y), 'spark');
      }
    };

    const tick = (now: number) => {
      frame = 0;
      // After a pause, go on from here instead of catching up.
      last = Math.max(last, now - 50);
      while (now - last >= STEP_MS && calm < CALM_STEPS) {
        last += STEP_MS;
        react(stepShelf(all, width, height));
        calm = isCalm(all) ? calm + 1 : 0;
      }
      if (calm < CALM_STEPS) frame = requestAnimationFrame(tick);
      else touched.current.clear();
      draw();
    };

    wake.current = () => {
      calm = 0;
      if (prefersReducedMotion() && all.every((t) => !t.held)) {
        react(settle(all, width, height));
        calm = CALM_STEPS;
        touched.current.clear();
        draw();
      } else if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const arrange = () => {
      if (list.clientWidth === width) return;
      width = list.clientWidth;
      const scale = width < NARROW ? NARROW_SCALE : 1;
      for (const t of all) {
        [t.w, t.h] = SOUVENIRS[t.id].size.map((side) => side * scale);
        const svg = items.get(t.id)!.querySelector('svg')!;
        svg.setAttribute('width', String(t.w));
        svg.setAttribute('height', String(t.h));
      }
      const rows = Math.ceil(all.reduce((sum, t) => sum + t.w + 8, 0) / width);
      // One row more than they need, to throw them about in.
      height = (rows + 1) * Math.max(...all.map((t) => t.h));
      list.style.height = `${height}px`;
      layOut(all, width, height);
      settle(all, width, height);
      draw();
    };
    arrange();
    const observer = new ResizeObserver(arrange);
    observer.observe(list);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      for (const h of pendingAudio) h.cancel();
      pendingAudio.length = 0;
    };
  }, [ownedKey]);

  const drop = (id: string) => {
    const thing = things.current.get(id);
    if (!thing?.held) return;
    thing.held = null;
    wake.current();
  };

  const nudge = (e: React.KeyboardEvent, id: string) => {
    const thing = things.current.get(id);
    if (!thing || !['ArrowLeft', 'ArrowRight', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    touched.current.add(id);
    if (e.key === 'ArrowLeft') thing.vx = -NUDGE_SPEED;
    else if (e.key === 'ArrowRight') thing.vx = NUDGE_SPEED;
    else if (Math.abs(thing.vy) < 1) thing.vy = -HOP_SPEED;
    wake.current();
  };

  const canMeet = FRIENDS.some((f) => !met.includes(f.id) && f.pair.every((id) => owned.includes(id)));

  return (
    <div className="souvenir-shelf">
      <GoldCast />
      <ul ref={shelf} aria-label="Souvenirs from your clients">
        {owned.map((id) => (
          <li key={id} data-souvenir={id}>
            <Souvenir
              id={id}
              open={openIds.includes(id)}
              onToggle={() => {
                const open = openIds.includes(id);
                setOpenIds(open ? openIds.filter((other) => other !== id) : [...openIds, id]);
                setLine(open ? SOUVENIRS[id].name : SOUVENIRS[id].line);
              }}
              ignoreClick={() => grip.current.moved}
              aria-describedby="souvenir-help"
              onKeyDown={(e) => nudge(e, id)}
              onPointerDown={(e) => {
                const thing = things.current.get(id);
                if (e.button !== 0 || !thing) return;
                e.currentTarget.setPointerCapture(e.pointerId);
                grip.current = {
                  x: e.clientX,
                  y: e.clientY,
                  dx: thing.x - e.clientX,
                  dy: thing.y - e.clientY,
                  moved: false,
                };
              }}
              onPointerMove={(e) => {
                const thing = things.current.get(id);
                if (!thing || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
                const { x, y, dx, dy, moved } = grip.current;
                if (!moved) {
                  if (Math.hypot(e.clientX - x, e.clientY - y) < 5) return;
                  grip.current.moved = true;
                  soundEngine.playSouvenirPickup();
                }
                touched.current.add(id);
                thing.held = { x: e.clientX + dx, y: e.clientY + dy };
                wake.current();
              }}
              onLostPointerCapture={() => drop(id)}
            />
          </li>
        ))}
      </ul>
      <p role="status">
        {line ||
          (canMeet
            ? 'Two of your souvenirs would like to meet.'
            : 'More cases bring more souvenirs, and some of them know each other.')}
      </p>
      <p id="souvenir-help" className="souvenir-shelf__help">
        Click one to open it, and again to put it back. Drag it, throw it, or move it with the arrow keys.{' '}
        <strong>
          Friends found: {met.length} of {FRIENDS.length}.
        </strong>
      </p>
    </div>
  );
};
