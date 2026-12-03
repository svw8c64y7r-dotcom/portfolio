import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { BUILDINGS } from './WorldData';
import { makeSignTexture } from './Environment';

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
      <mesh position={[-6.4, 4.3, 0]} castShadow>
        <boxGeometry args={[1.6, 8.6, 2.0]} />
        <meshLambertMaterial color={pillarColor} />
      </mesh>
      <mesh position={[6.4, 4.3, 0]} castShadow>
        <boxGeometry args={[1.6, 8.6, 2.0]} />
        <meshLambertMaterial color={pillarColor} />
      </mesh>
      <mesh position={[0, 8.9, 0]} castShadow>
        <boxGeometry args={[14.8, 1.9, 2.2]} />
        <meshLambertMaterial color={pillarColor} />
      </mesh>
      <mesh position={[0, 8.9, 1.16]}>
        <planeGeometry args={[12.8, 2.7]} />
        <meshBasicMaterial map={tex} transparent />
      </mesh>
      <mesh position={[0, 8.9, -1.16]} rotation={[0, Math.PI, 0]}>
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
      <mesh position={[-2.2, 1.8, 0]}>
        <cylinderGeometry args={[0.1, 0.12, 3.6, 8]} />
        <meshLambertMaterial color="#4a4e69" />
      </mesh>
      <mesh position={[2.2, 1.8, 0]}>
        <cylinderGeometry args={[0.1, 0.12, 3.6, 8]} />
        <meshLambertMaterial color="#4a4e69" />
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

  useFrame(({ clock }) => {
    if (waterRef.current) {
      const mat = waterRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.24 + Math.sin(clock.elapsedTime * 1.4) * 0.05;
    }
  });

  return (
    <group>
      {/* ── STAGE 4: FIRST ROAD (Start z=100 -> Junction z=8) ── */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0.005, 54]}>
        <planeGeometry args={[9, 94]} />
        <meshLambertMaterial color="#6d6278" />
      </mesh>
      <mesh position={[-4.7, 0.06, 54]} receiveShadow>
        <boxGeometry args={[0.45, 0.12, 94]} />
        <meshLambertMaterial color="#f4decb" />
      </mesh>
      <mesh position={[4.7, 0.06, 54]} receiveShadow>
        <boxGeometry args={[0.45, 0.12, 94]} />
        <meshLambertMaterial color="#f4decb" />
      </mesh>

      {/* Cross spurs at Intro (z=56) & Experience (z=28) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0.004, 56]}>
        <planeGeometry args={[32, 6]} />
        <meshLambertMaterial color="#6d6278" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[-8, 0.004, 28]}>
        <planeGeometry args={[20, 6]} />
        <meshLambertMaterial color="#6d6278" />
      </mesh>

      {/* Scenic Reflective Sunset Water Basin + Stone Bridge (z = 75..83) */}
      <group position={[0, 0, 79]}>
        <mesh ref={waterRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
          <planeGeometry args={[56, 8.2]} />
          <meshStandardMaterial
            color="#6b9ac4"
            emissive="#f4a261"
            emissiveIntensity={0.24}
            roughness={0.14}
            metalness={0.72}
          />
        </mesh>
        <mesh position={[0, 0.12, 0]} receiveShadow>
          <boxGeometry args={[9.4, 0.24, 9.2]} />
          <meshLambertMaterial color="#f4decb" />
        </mesh>
        <mesh position={[-4.7, 0.55, 0]} castShadow>
          <boxGeometry args={[0.45, 0.78, 9.2]} />
          <meshLambertMaterial color="#ffe8d6" />
        </mesh>
        <mesh position={[4.7, 0.55, 0]} castShadow>
          <boxGeometry args={[0.45, 0.78, 9.2]} />
          <meshLambertMaterial color="#ffe8d6" />
        </mesh>
      </group>

      {/* Welcome Gate */}
      <ArchGate
        z={72}
        title="SRI RAGAV SURYA A."
        subtitle="Cybersecurity Engineer · InfoSec & Digital Forensics"
      />
      {/* Experience District Banner */}
      <RoadsideSign
        position={[7.5, 0, 38]}
        rotationY={-0.35}
        title="2 · EXPERIENCE DISTRICT"
        subtitle="Pitowings Cyber Security Engineer Ahead"
      />

      {/* ── STAGE 5: MAJOR JUNCTION (z = 8) & RED/BLUE SPLIT ── */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0.007, 8]}>
        <circleGeometry args={[9.5, 36]} />
        <meshLambertMaterial color="#5e546b" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.014, 8]}>
        <ringGeometry args={[8.4, 9.1, 36]} />
        <meshBasicMaterial color="#f4c430" transparent opacity={0.75} />
      </mesh>

      {/* Left Sign: Blue Team | Right Sign: Red Team */}
      <mesh position={[-7.8, 5.2, 4]} rotation={[0, 0.25, 0]}>
        <planeGeometry args={[9.6, 2.3]} />
        <meshBasicMaterial map={junctionLeftTex} transparent />
      </mesh>
      <mesh position={[7.8, 5.2, 4]} rotation={[0, -0.25, 0]}>
        <planeGeometry args={[9.6, 2.3]} />
        <meshBasicMaterial map={junctionRightTex} transparent />
      </mesh>

      {/* RIGHT PATH: RED TEAM LOOP (x = +33, z = 8 -> -52, and connectors) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[16.5, 0.004, 8]}>
        <planeGeometry args={[34, 7]} />
        <meshLambertMaterial color="#5e3a44" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[33, 0.004, -22]}>
        <planeGeometry args={[8, 66]} />
        <meshLambertMaterial color="#5e3a44" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[16.5, 0.004, -52]}>
        <planeGeometry args={[34, 7]} />
        <meshLambertMaterial color="#5e3a44" />
      </mesh>
      {/* Red Team Glowing Road Edge Strips */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[37.2, 0.015, -22]}>
        <planeGeometry args={[0.35, 62]} />
        <meshBasicMaterial color="#ef4444" transparent opacity={0.8} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[28.8, 0.015, -22]}>
        <planeGeometry args={[0.35, 62]} />
        <meshBasicMaterial color="#f97316" transparent opacity={0.8} />
      </mesh>

      {/* LEFT PATH: BLUE TEAM LOOP (x = -33, z = 8 -> -52, and connectors) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[-16.5, 0.004, 8]}>
        <planeGeometry args={[34, 7]} />
        <meshLambertMaterial color="#364b63" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[-33, 0.004, -22]}>
        <planeGeometry args={[8, 66]} />
        <meshLambertMaterial color="#364b63" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[-16.5, 0.004, -52]}>
        <planeGeometry args={[34, 7]} />
        <meshLambertMaterial color="#364b63" />
      </mesh>
      {/* Blue Team Glowing Road Edge Strips */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-37.2, 0.015, -22]}>
        <planeGeometry args={[0.35, 62]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.85} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-28.8, 0.015, -22]}>
        <planeGeometry args={[0.35, 62]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.85} />
      </mesh>

      {/* ── STAGE 6: RECONNECTED CENTRAL BOULEVARD (z = -50 -> -138) ── */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0.006, -94]}>
        <planeGeometry args={[9, 92]} />
        <meshLambertMaterial color="#6d6278" />
      </mesh>
      <mesh position={[-4.7, 0.06, -94]} receiveShadow>
        <boxGeometry args={[0.45, 0.12, 92]} />
        <meshLambertMaterial color="#f4decb" />
      </mesh>
      <mesh position={[4.7, 0.06, -94]} receiveShadow>
        <boxGeometry args={[0.45, 0.12, 92]} />
        <meshLambertMaterial color="#f4decb" />
      </mesh>

      {/* Cross spurs at Projects/AI (-66), Arena/Education (-90), Research/Certs (-110) */}
      {[-66, -90, -110].map((z) => (
        <mesh key={`central-cross-${z}`} rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0.005, z]}>
          <planeGeometry args={[34, 6.2]} />
          <meshLambertMaterial color="#6d6278" />
        </mesh>
      ))}

      {/* Reconnection Project District Gate */}
      <ArchGate
        z={-56}
        title="CENTRAL PROJECT & AI DISTRICT"
        subtitle="Red & Blue Routes Reconnect Here"
        border="#c4b5fd"
      />

      {/* Final Destination Archway */}
      <RoadsideSign
        position={[0, 0, -122]}
        title="LET'S BUILD SOMETHING SECURE TOGETHER"
        subtitle="Final Stop · Contact Form, Resume & Direct Links"
        border="#ffd166"
      />

      {/* Dashed Center Lane Markings along Main Roads */}
      {Array.from({ length: 34 }, (_, i) => {
        const z = 92 - i * 6.5;
        if (z < 10 && z > -54) return null; // junction/inner loop skip
        return (
          <mesh key={`dash-main-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, z]}>
            <planeGeometry args={[0.26, 2.8]} />
            <meshBasicMaterial color="#ffe8c2" transparent opacity={0.85} />
          </mesh>
        );
      })}

      {/* Sidewalk Pads under All Buildings */}
      {BUILDINGS.map((b) => (
        <mesh
          key={`pad-${b.id}`}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[b.position[0], 0.008, b.position[2]]}
          receiveShadow
        >
          <planeGeometry args={[b.size[0] + 5, b.size[2] + 5]} />
          <meshLambertMaterial color="#f4decb" />
        </mesh>
      ))}
    </group>
  );
};
