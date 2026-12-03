import React, { useRef, useState, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { BuildingDef } from './WorldData';
import { makeSignTexture } from './Environment';

interface BuildingProps {
  def: BuildingDef;
  playerPositionRef: React.MutableRefObject<THREE.Vector3>;
  onInteract: (sectionId: string) => void;
  interactKeyRef: React.MutableRefObject<boolean>;
  modalOpen?: boolean;
  reducedMotion?: boolean;
  isMobile?: boolean;
}

export function Building({
  def,
  playerPositionRef,
  onInteract,
  interactKeyRef,
  modalOpen = false,
  reducedMotion = false,
  isMobile = false,
}: BuildingProps) {
  const groupRef = useRef<THREE.Group>(null);
  const beaconRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const [nearPlayer, setNearPlayer] = useState(false);
  const nearRef = useRef(false);

  const [w, h, d] = def.size;
  const interactionRadius = Math.max(w, d) / 2 + 5.6;

  // Determine facing rotation toward its adjacent road
  const faceAngle =
    def.faceAngle !== undefined
      ? def.faceAngle
      : def.position[0] < -4
        ? Math.PI / 2
        : def.position[0] > 4
          ? -Math.PI / 2
          : 0;

  const isRed = def.district === 'redteam';
  const isBlue = def.district === 'blueteam';
  const borderCol = isRed ? '#fb7185' : isBlue ? '#38bdf8' : '#f4c430';

  const marqueeTex = useMemo(
    () =>
      makeSignTexture(`${def.icon}  ${def.label}`, def.sublabel, {
        bg: isRed ? '#3a0d16' : isBlue ? '#0d263d' : '#2b2135',
        border: borderCol,
        titleColor: '#ffffff',
        subColor: isRed ? '#fecdd3' : isBlue ? '#bae6fd' : '#ffd166',
        width: 960,
        height: 240,
        titleSize: 60,
        subSize: 32,
      }),
    [def.icon, def.label, def.sublabel, isRed, isBlue, borderCol]
  );

  useFrame(({ clock }) => {
    const p = playerPositionRef.current;
    const dx = p.x - def.position[0];
    const dz = p.z - def.position[2];
    const dist = Math.sqrt(dx * dx + dz * dz);
    const isNear = dist < interactionRadius;

    if (isNear !== nearRef.current) {
      nearRef.current = isNear;
      setNearPlayer(isNear);
    }

    if (isNear && interactKeyRef.current) {
      interactKeyRef.current = false;
      onInteract(def.section);
    }

    if (!reducedMotion && beaconRef.current) {
      beaconRef.current.rotation.y = clock.elapsedTime * 1.1;
      beaconRef.current.position.y =
        h + 2.2 + Math.sin(clock.elapsedTime * 2 + def.position[0]) * 0.22;
    }

    if (!reducedMotion && ringRef.current) {
      const pulse = 1 + Math.sin(clock.elapsedTime * 3) * 0.04;
      ringRef.current.scale.set(pulse, pulse, 1);
    }

    if (groupRef.current) {
      const target = isNear || hovered ? 1.025 : 1;
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, target, 0.08)
      );
    }
  });

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  const rows = Math.max(1, Math.floor((h - 2) / 1.8));
  const style = def.style || 'pavilion';
  const signW = Math.min(w - 1.0, 6.4);
  const signH = signW * 0.25;
  const signY = Math.min(4.05, h - 0.85);

  return (
    <group ref={groupRef} position={def.position} rotation={[0, faceAngle, 0]}>
      {/* Sandstone / District Plinth */}
      <mesh position={[0, 0.18, 0]} receiveShadow>
        <boxGeometry args={[w + 1.8, 0.36, d + 1.8]} />
        <meshStandardMaterial color={isRed ? '#54232d' : isBlue ? '#1c3a54' : '#f4decb'} roughness={0.85} />
      </mesh>

      {/* Interactive Glowing Perimeter Ring */}
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
        <ringGeometry args={[Math.max(w, d) / 2 + 1.4, Math.max(w, d) / 2 + 1.88, 36]} />
        <meshBasicMaterial
          color={nearPlayer ? '#ffd166' : borderCol}
          transparent
          opacity={nearPlayer ? 0.92 : 0.42}
        />
      </mesh>

      {/* Main Building Body */}
      <mesh
        position={[0, h / 2 + 0.36, 0]}
        castShadow={!isMobile}
        receiveShadow
        onPointerEnter={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerLeave={() => setHovered(false)}
        onClick={(e) => {
          e.stopPropagation();
          onInteract(def.section);
        }}
      >
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial
          color={hovered ? def.accentColor : def.color}
          roughness={0.7}
          metalness={0.12}
          emissive={nearPlayer ? def.accentColor : isRed || isBlue ? def.color : '#000000'}
          emissiveIntensity={nearPlayer ? 0.16 : isRed || isBlue ? 0.08 : 0}
        />
      </mesh>

      {/* Cornice Trim Band */}
      <mesh position={[0, h + 0.35, 0]} castShadow={!isMobile}>
        <boxGeometry args={[w + 0.55, 0.4, d + 0.55]} />
        <meshStandardMaterial color={isRed ? '#fb7185' : isBlue ? '#38bdf8' : '#fff3e6'} roughness={0.65} />
      </mesh>

      {/* Architectural Roof Variants */}
      {(style === 'pavilion' || style === 'campus') && (
        <mesh position={[0, h + 1.35, 0]} rotation={[0, Math.PI / 4, 0]} castShadow={!isMobile}>
          <coneGeometry args={[Math.max(w, d) * 0.72, 1.8, 4]} />
          <meshStandardMaterial color={def.roofColor} roughness={0.65} />
        </mesh>
      )}
      {style === 'tower' && (
        <group position={[0, h + 0.55, 0]}>
          <mesh position={[0, 0.85, 0]} castShadow={!isMobile}>
            <boxGeometry args={[w * 0.65, 1.7, d * 0.65]} />
            <meshStandardMaterial color={def.roofColor} roughness={0.55} />
          </mesh>
          <mesh position={[0, 2.2, 0]}>
            <cylinderGeometry args={[0.08, 0.22, 1.5, 8]} />
            <meshStandardMaterial color="#ffd166" emissive="#ffd166" emissiveIntensity={0.6} />
          </mesh>
        </group>
      )}
      {(style === 'dome' || style === 'arena') && (
        <mesh position={[0, h + 0.55, 0]} castShadow={!isMobile}>
          <sphereGeometry args={[Math.min(w, d) * 0.4, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={def.roofColor} roughness={0.45} metalness={0.25} />
        </mesh>
      )}
      {style === 'redlab' && (
        <group position={[0, h + 0.6, 0]}>
          <mesh position={[0, 0.45, 0]}>
            <boxGeometry args={[w * 0.75, 0.9, d * 0.75]} />
            <meshStandardMaterial color={def.roofColor} emissive="#ef4444" emissiveIntensity={0.25} />
          </mesh>
          <mesh position={[0, 1.25, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.4, 0.12, 8, 20]} />
            <meshStandardMaterial color="#ff9f1c" emissive="#ff9f1c" emissiveIntensity={1.2} />
          </mesh>
        </group>
      )}
      {style === 'soccenter' && (
        <group position={[0, h + 0.6, 0]}>
          <mesh position={[0, 0.55, 0]}>
            <cylinderGeometry args={[w * 0.35, w * 0.42, 1.1, 16]} />
            <meshStandardMaterial color={def.roofColor} emissive="#0ea5e9" emissiveIntensity={0.28} />
          </mesh>
          {/* SOC Monitoring Dish */}
          <mesh position={[0, 1.6, 0]} rotation={[0.4, 0, 0]}>
            <cylinderGeometry args={[1.2, 0.15, 0.6, 14]} />
            <meshStandardMaterial color="#90e0ef" emissive="#38bdf8" emissiveIntensity={0.85} />
          </mesh>
        </group>
      )}

      {/* Arched Entrance Doorway */}
      <group position={[0, 0.36, d / 2 + 0.05]}>
        <mesh position={[0, 1.0, 0]}>
          <boxGeometry args={[1.95, 2.0, 0.24]} />
          <meshStandardMaterial color="#3d314a" roughness={0.5} />
        </mesh>
        <mesh position={[0, 2.0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.975, 0.975, 0.24, 16]} />
          <meshStandardMaterial color="#3d314a" roughness={0.5} />
        </mesh>
        <mesh position={[0, 1.0, 0.08]}>
          <boxGeometry args={[1.4, 1.75, 0.12]} />
          <meshStandardMaterial
            color={borderCol}
            emissive={borderCol}
            emissiveIntensity={nearPlayer ? 1.5 : 0.7}
          />
        </mesh>
      </group>

      {/* 4-Sided Eye-Level Marquee Signboards */}
      <mesh
        position={[0, signY, d / 2 + 0.12]}
        onClick={(e) => {
          e.stopPropagation();
          onInteract(def.section);
        }}
      >
        <planeGeometry args={[signW, signH]} />
        <meshBasicMaterial map={marqueeTex} transparent />
      </mesh>
      <mesh
        position={[0, signY, -d / 2 - 0.12]}
        rotation={[0, Math.PI, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onInteract(def.section);
        }}
      >
        <planeGeometry args={[signW, signH]} />
        <meshBasicMaterial map={marqueeTex} transparent />
      </mesh>
      <mesh
        position={[-w / 2 - 0.12, signY, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onInteract(def.section);
        }}
      >
        <planeGeometry args={[Math.min(d - 0.8, 5.6), Math.min(d - 0.8, 5.6) * 0.25]} />
        <meshBasicMaterial map={marqueeTex} transparent />
      </mesh>
      <mesh
        position={[w / 2 + 0.12, signY, 0]}
        rotation={[0, Math.PI / 2, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onInteract(def.section);
        }}
      >
        <planeGeometry args={[Math.min(d - 0.8, 5.6), Math.min(d - 0.8, 5.6) * 0.25]} />
        <meshBasicMaterial map={marqueeTex} transparent />
      </mesh>

      {/* Recessed Architectural Windows / SOC Telemetry Monitors */}
      {Array.from({ length: rows }, (_, row) =>
        Array.from({ length: 3 }, (_, col) => {
          const wx = (col - 1) * (w / 3.4);
          const wy = 2.0 + row * 1.75;
          if (wy > h - 0.6) return null;
          if (col === 1 && wy < signY + signH / 2 + 0.7) return null;
          if (Math.abs(wy - signY) < signH / 2 + 0.45 && Math.abs(wx) < signW / 2 + 0.3) {
            return null;
          }
          const isLit = (row + col) % 2 === 0;
          const winEmissive = isBlue ? '#38bdf8' : isRed ? '#fb7185' : isLit ? '#ffd166' : '#5e548e';
          return (
            <group key={`win-${row}-${col}`} position={[wx, wy, d / 2 + 0.04]}>
              <mesh>
                <boxGeometry args={[0.92, 1.08, 0.08]} />
                <meshStandardMaterial color="#fff3e6" roughness={0.8} />
              </mesh>
              <mesh position={[0, 0, 0.03]}>
                <planeGeometry args={[0.7, 0.85]} />
                <meshStandardMaterial
                  emissive={winEmissive}
                  emissiveIntensity={isBlue || isRed ? 1.15 : isLit ? 0.9 : 0.15}
                  color={winEmissive}
                />
              </mesh>
            </group>
          );
        })
      )}

      {/* Floating Rooftop Beacon */}
      <mesh ref={beaconRef} position={[0, h + 2.2, 0]}>
        <octahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial emissive={borderCol} emissiveIntensity={1.6} color={borderCol} />
      </mesh>

      {/* Floating Label & Proximity Interaction Prompt */}
      {!modalOpen && (
        <Html
          position={[0, h + 1.4, 0]}
          center
          distanceFactor={26}
          zIndexRange={[10, 0]}
          style={{ pointerEvents: 'none' }}
        >
          <div
            style={{
              background: nearPlayer ? '#ffd166' : 'rgba(255, 250, 244, 0.94)',
              color: '#1b1424',
              border: `1.5px solid ${nearPlayer ? '#ffffff' : borderCol}`,
              borderRadius: '10px',
              padding: '4px 11px',
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: '11.5px',
              fontWeight: 800,
              textAlign: 'center',
              whiteSpace: 'nowrap',
              boxShadow: '0 6px 20px rgba(20, 14, 30, 0.25)',
              userSelect: 'none',
            }}
          >
            <div>
              {def.icon} {def.label}
            </div>
            <div style={{ opacity: 0.72, fontSize: '9.5px', fontWeight: 600 }}>{def.sublabel}</div>
          </div>
        </Html>
      )}

      {nearPlayer && !modalOpen && (
        <Html position={[0, 1.9, d / 2 + 1.8]} center distanceFactor={16} zIndexRange={[15, 0]}>
          <button
            type="button"
            onClick={() => onInteract(def.section)}
            style={{
              background: '#f4c430',
              color: '#1b1424',
              border: '2px solid #ffffff',
              borderRadius: '999px',
              padding: '7px 16px',
              fontFamily: 'monospace',
              fontSize: '11px',
              fontWeight: 800,
              letterSpacing: '0.06em',
              cursor: 'pointer',
              boxShadow: '0 8px 24px rgba(244, 196, 48, 0.55)',
              whiteSpace: 'nowrap',
              maxWidth: isMobile ? '210px' : 'none',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {isMobile ? `TAP: ${def.label}` : `PRESS E TO EXPLORE ${def.label}`}
          </button>
        </Html>
      )}
    </group>
  );
}
