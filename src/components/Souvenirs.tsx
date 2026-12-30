import React, { useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { soundEngine, type ScheduledCue } from '../engine/audio';
import {
  findFriends,
  friendOf,
  FRIENDS,
  loadMet,
  loadShelfDisplay,
  MAX_LEDGE,
  resolveLedge,
  stirringFor,
  saveMet,
  saveShelfDisplay,
  toggleShelfPin,
  type Friends,
  type FriendsId,
} from '../engine/friends';
import { prefersReducedMotion } from '../engine/motion';
import { findSecret } from '../engine/secrets';
import {
  CALM_STEPS,
  isCalm,
  settle,
  STEP_MS,
  stepShelf,
  type Hit,
  type Thing,
} from '../engine/shelf';
import { emitMintBurst } from './ReactiveWorldLayer';
import { SOUVENIRS } from './souvenirArt';
import { useCardDialog } from './useCardDialog';

export const souvenirName = (caseId: string): string | undefined => SOUVENIRS[caseId]?.name;

/** On a narrow screen they are smaller, so that the single-row ledge never crowds. */
const NARROW = 520;
const NARROW_SCALE = 0.76;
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

/** Every resting souvenir is cast in gold: this turns the light and dark of its colours into metal. */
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

interface LedgeHandle {
  /** Gently slides two souvenirs on the ledge towards each other so they physically meet. */
  slideTogether: (aId: string, bId: string) => void;
}

interface PhysicsLedgeProps {
  ids: readonly string[];
  ariaLabel: string;
  helpId?: string;
  compact?: boolean;
  emptyText?: string;
  openIds: readonly string[];
  onToggle: (id: string) => void;
  onInteract?: (id: string) => void;
  onFriendsMeet: (friends: Friends, aId: string, bId: string, burst?: { x: number; y: number }) => void;
  /** Two that are not friends have met, with nobody else on the ledge. */
  onStrangersMeet?: (aId: string, bId: string) => void;
  ledgeRef?: React.Ref<LedgeHandle>;
}

/** A single breathable brass-edged ledge: up to MAX_LEDGE keepsakes with room to open, toss, stack and meet. */
const PhysicsLedge: React.FC<PhysicsLedgeProps> = ({
  ids,
  ariaLabel,
  helpId,
  compact = false,
  emptyText,
  openIds,
  onToggle,
  onInteract,
  onFriendsMeet,
  onStrangersMeet,
  ledgeRef,
}) => {
  const shelf = useRef<HTMLUListElement>(null);
  const things = useRef(new Map<string, Thing>());
  const wake = useRef(() => {});
  const grip = useRef({ x: 0, y: 0, dx: 0, dy: 0, moved: false });
  /** What the player has moved since everything last lay still. Only these can meet a friend. */
  const touched = useRef(new Set<string>());
  const onFriendsMeetRef = useRef(onFriendsMeet);
  onFriendsMeetRef.current = onFriendsMeet;
  const onStrangersMeetRef = useRef(onStrangersMeet);
  onStrangersMeetRef.current = onStrangersMeet;

  const idsKey = ids.join();

  useImperativeHandle(
    ledgeRef,
    () => ({
      slideTogether: (aId: string, bId: string) => {
        const a = things.current.get(aId);
        const b = things.current.get(bId);
        if (!a || !b) return;
        touched.current.add(aId);
        touched.current.add(bId);
        if (prefersReducedMotion()) {
          const mid = (a.x + b.x) / 2;
          a.x = Math.max(0, mid - a.w * 0.45);
          b.x = a.x + a.w * 0.9;
        } else {
          const dir = a.x <= b.x ? 1 : -1;
          a.vx = dir * 5.8;
          b.vx = -dir * 5.8;
          a.vy = -2.2;
          b.vy = -2.2;
        }
        wake.current();
      },
    }),
    []
  );

  useEffect(() => {
    const list = shelf.current;
    if (!list) return;
    const items = new Map(
      [...list.children].map((li) => [(li as HTMLElement).dataset.souvenir!, li as HTMLElement])
    );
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
        if (!b || !(touched.current.has(a.id) || touched.current.has(b.id))) continue;
        const friends = findFriends(a.id, b.id);
        // In a crowd, strangers only bump into each other.
        if (!friends && all.length > 2) continue;
        touched.current.delete(a.id);
        touched.current.delete(b.id);
        if (!friends) {
          onStrangersMeetRef.current?.(a.id, b.id);
          continue;
        }
        soundEngine.playSouvenir(SOUVENIRS[a.id].sound);
        pendingAudio.push(soundEngine.schedule(70, () => soundEngine.playSouvenir(SOUVENIRS[b.id].sound)));
        const at = list.getBoundingClientRect();
        const burst = {
          x: at.left + (a.x + a.w / 2 + b.x + b.w / 2) / 2,
          y: at.top + Math.min(a.y, b.y),
        };
        onFriendsMeetRef.current(friends, a.id, b.id, burst);
      }
    };

    const tick = (now: number) => {
      frame = 0;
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
      const nextWidth = list.clientWidth;
      if (nextWidth <= 0 || nextWidth === width) return;
      width = nextWidth;

      if (all.length === 0) {
        height = compact ? 116 : 156;
        list.style.height = `${height}px`;
        return;
      }

      const baseScale = width < NARROW ? NARROW_SCALE : compact ? 0.86 : 1;
      const minGap = 10;
      const rawTotal = all.reduce((sum, t) => sum + SOUVENIRS[t.id].size[0] * baseScale, 0);
      const avail = Math.max(60, width - 20 - Math.max(0, all.length - 1) * minGap);
      const fitScale = rawTotal > avail ? baseScale * (avail / rawTotal) : baseScale;

      for (const t of all) {
        [t.w, t.h] = SOUVENIRS[t.id].size.map((side) => Math.round(side * fitScale));
        const svg = items.get(t.id)!.querySelector('svg')!;
        svg.setAttribute('width', String(t.w));
        svg.setAttribute('height', String(t.h));
      }

      const tallest = Math.max(...all.map((t) => t.h));
      // Generous vertical headroom so opened lids and tossed keepsakes never clip.
      height = Math.max(compact ? 124 : 162, tallest + (compact ? 48 : 74));
      list.style.height = `${height}px`;

      const sumW = all.reduce((sum, t) => sum + t.w, 0);
      const gap = Math.min(compact ? 24 : 36, Math.max(minGap, Math.floor((width - sumW) / (all.length + 1))));
      const rowW = sumW + gap * Math.max(0, all.length - 1);
      let x = Math.max(8, Math.floor((width - rowW) / 2));
      for (const t of all) {
        Object.assign(t, { x, y: height - t.h, vx: 0, vy: 0, held: null });
        x += t.w + gap;
      }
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
  }, [idsKey, compact]);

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
    onInteract?.(id);
    if (e.key === 'ArrowLeft') thing.vx = -NUDGE_SPEED;
    else if (e.key === 'ArrowRight') thing.vx = NUDGE_SPEED;
    else if (Math.abs(thing.vy) < 1) thing.vy = -HOP_SPEED;
    wake.current();
  };

  return (
    <div className={compact ? 'souvenir-ledge' : 'souvenir-ledge souvenir-ledge--stage'}>
      <ul ref={shelf} aria-label={ariaLabel} className="souvenir-ledge__track">
        {ids.map((id) => (
          <li key={id} data-souvenir={id}>
            <Souvenir
              id={id}
              open={openIds.includes(id)}
              onToggle={() => {
                onInteract?.(id);
                onToggle(id);
              }}
              ignoreClick={() => grip.current.moved}
              aria-describedby={helpId}
              onKeyDown={(e) => nudge(e, id)}
              onPointerDown={(e) => {
                const thing = things.current.get(id);
                if (e.button !== 0 || !thing) return;
                e.currentTarget.setPointerCapture(e.pointerId);
                onInteract?.(id);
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
      {ids.length === 0 && emptyText && <p className="souvenir-ledge__empty">{emptyText}</p>}
    </div>
  );
};

/** Miniature SVG preview for pigeonholes and Friends Notes cards. */
const SouvenirThumb: React.FC<{ id: string; maxSide?: number; coloured?: boolean }> = ({
  id,
  maxSide = 58,
  coloured = false,
}) => {
  const { size, art } = SOUVENIRS[id];
  const scale = Math.min(1, maxSide / Math.max(size[0], size[1]));
  const w = Math.round(size[0] * scale);
  const h = Math.round(size[1] * scale);
  return (
    <svg
      viewBox={`0 0 ${size[0]} ${size[1]}`}
      width={w}
      height={h}
      className={coloured ? 'curio-thumb curio-thumb--coloured' : 'curio-thumb'}
      aria-hidden="true"
    >
      {art}
    </svg>
  );
};

type CabinetFilter = 'all' | 'met' | 'shelf';

interface CurioCabinetProps {
  owned: readonly string[];
  pinned: readonly string[];
  met: readonly FriendsId[];
  canMeet: boolean;
  onTogglePin: (id: string) => void;
  onRecordMet: (friends: Friends) => void;
  onClose: () => void;
}

const CurioCabinet: React.FC<CurioCabinetProps> = ({
  owned,
  pinned,
  met,
  canMeet,
  onTogglePin,
  onRecordMet,
  onClose,
}) => {
  const dialogRef = useCardDialog();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const ledgeRef = useRef<LedgeHandle>(null);

  const [tab, setTab] = useState<'cabinet' | 'notes'>('cabinet');
  const [filter, setFilter] = useState<CabinetFilter>('all');
  const [stageIds, setStageIds] = useState<string[]>(() => pinned.slice(0, MAX_LEDGE));
  const [openIds, setOpenIds] = useState<readonly string[]>([]);
  const [activeId, setActiveId] = useState<string | null>(() => pinned[0] ?? owned[0] ?? null);
  const [line, setLine] = useState('');
  /** The keepsake that has just met a stranger, and looks round for its friend. */
  const [seeker, setSeeker] = useState<string | null>(null);

  useEffect(() => {
    dialogRef.current?.scrollTo(0, 0);
    titleRef.current?.focus({ preventScroll: true });
  }, [dialogRef]);

  const stirring = seeker && stageIds.includes(seeker) ? stirringFor(seeker, owned, met) : [];

  // Any two can be introduced, so the button does not say whether they are friends.
  const canIntroduce =
    stageIds.length === 2 && !met.some((id) => id === findFriends(stageIds[0], stageIds[1])?.id);

  const isMetOwned = useCallback(
    (id: string) => {
      const pair = friendOf(id);
      return Boolean(pair && met.includes(pair.friends.id));
    },
    [met]
  );

  const handleStrangersMeet = (aId: string, bId: string) => {
    const looking = [activeId, aId, bId].find(
      (id) => (id === aId || id === bId) && !isMetOwned(id)
    );
    setSeeker(looking ?? null);
    // A filter could hide the cubbies that stir.
    setFilter('all');
    if (!looking) setLine('They are polite about it. Each of them already has a friend.');
    else if (stirringFor(looking, owned, met).length > 0)
      setLine(`${SOUVENIRS[looking].name} is polite about it, but looks round at the cubbies. Somebody in there was listening.`);
    else setLine(`${SOUVENIRS[looking].name} is polite about it, but looks at the door. Its friend has not come in yet.`);
  };

  const handleFriendsMeet = useCallback(
    (friends: Friends, aId: string, bId: string, burst?: { x: number; y: number }) => {
      setOpenIds((ids) => [...new Set([...ids, aId, bId])]);
      setLine(friends.text);
      const isNew = !loadMet().includes(friends.id);
      onRecordMet(friends);
      if (isNew && burst) emitMintBurst(burst.x, burst.y, 'spark');
    },
    [onRecordMet]
  );

  const toggleOnStage = (id: string) => {
    setActiveId(id);
    if (stageIds.includes(id)) {
      soundEngine.playCubbyPlace();
      setStageIds((ids) => ids.filter((other) => other !== id));
      setOpenIds((ids) => ids.filter((other) => other !== id));
      setLine(`${SOUVENIRS[id].name} — put back in its cubby.`);
      return;
    }
    soundEngine.playSouvenirPickup();
    const next = [...stageIds, id].slice(-MAX_LEDGE);
    setStageIds(next);
    setLine(SOUVENIRS[id].name);
  };

  const filteredOwned = useMemo(() => {
    if (filter === 'met') return owned.filter(isMetOwned);
    if (filter === 'shelf') return owned.filter((id) => pinned.includes(id));
    return owned;
  }, [filter, owned, pinned, isMetOwned]);

  const metOwnedCount = useMemo(() => owned.filter(isMetOwned).length, [owned, isMetOwned]);
  const metEntries = useMemo(() => FRIENDS.filter((f) => met.includes(f.id)), [met]);

  const stageStatus =
    line ||
    (canMeet
      ? 'Two of your souvenirs would like to meet. Open them and listen to what they say, then put two on the ledge.'
      : 'Click any keepsake on the ledge to open it, or choose which favourites sit on your home shelf.');

  return (
    <dialog
      ref={dialogRef}
      className="curio-dialog"
      aria-labelledby="curio-cabinet-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) dialogRef.current?.close();
      }}
    >
      <div className="curio-dialog__head">
        <div className="curio-dialog__title-row">
          <div>
            <h2 id="curio-cabinet-title" ref={titleRef} tabIndex={-1} className="curio-dialog__title">
              Curio cabinet
            </h2>
            <p className="curio-dialog__meta">
              {owned.length} keepsake{owned.length === 1 ? '' : 's'} ·{' '}
              <strong>
                Friends found: {met.length} of {FRIENDS.length}.
              </strong>
            </p>
          </div>
          <button
            type="button"
            className="btn-slate"
            onClick={() => dialogRef.current?.close()}
          >
            Close
          </button>
        </div>

        <div className="curio-tabs" role="tablist" aria-label="Curio cabinet views">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'cabinet'}
            className={tab === 'cabinet' ? 'curio-tab curio-tab--active' : 'curio-tab'}
            onClick={() => {
              soundEngine.playControlTap();
              setTab('cabinet');
            }}
          >
            Cabinet &amp; ledge
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'notes'}
            className={tab === 'notes' ? 'curio-tab curio-tab--active' : 'curio-tab'}
            onClick={() => {
              soundEngine.playControlTap();
              setTab('notes');
            }}
          >
            Friends notes ({met.length})
          </button>
        </div>
      </div>

      <div className="curio-dialog__body">
        {tab === 'cabinet' ? (
          <>
            <section className="curio-stage" aria-labelledby="curio-stage-heading">
              <div className="curio-stage__bar">
                <h3 id="curio-stage-heading">Play ledge</h3>
                <div className="curio-stage__actions">
                  {canIntroduce && (
                    <button
                      type="button"
                      className="btn-mint curio-stage__btn"
                      onClick={() => ledgeRef.current?.slideTogether(stageIds[0], stageIds[1])}
                    >
                      Introduce them
                    </button>
                  )}
                  {stageIds.length > 0 && (
                    <button
                      type="button"
                      className="btn-slate curio-stage__btn"
                      onClick={() => {
                        soundEngine.playCubbyTidy();
                        setStageIds([]);
                        setOpenIds([]);
                        setActiveId(null);
                        setLine('');
                      }}
                    >
                      Tidy ledge
                    </button>
                  )}
                </div>
              </div>

              <PhysicsLedge
                ids={stageIds}
                ariaLabel="Play ledge"
                helpId="curio-stage-help"
                emptyText="The ledge is clear. Pick keepsakes from the cubbies below to open, toss, or introduce them."
                openIds={openIds}
                onInteract={setActiveId}
                onToggle={(id) => {
                  const isOpen = openIds.includes(id);
                  setOpenIds(isOpen ? openIds.filter((other) => other !== id) : [...openIds, id]);
                  setLine(isOpen ? SOUVENIRS[id].name : SOUVENIRS[id].line);
                }}
                onFriendsMeet={handleFriendsMeet}
                onStrangersMeet={handleStrangersMeet}
                ledgeRef={ledgeRef}
              />

              <p role="status" className="curio-slip paper-surface">
                {stageStatus}
              </p>
              <p id="curio-stage-help" className="curio-stage__help">
                Click a keepsake to open it, drag or throw it, or nudge it with the arrow keys.
                Leave only two on the ledge to introduce them.
              </p>
            </section>

            <section className="curio-collection" aria-labelledby="curio-collection-heading">
              <div className="curio-collection__head">
                <h3 id="curio-collection-heading">Pigeonholes</h3>
                {owned.length > MAX_LEDGE && (
                  <div className="curio-filters" role="group" aria-label="Filter keepsakes">
                    {(
                      [
                        ['all', `All (${owned.length})`],
                        ...(metOwnedCount > 0 ? ([['met', `Friends met (${metOwnedCount})`]] as const) : []),
                        ['shelf', `On shelf (${pinned.length})`],
                      ] as const
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        aria-pressed={filter === key}
                        className={filter === key ? 'curio-filter curio-filter--active' : 'curio-filter'}
                        onClick={() => {
                          soundEngine.playControlTap();
                          setFilter(key);
                        }}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <ul className="curio-grid" aria-label="All collected souvenirs">
                {filteredOwned.map((id) => {
                  const info = SOUVENIRS[id];
                  const onStage = stageIds.includes(id);
                  const isPinned = pinned.includes(id);
                  const metPair = isMetOwned(id);
                  const stirs = stirring.includes(id) && !onStage;
                  return (
                    <li
                      key={id}
                      data-cubby={id}
                      className={`curio-cubby${onStage ? ' curio-cubby--on-ledge' : ''}${
                        stirs ? ' curio-cubby--stirs' : ''
                      }`}
                    >
                      <div className="curio-cubby__top">
                        <span className="curio-cubby__tag">
                          {metPair ? 'Met' : stirs ? 'Stirs' : onStage ? 'On ledge' : ''}
                        </span>
                        <button
                          type="button"
                          className={isPinned ? 'curio-pin curio-pin--on' : 'curio-pin'}
                          aria-pressed={isPinned}
                          aria-label={
                            isPinned
                              ? `Remove ${info.name} from your shelf`
                              : `Display ${info.name} on your shelf`
                          }
                          title={isPinned ? 'Displayed on your home shelf' : 'Pin to your home shelf'}
                          onClick={() => {
                            soundEngine.playControlTap();
                            onTogglePin(id);
                          }}
                        >
                          {isPinned ? '★' : '☆'}
                        </button>
                      </div>
                      <button
                        type="button"
                        className="curio-cubby__pick"
                        aria-pressed={onStage}
                        onClick={() => toggleOnStage(id)}
                      >
                        <span className="curio-cubby__art">
                          <SouvenirThumb id={id} coloured={onStage || metPair} />
                        </span>
                        <span className="curio-cubby__name">{info.name}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          </>
        ) : (
          <section className="curio-notes" aria-label="Friends notes">
            {metEntries.length === 0 ? (
              <div className="curio-notes__empty paper-surface">
                <p>
                  No souvenirs have been introduced yet. Open a few and listen to what they say, then
                  put two on the play ledge. If you guess wrong, watch the cubbies: one of those that
                  stir holds the friend.
                </p>
              </div>
            ) : (
              <>
                <p className="curio-notes__lead">
                  {canMeet
                    ? 'More of your souvenirs know each other. Open the cabinet ledge to introduce them.'
                    : 'Every meeting you have witnessed so far, kept on file.'}
                </p>
                <ul className="curio-notes__list">
                  {metEntries.map((entry) => {
                    const [aId, bId] = entry.pair;
                    return (
                      <li key={entry.id} className="curio-note paper-surface">
                        <div className="curio-note__pair">
                          {SOUVENIRS[aId] && <SouvenirThumb id={aId} maxSide={46} coloured />}
                          {SOUVENIRS[bId] && <SouvenirThumb id={bId} maxSide={46} coloured />}
                        </div>
                        <div className="curio-note__copy">
                          <p className="curio-note__names">
                            {SOUVENIRS[aId]?.name} &amp; {SOUVENIRS[bId]?.name}
                          </p>
                          <p className="curio-note__quote">“{entry.text}”</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </>
            )}
          </section>
        )}
      </div>
    </dialog>
  );
};

/** The curated home desk ledge (up to 4 favourites) + slide-open Curio Cabinet for the full collection. */
export const Souvenirs: React.FC<{ caseIds: readonly string[] }> = ({ caseIds }) => {
  const owned = useMemo(() => caseIds.filter(souvenirName), [caseIds]);
  const [savedPins, setSavedPins] = useState<string[] | null>(loadShelfDisplay);
  const [met, setMet] = useState<FriendsId[]>(loadMet);
  const [openIds, setOpenIds] = useState<readonly string[]>([]);
  const [line, setLine] = useState('');
  const [cabinetOpen, setCabinetOpen] = useState(false);

  const ledgeIds = useMemo(() => resolveLedge(owned, savedPins), [owned, savedPins]);
  const canMeet = useMemo(
    () => FRIENDS.some((f) => !met.includes(f.id) && f.pair.every((id) => owned.includes(id))),
    [met, owned]
  );

  const recordMet = useCallback((friends: Friends) => {
    const known = loadMet();
    if (known.includes(friends.id)) return;
    saveMet([...known, friends.id]);
    setMet(loadMet());
    soundEngine.schedule(150, () => soundEngine.playSecretFound());
  }, []);

  const handleLedgeFriendsMeet = useCallback(
    (friends: Friends, aId: string, bId: string, burst?: { x: number; y: number }) => {
      setOpenIds((ids) => [...new Set([...ids, aId, bId])]);
      setLine(friends.text);
      const isNew = !loadMet().includes(friends.id);
      recordMet(friends);
      if (isNew && burst) emitMintBurst(burst.x, burst.y, 'spark');
    },
    [recordMet]
  );

  const handleTogglePin = useCallback(
    (id: string) => {
      const next = toggleShelfPin(owned, ledgeIds, id);
      saveShelfDisplay(next);
      setSavedPins(next);
    },
    [owned, ledgeIds]
  );

  if (owned.length === 0) return null;

  return (
    <section className="souvenir-shelf" aria-labelledby="souvenir-ledge-title">
      <GoldCast />
      <div className="souvenir-shelf__head">
        <div className="souvenir-shelf__label">
          <h3 id="souvenir-ledge-title">On your shelf</h3>
          <span className="souvenir-shelf__count">
            {owned.length > ledgeIds.length
              ? `${ledgeIds.length} of ${owned.length}`
              : `${owned.length} keepsake${owned.length === 1 ? '' : 's'}`}
          </span>
        </div>
        <button
          type="button"
          className="btn-slate souvenir-shelf__open"
          onClick={() => setCabinetOpen(true)}
        >
          {canMeet && <span className="souvenir-glint" aria-hidden="true" />}
          Curio cabinet{owned.length > 1 ? ` (${owned.length})` : ''}
        </button>
      </div>

      <PhysicsLedge
        compact
        ids={ledgeIds}
        ariaLabel="Souvenirs from your clients"
        helpId="souvenir-help"
        openIds={openIds}
        onToggle={(id) => {
          const isOpen = openIds.includes(id);
          setOpenIds(isOpen ? openIds.filter((other) => other !== id) : [...openIds, id]);
          setLine(isOpen ? SOUVENIRS[id].name : SOUVENIRS[id].line);
        }}
        onFriendsMeet={handleLedgeFriendsMeet}
      />

      <p role="status" className="souvenir-shelf__status">
        {line ||
          (canMeet
            ? 'Two of your souvenirs would like to meet.'
            : owned.length > ledgeIds.length
              ? `Open the cabinet to browse all ${owned.length} keepsakes or swap your shelf.`
              : 'Click one to open it, or drag it along the shelf.')}
      </p>
      <p id="souvenir-help" className="souvenir-shelf__help">
        Click to open, drag or nudge with arrow keys.{' '}
        <strong>
          Friends found: {met.length} of {FRIENDS.length}.
        </strong>
      </p>

      {cabinetOpen && (
        <CurioCabinet
          owned={owned}
          pinned={ledgeIds}
          met={met}
          canMeet={canMeet}
          onTogglePin={handleTogglePin}
          onRecordMet={recordMet}
          onClose={() => setCabinetOpen(false)}
        />
      )}
    </section>
  );
};
