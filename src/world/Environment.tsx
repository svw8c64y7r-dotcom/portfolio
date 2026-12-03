import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WORLD_SIZE } from './WorldData';
import { getSandstoneTileTexture } from './textures';

// ─── Shared Procedural Canvas Sign Texture Helper ─────────────────────────────
export function makeSignTexture(
  title: string,
  subtitle?: string,
  opts?: {
    bg?: string;
    border?: string;
    titleColor?: string;
    subColor?: string;
    width?: number;
    height?: number;
    titleSize?: number;
    subSize?: number;
    align?: CanvasTextAlign;
  }
): THREE.CanvasTexture {
  const w = opts?.width ?? 1024;
  const h = opts?.height ?? 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, w, h);

  if (opts?.bg && opts.bg !== 'transparent') {
    ctx.fillStyle = opts.bg;
    ctx.beginPath();
    ctx.roundRect(12, 12, w - 24, h - 24, 32);
    ctx.fill();
  }

  if (opts?.border) {
    ctx.strokeStyle = opts.border;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.roundRect(12, 12, w - 24, h - 24, 32);
    ctx.stroke();
  }

  const align = opts?.align ?? 'center';
  const tx = align === 'left' ? 48 : align === 'right' ? w - 48 : w / 2;

  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(20, 12, 28, 0.45)';
  ctx.shadowBlur = 14;
  ctx.shadowOffsetY = 4;

  const titleSize = opts?.titleSize ?? 78;
  ctx.font = `800 ${titleSize}px system-ui, -apple-system, Segoe UI, sans-serif`;
  ctx.fillStyle = opts?.titleColor ?? '#ffffff';

  if (subtitle) {
    ctx.fillText(title, tx, h * 0.4);
    const subSize = opts?.subSize ?? 38;
    ctx.font = `600 ${subSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
    ctx.fillStyle = opts?.subColor ?? '#ffe8c2';
    ctx.fillText(subtitle, tx, h * 0.72);
  } else {
    ctx.fillText(title, tx, h * 0.52);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// ─── Sunset Gradient Sky Dome & Glowing Horizon Sun ───────────────────────────
export function Sky() {
  const skyMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: {
          topColor: { value: new THREE.Color('#3b5998') },
          midColor: { value: new THREE.Color('#c97b84') },
          horizonColor: { value: new THREE.Color('#ffb974') },
          groundColor: { value: new THREE.Color('#e8a87c') },
        },
        vertexShader: `
          varying vec3 vWorldPosition;
          void main() {
            vec4 worldPosition = modelMatrix * vec4(position, 1.0);
            vWorldPosition = worldPosition.xyz;
            gl_Position = projectionMatrix * viewMatrix * worldPosition;
          }
        `,
        fragmentShader: `
          uniform vec3 topColor;
          uniform vec3 midColor;
          uniform vec3 horizonColor;
          uniform vec3 groundColor;
          varying vec3 vWorldPosition;
          void main() {
            float h = normalize(vWorldPosition).y;
            vec3 col = horizonColor;
            if (h > 0.0) {
              float t1 = smoothstep(0.0, 0.28, h);
              float t2 = smoothstep(0.22, 0.75, h);
              col = mix(horizonColor, midColor, t1);
              col = mix(col, topColor, t2);
            } else {
              col = mix(horizonColor, groundColor, smoothstep(0.0, -0.3, h));
            }
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      }),
    []
  );

  return (
    <group>
      <mesh material={skyMaterial}>
        <sphereGeometry args={[280, 32, 24]} />
      </mesh>
      <mesh position={[0, 26, -210]}>
        <circleGeometry args={[22, 32]} />
        <meshBasicMaterial color="#fff3b0" transparent opacity={0.95} />
      </mesh>
      <mesh position={[0, 26, -212]}>
        <circleGeometry args={[42, 32]} />
        <meshBasicMaterial color="#ff9f1c" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

// ─── Ground Terrain with Subtle Sandstone Tile Texture ───────────────────────
export function Ground() {
  const groundTex = useMemo(() => getSandstoneTileTexture(26, 26), []);
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, -0.04, -22]}>
      <planeGeometry args={[WORLD_SIZE * 2, WORLD_SIZE * 2]} />
      <meshStandardMaterial map={groundTex} color="#e6b89c" roughness={0.92} metalness={0.04} />
    </mesh>
  );
}

