import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { pressFor } from '../engine/inkPad';
import { soundEngine } from '../engine/audio';
import { CARD, MAX_PATCHES, tidyPlaces, type Place } from '../engine/board';
import { pinPlace } from '../engine/pinRegistry';
import type { BoardPlace } from '../engine/places';
import type {
  BoardConnection,
  BoardGroup,
  BoardPin,
  CaseDefinition,
  FindingDraft,
  PlayerFinding,
  TileAccent,
} from '../engine/types';
import { onPages } from '../engine/loosePages';
import { Fold } from './Fold';
import { PinPreview } from './PinPreview';
import { emitFloatingChip, emitMintBurst } from './ReactiveWorldLayer';
import { hasWords, SourceJump, usePinStrips } from './Tray';
import { useScreenFocus } from './useScreenFocus';

interface EvidenceBoardProps {
  place: BoardPlace;
  selection: string[];
  onSelect: (ids: string[]) => void;
  caseDef: CaseDefinition;
  pins: BoardPin[];
  /** Where cards hung before */
  holes?: readonly Place[];
  groups: BoardGroup[];
  connections: BoardConnection[];
  findings: PlayerFinding[];
  isReadOnly: boolean;
  onMovePin: (pinId: string, x: number, y: number, autoGroupId?: string | null) => void;
  /** Cards were taken off these places. */
  onLeaveHoles: (places: Place[]) => void;
  onUpdatePinNote: (pinId: string, note: string) => void;
  onSetPinGroup: (pinId: string, groupId: string | null) => void;
  onRemovePin: (pinId: string) => void;
  onAddGroup: () => void;
  onUpdateGroup: (groupId: string, patch: Partial<BoardGroup>) => void;
  onMoveGroupWithPins: (groupId: string, dx: number, dy: number) => void;
  onRemoveGroup: (groupId: string) => void;
  onToggleConnection: (fromPinId: string, toPinId: string) => void;
  onUpdateConnectionLabel: (connectionId: string, label: string) => void;
  onRemoveConnection: (connectionId: string) => void;
  onJumpToSource: (pin: BoardPin) => void;
  onDraftFindingFromPins: (pinIds: string[]) => void;
  /** The other open pages of the report */
  pages?: readonly FindingDraft[];
  /** The pages that the selected pins can go on */
  pageRow?: React.ReactNode;
}

const BOARD_WIDTH = 1800;
const GROUP_ACCENTS: Exclude<TileAccent, 'slate'>[] = ['mint', 'ultraviolet', 'amber', 'coral', 'white'];

type Point = { x: number; y: number };

/** The head of the pin that holds a card */
const pinHead = (pin: Point): Point => ({ x: pin.x + CARD.width / 2, y: pin.y + 3 });

/** A string between two pins, and the point where its label hangs. A long string hangs lower. */
const hang = (a: Point, b: Point) => {
  const sag = Math.min(58, Math.hypot(b.x - a.x, b.y - a.y) ** 2 / 5000);
  const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  return { d: `M${a.x} ${a.y}Q${mid.x} ${mid.y + sag * 2} ${b.x} ${b.y}`, x: mid.x, y: mid.y + sag };
};

/** The head of a pin, seen from above: turned antique-brass collar around a violet enamel jewel */
const PIN_HEAD_DEFS = (
  <defs>
    <radialGradient id="pin-rim" cx=".32" cy=".28" r=".75">
      <stop offset="0" stopColor="#fff5ce" />
      <stop offset=".35" stopColor="#ebd084" />
      <stop offset=".75" stopColor="#b48530" />
      <stop offset="1" stopColor="#5a3c0c" />
    </radialGradient>
    <radialGradient id="pin-core" cx=".36" cy=".32" r=".72">
      <stop offset="0" stopColor="#b9afff" />
      <stop offset=".26" stopColor="#5646d4" />
      <stop offset=".68" stopColor="#312296" />
      <stop offset="1" stopColor="#191054" />
    </radialGradient>
  </defs>
);

const PinHead: React.FC<Point> = ({ x, y }) => (
  <g className="pin-head">
    <circle className="pin-head__shadow" cx={x} cy={y + 2.5} r="10.2" />
    <circle className="pin-head__rim" cx={x} cy={y} r="10" />
    <circle className="pin-head__core" cx={x} cy={y} r="5.8" />
  </g>
);

/** The thread between two cards, over its own shadow */
const Thread: React.FC<{ d: string; isNew?: boolean; tone?: 'faint' | 'bridge' }> = ({ d, isNew = false, tone }) => (
  <g className={['string', isNew && 'string--new', tone && `string--${tone}`].filter(Boolean).join(' ')}>
    <path className="string__shadow" d={d} pathLength="1" />
    <path className="string__line" d={d} pathLength="1" />
    <path className="string__twist" d={d} />
  </g>
);

