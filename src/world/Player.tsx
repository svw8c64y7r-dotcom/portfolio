import React, { useRef, useEffect, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { BUILDINGS, START_POSITION, WORLD_BOUNDS } from './WorldData';
import { BicycleRider } from './BicycleRider';

interface PlayerProps {
  onPositionUpdate: (pos: THREE.Vector3, angle: number) => void;
  interactKeyRef: React.MutableRefObject<boolean>;
  touchKeysRef?: React.MutableRefObject<Record<string, boolean>>;
  brakeRef?: React.MutableRefObject<boolean>;
  teleportPos?: [number, number, number] | null;
  onTeleportComplete?: () => void;
  started: boolean;
  disabled?: boolean;
  reducedMotion?: boolean;
  isMobile?: boolean;
}

const MAX_FORWARD_SPEED = 14.8;
const MAX_REVERSE_SPEED = 5.5;
const ACCEL = 20.0;
const COAST_DECEL = 8.5;
const BRAKE_DECEL = 32.0;
const TURN_RATE = 2.15;
const CAMERA_HEIGHT = 5.2;
const CAMERA_DISTANCE = 11.8;
const PLAYER_RADIUS = 0.78;

const STATIC_BOXES = [
  ...BUILDINGS.map((b) => {
    const hw = b.size[0] / 2 + PLAYER_RADIUS + 0.35;
    const hd = b.size[2] / 2 + PLAYER_RADIUS + 0.35;
    return {
      minX: b.position[0] - hw,
      maxX: b.position[0] + hw,
      minZ: b.position[2] - hd,
      maxZ: b.position[2] + hd,
    };
  }),
  ...[72, -56].flatMap((z) => [
    { minX: -7.8, maxX: -5.1, minZ: z - 1.4, maxZ: z + 1.4 },
    { minX: 5.1, maxX: 7.8, minZ: z - 1.4, maxZ: z + 1.4 },
  ]),
  { minX: -28, maxX: -4.6, minZ: 74.5, maxZ: 83.5 },
  { minX: 4.6, maxX: 28, minZ: 74.5, maxZ: 83.5 },
];

function collidesWithWorld(x: number, z: number): boolean {
  for (const box of STATIC_BOXES) {
    if (x > box.minX && x < box.maxX && z > box.minZ && z < box.maxZ) {
      return true;
    }
  }
  return false;
}

export function Player({
  onPositionUpdate,
  interactKeyRef,
  touchKeysRef,
  brakeRef,
  teleportPos,
  onTeleportComplete,
  started,
  disabled,
  reducedMotion = false,
  isMobile = false,
}: PlayerProps) {
  const { camera } = useThree();

  const playerRef = useRef<THREE.Group>(null);
  const chassisRef = useRef<THREE.Group>(null);
  const frontWheelRef = useRef<THREE.Group>(null);
  const rearWheelRef = useRef<THREE.Group>(null);
  const forkRef = useRef<THREE.Group>(null);
  const crankRef = useRef<THREE.Group>(null);
  const torsoRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftThighRef = useRef<THREE.Group>(null);
  const leftCalfRef = useRef<THREE.Group>(null);
  const rightThighRef = useRef<THREE.Group>(null);
  const rightCalfRef = useRef<THREE.Group>(null);

  const position = useRef(new THREE.Vector3(...START_POSITION));
  const heading = useRef(Math.PI);
  const forwardSpeed = useRef(0);
  const prevSpeed = useRef(0);
  const wheelAngle = useRef(0);
  const camOrbitOffset = useRef(0);

  const [isBraking, setIsBraking] = useState(false);
  const brakingRef = useRef(false);

  const keys = useRef<Record<string, boolean>>({});
  const isDragging = useRef(false);
  const lastMouseX = useRef(0);
  const touchCamId = useRef<number | null>(null);
  const touchCamLastX = useRef(0);

  useEffect(() => {
    if (teleportPos) {
      position.current.set(teleportPos[0], teleportPos[1], teleportPos[2]);
      forwardSpeed.current = 0;
      heading.current = Math.PI;
      camOrbitOffset.current = 0;
      if (playerRef.current) {
        playerRef.current.position.copy(position.current);
      }
      onPositionUpdate(position.current.clone(), heading.current);
      onTeleportComplete?.();
    }
  }, [teleportPos, onPositionUpdate, onTeleportComplete]);

  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      if (disabled || !started) return;
      keys.current[e.code] = true;
      if (e.code === 'Space') e.preventDefault();
      if (e.code === 'KeyE') {
        interactKeyRef.current = true;
        setTimeout(() => {
          interactKeyRef.current = false;
        }, 120);
      }
    };
    const onUp = (e: KeyboardEvent) => {
      keys.current[e.code] = false;
    };

    const onMouseDown = (e: MouseEvent) => {
      if (disabled || !started) return;
      if ((e.target as HTMLElement)?.tagName !== 'CANVAS') return;
      if (e.button === 0 || e.button === 2) {
        isDragging.current = true;
        lastMouseX.current = e.clientX;
      }
    };
    const onMouseUp = () => {
      isDragging.current = false;
    };
    const onMouseMove = (e: MouseEvent) => {
      if (isDragging.current && !disabled && started) {
        const dx = e.clientX - lastMouseX.current;
        camOrbitOffset.current -= dx * 0.0055;
        lastMouseX.current = e.clientX;
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (disabled || !started) return;
      const target = e.target as HTMLElement;
      if (target.closest('button,a,select,[data-no-cam]')) return;
      if (target.tagName !== 'CANVAS') return;
      Array.from(e.changedTouches).forEach((t) => {
        if (touchCamId.current === null) {
          touchCamId.current = t.identifier;
          touchCamLastX.current = t.clientX;
        }
      });
    };
    const onTouchMove = (e: TouchEvent) => {
      if (disabled || !started || touchCamId.current === null) return;
      const t = Array.from(e.changedTouches).find((c) => c.identifier === touchCamId.current);
      if (!t) return;
      const dx = t.clientX - touchCamLastX.current;
      camOrbitOffset.current -= dx * 0.0065;
      touchCamLastX.current = t.clientX;
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (Array.from(e.changedTouches).some((t) => t.identifier === touchCamId.current)) {
        touchCamId.current = null;
      }
    };

    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [disabled, started, interactKeyRef]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const k = keys.current;
    const tk = touchKeysRef?.current || {};

    if (!started) {
      if (playerRef.current) {
        playerRef.current.position.copy(position.current);
        playerRef.current.rotation.set(0, heading.current, 0);
      }
      const sway = reducedMotion ? 0 : Math.sin(state.clock.elapsedTime * 0.35) * 4.0;
      camera.position.lerp(new THREE.Vector3(6 + sway, 8.2, 99), 0.05);
      camera.lookAt(0, 4.5, 42);
      return;
    }

    const active = !disabled;
    const accelForward = active && (k['KeyW'] || k['ArrowUp'] || tk['KeyW']);
    const accelBack = active && (k['KeyS'] || k['ArrowDown'] || tk['KeyS']);
    const steerLeft = active && (k['KeyA'] || k['ArrowLeft'] || tk['KeyA']);
    const steerRight = active && (k['KeyD'] || k['ArrowRight'] || tk['KeyD']);
    const handbrake = active && (k['Space'] || !!brakeRef?.current);

    if (handbrake !== brakingRef.current) {
      brakingRef.current = handbrake;
      setIsBraking(handbrake);
    }

    prevSpeed.current = forwardSpeed.current;

    if (handbrake) {
      if (Math.abs(forwardSpeed.current) < 0.35) {
        forwardSpeed.current = 0;
      } else {
        forwardSpeed.current -= Math.sign(forwardSpeed.current) * BRAKE_DECEL * dt;
      }
    } else if (accelForward) {
      forwardSpeed.current = Math.min(MAX_FORWARD_SPEED, forwardSpeed.current + ACCEL * dt);
    } else if (accelBack) {
      forwardSpeed.current = Math.max(-MAX_REVERSE_SPEED, forwardSpeed.current - ACCEL * 0.9 * dt);
    } else {
      if (Math.abs(forwardSpeed.current) < 0.15) {
        forwardSpeed.current = 0;
      } else {
        forwardSpeed.current -= Math.sign(forwardSpeed.current) * COAST_DECEL * dt;
      }
    }

    const steerInput = (steerLeft ? 1 : 0) - (steerRight ? 1 : 0);
    if (steerInput !== 0 && active) {
      const steerFactor = Math.abs(forwardSpeed.current) > 0.5 ? 1.0 : 0.65;
      const reverseSign = forwardSpeed.current < -0.5 ? -1 : 1;
      heading.current += steerInput * TURN_RATE * steerFactor * reverseSign * dt;
      if (!isDragging.current && touchCamId.current === null) {
        camOrbitOffset.current = THREE.MathUtils.lerp(camOrbitOffset.current, 0, 0.04);
      }
    }

    const vx = Math.sin(heading.current) * forwardSpeed.current;
    const vz = Math.cos(heading.current) * forwardSpeed.current;

    const nx = THREE.MathUtils.clamp(position.current.x + vx * dt, WORLD_BOUNDS.minX, WORLD_BOUNDS.maxX);
    if (!collidesWithWorld(nx, position.current.z)) {
      position.current.x = nx;
    } else {
      forwardSpeed.current *= 0.25;
    }

    const nz = THREE.MathUtils.clamp(position.current.z + vz * dt, WORLD_BOUNDS.minZ, WORLD_BOUNDS.maxZ);
    if (!collidesWithWorld(position.current.x, nz)) {
      position.current.z = nz;
    } else {
      forwardSpeed.current *= 0.25;
    }

    if (playerRef.current) {
      playerRef.current.position.copy(position.current);
      playerRef.current.rotation.set(0, heading.current, 0);
    }

    // Realistic mechanical & articulated human pedaling animation
    if (!reducedMotion) {
      wheelAngle.current += (forwardSpeed.current / 0.39) * dt;
      if (frontWheelRef.current) frontWheelRef.current.rotation.x = wheelAngle.current;
      if (rearWheelRef.current) rearWheelRef.current.rotation.x = wheelAngle.current;

      const crankPhase = wheelAngle.current * 0.82;
      if (crankRef.current) crankRef.current.rotation.x = crankPhase;

      const speedRatio = Math.min(1, Math.abs(forwardSpeed.current) / 3.5);
      const accelPitch = THREE.MathUtils.clamp((forwardSpeed.current - prevSpeed.current) * 0.4, -0.1, 0.14);

      // Articulated Thigh + Knee/Calf circular pedal stroke
      if (leftThighRef.current && leftCalfRef.current && rightThighRef.current && rightCalfRef.current) {
        const lSin = Math.sin(crankPhase);
        const lCos = Math.cos(crankPhase);
        leftThighRef.current.rotation.x = (-0.15 + lSin * 0.42) * speedRatio;
        leftCalfRef.current.rotation.x = (0.25 + (1 - lCos) * 0.32) * speedRatio;

        const rSin = Math.sin(crankPhase + Math.PI);
        const rCos = Math.cos(crankPhase + Math.PI);
        rightThighRef.current.rotation.x = (-0.15 + rSin * 0.42) * speedRatio;
        rightCalfRef.current.rotation.x = (0.25 + (1 - rCos) * 0.32) * speedRatio;
      }

      // Natural torso acceleration tuck, brake sit-up & subtle pedaling sway
      if (torsoRef.current) {
        const targetPitch = (handbrake ? -0.14 : accelForward ? 0.12 : 0) + accelPitch * 0.4;
        const targetRoll = Math.sin(crankPhase) * 0.045 * speedRatio;
        torsoRef.current.rotation.x = THREE.MathUtils.lerp(torsoRef.current.rotation.x, targetPitch, 0.12);
        torsoRef.current.rotation.z = THREE.MathUtils.lerp(torsoRef.current.rotation.z, targetRoll, 0.12);
      }

      // Rider head turns naturally into corners
      if (headRef.current) {
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, steerInput * 0.28, 0.12);
      }

      if (forkRef.current) {
        forkRef.current.rotation.y = THREE.MathUtils.lerp(forkRef.current.rotation.y, steerInput * 0.34, 0.16);
      }

      if (chassisRef.current) {
        const leanAngle = -steerInput * Math.min(1, Math.abs(forwardSpeed.current) / 8) * 0.18;
        const roadMicroBounce =
          Math.abs(forwardSpeed.current) > 1.2
            ? Math.sin(state.clock.elapsedTime * 18) * 0.008 * speedRatio
            : 0;
        chassisRef.current.rotation.z = THREE.MathUtils.lerp(chassisRef.current.rotation.z, leanAngle, 0.12);
        chassisRef.current.position.y = roadMicroBounce;
      }
    }

    const camDist = isMobile ? 14.2 : CAMERA_DISTANCE;
    const camHeight = isMobile ? 6.2 : CAMERA_HEIGHT;
    const desiredCamAngle = heading.current + Math.PI + camOrbitOffset.current;
    const camTargetX = position.current.x + Math.sin(desiredCamAngle) * camDist;
    const camTargetZ = position.current.z + Math.cos(desiredCamAngle) * camDist;
    const camLerp = reducedMotion ? 0.18 : 0.085;
    camera.position.lerp(
      new THREE.Vector3(camTargetX, position.current.y + camHeight, camTargetZ),
      camLerp
    );
    camera.lookAt(
      position.current.x + Math.sin(heading.current) * 2.5,
      position.current.y + 1.65,
      position.current.z + Math.cos(heading.current) * 2.5
    );

    onPositionUpdate(position.current.clone(), heading.current);
  });

  return (
    <group ref={playerRef}>
      <BicycleRider
        chassisRef={chassisRef}
        frontWheelRef={frontWheelRef}
        rearWheelRef={rearWheelRef}
        forkRef={forkRef}
        crankRef={crankRef}
        torsoRef={torsoRef}
        headRef={headRef}
        leftThighRef={leftThighRef}
        leftCalfRef={leftCalfRef}
        rightThighRef={rightThighRef}
        rightCalfRef={rightCalfRef}
        isBraking={isBraking}
      />
    </group>
  );
}
