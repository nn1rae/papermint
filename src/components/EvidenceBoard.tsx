import React, { useEffect, useRef, useState } from 'react';
import { soundEngine } from '../engine/audio';
import { pinPlace } from '../engine/pinRegistry';
import type {
  BoardConnection,
  BoardGroup,
  BoardPin,
  PlayerFinding,
  TileAccent,
} from '../engine/types';
import { PixelMintLeaf, PixelMintLogo } from './PixelMintIcons';
import { emitFloatingChip, emitMintBurst } from './ReactiveWorldLayer';
import { useScreenFocus } from './useScreenFocus';

interface EvidenceBoardProps {
  pins: BoardPin[];
  groups: BoardGroup[];
  connections: BoardConnection[];
  findings: PlayerFinding[];
  isReadOnly: boolean;
  onMovePin: (pinId: string, x: number, y: number, autoGroupId?: string | null) => void;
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
}

const PIN_CARD_WIDTH = 280;
const PIN_CARD_APPROX_HEIGHT = 175;
const GROUP_ACCENTS: Exclude<TileAccent, 'slate'>[] = [
  'mint',
  'ultraviolet',
  'amber',
  'coral',
  'white',
];

export const EvidenceBoard: React.FC<EvidenceBoardProps> = ({
  pins,
  groups,
  connections,
  findings,
  isReadOnly,
  onMovePin,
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
}) => {
  const [viewMode, setViewMode] = useState<'canvas' | 'list'>(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'list' : 'canvas'
  );
  // Only a string tied while the board is open snaps tight.
  const [oldConnectionIds] = useState(() => new Set(connections.map((c) => c.id)));
  const [zoom, setZoom] = useState<number>(1);
  const [selectedPinIds, setSelectedPinIds] = useState<string[]>([]);
  const [connectSourcePinId, setConnectSourcePinId] = useState<string | null>(null);
  const [draggingPinId, setDraggingPinId] = useState<string | null>(null);
  const [settlingPinId, setSettlingPinId] = useState<string | null>(null);
  const [dragTiltDeg, setDragTiltDeg] = useState<number>(0);
  const [liveAnnouncement, setLiveAnnouncement] = useState<string>('');

  const dragStateRef = useRef<
    | {
        kind: 'pin';
        pinId: string;
        startClientX: number;
        startClientY: number;
        lastClientX: number;
        origX: number;
        origY: number;
      }
    | {
        kind: 'group';
        groupId: string;
        lastClientX: number;
        lastClientY: number;
      }
    | null
  >(null);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth < 768) {
        setViewMode('list');
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && connectSourcePinId) {
        setConnectSourcePinId(null);
        setLiveAnnouncement('Cancelled connection mode.');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [connectSourcePinId]);

  // An unpinned card takes its buttons with it.
  useScreenFocus(String(pins.length));

  const findContainingGroup = (x: number, y: number): string | null => {
    const cx = x + PIN_CARD_WIDTH / 2;
    const cy = y + 70;
    for (const g of groups) {
      if (cx >= g.x && cx <= g.x + g.width && cy >= g.y && cy <= g.y + g.height) {
        return g.id;
      }
    }
    return null;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const drag = dragStateRef.current;
    if (!drag || isReadOnly) return;
    if (drag.kind === 'pin') {
      const dx = (e.clientX - drag.startClientX) / zoom;
      const dy = (e.clientY - drag.startClientY) / zoom;
      const velX = e.clientX - drag.lastClientX;
      drag.lastClientX = e.clientX;
      // Balatro-style velocity-driven card sway with clamped momentum tilt
      const nextTilt = Math.max(-10, Math.min(10, velX * 0.55));
      setDragTiltDeg((prev) => Number((prev * 0.55 + nextTilt * 0.45).toFixed(2)));
      const nx = Math.max(16, Math.min(1490, Math.round(drag.origX + dx)));
      const ny = Math.max(16, Math.min(940, Math.round(drag.origY + dy)));
      const autoGrp = findContainingGroup(nx, ny);
      onMovePin(drag.pinId, nx, ny, autoGrp);
    } else if (drag.kind === 'group') {
      const dx = Math.round((e.clientX - drag.lastClientX) / zoom);
      const dy = Math.round((e.clientY - drag.lastClientY) / zoom);
      if (dx !== 0 || dy !== 0) {
        drag.lastClientX = e.clientX;
        drag.lastClientY = e.clientY;
        onMoveGroupWithPins(drag.groupId, dx, dy);
      }
    }
  };

  const handlePointerUp = () => {
    if (dragStateRef.current?.kind === 'pin') {
      const droppedId = dragStateRef.current.pinId;
      soundEngine.playCardDrop();
      setSettlingPinId(droppedId);
      window.setTimeout(() => {
        setSettlingPinId((cur) => (cur === droppedId ? null : cur));
      }, 320);
    }
    dragStateRef.current = null;
    setDraggingPinId(null);
    setDragTiltDeg(0);
  };

  const toggleSelectPin = (pinId: string) => {
    setSelectedPinIds((prev) => {
      const adding = !prev.includes(pinId);
      soundEngine.playCardSelect(adding);
      return adding ? [...prev, pinId] : prev.filter((id) => id !== pinId);
    });
  };

  const handlePinLinkAction = (pinId: string) => {
    if (isReadOnly) return;
    if (!connectSourcePinId) {
      setConnectSourcePinId(pinId);
      setLiveAnnouncement('Connection started. Select another pin to connect.');
      return;
    }
    if (connectSourcePinId === pinId) {
      setConnectSourcePinId(null);
      setLiveAnnouncement('Connection cancelled.');
      return;
    }
    onToggleConnection(connectSourcePinId, pinId);
    setConnectSourcePinId(null);
    setLiveAnnouncement('Connection toggled between pins.');
  };

  const handlePinCardKeyDown = (e: React.KeyboardEvent, pin: BoardPin) => {
    const tag = (e.target as HTMLElement).tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON') {
      return;
    }
    const step = e.shiftKey ? 48 : 16;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const nx = Math.min(1490, pin.x + step);
      onMovePin(pin.pinId, nx, pin.y, findContainingGroup(nx, pin.y));
      setLiveAnnouncement(`Moved pin to ${nx}, ${pin.y}`);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const nx = Math.max(16, pin.x - step);
      onMovePin(pin.pinId, nx, pin.y, findContainingGroup(nx, pin.y));
      setLiveAnnouncement(`Moved pin to ${nx}, ${pin.y}`);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const ny = Math.min(940, pin.y + step);
      onMovePin(pin.pinId, pin.x, ny, findContainingGroup(pin.x, ny));
      setLiveAnnouncement(`Moved pin to ${pin.x}, ${ny}`);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const ny = Math.max(16, pin.y - step);
      onMovePin(pin.pinId, pin.x, ny, findContainingGroup(pin.x, ny));
      setLiveAnnouncement(`Moved pin to ${pin.x}, ${ny}`);
    } else if (e.key === ' ') {
      e.preventDefault();
      toggleSelectPin(pin.pinId);
    } else if (e.key.toLowerCase() === 'c') {
      e.preventDefault();
      handlePinLinkAction(pin.pinId);
    } else if (e.key === 'Enter' && connectSourcePinId && connectSourcePinId !== pin.pinId) {
      e.preventDefault();
      handlePinLinkAction(pin.pinId);
    }
  };

  const handleAutoArrange = () => {
    if (isReadOnly) return;
    pins.forEach((p, idx) => {
      const col = idx % 4;
      const row = Math.floor(idx / 4);
      onMovePin(p.pinId, 52 + col * 316, 82 + row * 272, p.groupId ?? undefined);
    });
    setLiveAnnouncement('Arranged pins into grid.');
  };

  const pinMap = new Map(pins.map((p) => [p.pinId, p]));
  const validSelectedIds = selectedPinIds.filter((id) => pinMap.has(id));
  const pinToFindingIndices = new Map<string, number[]>();
  findings.forEach((f, idx) => {
    for (const pid of f.pinIds) {
      const list = pinToFindingIndices.get(pid) ?? [];
      list.push(idx + 1);
      pinToFindingIndices.set(pid, list);
    }
  });
  const synthesizedPinCount = pins.filter((p) => pinToFindingIndices.has(p.pinId)).length;

  return (
    <section aria-labelledby="board-heading">
      <div aria-live="polite" style={{ position: 'absolute', left: '-9999px' }}>
        {liveAnnouncement}
      </div>

      <div className="section-header-row">
        <div>
          <h2 id="board-heading" className="section-title">
            Evidence Board
          </h2>
          <p className="section-subtitle">
            {pins.length} pin{pins.length === 1 ? '' : 's'} · {connections.length} link
            {connections.length === 1 ? '' : 's'} · {synthesizedPinCount} in findings. Drag cards,
            connect threads, or select pins to draft a finding.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          {validSelectedIds.length >= 2 && !isReadOnly && (
            <button
              type="button"
              className="btn-mint"
              onClick={() => onDraftFindingFromPins(validSelectedIds)}
            >
              DRAFT FINDING FROM {validSelectedIds.length} PINS →
            </button>
          )}
          <button
            type="button"
            className="btn-slate"
            onClick={() => setViewMode(viewMode === 'canvas' ? 'list' : 'canvas')}
          >
            VIEW: {viewMode === 'canvas' ? 'SPATIAL CANVAS' : 'STRUCTURED LIST'}
          </button>
        </div>
      </div>

      {connectSourcePinId && (
        <div
          style={{
            marginBottom: '14px',
            padding: '12px 18px',
            borderRadius: 'var(--radius-card)',
            backgroundColor: 'var(--accent-amber)',
            color: 'var(--text-inverted)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <span className="mono-kicker">
            CONNECT MODE ACTIVE: SELECT TARGET PIN TO DRAW THREAD (OR PRESS ESC)
          </span>
          <button
            type="button"
            className="btn-slate"
            onClick={() => setConnectSourcePinId(null)}
          >
            CANCEL
          </button>
        </div>
      )}

      {pins.length === 0 ? (
        <div
          className="liquid-glass"
          style={{
            borderRadius: 'var(--radius-feature)',
            padding: '48px 28px',
            textAlign: 'center',
          }}
        >
          <div style={{ marginBottom: '12px' }}>
            <PixelMintLogo size={44} />
          </div>
          <div className="mono-kicker" style={{ color: 'var(--accent-mint)', marginBottom: '8px' }}>
            BOARD IS CLEAR
          </div>
          <p style={{ maxWidth: '520px', margin: '0 auto', color: 'var(--text-muted)' }}>
            Open any document on the Evidence Desk or conduct an Interview, then select any
            clause, row or diagram element to pin a paper note card here.
          </p>
        </div>
      ) : viewMode === 'canvas' ? (
        <div className="board-shell">
          <div className="board-toolbar">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              {!isReadOnly && (
                <>
                  <button type="button" className="btn-outline-mint" onClick={onAddGroup}>
                    + NEW GROUP ZONE
                  </button>
                  <button type="button" className="btn-slate" onClick={handleAutoArrange}>
                    TIDY GRID
                  </button>
                </>
              )}
              {validSelectedIds.length > 0 && (
                <button
                  type="button"
                  className="btn-slate"
                  onClick={() => setSelectedPinIds([])}
                >
                  CLEAR SELECTION ({validSelectedIds.length})
                </button>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                type="button"
                className="btn-slate"
                aria-label="Zoom out board"
                onClick={() => setZoom((z) => Math.max(0.65, Number((z - 0.15).toFixed(2))))}
              >
                −
              </button>
              <span className="mono-timestamp" style={{ minWidth: '52px', textAlign: 'center' }}>
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                className="btn-slate"
                aria-label="Zoom in board"
                onClick={() => setZoom((z) => Math.min(1.3, Number((z + 0.15).toFixed(2))))}
              >
                +
              </button>
              <button type="button" className="btn-slate" onClick={() => setZoom(1)}>
                RESET
              </button>
            </div>
          </div>

          <div
            className="board-viewport"
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            <div
              className="board-canvas"
              style={{
                transform: `scale(${zoom})`,
              }}
            >
              {/* Group Zones */}
              {groups.map((grp) => (
                <div
                  key={grp.id}
                  className={`board-group-box board-group-box--${grp.accent}`}
                  style={{
                    left: `${grp.x}px`,
                    top: `${grp.y}px`,
                    width: `${grp.width}px`,
                    height: `${grp.height}px`,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px',
                      cursor: isReadOnly ? 'default' : 'grab',
                      marginBottom: '8px',
                    }}
                    onPointerDown={(e) => {
                      if (isReadOnly) return;
                      if ((e.target as HTMLElement).tagName === 'INPUT') return;
                      if ((e.target as HTMLElement).tagName === 'BUTTON') return;
                      e.currentTarget.setPointerCapture(e.pointerId);
                      dragStateRef.current = {
                        kind: 'group',
                        groupId: grp.id,
                        lastClientX: e.clientX,
                        lastClientY: e.clientY,
                      };
                    }}
                  >
                    <input
                      type="text"
                      aria-label="Group title"
                      className="dd-input"
                      value={grp.title}
                      disabled={isReadOnly}
                      onChange={(e) => onUpdateGroup(grp.id, { title: e.target.value })}
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        letterSpacing: '1.4px',
                        textTransform: 'uppercase',
                        padding: '4px 8px',
                        maxWidth: '220px',
                      }}
                    />
                    {!isReadOnly && (
                      <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                        <button
                          type="button"
                          className="btn-slate"
                          style={{ padding: '4px 10px', minHeight: '28px', fontSize: '0.65rem' }}
                          onClick={() => {
                            const nextAccent =
                              GROUP_ACCENTS[
                                (GROUP_ACCENTS.indexOf(grp.accent) + 1) % GROUP_ACCENTS.length
                              ];
                            onUpdateGroup(grp.id, { accent: nextAccent });
                          }}
                        >
                          COLOUR
                        </button>
                        <button
                          type="button"
                          className="btn-slate"
                          style={{ padding: '4px 10px', minHeight: '28px', fontSize: '0.65rem' }}
                          aria-label={`Delete group ${grp.title}`}
                          onClick={() => onRemoveGroup(grp.id)}
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Connection Threads SVG Layer */}
              <svg
                width="1800"
                height="1150"
                style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
              >
                {connections.map((conn) => {
                  const fromPin = pinMap.get(conn.fromPinId);
                  const toPin = pinMap.get(conn.toPinId);
                  if (!fromPin || !toPin) return null;
                  const x1 = fromPin.x + PIN_CARD_WIDTH / 2;
                  const y1 = fromPin.y + PIN_CARD_APPROX_HEIGHT / 2;
                  const x2 = toPin.x + PIN_CARD_WIDTH / 2;
                  const y2 = toPin.y + PIN_CARD_APPROX_HEIGHT / 2;
                  const mx = (x1 + x2) / 2;
                  const my = (y1 + y2) / 2;
                  const ctrlOffset = Math.min(90, Math.abs(x2 - x1) * 0.3);
                  const pathD = `M ${x1} ${y1} C ${x1 + ctrlOffset} ${y1}, ${x2 - ctrlOffset} ${y2}, ${x2} ${y2}`;

                  return (
                    <g
                      key={conn.id}
                      className={oldConnectionIds.has(conn.id) ? undefined : 'board-thread--new'}
                    >
                      <path
                        d={pathD}
                        pathLength="1"
                        className="board-thread-string"
                        fill="none"
                        stroke="rgba(255, 90, 79, 0.45)"
                        strokeWidth="4.5"
                      />
                      <path
                        d={pathD}
                        fill="none"
                        stroke="#ff5a4f"
                        strokeWidth="2.2"
                        className="board-thread-flow"
                      />
                      <circle cx={mx} cy={my} r="5" fill="#ff5a4f" />
                    </g>
                  );
                })}
              </svg>

              {/* Interactive Midpoint Badges for Connections */}
              {connections.map((conn) => {
                const fromPin = pinMap.get(conn.fromPinId);
                const toPin = pinMap.get(conn.toPinId);
                if (!fromPin || !toPin) return null;
                const mx = (fromPin.x + toPin.x + PIN_CARD_WIDTH) / 2;
                const my = (fromPin.y + toPin.y + PIN_CARD_APPROX_HEIGHT) / 2;

                return (
                  <div
                    key={`badge-${conn.id}`}
                    style={{
                      position: 'absolute',
                      left: `${mx - 72}px`,
                      top: `${my - 15}px`,
                      zIndex: 3,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      backgroundColor: 'var(--bg-canvas)',
                      border: '1px solid var(--accent-mint)',
                      borderRadius: '16px',
                      padding: '2px 8px',
                    }}
                  >
                    <input
                      type="text"
                      aria-label="Connection thread label"
                      value={conn.label}
                      placeholder="LINK NOTE"
                      disabled={isReadOnly}
                      onChange={(e) => onUpdateConnectionLabel(conn.id, e.target.value)}
                      style={{
                        width: '96px',
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--accent-mint)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.65rem',
                        letterSpacing: '1px',
                        textTransform: 'uppercase',
                      }}
                    />
                    {!isReadOnly && (
                      <button
                        type="button"
                        aria-label="Remove connection"
                        onClick={() => onRemoveConnection(conn.id)}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          color: 'var(--text-muted)',
                          cursor: 'pointer',
                          fontSize: '0.8rem',
                          padding: '0 2px',
                        }}
                      >
                        ×
                      </button>
                    )}
                  </div>
                );
              })}

              {/* Pin Cards */}
              {pins.map((pin, pinIdx) => {
                const isSelected = validSelectedIds.includes(pin.pinId);
                const isConnectSource = connectSourcePinId === pin.pinId;
                const isDragging = draggingPinId === pin.pinId;
                const isSettling = settlingPinId === pin.pinId;

                return (
                  <article
                    key={pin.pinId}
                    tabIndex={0}
                    role="group"
                    aria-label={`Pinned item from ${pin.sourceCode}: ${pinPlace(pin)}`}
                    className={[
                      'board-pin-card',
                      isSelected ? 'board-pin-card--selected' : '',
                      isConnectSource ? 'board-pin-card--connect-source' : '',
                      isDragging ? 'board-pin-card--dragging' : '',
                      isSettling ? 'board-pin-card--settling' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    style={
                      {
                        left: `${pin.x}px`,
                        top: `${pin.y}px`,
                        zIndex: isDragging ? 20 : isSelected || isConnectSource ? 6 : 4,
                        '--idle-delay': `${(pinIdx % 5) * -0.9}s`,
                        ...(isDragging
                          ? {
                              transform: `scale(1.045) rotate(${dragTiltDeg}deg)`,
                            }
                          : {}),
                      } as React.CSSProperties
                    }
                    onKeyDown={(e) => handlePinCardKeyDown(e, pin)}
                    onClick={(e) => {
                      if (connectSourcePinId && connectSourcePinId !== pin.pinId) {
                        emitMintBurst(e.clientX, e.clientY, 'spark');
                        emitFloatingChip(e.clientX, e.clientY - 12, 'LINKED!', 'mint');
                        handlePinLinkAction(pin.pinId);
                      }
                    }}
                    onPointerDown={(e) => {
                      if (isReadOnly) return;
                      const tag = (e.target as HTMLElement).tagName;
                      if (
                        tag === 'BUTTON' ||
                        tag === 'INPUT' ||
                        tag === 'SELECT' ||
                        tag === 'TEXTAREA'
                      ) {
                        return;
                      }
                      e.currentTarget.setPointerCapture(e.pointerId);
                      soundEngine.playCardPickup();
                      setDraggingPinId(pin.pinId);
                      dragStateRef.current = {
                        kind: 'pin',
                        pinId: pin.pinId,
                        startClientX: e.clientX,
                        startClientY: e.clientY,
                        lastClientX: e.clientX,
                        origX: pin.x,
                        origY: pin.y,
                      };
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <span
                        className="pill-tag pill-tag--mint"
                        style={{ border: '1px solid #0e6f54' }}
                      >
                        <PixelMintLeaf size={11} /> {pin.sourceCode}
                      </span>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <button
                          type="button"
                          className="paper-mini-btn"
                          onClick={() => toggleSelectPin(pin.pinId)}
                          aria-pressed={isSelected}
                        >
                          {isSelected ? '✓ SELECTED' : 'SELECT'}
                        </button>
                        {!isReadOnly && (
                          <button
                            type="button"
                            className="paper-mini-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              handlePinLinkAction(pin.pinId);
                            }}
                          >
                            {isConnectSource ? 'LINKING...' : 'LINK'}
                          </button>
                        )}
                      </div>
                    </div>

                    <div
                      className="mono-timestamp"
                      style={{
                        color: 'var(--sheet-ink-secondary)',
                        fontSize: '0.66rem',
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '6px',
                        alignItems: 'center',
                      }}
                    >
                      <span>{pinPlace(pin)}</span>
                      {pinToFindingIndices.has(pin.pinId) && (
                        <span
                          style={{
                            backgroundColor: '#151918',
                            color: '#3cffd0',
                            padding: '1px 6px',
                            borderRadius: '4px',
                            fontSize: '0.58rem',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          IN #{pinToFindingIndices.get(pin.pinId)!.join(', #')}
                        </span>
                      )}
                    </div>

                    <div
                      style={{
                        fontSize: '0.84rem',
                        lineHeight: 1.44,
                        color: 'var(--sheet-ink)',
                        fontFamily: 'var(--font-serif)',
                        display: '-webkit-box',
                        WebkitLineClamp: 4,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {pin.text}
                    </div>

                    <div className="pin-card-secondary">
                      <input
                        type="text"
                        className="paper-note-input"
                        aria-label={`Analyst note for ${pin.contextLabel}`}
                        placeholder="Add analyst note..."
                        value={pin.note}
                        disabled={isReadOnly}
                        onChange={(e) => onUpdatePinNote(pin.pinId, e.target.value)}
                      />

                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '6px',
                          paddingTop: '8px',
                          marginTop: '8px',
                          borderTop: '1px dashed var(--sheet-rule)',
                        }}
                      >
                        <button
                          type="button"
                          className="mint-link mono-timestamp"
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--accent-mint-deep)',
                            cursor: 'pointer',
                            padding: '2px 0',
                            whiteSpace: 'nowrap',
                          }}
                          onClick={() => onJumpToSource(pin)}
                        >
                          SOURCE ↗
                        </button>

                        {groups.length > 0 && !isReadOnly && (
                          <select
                            aria-label={`Assign group for ${pin.contextLabel}`}
                            className="paper-select"
                            value={pin.groupId ?? ''}
                            onChange={(e) =>
                              onSetPinGroup(pin.pinId, e.target.value || null)
                            }
                            style={{
                              width: 'auto',
                              maxWidth: '110px',
                            }}
                          >
                            <option value="">No group</option>
                            {groups.map((g) => (
                              <option key={g.id} value={g.id}>
                                {g.title}
                              </option>
                            ))}
                          </select>
                        )}

                        {!isReadOnly && (
                          <button
                            type="button"
                            aria-label={`Unpin ${pin.contextLabel}`}
                            onClick={() => onRemovePin(pin.pinId)}
                            style={{
                              background: 'transparent',
                              border: 'none',
                              color: 'var(--sheet-ink-secondary)',
                              cursor: 'pointer',
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.68rem',
                              fontWeight: 700,
                            }}
                          >
                            UNPIN
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* Accessible Structured List View (Default on Phone < 768px) */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {!isReadOnly && (
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button type="button" className="btn-outline-mint" onClick={onAddGroup}>
                + NEW GROUP
              </button>
            </div>
          )}

          {pins.map((pin) => {
            const isSelected = validSelectedIds.includes(pin.pinId);
            const linkedPinIds = connections
              .filter((c) => c.fromPinId === pin.pinId || c.toPinId === pin.pinId)
              .map((c) => (c.fromPinId === pin.pinId ? c.toPinId : c.fromPinId));

            return (
              <article
                key={pin.pinId}
                style={{
                  border: isSelected
                    ? '2px solid var(--accent-mint)'
                    : '1px solid var(--border-hairline)',
                  borderRadius: 'var(--radius-card)',
                  padding: '18px',
                  backgroundColor: 'var(--bg-surface)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '8px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <span className="pill-tag pill-tag--mint">{pin.sourceCode}</span>{' '}
                    <span className="mono-timestamp" style={{ color: 'var(--text-secondary)' }}>
                      {pinPlace(pin)}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      type="button"
                      className="btn-slate"
                      onClick={() => toggleSelectPin(pin.pinId)}
                      aria-pressed={isSelected}
                    >
                      {isSelected ? '✓ SELECTED' : 'SELECT FOR FINDING'}
                    </button>
                    <button
                      type="button"
                      className="btn-slate"
                      onClick={() => onJumpToSource(pin)}
                    >
                      SOURCE ↗
                    </button>
                  </div>
                </div>

                <p style={{ margin: 0, fontSize: '0.94rem', lineHeight: 1.5 }}>{pin.text}</p>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
                    gap: '10px',
                  }}
                >
                  <input
                    type="text"
                    className="dd-input"
                    aria-label={`Analyst note for ${pin.contextLabel}`}
                    placeholder="Analyst note..."
                    value={pin.note}
                    disabled={isReadOnly}
                    onChange={(e) => onUpdatePinNote(pin.pinId, e.target.value)}
                  />

                  {!isReadOnly && (
                    <select
                      aria-label={`Group for ${pin.contextLabel}`}
                      className="dd-select"
                      value={pin.groupId ?? ''}
                      onChange={(e) => onSetPinGroup(pin.pinId, e.target.value || null)}
                    >
                      <option value="">Group: Unassigned</option>
                      {groups.map((g) => (
                        <option key={g.id} value={g.id}>
                          Group: {g.title}
                        </option>
                      ))}
                    </select>
                  )}

                  {!isReadOnly && pins.length > 1 && (
                    <select
                      aria-label={`Connect ${pin.contextLabel} to another pin`}
                      className="dd-select"
                      value=""
                      onChange={(e) => {
                        if (e.target.value) {
                          onToggleConnection(pin.pinId, e.target.value);
                        }
                      }}
                    >
                      <option value="">Link / Unlink pin...</option>
                      {pins
                        .filter((other) => other.pinId !== pin.pinId)
                        .map((other) => (
                          <option key={other.pinId} value={other.pinId}>
                            {linkedPinIds.includes(other.pinId) ? 'Unlink: ' : 'Link: '}
                            {other.contextLabel}
                          </option>
                        ))}
                    </select>
                  )}
                </div>

                {linkedPinIds.length > 0 && (
                  <div className="mono-timestamp" style={{ color: 'var(--accent-mint)' }}>
                    LINKED TO:{' '}
                    {linkedPinIds
                      .map((id) => pinMap.get(id)?.contextLabel ?? id)
                      .join(' · ')}
                  </div>
                )}

                {!isReadOnly && (
                  <div>
                    <button
                      type="button"
                      className="btn-slate"
                      onClick={() => onRemovePin(pin.pinId)}
                    >
                      REMOVE PIN
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