export const EvidenceBoard: React.FC<EvidenceBoardProps> = ({
  caseDef,
  place,
  selection,
  onSelect,
  pins,
  holes = [],
  groups,
  connections,
  findings,
  isReadOnly,
  onMovePin,
  onLeaveHoles,
  onUpdatePinNote,
  onSetPinGroup,
  onRemovePin,
  onAddGroup,
  onUpdateGroup,
  onMoveGroupWithPins,
  onRemoveGroup,
  onToggleConnection,
  onUpdateConnectionLabel,
  onRemoveConnection,
  onJumpToSource,
  onDraftFindingFromPins,
  pages = [],
  pageRow,
}) => {
  const preferList = () =>
    window.innerWidth < 768 ||
    (window.matchMedia?.('(pointer: coarse)').matches && window.innerHeight < 500);
  const [viewMode, setViewMode] = useState<'canvas' | 'list'>(() =>
    place.mode ?? (preferList() ? 'list' : 'canvas')
  );
  // Only a string tied while the board is open snaps tight.
  const [oldConnectionIds] = useState(() => new Set(connections.map((c) => c.id)));
  const [zoom, setZoom] = useState(place.zoom ?? 1);
  const [linkFrom, setLinkFrom] = useState<string | null>(null);
  const [draggingPinId, setDraggingPinId] = useState<string | null>(null);
  const [tilt, setTilt] = useState(0);
  /** The loose end of a string that the player is pulling from a pin */
  const [stringEnd, setStringEnd] = useState<Point | null>(null);
  const [announcement, setAnnouncement] = useState('');
  const canvasRef = useRef<HTMLDivElement>(null);

  const view = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  useLayoutEffect(() => {
    place.mode = viewMode;
    const mat = view.current;
    if (!mat) return;
    if (place.canvas) mat.scrollTo(place.canvas);
  }, [place, viewMode]);
  useEffect(() => { place.zoom = zoom; }, [place, zoom]);

  // The card stands out until the player does something else here.
  const [cameFrom, setCameFrom] = useState(place.cameFrom);
  const leaveCard = (pinId?: string) => {
    place.cameFrom = pinId;
    setCameFrom(pinId);
  };
  const jumpToSource = (pin: BoardPin) => {
    leaveCard(pin.pinId);
    onJumpToSource(pin);
  };

  const drag = useRef<
    | { kind: 'pin'; pinId: string; startX: number; startY: number; lastX: number; from: Point }
    | { kind: 'group'; groupId: string; lastX: number; lastY: number }
    | { kind: 'string' }
    | null
  >(null);
  // A drag ends with a click too, which must not select the card.
  const hasMoved = useRef(false);
  const lastCardPointerType = useRef('mouse');
  const revealedCardOnTap = useRef<string | null>(null);

  useEffect(() => {
    const onResize = () => window.innerWidth < 768 && setViewMode('list');
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!linkFrom) return;
    const onKey = (e: KeyboardEvent) => {
      // A source sheet, client letter or the More menu gets the first Escape.
      if (e.key !== 'Escape' || e.defaultPrevented || document.querySelector('dialog[open], .sheet-backdrop')) return;
      setLinkFrom(null);
      setAnnouncement('No string was tied.');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [linkFrom]);

  // An unpinned card, deleted group, or removed string takes its buttons with it.
  useScreenFocus(`${pins.length}:${groups.length}:${connections.length}`);

  const strips = usePinStrips(caseDef, pins);
  const [filter, setFilter] = useState(place.filter ?? '');
  const [hideUsed, setHideUsed] = useState(place.hideUsed ?? false);
  const [inPile, setInPile] = useState(place.inPile ?? false);
  const isSearching = Boolean(filter.trim()) && !isReadOnly;
  const shown = isSearching ? strips.filter((strip) => hasWords(strip, filter, pins.find((p) => p.pinId === strip.id)?.note)) : strips;
  // Keep file order. Each card takes only its own height plus the gap, so the
  // next one can start in the first free column. Measure before restoring scroll.
  useLayoutEffect(() => {
    const board = list.current;
    if (!board || typeof ResizeObserver === 'undefined') return;
    const cards = Array.from(board.children) as HTMLElement[];
    const fit = (card: HTMLElement, height: number) => {
      card.style.gridRowEnd = `span ${Math.ceil((height + 16) / 4)}`;
    };
    const heights = cards.map((card) => card.getBoundingClientRect().height);
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) fit(entry.target as HTMLElement, entry.borderBoxSize[0].blockSize);
    });
    board.dataset.packed = '';
    cards.forEach((card, i) => {
      fit(card, heights[i]);
      observer.observe(card, { box: 'border-box' });
    });
    return () => observer.disconnect();
  }, [viewMode, pins, filter, hideUsed, inPile, findings, selection, isReadOnly]);
  useLayoutEffect(() => {
    window.scrollTo({ top: place.top ?? 0 });
  }, [place]);

  const matches = new Set(shown.map((strip) => strip.id));
  // The first card that fits comes into view, however far away it hangs.
  const firstMatch = isSearching ? shown[0]?.id : undefined;
  const previousMatch = useRef(firstMatch);
  useEffect(() => {
    // A restored search already has a canvas position, which may be at a later match.
    if (previousMatch.current === firstMatch) return;
    previousMatch.current = firstMatch;
    const card = firstMatch && view.current?.querySelector<HTMLElement>(`.note[data-pin-id="${CSS.escape(firstMatch)}"]`);
    if (!card) return;
    const box = view.current!.getBoundingClientRect();
    const at = card.getBoundingClientRect();
    if (at.left >= box.left && at.right <= box.right && at.top >= box.top && at.bottom <= box.bottom) return;
    view.current!.scrollBy({ left: at.left - box.left - 40, top: at.top - box.top - 40 });
  }, [firstMatch]);
  const papers = new Map(strips.map((strip) => [strip.id, strip.paper]));
  const pinMap = new Map(pins.map((p) => [p.pinId, p]));
  const selected = selection.filter((id) => pinMap.has(id));
  const findingsWith = (pinId: string) =>
    findings.flatMap((f, i) => (f.pinIds.includes(pinId) ? [i + 1] : []));
  const isUsedInFinding = (pinId: string) => findingsWith(pinId).length > 0;
  const usedIn = (pinId: string) => {
    const numbers = findingsWith(pinId);
    return [
      onPages(pages, (page) => Boolean(page.pinIds?.includes(pinId))),
      numbers.length > 0 && `In finding ${numbers.join(', ')}`,
    ].filter(Boolean).join(' · ');
  };
  const inFindings = pins.filter((p) => isUsedInFinding(p.pinId)).length;
  const hidesFiled = hideUsed && inFindings > 0 && !isReadOnly;
  const looseShown = shown.filter((strip) => !isUsedInFinding(strip.id) || selected.includes(strip.id));
  const usedShown = shown.filter((strip) => isUsedInFinding(strip.id) && !selected.includes(strip.id));
  const listShown = hidesFiled ? [...looseShown, ...(isSearching || inPile ? usedShown : [])] : shown;
  const isTurned = (pinId: string) =>
    hidesFiled && isUsedInFinding(pinId) && !selected.includes(pinId) && !(isSearching && matches.has(pinId));
  const isDimmed = (pinId: string) => isSearching && !matches.has(pinId);
  // Room for one more row below the lowest card
  const boardHeight = Math.max(1000, ...pins.map((p) => p.y + 420), ...groups.map((g) => g.y + g.height + 60));

  const groupAt = (x: number, y: number): string | null =>
    groups.find(
      (g) =>
        x + CARD.width / 2 >= g.x &&
        x + CARD.width / 2 <= g.x + g.width &&
        y + 70 >= g.y &&
        y + 70 <= g.y + g.height
    )?.id ?? null;

  const moveTo = (pinId: string, x: number, y: number) => {
    const to = {
      x: Math.max(12, Math.min(BOARD_WIDTH - CARD.width - 12, Math.round(x))),
      y: Math.max(16, Math.min(boardHeight - CARD.height, Math.round(y))),
    };
    onMovePin(pinId, to.x, to.y, groupAt(to.x, to.y));
  };

  const link = (from: string, to: string, at?: Point) => {
    const isLinked = connections.some(
      (c) =>
        (c.fromPinId === from && c.toPinId === to) || (c.fromPinId === to && c.toPinId === from)
    );
    onToggleConnection(from, to);
    setAnnouncement(isLinked ? 'String removed.' : 'Cards tied.');
    if (at && !isLinked) {
      emitMintBurst(at.x, at.y, 'spark');
      emitFloatingChip(at.x, at.y - 12, 'Tied', 'mint');
    }
  };

  const toggleSelect = (pinId: string) => {
    const isAdding = !selected.includes(pinId);
    soundEngine.playCardSelect(isAdding);
    onSelect(isAdding ? [...selected, pinId] : selected.filter((id) => id !== pinId));
  };

  /** Starts a link at this card, or ends the one that was started. */
  const chooseForLink = (pinId: string, at?: Point) => {
    if (isReadOnly) return;
    if (!linkFrom) {
      setLinkFrom(pinId);
      setAnnouncement('Now choose the card to tie it to.');
      return;
    }
    if (linkFrom !== pinId) link(linkFrom, pinId, at);
    setLinkFrom(null);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const now = drag.current;
    if (!now || isReadOnly) return;
    if (now.kind === 'pin') {
      const dx = e.clientX - now.startX;
      const dy = e.clientY - now.startY;
      if (Math.hypot(dx, dy) < 4 && !hasMoved.current) return;
      if (!hasMoved.current) soundEngine.playCardPickup();
      hasMoved.current = true;
      setDraggingPinId(now.pinId);
      // The card swings with the speed of the hand.
      const swing = Math.max(-10, Math.min(10, (e.clientX - now.lastX) * 0.55));
      now.lastX = e.clientX;
      setTilt((before) => Number((before * 0.55 + swing * 0.45).toFixed(2)));
      moveTo(now.pinId, now.from.x + dx / zoom, now.from.y + dy / zoom);
    } else if (now.kind === 'group') {
      const dx = Math.round((e.clientX - now.lastX) / zoom);
      const dy = Math.round((e.clientY - now.lastY) / zoom);
      if (dx === 0 && dy === 0) return;
      now.lastX = e.clientX;
      now.lastY = e.clientY;
      onMoveGroupWithPins(now.groupId, dx, dy);
    } else {
      hasMoved.current = true;
      const box = canvasRef.current!.getBoundingClientRect();
      setStringEnd({ x: (e.clientX - box.left) / zoom, y: (e.clientY - box.top) / zoom });
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    const now = drag.current;
    if (now?.kind === 'pin' && hasMoved.current) {
      soundEngine.playCardDrop();
      // A nudge stays in the same hole. A group moves as one sheet, with its pins in it.
      const card = pinMap.get(now.pinId);
      if (card && Math.hypot(card.x - now.from.x, card.y - now.from.y) > 24) onLeaveHoles([now.from]);
    }
    if (now?.kind === 'string' && hasMoved.current) {
      const target = document
        .elementFromPoint(e.clientX, e.clientY)
        ?.closest<HTMLElement>('[data-pin-id]')?.dataset.pinId;
      if (linkFrom && target && target !== linkFrom) link(linkFrom, target, { x: e.clientX, y: e.clientY });
      setLinkFrom(null);
    }
    drag.current = null;
    setDraggingPinId(null);
    setStringEnd(null);
    setTilt(0);
  };

  const handleCardKey = (e: React.KeyboardEvent, pin: BoardPin) => {
    if (e.target !== e.currentTarget) return;
    const step = e.shiftKey ? 32 : 16;
    const move = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (move) {
      if (isReadOnly) return;
      moveTo(pin.pinId, pin.x + move[0] * step, pin.y + move[1] * step);
    } else if (e.key === ' ') {
      toggleSelect(pin.pinId);
    } else if (e.key.toLowerCase() === 'c' && !e.metaKey && !e.ctrlKey) {
      chooseForLink(pin.pinId);
    } else if (e.key === 'Enter' && linkFrom) {
      chooseForLink(pin.pinId);
    } else {
      return;
    }
    e.preventDefault();
  };

  const handleGroupKey = (e: React.KeyboardEvent, group: BoardGroup) => {
    if (e.target !== e.currentTarget || isReadOnly) return;
    const step = e.shiftKey ? 32 : 16;
    const move = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!move) return;
    e.preventDefault();
    onMoveGroupWithPins(group.id, move[0] * step, move[1] * step);
  };

  const handleTidy = () => {
    const ordered = strips.map((strip) => pinMap.get(strip.id)!);
    const places = tidyPlaces(ordered, groups);
    onLeaveHoles(
      ordered.filter(({ pinId, x, y }) => {
        const to = places.get(pinId);
        return to && Math.hypot(to.x - x, to.y - y) > 24;
      })
    );
    for (const [pinId, place] of places) onMovePin(pinId, place.x, place.y);
    soundEngine.playCardsTidy();
    setAnnouncement('The loose cards lie in rows, file by file.');
  };

  const noteField = (pin: BoardPin, className: string) => (
    <input
      type="text"
      className={className}
      aria-label={`Your note on ${pin.contextLabel}`}
      placeholder="Your note"
      value={pin.note}
      disabled={isReadOnly}
      onChange={(e) => onUpdatePinNote(pin.pinId, e.target.value)}
    />
  );
  const groupField = (pin: BoardPin, className: string) =>
    groups.length > 0 && (
      <select
        aria-label={`Group for ${pin.contextLabel}`}
        className={className}
        value={pin.groupId ?? ''}
        disabled={isReadOnly}
        onChange={(e) => onSetPinGroup(pin.pinId, e.target.value || null)}
      >
        <option value="">No group</option>
        {groups.map((g) => (
          <option key={g.id} value={g.id}>
            {g.title}
          </option>
        ))}
      </select>
    );
  const linkedTo = (pinId: string) =>
    connections.flatMap((c) =>
      c.fromPinId === pinId ? [c.toPinId] : c.toPinId === pinId ? [c.fromPinId] : []
    );

  const pulledFrom = linkFrom && stringEnd ? pinMap.get(linkFrom) : undefined;

  return (
    <section
      aria-labelledby="board-heading"
      className="board"
      onPointerDownCapture={() => leaveCard()}
      onKeyDownCapture={() => leaveCard()}
    >
      <div aria-live="polite" className="visually-hidden">
        {announcement}
      </div>

      <div className="section-header-row">
        <div>
          <h2 id="board-heading" className="section-title">
            Evidence board
          </h2>
          <p className="section-subtitle">
            {pins.length} pin{pins.length === 1 ? '' : 's'}, {connections.length} string
            {connections.length === 1 ? '' : 's'}, {inFindings} in findings.
          </p>
          <p className="section-subtitle">
            Strings are optional and carry no marks. Tie lines that belong together.
          </p>
        </div>

        {pins.length > 0 && (
          <div className="board__actions">
            {!isReadOnly && (
              <button
                type="button"
                className="btn-slate"
                onClick={() => {
                  onAddGroup();
                  setAnnouncement(`Group ${groups.length + 1} added.`);
                }}
              >
                New group
              </button>
            )}
            {!isReadOnly && viewMode === 'canvas' && (
              <button type="button" className="btn-slate" onClick={handleTidy}>
                Tidy up
              </button>
            )}
            <button
              type="button"
              className="btn-slate"
              onClick={() => setViewMode(viewMode === 'canvas' ? 'list' : 'canvas')}
            >
              {viewMode === 'canvas' ? 'Show as a list' : 'Show as a board'}
            </button>
          </div>
        )}
      </div>

      {pins.length > 0 && !isReadOnly && (
        <div className="board__selection paper-surface">
          <input
            type="search"
            className="dd-input board__find"
            aria-label="Find a word on the board"
            placeholder="Find a word"
            value={filter}
            onChange={(e) => {
              place.filter = e.target.value;
              setFilter(e.target.value);
            }}
          />
          {inFindings > 0 && (
            <button
              type="button"
              className="board__filter"
              aria-pressed={hideUsed}
              onClick={() => {
                const next = !hideUsed;
                place.hideUsed = next;
                setHideUsed(next);
                if (viewMode === 'canvas') soundEngine.playNoteFlip();
                else soundEngine.playCardSlide(next);
                setAnnouncement(
                  next
                    ? viewMode === 'canvas'
                      ? 'Cards in findings turned face down.'
                      : 'Pins in findings put in a pile.'
                    : 'All pins shown.'
                );
              }}
            >
              Not in findings
            </button>
          )}
          {viewMode === 'list' && (
            <SourceJump
              strips={listShown}
              onJump={(i) => {
                const card = list.current!.children[i] as HTMLElement;
                card.focus({ preventScroll: true });
                card.scrollIntoView({ block: 'start' });
              }}
            />
          )}
          {viewMode === 'canvas' && <span className="board__hint">Click a card or press Space to select it.</span>}
          <span role="status">
            {[
              isSearching
                ? `${shown.length} of ${pins.length}`
                : hidesFiled && `${looseShown.length} of ${pins.length}`,
              selected.length ? `${selected.length} selected` : !isSearching && !hidesFiled && 'Select pins',
            ].filter(Boolean).join(', ')}
          </span>
          <button
            type="button"
            className="btn-mint"
            disabled={!selected.length}
            onClick={() => onDraftFindingFromPins(selected)}
          >
            Write a finding
          </button>
          <button
            type="button"
            className="quiet-text-btn"
            aria-label="Clear selection"
            disabled={!selected.length}
            onClick={() => onSelect([])}
          >
            Clear
          </button>
          {pageRow}
        </div>
      )}

      {pins.length === 0 ? (
        <div className="board__frame board__empty">
          <div className="board__gaps" aria-hidden="true">
            <span className="hole" />
            <span className="hole" />
            <svg viewBox="0 0 740 330">
              {PIN_HEAD_DEFS}
              <Thread d="M158 28C190 150 262 258 356 236C430 218 404 128 346 150C286 174 380 286 470 262C536 244 560 200 584 150" />
              <PinHead x={158} y={28} />
              <PinHead x={584} y={150} />
            </svg>
          </div>
          <h3>Nothing is pinned yet</h3>
          <p>
            Open a file on the desk, or meet somebody, and select a line. It lands here as a card. Then
            you can pull a string between two cards to compare them.
          </p>
        </div>
      ) : viewMode === 'canvas' ? (
        <>
          <div className="board__frame">
            {linkFrom && !stringEnd && (
              <p className="board__linking paper-surface">
                <strong>Choose the card to tie it to.</strong>
                <button type="button" className="quiet-text-btn" onClick={() => setLinkFrom(null)}>
                  Cancel [Esc]
                </button>
              </p>
            )}
            <div
              ref={view}
              className="board__view"
              onScroll={(e) => {
                const { scrollTop: top, scrollLeft: left } = e.currentTarget;
                place.canvas = { top, left };
              }}
              role="group"
              aria-label="Board"
              aria-describedby="board-keys"
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            >
              <div
                ref={canvasRef}
                className="board__mat"
                style={{
                  width: BOARD_WIDTH,
                  height: boardHeight,
                  minWidth: `${100 / zoom}%`,
                  minHeight: `${100 / zoom}%`,
                  transform: `scale(${zoom})`,
                }}
              >
                {/* What hung here before. The paper kept the light off the board. */}
                <svg className="holes" width={BOARD_WIDTH} height={boardHeight} aria-hidden="true">
                  {holes.slice(-MAX_PATCHES).map(({ x, y }) => (
                    <rect key={`${x} ${y}`} x={x} y={y} width={CARD.width} height={150} />
                  ))}
                  {holes.map((hole) => {
                    const { x, y } = pinHead(hole);
                    return <circle key={`${x} ${y}`} cx={x} cy={y} r="3" />;
                  })}
                </svg>
                {groups.map((group) => (
                  <div
                    key={group.id}
                    className={`zone zone--${group.accent}`}
                    style={{ left: group.x, top: group.y, width: group.width, height: group.height }}
                  >
                    <div
                      className="zone__head"
                      tabIndex={isReadOnly ? undefined : 0}
                      role="group"
                      aria-label={`Group ${group.title}. Use arrow keys to move.`}
                      onKeyDown={(e) => handleGroupKey(e, group)}
                      onPointerDown={(e) => {
                        if (isReadOnly || e.target !== e.currentTarget) return;
                        e.currentTarget.setPointerCapture(e.pointerId);
                        drag.current = {
                          kind: 'group',
                          groupId: group.id,
                          lastX: e.clientX,
                          lastY: e.clientY,
                        };
                      }}
                    >
                      <input
                        type="text"
                        aria-label="Name of the group"
                        className="zone__name"
                        value={group.title}
                        disabled={isReadOnly}
                        onChange={(e) => onUpdateGroup(group.id, { title: e.target.value })}
                      />
                      {!isReadOnly && (
                        <>
                          <button
                            type="button"
                            className="note__tool"
                            onClick={() =>
                              onUpdateGroup(group.id, {
                                accent:
                                  GROUP_ACCENTS[
                                    (GROUP_ACCENTS.indexOf(group.accent) + 1) % GROUP_ACCENTS.length
                                  ],
                              })
                            }
                          >
                            Colour
                          </button>
                          <button
                            type="button"
                            className="note__tool"
                            aria-label={`Delete the group ${group.title}`}
                            onClick={() => {
                              onRemoveGroup(group.id);
                              setAnnouncement(`Group ${group.title} deleted.`);
                            }}
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}

                {pins.map((pin, i) => {
                  const isSelected = selected.includes(pin.pinId);
                  const isDragging = draggingPinId === pin.pinId;
                  const turned = isTurned(pin.pinId);
                  return (
                    <article
                      key={pin.pinId}
                      data-pin-id={pin.pinId}
                      tabIndex={0}
                      role="group"
                      aria-label={`${pin.sourceCode} ${pinPlace(pin)}`}
                      className={[
                        `note clipping ${papers.get(pin.pinId)}`,
                        isSelected && 'note--selected',
                        cameFrom === pin.pinId && 'note--came-from',
                        linkFrom === pin.pinId && 'note--linking',
                        isDragging && 'note--dragging',
                        turned && 'note--facedown',
                        isDimmed(pin.pinId) && 'note--faint',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      style={
                        {
                          left: pin.x,
                          top: pin.y,
                          width: CARD.width,
                          '--lean': `${isDragging ? tilt : [-0.7, 0.5, -0.2, 0.8, -0.5][i % 5]}deg`,
                        } as React.CSSProperties
                      }
                      onKeyDown={(e) => handleCardKey(e, pin)}
                      onClick={(e) => {
                        const isPin = (e.target as HTMLElement).closest('.note__pin');
                        if (isReadOnly || hasMoved.current || (e.target as HTMLElement).closest('.note__tools'))
                          return;
                        if (linkFrom && linkFrom !== pin.pinId) {
                          chooseForLink(pin.pinId, { x: e.clientX, y: e.clientY });
                          return;
                        }
                        if (isPin) return;
                        // On touch screens, first tap focuses the card to reveal its tools without toggling selection.
                        if (lastCardPointerType.current === 'touch' && revealedCardOnTap.current !== pin.pinId) {
                          revealedCardOnTap.current = pin.pinId;
                          e.currentTarget.focus({ preventScroll: true });
                          return;
                        }
                        toggleSelect(pin.pinId);
                      }}
                      onPointerDown={(e) => {
                        hasMoved.current = false;
                        lastCardPointerType.current = e.pointerType || 'mouse';
                        if (isReadOnly || (e.target as HTMLElement).closest('.note__tools')) return;
                        if (e.pointerType !== 'touch') revealedCardOnTap.current = null;
                        e.currentTarget.setPointerCapture(e.pointerId);
                        if ((e.target as HTMLElement).closest('.note__pin') && !linkFrom) {
                          drag.current = { kind: 'string' };
                          setLinkFrom(pin.pinId);
                          return;
                        }
                        drag.current = {
                          kind: 'pin',
                          pinId: pin.pinId,
                          startX: e.clientX,
                          startY: e.clientY,
                          lastX: e.clientX,
                          from: { x: pin.x, y: pin.y },
                        };
                      }}
                    >
                      <span className="note__pin" aria-hidden="true" />
                      <span className="strip__source">
                        {pin.sourceCode} {pinPlace(pin)}
                      </span>
                      <span className="note__text">{pin.text}</span>
                      {pin.note && <span className="note__note">{pin.note}</span>}
                      {usedIn(pin.pinId) && <span className={`ink note__used ${pressFor(pin.pinId)}`}>{usedIn(pin.pinId)}</span>}
                      <div className="note__tools">
                        {!isReadOnly && noteField(pin, 'note__field')}
                        <button
                          type="button"
                          className="note__tool"
                          aria-pressed={isSelected}
                          onClick={() => toggleSelect(pin.pinId)}
                        >
                          {isSelected ? 'Selected' : 'Select'}
                        </button>
                        {!isReadOnly && (
                          <button type="button" className="note__tool" onClick={() => chooseForLink(pin.pinId)}>
                            Tie
                          </button>
                        )}
                        <button type="button" className="note__tool" onClick={() => jumpToSource(pin)}>
                          Source
                        </button>
                        {!isReadOnly && (
                          <button
                            type="button"
                            className="note__tool"
                            aria-label={`Unpin ${pin.contextLabel}`}
                            onClick={() => onRemovePin(pin.pinId)}
                          >
                            Unpin
                          </button>
                        )}
                        {groupField(pin, 'note__field')}
                      </div>
                    </article>
                  );
                })}

                {/* The strings lie on the cards, but the card in use comes to the front. */}
                <svg className="strings" width={BOARD_WIDTH} height={boardHeight} aria-hidden="true">
                  {connections.map((conn) => {
                    const from = pinMap.get(conn.fromPinId);
                    const to = pinMap.get(conn.toPinId);
                    if (!from || !to) return null;
                    const fromMuted = isTurned(conn.fromPinId) || isDimmed(conn.fromPinId);
                    const toMuted = isTurned(conn.toPinId) || isDimmed(conn.toPinId);
                    const tone = fromMuted && toMuted ? 'faint' : fromMuted || toMuted ? 'bridge' : undefined;
                    return (
                      <Thread
                        key={conn.id}
                        d={hang(pinHead(from), pinHead(to)).d}
                        isNew={!oldConnectionIds.has(conn.id)}
                        tone={tone}
                      />
                    );
                  })}
                  {pulledFrom && stringEnd && <Thread d={hang(pinHead(pulledFrom), stringEnd).d} />}
                  {/* The strings end under the heads of the pins. */}
                  {PIN_HEAD_DEFS}
                  {[...new Set(connections.flatMap((c) => [c.fromPinId, c.toPinId]))].map((id) => {
                    const pin = pinMap.get(id);
                    if (!pin) return null;
                    const { x, y } = pinHead(pin);
                    return <PinHead key={id} x={x} y={y} />;
                  })}
                </svg>

                {connections.map((conn, i) => {
                  const from = pinMap.get(conn.fromPinId);
                  const to = pinMap.get(conn.toPinId);
                  if (!from || !to) return null;
                  const { x, y } = hang(pinHead(from), pinHead(to));
                  const isTagFaint =
                    (isTurned(conn.fromPinId) || isDimmed(conn.fromPinId)) &&
                    (isTurned(conn.toPinId) || isDimmed(conn.toPinId));
                  return (
                    <div
                      key={conn.id}
                      className={`tag${isTagFaint ? ' tag--faint' : ''}`}
                      style={{ left: x, top: y, '--lean': `${[-4, 3, -2, 4][i % 4]}deg` } as React.CSSProperties}
                    >
                      <input
                        type="text"
                        aria-label="Label on the string"
                        className="tag__text"
                        size={Math.max(6, conn.label.length)}
                        value={conn.label}
                        placeholder="Label"
                        disabled={isReadOnly}
                        onChange={(e) => onUpdateConnectionLabel(conn.id, e.target.value)}
                      />
                      {!isReadOnly && (
                        <button
                          type="button"
                          className="tag__cut"
                          aria-label={`Remove the string ${conn.label}`}
                          onClick={() => {
                            soundEngine.playDisconnect();
                            onRemoveConnection(conn.id);
                            setAnnouncement('String removed.');
                          }}
                        >
                          ×
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="board__foot">
            <p id="board-keys">
              {isReadOnly
                ? 'The report is filed, so the board stays as it is.'
                : 'Drag a card to move it. Pull a string from its pin to another card. By keyboard: arrows move a card, Space selects it, C ties it.'}
            </p>
            <div className="board__zoom">
              <button
                type="button"
                className="btn-slate"
                aria-label="Zoom out"
                onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.1).toFixed(2))))}
              >
                −
              </button>
              <button
                type="button"
                className="btn-slate"
                aria-label={`Zoom is ${Math.round(zoom * 100)}%. Back to 100%`}
                onClick={() => setZoom(1)}
              >
                {Math.round(zoom * 100)}%
              </button>
              <button
                type="button"
                className="btn-slate"
                aria-label="Zoom in"
                onClick={() => setZoom((z) => Math.min(1.4, Number((z + 0.1).toFixed(2))))}
              >
                +
              </button>
            </div>
          </div>
        </>
      ) : (
        /* The same cards in the order of the files. Phones start with this. */
        <>
          {groups.length > 0 && (
            <ul className="board__groups" aria-label="Groups on the board">
              {groups.map((group) => (
                <li key={group.id} className={`board__group-item zone--${group.accent}`}>
                  <input
                    type="text"
                    aria-label="Name of the group"
                    className="zone__name"
                    value={group.title}
                    disabled={isReadOnly}
                    onChange={(e) => onUpdateGroup(group.id, { title: e.target.value })}
                  />
                  {!isReadOnly && (
                    <>
                      <button
                        type="button"
                        className="note__tool"
                        onClick={() =>
                          onUpdateGroup(group.id, {
                            accent:
                              GROUP_ACCENTS[
                                (GROUP_ACCENTS.indexOf(group.accent) + 1) % GROUP_ACCENTS.length
                              ],
                          })
                        }
                      >
                        Colour
                      </button>
                      <button
                        type="button"
                        className="note__tool"
                        aria-label={`Delete the group ${group.title}`}
                        onClick={() => {
                          onRemoveGroup(group.id);
                          setAnnouncement(`Group ${group.title} deleted.`);
                        }}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </li>
              ))}
            </ul>
          )}
          <ul ref={list} className="board__list">
          {listShown.map(({ id, text, source, paper }) => {
            const pin = pinMap.get(id)!;
            const isSelected = selected.includes(id);
            const inFiledPile = hidesFiled && isUsedInFinding(id) && !isSelected;
            const links = linkedTo(id);
            const groupTitle = pin.groupId ? groups.find((g) => g.id === pin.groupId)?.title : undefined;
            return (
              <li
                key={id}
                tabIndex={-1}
                className={`note note--flat clipping ${paper}${isSelected ? ' note--selected' : ''}${cameFrom === id ? ' note--came-from' : ''}${inFiledPile ? ' note--in-pile' : ''}`}
              >
                <PinPreview source={source}>
                  <span className="note__text">{text}</span>
                </PinPreview>
                {groupTitle && <span className="note__group-tag">{groupTitle}</span>}
                {pin.note && <span className="note__note">{pin.note}</span>}
                {usedIn(id) && <span className={`ink note__used ${pressFor(id)}`}>{usedIn(id)}</span>}
                {links.length > 0 && (
                  <span className="note__links">
                    Tied to {links.map((other) => pinMap.get(other)?.contextLabel ?? other).join('; ')}
                  </span>
                )}
                <div className="note__row">
                  {!isReadOnly && (
                    <button
                      type="button"
                      className="note__tool"
                      aria-pressed={isSelected}
                      onClick={() => toggleSelect(id)}
                    >
                      {isSelected ? 'Selected' : 'Select'}
                    </button>
                  )}
                  <button type="button" className="note__tool" onClick={() => jumpToSource(pin)}>
                    Source
                  </button>
                  {!isReadOnly && (
                    <button
                      type="button"
                      className="note__tool"
                      aria-label={`Unpin ${pin.contextLabel}`}
                      onClick={() => onRemovePin(id)}
                    >
                      Unpin
                    </button>
                  )}
                </div>
                {!isReadOnly && (
                  <Fold summary="Note, group and strings" filled={false}>
                    <div className="note__fields">
                      {noteField(pin, 'dd-input')}
                      {groupField(pin, 'dd-select')}
                      {pins.length > 1 && (
                        <select
                          aria-label={`Tie ${pin.contextLabel} to another pin`}
                          className="dd-select"
                          value=""
                          onChange={(e) => e.target.value && link(id, e.target.value)}
                        >
                          <option value="">Tie to, or untie</option>
                          {strips
                            .filter((other) => other.id !== id)
                            .map((other) => (
                              <option key={other.id} value={other.id}>
                                {links.includes(other.id) ? 'Untie: ' : 'Tie: '}
                                {other.source}
                              </option>
                            ))}
                        </select>
                      )}
                    </div>
                  </Fold>
                )}
              </li>
            );
          })}
          </ul>
          {hidesFiled && !isSearching && looseShown.length === 0 && usedShown.length > 0 && (
            <p role="status" className="board__none">
              Every pin is already in a finding.
            </p>
          )}
          {hidesFiled && !isSearching && usedShown.length > 0 && (
            <button
              type="button"
              className="tray__pile board__pile"
              aria-expanded={inPile}
              onClick={() => {
                soundEngine.playCardSlide(!inPile);
                place.inPile = !inPile;
                setInPile(!inPile);
              }}
            >
              {usedShown.length} in findings. {inPile ? 'Put the pile away' : 'Look through the pile'}
            </button>
          )}
        </>
      )}
    </section>
  );
};