// ─── Multi-Tier Cyber Spire Watchtower with Blinking Aircraft Beacon ─────────
export function CyberSpireTower() {
  const beaconRef = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (beaconRef.current) {
      const mat = beaconRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 1.0 + Math.max(0, Math.sin(clock.elapsedTime * 3.2)) * 2.5;
    }
  });

  return (
    <group position={[0, 0, -162]}>
      {/* Base Stone Arches */}
      <mesh position={[0, 2.2, 0]}>
        <cylinderGeometry args={[6.4, 7.6, 4.4, 4]} />
        <meshStandardMaterial color="#4a3744" roughness={0.7} metalness={0.35} />
      </mesh>
      {[
        [-4.5, -4.5],
        [4.5, -4.5],
        [-4.5, 4.5],
        [4.5, 4.5],
      ].map(([lx, lz], i) => (
        <mesh
          key={i}
          position={[lx * 0.65, 9, lz * 0.65]}
          rotation={[lz > 0 ? -0.22 : 0.22, 0, lx > 0 ? 0.22 : -0.22]}
        >
          <boxGeometry args={[1.5, 19, 1.5]} />
          <meshStandardMaterial color="#5e4352" roughness={0.55} metalness={0.45} />
        </mesh>
      ))}
      {/* Lower & Upper Observation Decks */}
      <mesh position={[0, 17, 0]}>
        <boxGeometry args={[8.2, 1.6, 8.2]} />
        <meshStandardMaterial color="#6d597a" roughness={0.45} metalness={0.4} />
      </mesh>
      <mesh position={[0, 27, 0]}>
        <boxGeometry args={[4.4, 1.1, 4.4]} />
        <meshStandardMaterial color="#6d597a" roughness={0.45} metalness={0.4} />
      </mesh>
      <mesh position={[0, 30, 0]}>
        <cylinderGeometry args={[0.9, 2.9, 24, 4]} />
        <meshStandardMaterial color="#5e4352" roughness={0.5} metalness={0.45} />
      </mesh>
      <mesh position={[0, 44, 0]}>
        <cylinderGeometry args={[0.14, 0.85, 8, 8]} />
        <meshStandardMaterial color="#f4c430" emissive="#ffb703" emissiveIntensity={0.85} metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh ref={beaconRef} position={[0, 48.5, 0]}>
        <sphereGeometry args={[0.9, 14, 14]} />
        <meshStandardMaterial color="#fff3b0" emissive="#ffb703" emissiveIntensity={2.0} />
      </mesh>
    </group>
  );
}

