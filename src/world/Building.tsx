import React, { useRef, useState, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { BuildingDef } from './WorldData';
import { makeSignTexture } from './Environment';
import { getFacadeTexture } from './textures';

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
  const radarRef = useRef<THREE.Group>(null);
  const fanRef = useRef<THREE.Group>(null);
  const gyroARef = useRef<THREE.Mesh>(null);
  const gyroBRef = useRef<THREE.Mesh>(null);
  const clockHandRef = useRef<THREE.Mesh>(null);
  const siemBarsRef = useRef<THREE.Group>(null);

  const [hovered, setHovered] = useState(false);
  const [nearPlayer, setNearPlayer] = useState(false);
  const nearRef = useRef(false);

  const [w, h, d] = def.size;
  const interactionRadius = Math.max(w, d) / 2 + 5.6;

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
  const facadeMap = useMemo(() => getFacadeTexture(def.color), [def.color]);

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
    const t = clock.elapsedTime;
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

    if (!reducedMotion) {
      if (beaconRef.current) {
        beaconRef.current.rotation.y = t * 1.1;
        beaconRef.current.position.y = h + 2.3 + Math.sin(t * 2 + def.position[0]) * 0.22;
      }
      if (ringRef.current) {
        const pulse = 1 + Math.sin(t * 2.6) * 0.035;
        ringRef.current.scale.set(pulse, pulse, 1);
      }
      if (radarRef.current) {
        radarRef.current.rotation.y = Math.sin(t * 0.9) * 0.85 + t * 0.35;
      }
      if (fanRef.current) {
        fanRef.current.rotation.y = t * 6.5;
      }
      if (gyroARef.current && gyroBRef.current) {
        gyroARef.current.rotation.y = t * 0.8;
        gyroARef.current.rotation.x = Math.sin(t * 0.6) * 0.4;
        gyroBRef.current.rotation.z = -t * 1.0;
      }
      if (clockHandRef.current) {
        clockHandRef.current.rotation.z = -t * 0.5;
      }
      if (siemBarsRef.current) {
        siemBarsRef.current.children.forEach((child, idx) => {
          const s = 0.5 + 0.5 * Math.sin(t * 3.5 + idx * 1.1);
          child.scale.y = 0.35 + s * 0.95;
        });
      }
    }

    if (groupRef.current) {
      const target = isNear || hovered ? 1.022 : 1;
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
  const trimColor = isRed ? '#fda4af' : isBlue ? '#bae6fd' : '#fff3e6';

  return (
    <group ref={groupRef} position={def.position} rotation={[0, faceAngle, 0]}>
      {/* Dual-Step Stone Terrace Plinth */}
      <mesh position={[0, 0.12, 0]} receiveShadow>
        <boxGeometry args={[w + 2.2, 0.24, d + 2.2]} />
        <meshStandardMaterial color={isRed ? '#4b1d27' : isBlue ? '#152c42' : '#ebd2be'} roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.3, 0]} receiveShadow>
        <boxGeometry args={[w + 1.1, 0.16, d + 1.1]} />
        <meshStandardMaterial color={isRed ? '#612734' : isBlue ? '#1e3f5c' : '#f4decb'} roughness={0.78} />
      </mesh>

      {/* Interactive Glowing Perimeter Ring */}
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
        <ringGeometry args={[Math.max(w, d) / 2 + 1.55, Math.max(w, d) / 2 + 1.98, 40]} />
        <meshBasicMaterial
          color={nearPlayer ? '#ffd166' : borderCol}
          transparent
          opacity={nearPlayer ? 0.92 : 0.45}
        />
      </mesh>

      {/* Main Textured Building Facade */}
      <mesh
        position={[0, h / 2 + 0.38, 0]}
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
          map={facadeMap}
          color={hovered ? def.accentColor : '#ffffff'}
          roughness={0.68}
          metalness={isRed || isBlue ? 0.28 : 0.08}
          emissive={nearPlayer ? def.accentColor : '#000000'}
          emissiveIntensity={nearPlayer ? 0.14 : 0}
        />
      </mesh>

      {/* Architectural Corner Pilasters / Vertical Columns */}
      {[
        [-w / 2 + 0.18, d / 2 + 0.04],
        [w / 2 - 0.18, d / 2 + 0.04],
        [-w / 2 + 0.18, -d / 2 - 0.04],
        [w / 2 - 0.18, -d / 2 - 0.04],
      ].map(([px, pz], idx) => (
        <mesh key={idx} position={[px, h / 2 + 0.38, pz]} castShadow={!isMobile}>
          <boxGeometry args={[0.42, h + 0.12, 0.32]} />
          <meshStandardMaterial color={trimColor} roughness={0.55} />
        </mesh>
      ))}

      {/* Mid-Floor Horizontal Architectural Belt Course */}
      {h >= 6 && (
        <mesh position={[0, h * 0.56, 0]}>
          <boxGeometry args={[w + 0.28, 0.22, d + 0.28]} />
          <meshStandardMaterial color={trimColor} roughness={0.6} />
        </mesh>
      )}

      {/* Upper Cornice Crown Molding */}
      <mesh position={[0, h + 0.42, 0]} castShadow={!isMobile}>
        <boxGeometry args={[w + 0.65, 0.42, d + 0.65]} />
        <meshStandardMaterial color={trimColor} roughness={0.55} />
      </mesh>

      {/* ── District-Specific Realistic Rooftops & Kinetic Props ── */}
      {style === 'pavilion' && (
        <group position={[0, h + 0.62, 0]}>
          <mesh position={[0, 0.85, 0]} rotation={[0, Math.PI / 4, 0]} castShadow={!isMobile}>
            <coneGeometry args={[Math.max(w, d) * 0.72, 1.85, 4]} />
            <meshStandardMaterial color={def.roofColor} roughness={0.55} />
          </mesh>
          <mesh position={[0, 1.85, 0]}>
            <sphereGeometry args={[0.26, 12, 12]} />
            <meshStandardMaterial color="#f4c430" metalness={0.8} roughness={0.2} />
          </mesh>
        </group>
      )}

      {style === 'campus' && (
        <group position={[0, h + 0.62, 0]}>
          <mesh position={[0, 0.85, 0]} rotation={[0, Math.PI / 4, 0]} castShadow={!isMobile}>
            <coneGeometry args={[Math.max(w, d) * 0.72, 1.8, 4]} />
            <meshStandardMaterial color={def.roofColor} roughness={0.6} />
          </mesh>
          {/* Academic Clock Lantern with Rotating Hand */}
          <mesh position={[0, 2.0, 0]}>
            <boxGeometry args={[1.4, 1.4, 1.4]} />
            <meshStandardMaterial color="#f4decb" roughness={0.65} />
          </mesh>
          <mesh position={[0, 2.05, 0.72]}>
            <circleGeometry args={[0.48, 20]} />
            <meshStandardMaterial color="#fff8ee" emissive="#ffd166" emissiveIntensity={0.4} />
          </mesh>
          <mesh ref={clockHandRef} position={[0, 2.05, 0.74]}>
            <boxGeometry args={[0.06, 0.38, 0.02]} />
            <meshStandardMaterial color="#1f2421" />
          </mesh>
        </group>
      )}

      {(style === 'tower' || style === 'arena') && (
        <group position={[0, h + 0.62, 0]}>
          <mesh position={[0, 0.85, 0]} castShadow={!isMobile}>
            <boxGeometry args={[w * 0.66, 1.7, d * 0.66]} />
            <meshStandardMaterial color={def.roofColor} roughness={0.45} metalness={0.35} />
          </mesh>
          {/* Gyroscopic Dual Orbital Rings */}
          <mesh ref={gyroARef} position={[0, 2.45, 0]}>
            <torusGeometry args={[1.55, 0.09, 10, 28]} />
            <meshStandardMaterial color="#ffd166" emissive="#f4c430" emissiveIntensity={0.9} metalness={0.75} roughness={0.2} />
          </mesh>
          <mesh ref={gyroBRef} position={[0, 2.45, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.15, 0.07, 10, 24]} />
            <meshStandardMaterial color="#72efdd" emissive="#38bdf8" emissiveIntensity={0.85} metalness={0.75} roughness={0.2} />
          </mesh>
        </group>
      )}

      {style === 'dome' && (
        <group position={[0, h + 0.62, 0]}>
          <mesh castShadow={!isMobile}>
            <sphereGeometry args={[Math.min(w, d) * 0.4, 22, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color={def.roofColor} roughness={0.25} metalness={0.65} />
          </mesh>
          <mesh position={[0, Math.min(w, d) * 0.42, 0]}>
            <cylinderGeometry args={[0.08, 0.2, 1.1, 8]} />
            <meshStandardMaterial color="#f4c430" metalness={0.85} roughness={0.2} />
          </mesh>
        </group>
      )}

      {style === 'redlab' && (
        <group position={[0, h + 0.62, 0]}>
          <mesh position={[0, 0.45, 0]}>
            <boxGeometry args={[w * 0.78, 0.9, d * 0.78]} />
            <meshStandardMaterial color={def.roofColor} roughness={0.45} metalness={0.4} />
          </mesh>
          {/* Rotating Red Team Security Radar Scanner */}
          <group ref={radarRef} position={[-1.4, 1.3, 0]}>
            <mesh position={[0, -0.25, 0]}>
              <cylinderGeometry args={[0.15, 0.25, 0.6, 8]} />
              <meshStandardMaterial color="#374151" metalness={0.7} />
            </mesh>
            <mesh rotation={[0.45, 0, 0]}>
              <cylinderGeometry args={[1.15, 0.2, 0.45, 16]} />
              <meshStandardMaterial color="#fb7185" emissive="#ef4444" emissiveIntensity={0.7} metalness={0.6} />
            </mesh>
          </group>
          {/* Spinning Cooling Exhaust Fan */}
          <group ref={fanRef} position={[1.6, 1.05, 0]}>
            <mesh>
              <boxGeometry args={[1.6, 0.08, 0.28]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.8} />
            </mesh>
            <mesh rotation={[0, Math.PI / 2, 0]}>
              <boxGeometry args={[1.6, 0.08, 0.28]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.8} />
            </mesh>
          </group>
        </group>
      )}

      {style === 'soccenter' && (
        <group position={[0, h + 0.62, 0]}>
          <mesh position={[0, 0.5, 0]}>
            <cylinderGeometry args={[w * 0.36, w * 0.44, 1.0, 20]} />
            <meshStandardMaterial color={def.roofColor} metalness={0.55} roughness={0.3} />
          </mesh>
          {/* Rotating SOC Phased-Array Telemetry Dish */}
          <group ref={radarRef} position={[0, 1.45, 0]}>
            <mesh rotation={[0.5, 0, 0]}>
              <cylinderGeometry args={[1.45, 0.2, 0.55, 18]} />
              <meshStandardMaterial color="#bae6fd" emissive="#38bdf8" emissiveIntensity={0.75} metalness={0.7} />
            </mesh>
          </group>
          {/* Live Animated SIEM Telemetry LED Bar Wall on Front Roof Trim */}
          <group ref={siemBarsRef} position={[0, 0.2, w * 0.4]}>
            {[-1.5, -0.9, -0.3, 0.3, 0.9, 1.5].map((bx, i) => (
              <mesh key={i} position={[bx, 0.25, 0]}>
                <boxGeometry args={[0.32, 0.75, 0.12]} />
                <meshStandardMaterial
                  color={i % 3 === 0 ? '#38bdf8' : '#22d3ee'}
                  emissive={i % 3 === 0 ? '#0284c7' : '#06b6d4'}
                  emissiveIntensity={1.5}
                />
              </mesh>
            ))}
          </group>
        </group>
      )}

      {/* Arched Entrance Doorway + Protective Steel/Glass Canopy + Bollards */}
      <group position={[0, 0.38, d / 2 + 0.06]}>
        <mesh position={[0, 1.0, 0]}>
          <boxGeometry args={[2.1, 2.0, 0.26]} />
          <meshStandardMaterial color="#2b2135" roughness={0.45} metalness={0.3} />
        </mesh>
        <mesh position={[0, 2.0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.05, 1.05, 0.26, 18]} />
          <meshStandardMaterial color="#2b2135" roughness={0.45} metalness={0.3} />
        </mesh>
        <mesh position={[0, 1.0, 0.1]}>
          <boxGeometry args={[1.45, 1.75, 0.12]} />
          <meshStandardMaterial
            color={borderCol}
            emissive={borderCol}
            emissiveIntensity={nearPlayer ? 1.5 : 0.7}
            roughness={0.2}
            metalness={0.6}
          />
        </mesh>
        {/* Protruding Architectural Entrance Awning Canopy */}
        <mesh position={[0, 2.38, 0.65]} castShadow={!isMobile}>
          <boxGeometry args={[2.9, 0.12, 1.15]} />
          <meshStandardMaterial color={trimColor} metalness={0.45} roughness={0.35} />
        </mesh>
        {/* Twin Glowing Entrance Bollards */}
        {[-1.35, 1.35].map((bx, idx) => (
          <group key={idx} position={[bx, 0, 1.15]}>
            <mesh position={[0, 0.32, 0]}>
              <cylinderGeometry args={[0.09, 0.11, 0.64, 10]} />
              <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.3} />
            </mesh>
            <mesh position={[0, 0.68, 0]}>
              <sphereGeometry args={[0.1, 10, 10]} />
              <meshStandardMaterial emissive={borderCol} emissiveIntensity={1.6} color={borderCol} />
            </mesh>
          </group>
        ))}
      </group>

      {/* 4-Sided Eye-Level Marquee Signboards */}
      <mesh
        position={[0, signY, d / 2 + 0.15]}
        onClick={(e) => {
          e.stopPropagation();
          onInteract(def.section);
        }}
      >
        <planeGeometry args={[signW, signH]} />
        <meshBasicMaterial map={marqueeTex} transparent />
      </mesh>
      <mesh
        position={[0, signY, -d / 2 - 0.15]}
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
        position={[-w / 2 - 0.15, signY, 0]}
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
        position={[w / 2 + 0.15, signY, 0]}
        rotation={[0, Math.PI / 2, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onInteract(def.section);
        }}
      >
        <planeGeometry args={[Math.min(d - 0.8, 5.6), Math.min(d - 0.8, 5.6) * 0.25]} />
        <meshBasicMaterial map={marqueeTex} transparent />
      </mesh>

      {/* Reflective Glass Curtain Windows + Protruding Sills */}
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
          const winCol = isBlue ? '#38bdf8' : isRed ? '#fb7185' : isLit ? '#ffd166' : '#64748b';
          return (
            <group key={`win-${row}-${col}`} position={[wx, wy, d / 2 + 0.05]}>
              <mesh>
                <boxGeometry args={[0.98, 1.14, 0.1]} />
                <meshStandardMaterial color={trimColor} roughness={0.6} />
              </mesh>
              <mesh position={[0, -0.58, 0.08]}>
                <boxGeometry args={[1.08, 0.08, 0.18]} />
                <meshStandardMaterial color={trimColor} roughness={0.5} />
              </mesh>
              <mesh position={[0, 0, 0.04]}>
                <planeGeometry args={[0.74, 0.9]} />
                <meshStandardMaterial
                  color={winCol}
                  emissive={winCol}
                  emissiveIntensity={isBlue || isRed ? 1.1 : isLit ? 0.85 : 0.2}
                  roughness={0.12}
                  metalness={0.82}
                />
              </mesh>
            </group>
          );
        })
      )}

      {/* Floating Rooftop Beacon */}
      <mesh ref={beaconRef} position={[0, h + 2.3, 0]}>
        <octahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial emissive={borderCol} emissiveIntensity={1.6} color={borderCol} metalness={0.7} roughness={0.2} />
      </mesh>

      {/* Floating Label & Proximity Explore Button */}
      {!modalOpen && (
        <Html
          position={[0, h + 1.45, 0]}
          center
          distanceFactor={26}
          zIndexRange={[10, 0]}
          style={{ pointerEvents: 'none' }}
        >
          <div
            style={{
              background: nearPlayer ? '#ffd166' : 'rgba(255, 250, 244, 0.95)',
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
