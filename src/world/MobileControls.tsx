import React, { useRef } from 'react';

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
            background: 'rgba(43, 33, 53, 0.86)',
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
          width: 84,
          height: 84,
          borderRadius: '50%',
          background: 'rgba(43, 33, 53, 0.45)',
          border: '2px solid rgba(244, 196, 48, 0.7)',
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
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: '#f4c430',
            transition: 'transform 0.05s',
            pointerEvents: 'none',
          }}
        />
      </div>
    </div>
  );
}

interface MobileControlsProps {
  onMove: (dx: number, dy: number) => void;
  onStop: () => void;
  onBrakeStart: () => void;
  onBrakeEnd: () => void;
  onInteract: () => void;
  visible: boolean;
  nearBuilding?: boolean;
}

export function MobileControls({
  onMove,
  onStop,
  onBrakeStart,
  onBrakeEnd,
  onInteract,
  visible,
  nearBuilding = false,
}: MobileControlsProps) {
  if (!visible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 'calc(18px + env(safe-area-inset-bottom, 0px))',
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        padding: '0 14px',
        zIndex: 200,
        pointerEvents: 'none',
      }}
    >
      {/* LEFT: Bicycle Ride & Steer Joystick */}
      <div style={{ pointerEvents: 'all' }}>
        <TouchJoystick onMove={onMove} onStop={onStop} label="PEDAL" />
      </div>

      {/* CENTER: Brake + Enter */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, pointerEvents: 'all' }}>
        <button
          type="button"
          onTouchStart={onBrakeStart}
          onTouchEnd={onBrakeEnd}
          onTouchCancel={onBrakeEnd}
          data-no-cam
          style={{
            width: 52,
            height: 52,
            borderRadius: '50%',
            background: 'rgba(239, 68, 68, 0.88)',
            border: '2px solid #fecdd3',
            color: '#ffffff',
            fontFamily: 'monospace',
            fontSize: 9.5,
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
        >
          BRAKE
        </button>

        <button
          type="button"
          onClick={onInteract}
          data-no-cam
          style={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            background: nearBuilding ? '#f4c430' : 'rgba(244, 196, 48, 0.78)',
            border: `2px solid ${nearBuilding ? '#ffffff' : '#f4c430'}`,
            color: '#1b1424',
            fontFamily: 'monospace',
            fontSize: 10.5,
            fontWeight: 'bold',
            cursor: 'pointer',
            letterSpacing: '0.06em',
            boxShadow: nearBuilding ? '0 0 18px rgba(244,196,48,0.65)' : 'none',
          }}
        >
          ENTER
        </button>
      </div>

      {/* RIGHT: Swipe-to-turn hint */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
        <span
          style={{
            background: 'rgba(43, 33, 53, 0.86)',
            color: '#fff3b0',
            padding: '2px 7px',
            borderRadius: 999,
            fontSize: 9,
            fontFamily: 'monospace',
            fontWeight: 700,
          }}
        >
          SWIPE VIEW
        </span>
        <div
          data-no-cam
          style={{
            width: 68,
            height: 68,
            borderRadius: '50%',
            background: 'rgba(43, 33, 53, 0.35)',
            border: '2px dashed rgba(244, 196, 48, 0.65)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <span style={{ fontSize: 15 }}>👆</span>
          <span style={{ fontSize: 9.5, color: '#fff8ee', fontFamily: 'monospace', fontWeight: 700 }}>
            ◀ ▶
          </span>
        </div>
      </div>
    </div>
  );
}