// ─── Contact Station Rotating Cyber Atomium Monument (with Structural Struts) ─
export function CyberAtomiumMonument({ onSelectContact }: { onSelectContact: () => void }) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.elapsedTime * 0.28;
    }
  });

  const corners: [number, number, number][] = [
    [-2.0, 2.5, -2.0],
    [2.0, 2.5, -2.0],
    [-2.0, 2.5, 2.0],
    [2.0, 2.5, 2.0],
    [-2.0, 6.5, -2.0],
    [2.0, 6.5, -2.0],
    [-2.0, 6.5, 2.0],
    [2.0, 6.5, 2.0],
  ];

  return (
    <group
      ref={ref}
      position={[0, 7.6, -132]}
      onClick={(e) => {
        e.stopPropagation();
        onSelectContact();
      }}
    >
      {/* Center Gold Core Sphere */}
      <mesh position={[0, 4.5, 0]}>
        <sphereGeometry args={[1.35, 20, 20]} />
        <meshStandardMaterial color="#f4c430" metalness={0.85} roughness={0.15} />
      </mesh>
      {/* Orbital Halo Ring */}
      <mesh position={[0, 4.5, 0]} rotation={[Math.PI / 3, 0.3, 0]}>
        <torusGeometry args={[3.4, 0.08, 8, 36]} />
        <meshStandardMaterial color="#ffd166" emissive="#f4c430" emissiveIntensity={0.6} metalness={0.85} />
      </mesh>
      {/* Outer Brushed Chrome Spheres */}
      {corners.map((c, idx) => (
        <mesh key={idx} position={c}>
          <sphereGeometry args={[0.75, 16, 16]} />
          <meshStandardMaterial color="#f8fafc" metalness={0.85} roughness={0.16} />
        </mesh>
      ))}
    </group>
  );
}

// ─── Autonomous Skyline Security Drones ───────────────────────────────────────
function PatrolDrone({
  center,
  radiusX,
  radiusZ,
  speed,
  color,
}: {
  center: [number, number, number];
  radiusX: number;
  radiusZ: number;
  speed: number;
  color: string;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed;
    if (ref.current) {
      ref.current.position.set(
        center[0] + Math.cos(t) * radiusX,
        center[1] + Math.sin(t * 2.2) * 0.65,
        center[2] + Math.sin(t) * radiusZ
      );
      ref.current.rotation.y = -t;
    }
  });

  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry args={[0.42, 10, 10]} />
        <meshStandardMaterial color="#2b2135" metalness={0.75} roughness={0.25} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.72, 0.05, 6, 18]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.6} />
      </mesh>
    </group>
  );
}

// ─── Surrounding Warm Stylized Skyline Backdrop ───────────────────────────────
export function SurroundingCitySkyline({ isMobile = false }: { isMobile?: boolean }) {
  const blocks = useMemo(() => {
    const palette = ['#d98a6c', '#e5989b', '#b56576', '#e07a5f', '#c99789', '#9a8c98'];
    const roofPalette = ['#6d597a', '#4a4e69', '#5e548e', '#7f4f24'];
    const items: Array<{ x: number; z: number; w: number; h: number; d: number; color: string; roof: string }> = [];

    const step = isMobile ? 2 : 1;
    for (let i = 0; i < 16; i += step) {
      const z = 70 - i * 13;
      items.push({
        x: -60 - (i % 3) * 5,
        z,
        w: 9 + (i % 3) * 2,
        h: 10 + (i % 4) * 3.5,
        d: 8,
        color: palette[i % palette.length],
        roof: roofPalette[i % roofPalette.length],
      });
      items.push({
        x: 60 + ((i + 1) % 3) * 5,
        z,
        w: 9 + ((i + 1) % 3) * 2,
        h: 11 + ((i + 2) % 4) * 3.5,
        d: 8,
        color: palette[(i + 2) % palette.length],
        roof: roofPalette[(i + 1) % roofPalette.length],
      });
    }
    return items;
  }, [isMobile]);

  return (
    <group>
      {blocks.map((b, idx) => (
        <group key={idx} position={[b.x, 0, b.z]}>
          <mesh position={[0, b.h / 2, 0]}>
            <boxGeometry args={[b.w, b.h, b.d]} />
            <meshStandardMaterial color={b.color} roughness={0.78} />
          </mesh>
          <mesh position={[0, b.h + 1.1, 0]} rotation={[0, Math.PI / 4, 0]}>
            <coneGeometry args={[Math.max(b.w, b.d) * 0.72, 2.2, 4]} />
            <meshStandardMaterial color={b.roof} roughness={0.65} />
          </mesh>
        </group>
      ))}
      {!isMobile && (
        <>
          <PatrolDrone center={[33, 14.5, -22]} radiusX={9} radiusZ={18} speed={0.42} color="#fb7185" />
          <PatrolDrone center={[-33, 14.5, -22]} radiusX={9} radiusZ={18} speed={0.38} color="#38bdf8" />
        </>
      )}
    </group>
  );
}

