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
  const interactionRadius = Math.max(w, d) / 2 + 5.2;

  // Face buildings toward the main boulevard (x = 0)
  const faceAngle =
    def.position[0] < -4 ? Math.PI / 2 : def.position[0] > 4 ? -Math.PI / 2 : 0;

  // Crisp mounted 3D marquee sign texture (always visible at eye level on front & side walls)
  const marqueeTex = useMemo(
    () =>
      makeSignTexture(`${def.icon}  ${def.label}`, def.sublabel, {
        bg: '#2b2135',
        border: '#f4c430',
        titleColor: '#ffffff',
        subColor: '#ffd166',
        width: 960,
        height: 240,
        titleSize: 64,
        subSize: 34,
      }),
    [def.icon, def.label, def.sublabel]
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
  const signW = Math.min(w - 1.0, 6.2);
  const signH = signW * 0.25;
  const signY = Math.min(4.05, h - 0.85);

  return (
    <group ref={groupRef} position={def.position} rotation={[0, faceAngle, 0]}>
      {/* Sandstone Terrace Base / Plinth */}
      <mesh position={[0, 0.18, 0]} receiveShadow>
        <boxGeometry args={[w + 1.8, 0.36, d + 1.8]} />
        <meshStandardMaterial color="#f4decb" roughness={0.85} />
      </mesh>

      {/* Interactive Glowing Perimeter Ring */}
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
        <ringGeometry args={[Math.max(w, d) / 2 + 1.4, Math.max(w, d) / 2 + 1.85, 36]} />
        <meshBasicMaterial
          color={nearPlayer ? '#ffd166' : def.roofColor}
          transparent
          opacity={nearPlayer ? 0.9 : 0.35}
        />
      </mesh>

      {/* Main Stylized Building Body */}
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
          roughness={0.72}
          metalness={0.08}
          emissive={nearPlayer ? def.accentColor : '#000000'}
          emissiveIntensity={nearPlayer ? 0.12 : 0}
        />
      </mesh>

      {/* Cornice Trim Band */}
      <mesh position={[0, h + 0.35, 0]} castShadow={!isMobile}>
        <boxGeometry args={[w + 0.55, 0.4, d + 0.55]} />
        <meshStandardMaterial color="#fff3e6" roughness={0.7} />
      </mesh>

      {/* Architectural Roof Style */}
      {style === 'pavilion' && (
        <mesh position={[0, h + 1.35, 0]} rotation={[0, Math.PI / 4, 0]} castShadow={!isMobile}>
          <coneGeometry args={[Math.max(w, d) * 0.72, 1.8, 4]} />
          <meshStandardMaterial color={def.roofColor} roughness={0.65} />
        </mesh>
      )}
      {style === 'tower' && (
        <group position={[0, h + 0.55, 0]}>
          <mesh position={[0, 0.75, 0]} castShadow={!isMobile}>
            <boxGeometry args={[w * 0.65, 1.5, d * 0.65]} />
            <meshStandardMaterial color={def.roofColor} roughness={0.55} />
          </mesh>
          <mesh position={[0, 2.0, 0]}>
            <cylinderGeometry args={[0.08, 0.2, 1.4, 8]} />
            <meshStandardMaterial color="#ffd166" emissive="#ffd166" emissiveIntensity={0.6} />
          </mesh>
        </group>
      )}
      {style === 'dome' && (
        <mesh position={[0, h + 0.55, 0]} castShadow={!isMobile}>
          <sphereGeometry args={[Math.min(w, d) * 0.38, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={def.roofColor} roughness={0.45} metalness={0.2} />
        </mesh>
      )}

      {/* Arched Entrance Portal (compact height so marquee fits cleanly above) */}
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
            color="#ffd166"
            emissive="#ff9f1c"
            emissiveIntensity={nearPlayer ? 1.4 : 0.65}
          />
        </mesh>
      </group>

      {/* Eye-Level 3D Marquee Signboards (All 4 sides so it is ALWAYS readable from any angle) */}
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

      {/* Recessed Architectural Windows (kept clear of center doorway & marquee) */}
      {Array.from({ length: rows }, (_, row) =>
        Array.from({ length: 3 }, (_, col) => {
          const wx = (col - 1) * (w / 3.4);
          const wy = 2.0 + row * 1.75;
          if (wy > h - 0.6) return null;
          // Skip center column below/behind the doorway & marquee
          if (col === 1 && wy < signY + signH / 2 + 0.7) return null;
          // Skip side columns if they intersect the marquee horizontally
          if (Math.abs(wy - signY) < signH / 2 + 0.45 && Math.abs(wx) < signW / 2 + 0.3) {
            return null;
          }
          const isLit = (row + col) % 2 === 0;
          return (
            <group key={`win-${row}-${col}`} position={[wx, wy, d / 2 + 0.04]}>
              <mesh>
                <boxGeometry args={[0.92, 1.08, 0.08]} />
                <meshStandardMaterial color="#fff3e6" roughness={0.8} />
              </mesh>
              <mesh position={[0, 0, 0.03]}>
                <planeGeometry args={[0.7, 0.85]} />
                <meshStandardMaterial
                  emissive={isLit ? '#ffd166' : '#5e548e'}
                  emissiveIntensity={isLit ? 0.95 : 0.15}
                  color={isLit ? '#ffe8a3' : '#4a4e69'}
                />
              </mesh>
            </group>
          );
        })
      )}

      {/* Floating Rooftop Beacon */}
      <mesh ref={beaconRef} position={[0, h + 2.2, 0]}>
        <octahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          emissive="#ffd166"
          emissiveIntensity={1.6}
          color="#ffd166"
          roughness={0.2}
          metalness={0.6}
        />
      </mesh>

      {/* Floating Label positioned cleanly just above cornice so it stays in frame */}
      {!modalOpen && (
        <Html
          position={[0, h + 1.35, 0]}
          center
          distanceFactor={26}
          zIndexRange={[10, 0]}
          style={{ pointerEvents: 'none' }}
        >
          <div
            style={{
              background: nearPlayer
                ? 'rgba(244, 196, 48, 0.98)'
                : 'rgba(255, 250, 244, 0.94)',
              color: '#2b2135',
              border: `1.5px solid ${nearPlayer ? '#ffffff' : 'rgba(224, 122, 95, 0.45)'}`,
              borderRadius: '12px',
              padding: '5px 12px',
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: '12px',
              fontWeight: 800,
              letterSpacing: '0.04em',
              textAlign: 'center',
              whiteSpace: 'nowrap',
              boxShadow: '0 8px 24px rgba(43, 33, 53, 0.22)',
              userSelect: 'none',
            }}
          >
            <div>
              {def.icon} {def.label}
            </div>
            <div style={{ opacity: 0.72, fontSize: '10px', fontWeight: 600, marginTop: '1px' }}>
              {def.sublabel}
            </div>
          </div>
        </Html>
      )}

      {/* Proximity Interaction Prompt */}
      {nearPlayer && !modalOpen && (
        <Html position={[0, 1.9, d / 2 + 1.8]} center distanceFactor={16} zIndexRange={[15, 0]}>
          <button
            type="button"
            onClick={() => onInteract(def.section)}
            style={{
              background: '#f4c430',
              color: '#2b2135',
              border: '2px solid #ffffff',
              borderRadius: '999px',
              padding: '7px 18px',
              fontFamily: 'monospace',
              fontSize: '11px',
              fontWeight: 800,
              letterSpacing: '0.08em',
              cursor: 'pointer',
              boxShadow: '0 8px 24px rgba(244, 196, 48, 0.55)',
              whiteSpace: 'nowrap',
            }}
          >
            {isMobile ? 'TAP TO EXPLORE' : 'PRESS E TO EXPLORE'}
          </button>
        </Html>
      )}
    </group>
  );
}
