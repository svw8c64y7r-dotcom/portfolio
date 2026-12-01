import React, { useCallback, useRef } from 'react';

// ── Reusable virtual joystick ─────────────────────────────────────────────────
interface JoystickProps {
  onMove: (dx: number, dy: number) => void;
  onStop: () => void;
  label?: string;
}

export function TouchJoystick({ onMove, onStop, label }: JoystickProps) {
  const baseRef = useRef<HTMLDivElement>(null);
  const knobRef = useRef<HTMLDivElement>(null);
  const touchId = useRef<number | null>(null);
  const originRef = useRef({ x: 0, y: 0 });
  const MAX_DIST = 40;

  const handleStart = (e: React.TouchEvent) => {
    if (touchId.current !== null) return;
    const touch = e.changedTouches[0];
    touchId.current = touch.identifier;
    originRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleMove = (e: React.TouchEvent) => {
    if (touchId.current === null) return;
    const touch = Array.from(e.changedTouches).find((t) => t.identifier === touchId.current);
    if (!touch || !knobRef.current) return;

    const dx = touch.clientX - originRef.current.x;
    const dy = touch.clientY - originRef.current.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const clamped = Math.min(dist, MAX_DIST);
    const angle = Math.atan2(dy, dx);
    knobRef.current.style.transform = `translate(${Math.cos(angle) * clamped}px, ${Math.sin(angle) * clamped}px)`;
    onMove(dx, dy);
  };

  const handleEnd = (e: React.TouchEvent) => {
    const touch = Array.from(e.changedTouches).find((t) => t.identifier === touchId.current);
    if (!touch) return;
    touchId.current = null;
    if (knobRef.current) knobRef.current.style.transform = 'translate(0,0)';
    onStop();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
      {label && (
        <span
          style={{
            background: 'rgba(43, 33, 53, 0.82)',
            color: '#fff3b0',
            padding: '2px 8px',
            borderRadius: 999,
            fontSize: 10,
            fontFamily: 'monospace',
            fontWeight: 700,
            letterSpacing: '0.08em',
          }}
        >
          {label}
        </span>
      )}
      <div
        ref={baseRef}
        onTouchStart={handleStart}
        onTouchMove={handleMove}
        onTouchEnd={handleEnd}
        onTouchCancel={handleEnd}
        data-no-cam
        style={{
          position: 'relative',
          width: 100,
          height: 100,
          borderRadius: '50%',
          background: 'rgba(185,161,106,0.12)',
          border: '2px solid rgba(185,161,106,0.35)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          touchAction: 'none',
          userSelect: 'none',
        }}
      >
        <div
          ref={knobRef}
          style={{
            width: 42,
            height: 42,
            borderRadius: '50%',
            background: 'rgba(185,161,106,0.75)',
            transition: 'transform 0.05s',
            pointerEvents: 'none',
          }}
        />
      </div>
    </div>
  );
}

// ── Main mobile overlay ───────────────────────────────────────────────────────
interface MobileControlsProps {
  onMove: (dx: number, dy: number) => void;
  onStop: () => void;
  onInteract: () => void;
  visible: boolean;
  nearBuilding?: boolean; // pulse ENTER when near
}

export function MobileControls({
  onMove,
  onStop,
  onInteract,
  visible,
  nearBuilding = false,
}: MobileControlsProps) {
  if (!visible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 28,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        padding: '0 24px',
        zIndex: 200,
        pointerEvents: 'none',
      }}
    >
      {/* LEFT: Movement joystick */}
      <div style={{ pointerEvents: 'all' }}>
        <TouchJoystick onMove={onMove} onStop={onStop} label="MOVE" />
      </div>

      {/* CENTER: ENTER / interact button */}
      <button
        onClick={onInteract}
        data-no-cam
        style={{
          pointerEvents: 'all',
          width: 82,
          height: 82,
          borderRadius: '50%',
          background: nearBuilding ? '#B9A16A' : 'rgba(185,161,106,0.75)',
          border: `2px solid ${nearBuilding ? '#fff5c0' : '#B9A16A'}`,
          color: '#10110F',
          fontFamily: 'monospace',
          fontSize: 11,
          fontWeight: 'bold',
          cursor: 'pointer',
          letterSpacing: '0.08em',
          boxShadow: nearBuilding ? '0 0 18px rgba(185,161,106,0.6)' : 'none',
          transition: 'all 0.25s',
          alignSelf: 'center',
        }}
      >
        ENTER
      </button>

      {/* RIGHT: Swipe-to-turn camera visual guide (actual touch-drag logic in Player.tsx) */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
        <span
          style={{
            background: 'rgba(43, 33, 53, 0.82)',
            color: '#fff3b0',
            padding: '2px 8px',
            borderRadius: 999,
            fontSize: 10,
            fontFamily: 'monospace',
            fontWeight: 700,
            letterSpacing: '0.06em',
          }}
        >
          SWIPE TO TURN
        </span>
        <div
          data-no-cam
          style={{
            width: 96,
            height: 96,
            borderRadius: '50%',
            background: 'rgba(43, 33, 53, 0.35)',
            border: '2px dashed rgba(244, 196, 48, 0.65)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 2,
            pointerEvents: 'none', // touch drag handled seamlessly anywhere on canvas in Player.tsx
          }}
        >
          <span style={{ fontSize: 20 }}>👆</span>
          <span style={{ fontSize: 11, color: '#fff8ee', fontFamily: 'monospace', fontWeight: 700 }}>
            ◀ ▶
          </span>
        </div>
      </div>
    </div>
  );
}