// ─── Swan-Neck Architectural Streetlamps ──────────────────────────────────────
function Streetlight({ position, color = '#ffd166' }: { position: [number, number, number]; color?: string }) {
  return (
    <group position={position}>
      {/* Cast-Iron Pedestal Base */}
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.14, 0.22, 0.7, 8]} />
        <meshStandardMaterial color="#334155" metalness={0.65} roughness={0.4} />
      </mesh>
      <mesh position={[0, 2.4, 0]}>
        <cylinderGeometry args={[0.065, 0.1, 4.1, 8]} />
        <meshStandardMaterial color="#475569" metalness={0.65} roughness={0.35} />
      </mesh>
      <mesh position={[0, 4.55, 0]}>
        <sphereGeometry args={[0.24, 10, 10]} />
        <meshStandardMaterial emissive={color} emissiveIntensity={2.2} color={color} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <circleGeometry args={[1.65, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.14} />
      </mesh>
    </group>
  );
}

export function Streetlights() {
  const mainLights: Array<[number, number, number]> = [
    [-6, 0, 86], [6, 0, 86],
    [-6, 0, 62], [6, 0, 62],
    [-6, 0, 34], [6, 0, 34],
    [-6, 0, -60], [6, 0, -60],
    [-6, 0, -84], [6, 0, -84],
    [-6, 0, -104], [6, 0, -104],
    [-6, 0, -124], [6, 0, -124],
  ];
  const redLights: Array<[number, number, number]> = [
    [28, 0, -8], [38, 0, -24], [28, 0, -38],
  ];
  const blueLights: Array<[number, number, number]> = [
    [-28, 0, -8], [-38, 0, -24], [-28, 0, -38],
  ];

  return (
    <group>
      {mainLights.map((pos, i) => (
        <Streetlight key={`m-${i}`} position={pos} color="#ffd166" />
      ))}
      {redLights.map((pos, i) => (
        <Streetlight key={`r-${i}`} position={pos} color="#ff5e5b" />
      ))}
      {blueLights.map((pos, i) => (
        <Streetlight key={`b-${i}`} position={pos} color="#38bdf8" />
      ))}
    </group>
  );
}

// ─── Wind-Swaying Multi-Canopy Trees ──────────────────────────────────────────
function Tree({ position, scale = 1, tint = 0 }: { position: [number, number, number]; scale?: number; tint?: number }) {
  const canopyRef = useRef<THREE.Group>(null);
  const canopyColor = tint % 2 === 0 ? '#6b9080' : '#84a98c';
  const hiColor = tint % 2 === 0 ? '#84a98c' : '#a4c3b2';

  useFrame(({ clock }) => {
    if (canopyRef.current) {
      const breeze = Math.sin(clock.elapsedTime * 1.3 + position[0] * 0.4 + position[2] * 0.2) * 0.032;
      canopyRef.current.rotation.z = breeze;
      canopyRef.current.rotation.x = breeze * 0.5;
    }
  });

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.9, 0]} castShadow>
        <cylinderGeometry args={[0.13, 0.24, 1.8, 8]} />
        <meshStandardMaterial color="#6c462e" roughness={0.9} />
      </mesh>
      <group ref={canopyRef} position={[0, 2.35, 0]}>
        <mesh position={[0, 0, 0]} castShadow>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial color={canopyColor} roughness={0.82} />
        </mesh>
        <mesh position={[-0.55, -0.25, 0.35]}>
          <icosahedronGeometry args={[0.68, 1]} />
          <meshStandardMaterial color={hiColor} roughness={0.82} />
        </mesh>
        <mesh position={[0.55, -0.15, -0.35]}>
          <icosahedronGeometry args={[0.72, 1]} />
          <meshStandardMaterial color={canopyColor} roughness={0.82} />
        </mesh>
        <mesh position={[0, 0.85, 0]}>
          <icosahedronGeometry args={[0.68, 1]} />
          <meshStandardMaterial color={hiColor} roughness={0.82} />
        </mesh>
      </group>
    </group>
  );
}

