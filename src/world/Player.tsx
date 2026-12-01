import React, { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { BUILDINGS, WORLD_BOUNDS } from './WorldData';

interface PlayerProps {
  onPositionUpdate: (pos: THREE.Vector3, angle: number) => void;
  interactKeyRef: React.MutableRefObject<boolean>;
  touchKeysRef?: React.MutableRefObject<Record<string, boolean>>;
  teleportPos?: [number, number, number] | null;
  onTeleportComplete?: () => void;
  disabled?: boolean;
  reducedMotion?: boolean;
}

const MOVE_SPEED = 9.2;
const RUN_MULTIPLIER = 1.65;
const CAMERA_HEIGHT = 6.2;
const CAMERA_DISTANCE = 13.5;
const PLAYER_RADIUS = 0.7;

// Build AABB list for buildings + archway pillars + water basin edges beside the bridge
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
  // Archway pillars at z = 8, -7, -24 (x = ±5.4)
  ...[8, -7, -24].flatMap((z) => [
    { minX: -6.8, maxX: -4.1, minZ: z - 1.5, maxZ: z + 1.5 },
    { minX: 4.1, maxX: 6.8, minZ: z - 1.5, maxZ: z + 1.5 },
  ]),
  // Water canal left & right of stone bridge (z = 10.5..18.5, bridge spans x = -4.2..4.2)
  { minX: -26.5, maxX: -4.2, minZ: 10.2, maxZ: 18.8 },
  { minX: 4.2, maxX: 26.5, minZ: 10.2, maxZ: 18.8 },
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
  teleportPos,
  onTeleportComplete,
  disabled,
  reducedMotion = false,
}: PlayerProps) {
  const { camera } = useThree();

  const playerRef = useRef<THREE.Group>(null);
  const chassisRef = useRef<THREE.Group>(null);
  const frontWheelRef = useRef<THREE.Mesh>(null);
  const rearWheelRef = useRef<THREE.Mesh>(null);
  const puff1Ref = useRef<THREE.Mesh>(null);
  const puff2Ref = useRef<THREE.Mesh>(null);

  // Start overlooking the bridge, reflective pool, and sunset Cyber Spire
  const position = useRef(new THREE.Vector3(0, 0, 24));
  const velocity = useRef(new THREE.Vector3());
  const angle = useRef(Math.PI); // facing -Z toward boulevard
  const wheelSpin = useRef(0);

  const keys = useRef<Record<string, boolean>>({});
  const cameraAngle = useRef(0);
  const targetCamAngle = useRef(0);
  const introTimer = useRef(0);
  const introDone = useRef(false);

  const isDragging = useRef(false);
  const lastMouseX = useRef(0);

  // Touch camera orbit state (works anywhere on canvas outside UI controls)
  const touchCamId = useRef<number | null>(null);
  const touchCamLastX = useRef(0);

  // Handle fast-travel teleport requests
  useEffect(() => {
    if (teleportPos) {
      position.current.set(teleportPos[0], teleportPos[1], teleportPos[2]);
      velocity.current.set(0, 0, 0);
      introDone.current = true;
      if (playerRef.current) {
        playerRef.current.position.copy(position.current);
      }
      onPositionUpdate(position.current.clone(), angle.current);
      onTeleportComplete?.();
    }
  }, [teleportPos, onPositionUpdate, onTeleportComplete]);

  // Input listeners (keyboard, mouse drag, touch drag)
  useEffect(() => {
    const cancelIntro = () => {
      introDone.current = true;
    };

    const onDown = (e: KeyboardEvent) => {
      if (disabled) return;
      cancelIntro();
      keys.current[e.code] = true;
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
      if (disabled) return;
      if ((e.target as HTMLElement)?.tagName !== 'CANVAS') return;
      cancelIntro();
      if (e.button === 0 || e.button === 2) {
        isDragging.current = true;
        lastMouseX.current = e.clientX;
      }
    };
    const onMouseUp = () => {
      isDragging.current = false;
    };
    const onMouseMove = (e: MouseEvent) => {
      if (isDragging.current && !disabled) {
        const dx = e.clientX - lastMouseX.current;
        targetCamAngle.current -= dx * 0.0048;
        lastMouseX.current = e.clientX;
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (disabled) return;
      const target = e.target as HTMLElement;
      if (target.closest('button,a,select,[data-no-cam]')) return;
      if (target.tagName !== 'CANVAS') return;
      cancelIntro();

      Array.from(e.changedTouches).forEach((t) => {
        if (touchCamId.current === null) {
          touchCamId.current = t.identifier;
          touchCamLastX.current = t.clientX;
        }
      });
    };

    const onTouchMove = (e: TouchEvent) => {
      if (disabled || touchCamId.current === null) return;
      const t = Array.from(e.changedTouches).find((c) => c.identifier === touchCamId.current);
      if (!t) return;
      const dx = t.clientX - touchCamLastX.current;
      targetCamAngle.current -= dx * 0.0065;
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
  }, [disabled, interactKeyRef]);

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    const k = keys.current;
    const tk = touchKeysRef?.current || {};

    const isRunning = !disabled && (k['ShiftLeft'] || k['ShiftRight']);
    const speed = MOVE_SPEED * (isRunning ? RUN_MULTIPLIER : 1);

    // Gentle camera turn when steering left/right on joystick or A/D while not dragging
    const steerLeft = !disabled && (k['KeyA'] || k['ArrowLeft'] || tk['KeyA']);
    const steerRight = !disabled && (k['KeyD'] || k['ArrowRight'] || tk['KeyD']);
    if (!isDragging.current && touchCamId.current === null) {
      if (steerLeft) targetCamAngle.current += clampedDelta * 0.85;
      if (steerRight) targetCamAngle.current -= clampedDelta * 0.85;
    }

    cameraAngle.current = THREE.MathUtils.lerp(cameraAngle.current, targetCamAngle.current, 0.1);

    const camDir = new THREE.Vector3(
      Math.sin(cameraAngle.current),
      0,
      Math.cos(cameraAngle.current)
    );
    const rightDir = new THREE.Vector3()
      .crossVectors(new THREE.Vector3(0, 1, 0), camDir)
      .normalize();

    const moveDir = new THREE.Vector3();
    if (!disabled) {
      if (k['KeyW'] || k['ArrowUp'] || tk['KeyW']) moveDir.sub(camDir);
      if (k['KeyS'] || k['ArrowDown'] || tk['KeyS']) moveDir.add(camDir);
      if (steerLeft) moveDir.sub(rightDir);
      if (steerRight) moveDir.add(rightDir);
    }

    const isMoving = moveDir.lengthSq() > 0.001;
    let turnDiff = 0;

    if (isMoving) {
      introDone.current = true;
      moveDir.normalize();
      const targetAngle = Math.atan2(moveDir.x, moveDir.z);
      turnDiff = Math.atan2(
        Math.sin(targetAngle - angle.current),
        Math.cos(targetAngle - angle.current)
      );
      angle.current = targetAngle;
    }

    velocity.current.lerp(moveDir.multiplyScalar(speed), 0.16);

    // X collision
    const nx = THREE.MathUtils.clamp(
      position.current.x + velocity.current.x * clampedDelta,
      WORLD_BOUNDS.minX,
      WORLD_BOUNDS.maxX
    );
    if (!collidesWithWorld(nx, position.current.z)) {
      position.current.x = nx;
    } else {
      velocity.current.x = 0;
    }

    // Z collision
    const nz = THREE.MathUtils.clamp(
      position.current.z + velocity.current.z * clampedDelta,
      WORLD_BOUNDS.minZ,
      WORLD_BOUNDS.maxZ
    );
    if (!collidesWithWorld(position.current.x, nz)) {
      position.current.z = nz;
    } else {
      velocity.current.z = 0;
    }

    // Transform scooter & rider
    if (playerRef.current) {
      playerRef.current.position.copy(position.current);
      const targetQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, angle.current, 0));
      playerRef.current.quaternion.slerp(targetQ, 0.16);
    }

    const currentSpeed = velocity.current.length();

    // Scooter lean + spinning wheels + exhaust puffs
    if (chassisRef.current && !reducedMotion) {
      const targetLean = THREE.MathUtils.clamp(-turnDiff * 0.35, -0.25, 0.25);
      chassisRef.current.rotation.z = THREE.MathUtils.lerp(
        chassisRef.current.rotation.z,
        targetLean,
        0.12
      );
      const idleBob =
        currentSpeed > 0.3
          ? Math.sin(state.clock.elapsedTime * 20) * 0.015
          : Math.sin(state.clock.elapsedTime * 3) * 0.012;
      chassisRef.current.position.y = idleBob;
    }

    if (currentSpeed > 0.25 && frontWheelRef.current && rearWheelRef.current) {
      wheelSpin.current += clampedDelta * currentSpeed * 2.2;
      frontWheelRef.current.rotation.x = wheelSpin.current;
      rearWheelRef.current.rotation.x = wheelSpin.current;
    }

    if (!reducedMotion && puff1Ref.current && puff2Ref.current) {
      const showPuff = currentSpeed > 0.8;
      puff1Ref.current.visible = showPuff;
      puff2Ref.current.visible = showPuff;
      if (showPuff) {
        const t1 = (state.clock.elapsedTime * 3.5) % 1;
        const t2 = (state.clock.elapsedTime * 3.5 + 0.5) % 1;
        puff1Ref.current.position.set(0.18, 0.35 + t1 * 0.45, -1.05 - t1 * 1.1);
        puff1Ref.current.scale.setScalar(0.6 + t1 * 0.8);
        puff2Ref.current.position.set(0.14, 0.35 + t2 * 0.45, -1.05 - t2 * 1.1);
        puff2Ref.current.scale.setScalar(0.6 + t2 * 0.8);
      }
    }

    // Cinematic opening glide overlooking the bridge & Cyber Spire (2.1s), then third-person follow
    if (!introDone.current && !reducedMotion) {
      introTimer.current += clampedDelta;
      const progress = Math.min(1, introTimer.current / 2.2);
      const ease = 1 - Math.pow(1 - progress, 3);
      const introCam = new THREE.Vector3(
        THREE.MathUtils.lerp(6.5, position.current.x, ease),
        THREE.MathUtils.lerp(9.5, position.current.y + CAMERA_HEIGHT, ease),
        THREE.MathUtils.lerp(34, position.current.z + CAMERA_DISTANCE, ease)
      );
      camera.position.lerp(introCam, 0.14);
      camera.lookAt(
        position.current.x,
        THREE.MathUtils.lerp(5.5, position.current.y + 1.8, ease),
        THREE.MathUtils.lerp(-14, position.current.z - 2, ease)
      );
      if (progress >= 1) introDone.current = true;
    } else {
      const camLerp = reducedMotion ? 0.18 : 0.085;
      const camTargetX = position.current.x + Math.sin(cameraAngle.current) * CAMERA_DISTANCE;
      const camTargetZ = position.current.z + Math.cos(cameraAngle.current) * CAMERA_DISTANCE;
      camera.position.lerp(
        new THREE.Vector3(camTargetX, position.current.y + CAMERA_HEIGHT, camTargetZ),
        camLerp
      );
      camera.lookAt(position.current.x, position.current.y + 1.8, position.current.z);
    }

    onPositionUpdate(position.current.clone(), angle.current);
  });

  return (
    <group ref={playerRef}>
      <group ref={chassisRef}>
        {/* ── Golden Stylized Vespa / Cyber Scooter ── */}
        {/* Main Lower Deck */}
        <mesh position={[0, 0.42, 0]} castShadow>
          <boxGeometry args={[0.52, 0.2, 1.45]} />
          <meshStandardMaterial color="#f4c430" roughness={0.35} metalness={0.25} />
        </mesh>
        {/* Front Shield Fairing */}
        <mesh position={[0, 0.88, 0.56]} rotation={[-0.22, 0, 0]} castShadow>
          <boxGeometry args={[0.5, 0.82, 0.18]} />
          <meshStandardMaterial color="#f4c430" roughness={0.35} metalness={0.25} />
        </mesh>
        {/* Rear Rounded Fender */}
        <mesh position={[0, 0.58, -0.52]} castShadow>
          <boxGeometry args={[0.56, 0.36, 0.62]} />
          <meshStandardMaterial color="#f4c430" roughness={0.35} metalness={0.25} />
        </mesh>
        {/* Cream Leather Seat */}
        <mesh position={[0, 0.8, -0.25]} castShadow>
          <boxGeometry args={[0.42, 0.16, 0.66]} />
          <meshStandardMaterial color="#5c3d2e" roughness={0.7} />
        </mesh>
        {/* Steering Column & Chrome Handlebars */}
        <mesh position={[0, 1.24, 0.48]} rotation={[-0.2, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.06, 0.52, 8]} />
          <meshStandardMaterial color="#f8f9fa" metalness={0.7} roughness={0.25} />
        </mesh>
        <mesh position={[0, 1.44, 0.42]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.04, 0.04, 0.72, 8]} />
          <meshStandardMaterial color="#dee2e6" metalness={0.75} roughness={0.2} />
        </mesh>
        {/* Glowing Warm Headlight */}
        <mesh position={[0, 1.15, 0.66]}>
          <sphereGeometry args={[0.11, 10, 10]} />
          <meshStandardMaterial emissive="#fff3b0" emissiveIntensity={2.2} color="#ffffff" />
        </mesh>
        {/* Red Taillight */}
        <mesh position={[0, 0.66, -0.84]}>
          <boxGeometry args={[0.18, 0.08, 0.05]} />
          <meshStandardMaterial emissive="#ef233c" emissiveIntensity={1.6} color="#ef233c" />
        </mesh>

        {/* Front & Rear Wheels */}
        <mesh ref={frontWheelRef} position={[0, 0.26, 0.62]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.26, 0.26, 0.16, 14]} />
          <meshStandardMaterial color="#2b2d42" roughness={0.85} />
        </mesh>
        <mesh ref={rearWheelRef} position={[0, 0.26, -0.58]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.26, 0.26, 0.18, 14]} />
          <meshStandardMaterial color="#2b2d42" roughness={0.85} />
        </mesh>

        {/* ── Stylized Rider Character ── */}
        {/* Torso / Dark Casual Blazer */}
        <mesh position={[0, 1.28, -0.14]} rotation={[0.14, 0, 0]} castShadow>
          <boxGeometry args={[0.48, 0.64, 0.28]} />
          <meshStandardMaterial color="#2b2135" roughness={0.65} />
        </mesh>
        {/* Cream Inner Shirt Collar */}
        <mesh position={[0, 1.38, -0.01]} rotation={[0.14, 0, 0]}>
          <boxGeometry args={[0.18, 0.32, 0.06]} />
          <meshStandardMaterial color="#f8f5f0" roughness={0.8} />
        </mesh>
        {/* Head */}
        <mesh position={[0, 1.82, -0.06]} castShadow>
          <sphereGeometry args={[0.23, 14, 14]} />
          <meshStandardMaterial color="#e0b899" roughness={0.6} />
        </mesh>
        {/* Stylized Hair */}
        <mesh position={[0, 1.9, -0.1]} castShadow>
          <sphereGeometry args={[0.235, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
          <meshStandardMaterial color="#23192d" roughness={0.75} />
        </mesh>
        {/* Sunglasses / Cyber Shades */}
        <mesh position={[0, 1.82, 0.15]}>
          <boxGeometry args={[0.28, 0.08, 0.05]} />
          <meshStandardMaterial color="#1d1e2c" metalness={0.6} roughness={0.2} />
        </mesh>
        {/* Left & Right Arms reaching to Handlebars */}
        <mesh position={[-0.28, 1.38, 0.14]} rotation={[1.05, 0, -0.15]} castShadow>
          <boxGeometry args={[0.13, 0.56, 0.13]} />
          <meshStandardMaterial color="#2b2135" roughness={0.65} />
        </mesh>
        <mesh position={[0.28, 1.38, 0.14]} rotation={[1.05, 0, 0.15]} castShadow>
          <boxGeometry args={[0.13, 0.56, 0.13]} />
          <meshStandardMaterial color="#2b2135" roughness={0.65} />
        </mesh>
        {/* Rider Legs on Footboard */}
        <mesh position={[-0.17, 0.72, 0.06]} rotation={[-0.45, 0, 0]} castShadow>
          <boxGeometry args={[0.15, 0.56, 0.16]} />
          <meshStandardMaterial color="#3d3448" roughness={0.75} />
        </mesh>
        <mesh position={[0.17, 0.72, 0.06]} rotation={[-0.45, 0, 0]} castShadow>
          <boxGeometry args={[0.15, 0.56, 0.16]} />
          <meshStandardMaterial color="#3d3448" roughness={0.75} />
        </mesh>
      </group>

      {/* Exhaust Puff Trail Spheres */}
      <mesh ref={puff1Ref} visible={false}>
        <sphereGeometry args={[0.14, 8, 8]} />
        <meshBasicMaterial color="#fff8ee" transparent opacity={0.65} />
      </mesh>
      <mesh ref={puff2Ref} visible={false}>
        <sphereGeometry args={[0.11, 8, 8]} />
        <meshBasicMaterial color="#fff8ee" transparent opacity={0.5} />
      </mesh>

      {/* Ground Glow Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <ringGeometry args={[0.72, 0.88, 28]} />
        <meshBasicMaterial color="#f4c430" transparent opacity={0.55} />
      </mesh>
    </group>
  );
}
