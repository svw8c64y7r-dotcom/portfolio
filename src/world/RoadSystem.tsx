import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { BUILDINGS } from './WorldData';
import { makeSignTexture } from './Environment';
import { getAsphaltTexture, getSandstoneTileTexture, getWaterBumpTexture } from './textures';

function ArchGate({
  z,
  title,
  subtitle,
  border = '#f4c430',
  bg = 'rgba(26, 20, 36, 0.88)',
  pillarColor = '#f4decb',
}: {
  z: number;
  title: string;
  subtitle?: string;
  border?: string;
  bg?: string;
  pillarColor?: string;
}) {
  const tex = useMemo(
    () =>
      makeSignTexture(title, subtitle, {
        bg,
        border,
        titleColor: '#ffffff',
        subColor: '#ffd166',
        width: 1200,
        height: 260,
        titleSize: 60,
        subSize: 30,
      }),
    [title, subtitle, bg, border]
  );

  return (
    <group position={[0, 0, z]}>
      {/* Base Plinths + Fluted Pillars + Capitals */}
      {[-6.4, 6.4].map((px, idx) => (
        <group key={idx} position={[px, 0, 0]}>
          <mesh position={[0, 0.45, 0]} castShadow>
            <boxGeometry args={[2.2, 0.9, 2.4]} />
            <meshStandardMaterial color="#ebd2be" roughness={0.75} />
          </mesh>
          <mesh position={[0, 4.5, 0]} castShadow>
            <boxGeometry args={[1.6, 7.6, 1.9]} />
            <meshStandardMaterial color={pillarColor} roughness={0.68} />
          </mesh>
          <mesh position={[0, 8.2, 0]}>
            <boxGeometry args={[2.1, 0.45, 2.3]} />
            <meshStandardMaterial color="#fff3e6" roughness={0.6} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 9.1, 0]} castShadow>
        <boxGeometry args={[15.2, 1.95, 2.3]} />
        <meshStandardMaterial color={pillarColor} roughness={0.65} />
      </mesh>
      <mesh position={[0, 10.2, 0]}>
        <boxGeometry args={[15.8, 0.35, 2.6]} />
        <meshStandardMaterial color="#fff3e6" roughness={0.55} />
      </mesh>
      <mesh position={[0, 9.1, 1.2]}>
        <planeGeometry args={[12.8, 2.7]} />
        <meshBasicMaterial map={tex} transparent />
      </mesh>
      <mesh position={[0, 9.1, -1.2]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[12.8, 2.7]} />
        <meshBasicMaterial map={tex} transparent />
      </mesh>
    </group>
  );
}

function RoadsideSign({
  position,
  rotationY = 0,
  title,
  subtitle,
  border = '#f4c430',
}: {
  position: [number, number, number];
  rotationY?: number;
  title: string;
  subtitle?: string;
  border?: string;
}) {
  const tex = useMemo(
    () =>
      makeSignTexture(title, subtitle, {
        bg: 'rgba(22, 18, 30, 0.92)',
        border,
        titleColor: '#ffffff',
        subColor: '#ffe8c2',
        width: 960,
        height: 240,
        titleSize: 52,
        subSize: 28,
      }),
    [title, subtitle, border]
  );

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[-2.2, 1.8, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.13, 3.6, 10]} />
        <meshStandardMaterial color="#4a4e69" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[2.2, 1.8, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.13, 3.6, 10]} />
        <meshStandardMaterial color="#4a4e69" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[0, 3.4, 0.06]}>
        <planeGeometry args={[6.4, 1.65]} />
        <meshBasicMaterial map={tex} transparent />
      </mesh>
      <mesh position={[0, 3.4, -0.06]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[6.4, 1.65]} />
        <meshBasicMaterial map={tex} transparent />
      </mesh>
    </group>
  );
}