export function Trees() {
  const positions: Array<[number, number, number]> = [
    [-9, 0, 88], [9, 0, 88],
    [-9, 0, 66], [9, 0, 66],
    [-9, 0, 44], [9, 0, 44],
    [10, 0, 22], [-9, 0, 16],
    [-9, 0, -76], [9, 0, -76],
    [-9, 0, -100], [9, 0, -100],
    [-12, 0, -124], [12, 0, -124],
  ];

  return (
    <group>
      {positions.map((pos, i) => (
        <Tree key={i} position={pos} scale={0.9 + (i % 3) * 0.16} tint={i} />
      ))}
    </group>
  );
}

// ─── Floating Ambient Sunset Bokeh Motes ──────────────────────────────────────
function FloatingParticle({ position, reducedMotion }: { position: [number, number, number]; reducedMotion?: boolean }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!reducedMotion && ref.current) {
      ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * 0.8 + position[0]) * 0.35;
      ref.current.rotation.y = clock.elapsedTime * 0.4;
    }
  });

  return (
    <mesh ref={ref} position={position}>
      <octahedronGeometry args={[0.095, 0]} />
      <meshStandardMaterial emissive="#ffd166" emissiveIntensity={1.8} color="#fff3b0" transparent opacity={0.7} />
    </mesh>
  );
}

export function AmbientParticles({ reducedMotion = false, isMobile = false }: { reducedMotion?: boolean; isMobile?: boolean }) {
  const count = isMobile ? 10 : 20;
  const positions = useMemo<[number, number, number][]>(
    () =>
      Array.from({ length: count }, (_, i) => [
        ((i * 19) % 70) - 35,
        2.4 + (i % 4) * 0.9,
        85 - ((i * 11) % 210),
      ]),
    [count]
  );

  return (
    <group>
      {positions.map((pos, i) => (
        <FloatingParticle key={i} position={pos} reducedMotion={reducedMotion} />
      ))}
    </group>
  );
}

// ─── Soft Volumetric-Feel Sunlit Clouds ───────────────────────────────────────
function Cloud({ position, speed, reducedMotion }: { position: [number, number, number]; speed: number; reducedMotion?: boolean }) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!reducedMotion && ref.current) {
      ref.current.position.x = position[0] + Math.sin(clock.elapsedTime * 0.04 * speed) * 14;
    }
  });

  return (
    <group ref={ref} position={position}>
      {[-1.4, -0.45, 0.55, 1.5].map((dx, i) => (
        <mesh key={i} position={[dx * 1.25, i === 1 || i === 2 ? 0.45 : 0, (i % 2) * 0.3]}>
          <sphereGeometry args={[1.7 + (i === 1 ? 0.55 : 0), 10, 10]} />
          <meshStandardMaterial color="#ffe8d6" roughness={0.95} transparent opacity={0.82} />
        </mesh>
      ))}
    </group>
  );
}

export function Clouds({ reducedMotion = false }: { reducedMotion?: boolean }) {
  return (
    <group>
      <Cloud position={[-28, 30, 30]} speed={0.6} reducedMotion={reducedMotion} />
      <Cloud position={[30, 32, -25]} speed={0.5} reducedMotion={reducedMotion} />
      <Cloud position={[-18, 28, -80]} speed={0.7} reducedMotion={reducedMotion} />
      <Cloud position={[26, 30, -125]} speed={0.45} reducedMotion={reducedMotion} />
    </group>
  );
}