export const RoadSystem: React.FC = () => {
  const waterRef = useRef<THREE.Mesh>(null);
  const asphaltMain = useMemo(() => getAsphaltTexture(2, 22), []);
  const asphaltCross = useMemo(() => getAsphaltTexture(8, 2), []);
  const sandstonePad = useMemo(() => getSandstoneTileTexture(3, 3), []);
  const waterBump = useMemo(() => getWaterBumpTexture(), []);

  const junctionLeftTex = useMemo(
    () =>
      makeSignTexture('⬅ BLUE TEAM DISTRICT', 'Enter the Defensive Security World', {
        bg: 'rgba(13, 42, 74, 0.94)',
        border: '#38bdf8',
        titleColor: '#bae6fd',
        subColor: '#ffffff',
        width: 1024,
        height: 240,
        titleSize: 54,
        subSize: 30,
      }),
    []
  );

  const junctionRightTex = useMemo(
    () =>
      makeSignTexture('RED TEAM DISTRICT ➔', 'Enter the Offensive Security World', {
        bg: 'rgba(74, 16, 24, 0.94)',
        border: '#fb7185',
        titleColor: '#fecdd3',
        subColor: '#ffffff',
        width: 1024,
        height: 240,
        titleSize: 54,
        subSize: 30,
      }),
    []
  );

  // Realistic animated water wave flow & sunset shimmer
  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    waterBump.offset.x = (waterBump.offset.x + dt * 0.06) % 1;
    waterBump.offset.y = (waterBump.offset.y + dt * 0.03) % 1;
    if (waterRef.current) {
      const mat = waterRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.22 + Math.sin(clock.elapsedTime * 1.4) * 0.05;
    }
  });

  return (
    <group>
      {/* ── STAGE 4: FIRST ROAD (Start z=100 -> Junction z=8) ── */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0.005, 54]}>
        <planeGeometry args={[9, 94]} />
        <meshStandardMaterial map={asphaltMain} roughness={0.88} metalness={0.08} />
      </mesh>
      <mesh position={[-4.7, 0.07, 54]} receiveShadow>
        <boxGeometry args={[0.5, 0.14, 94]} />
        <meshStandardMaterial color="#f4decb" roughness={0.78} />
      </mesh>
      <mesh position={[4.7, 0.07, 54]} receiveShadow>
        <boxGeometry args={[0.5, 0.14, 94]} />
        <meshStandardMaterial color="#f4decb" roughness={0.78} />
      </mesh>

      {/* Cross spurs at Intro (z=56) & Experience (z=28) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0.004, 56]}>
        <planeGeometry args={[32, 6]} />
        <meshStandardMaterial map={asphaltCross} roughness={0.88} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[-8, 0.004, 28]}>
        <planeGeometry args={[20, 6]} />
        <meshStandardMaterial map={asphaltCross} roughness={0.88} />
      </mesh>

      {/* ── Realistic Rippling Sunset Canal + Multi-Post Stone Bridge (z=75..83) ── */}
      <group position={[0, 0, 79]}>
        <mesh ref={waterRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <planeGeometry args={[58, 8.4]} />
          <meshStandardMaterial
            color="#4b83b5"
            emissive="#f4a261"
            emissiveIntensity={0.22}
            bumpMap={waterBump}
            bumpScale={0.18}
            roughness={0.08}
            metalness={0.85}
          />
        </mesh>
        {/* Bridge Deck */}
        <mesh position={[0, 0.12, 0]} receiveShadow>
          <boxGeometry args={[9.4, 0.24, 9.2]} />
          <meshStandardMaterial map={sandstonePad} roughness={0.75} />
        </mesh>
        {/* Bridge Parapets & Carved Balustrade Posts + Warm Bridge Lanterns */}
        {[-4.7, 4.7].map((bx, sIdx) => (
          <group key={sIdx} position={[bx, 0, 0]}>
            <mesh position={[0, 0.55, 0]} castShadow>
              <boxGeometry args={[0.45, 0.78, 9.2]} />
              <meshStandardMaterial color="#ffe8d6" roughness={0.7} />
            </mesh>
            {[-4.1, 0, 4.1].map((pz, pIdx) => (
              <group key={pIdx} position={[0, 1.05, pz]}>
                <mesh castShadow>
                  <boxGeometry args={[0.62, 0.4, 0.62]} />
                  <meshStandardMaterial color="#f4decb" roughness={0.65} />
                </mesh>
                <mesh position={[0, 0.36, 0]}>
                  <sphereGeometry args={[0.18, 10, 10]} />
                  <meshStandardMaterial emissive="#ffd166" emissiveIntensity={2.0} color="#fff3b0" />
                </mesh>
              </group>
            ))}
          </group>
        ))}
      </group>

      {/* Welcome Gate */}
      <ArchGate
        z={72}
        title="SRI RAGAV SURYA A."
        subtitle="Cybersecurity Engineer · InfoSec & Digital Forensics"
      />
      <RoadsideSign
        position={[7.5, 0, 38]}
        rotationY={-0.35}
        title="2 · EXPERIENCE DISTRICT"
        subtitle="Pitowings Cyber Security Engineer Ahead"
      />

      {/* ── STAGE 5: MAJOR JUNCTION (z = 8) & RED/BLUE SPLIT ── */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0.007, 8]}>
        <circleGeometry args={[9.5, 40]} />
        <meshStandardMaterial map={asphaltCross} roughness={0.85} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.014, 8]}>
        <ringGeometry args={[8.4, 9.1, 40]} />
        <meshBasicMaterial color="#f4c430" transparent opacity={0.78} />
      </mesh>

      <mesh position={[-7.8, 5.2, 4]} rotation={[0, 0.25, 0]}>
        <planeGeometry args={[9.6, 2.3]} />
        <meshBasicMaterial map={junctionLeftTex} transparent />
      </mesh>
      <mesh position={[7.8, 5.2, 4]} rotation={[0, -0.25, 0]}>
        <planeGeometry args={[9.6, 2.3]} />
        <meshBasicMaterial map={junctionRightTex} transparent />
      </mesh>

      {/* RIGHT PATH: RED TEAM LOOP */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[16.5, 0.004, 8]}>
        <planeGeometry args={[34, 7]} />
        <meshStandardMaterial color="#5e3a44" roughness={0.85} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[33, 0.004, -22]}>
        <planeGeometry args={[8, 66]} />
        <meshStandardMaterial color="#5e3a44" roughness={0.85} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[16.5, 0.004, -52]}>
        <planeGeometry args={[34, 7]} />
        <meshStandardMaterial color="#5e3a44" roughness={0.85} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[37.2, 0.015, -22]}>
        <planeGeometry args={[0.35, 62]} />
        <meshBasicMaterial color="#ef4444" transparent opacity={0.85} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[28.8, 0.015, -22]}>
        <planeGeometry args={[0.35, 62]} />
        <meshBasicMaterial color="#f97316" transparent opacity={0.85} />
      </mesh>

      {/* LEFT PATH: BLUE TEAM LOOP */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[-16.5, 0.004, 8]}>
        <planeGeometry args={[34, 7]} />
        <meshStandardMaterial color="#364b63" roughness={0.85} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[-33, 0.004, -22]}>
        <planeGeometry args={[8, 66]} />
        <meshStandardMaterial color="#364b63" roughness={0.85} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[-16.5, 0.004, -52]}>
        <planeGeometry args={[34, 7]} />
        <meshStandardMaterial color="#364b63" roughness={0.85} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-37.2, 0.015, -22]}>
        <planeGeometry args={[0.35, 62]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.88} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-28.8, 0.015, -22]}>
        <planeGeometry args={[0.35, 62]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.88} />
      </mesh>

      {/* ── STAGE 6: RECONNECTED CENTRAL BOULEVARD ── */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0.006, -94]}>
        <planeGeometry args={[9, 92]} />
        <meshStandardMaterial map={asphaltMain} roughness={0.88} metalness={0.08} />
      </mesh>
      <mesh position={[-4.7, 0.07, -94]} receiveShadow>
        <boxGeometry args={[0.5, 0.14, 92]} />
        <meshStandardMaterial color="#f4decb" roughness={0.78} />
      </mesh>
      <mesh position={[4.7, 0.07, -94]} receiveShadow>
        <boxGeometry args={[0.5, 0.14, 92]} />
        <meshStandardMaterial color="#f4decb" roughness={0.78} />
      </mesh>

      {[-66, -90, -110].map((z) => (
        <mesh key={`central-cross-${z}`} rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0.005, z]}>
          <planeGeometry args={[34, 6.2]} />
          <meshStandardMaterial map={asphaltCross} roughness={0.88} />
        </mesh>
      ))}

      <ArchGate
        z={-56}
        title="CENTRAL PROJECT & AI DISTRICT"
        subtitle="Red & Blue Routes Reconnect Here"
        border="#c4b5fd"
      />

      <RoadsideSign
        position={[0, 0, -122]}
        title="LET'S BUILD SOMETHING SECURE TOGETHER"
        subtitle="Final Stop · Contact Form, Resume & Direct Links"
        border="#ffd166"
      />

      {Array.from({ length: 34 }, (_, i) => {
        const z = 92 - i * 6.5;
        if (z < 10 && z > -54) return null;
        return (
          <mesh key={`dash-main-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.013, z]}>
            <planeGeometry args={[0.26, 2.8]} />
            <meshBasicMaterial color="#ffe8c2" transparent opacity={0.88} />
          </mesh>
        );
      })}

      {/* Sandstone Tiled Sidewalk Pads under All Buildings */}
      {BUILDINGS.map((b) => (
        <mesh
          key={`pad-${b.id}`}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[b.position[0], 0.009, b.position[2]]}
          receiveShadow
        >
          <planeGeometry args={[b.size[0] + 5.2, b.size[2] + 5.2]} />
          <meshStandardMaterial map={sandstonePad} roughness={0.82} />
        </mesh>
      ))}
    </group>
  );
};
