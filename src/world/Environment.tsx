import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WORLD_SIZE } from './WorldData';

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

// ─── Base Ground Plane ────────────────────────────────────────────────────────
export function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, -0.04, -22]}>
      <planeGeometry args={[WORLD_SIZE * 2, WORLD_SIZE * 2]} />
      <meshLambertMaterial color="#e6b89c" />
    </mesh>
  );
}

// ─── Distant Horizon Cyber Spire Landmark ─────────────────────────────────────
export function CyberSpireTower() {
  return (
    <group position={[0, 0, -162]}>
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
          <meshStandardMaterial color="#5e4352" roughness={0.6} metalness={0.35} />
        </mesh>
      ))}
      <mesh position={[0, 17, 0]}>
        <boxGeometry args={[7.8, 1.5, 7.8]} />
        <meshStandardMaterial color="#6d597a" roughness={0.5} />
      </mesh>
      <mesh position={[0, 29, 0]}>
        <cylinderGeometry args={[0.9, 2.9, 24, 4]} />
        <meshStandardMaterial color="#5e4352" roughness={0.55} metalness={0.4} />
      </mesh>
      <mesh position={[0, 44, 0]}>
        <cylinderGeometry args={[0.14, 0.85, 8, 8]} />
        <meshStandardMaterial color="#f4c430" emissive="#ffb703" emissiveIntensity={0.9} />
      </mesh>
      <mesh position={[0, 48.5, 0]}>
        <sphereGeometry args={[0.85, 12, 12]} />
        <meshBasicMaterial color="#fff3b0" />
      </mesh>
    </group>
  );
}

// ─── Contact Station Rotating Cyber Atomium Monument ──────────────────────────
export function CyberAtomiumMonument({ onSelectContact }: { onSelectContact: () => void }) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.elapsedTime * 0.25;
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
      position={[0, 7.5, -132]}
      onClick={(e) => {
        e.stopPropagation();
        onSelectContact();
      }}
    >
      <mesh position={[0, 4.5, 0]}>
        <sphereGeometry args={[1.25, 16, 16]} />
        <meshStandardMaterial color="#f4c430" metalness={0.65} roughness={0.22} />
      </mesh>
      {corners.map((c, idx) => (
        <mesh key={idx} position={c}>
          <sphereGeometry args={[0.75, 14, 14]} />
          <meshStandardMaterial color="#fff8ee" metalness={0.6} roughness={0.25} />
        </mesh>
      ))}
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
  }, []);

  return (
    <group>
      {blocks.map((b, idx) => (
        <group key={idx} position={[b.x, 0, b.z]}>
          <mesh position={[0, b.h / 2, 0]}>
            <boxGeometry args={[b.w, b.h, b.d]} />
            <meshLambertMaterial color={b.color} />
          </mesh>
          <mesh position={[0, b.h + 1.1, 0]} rotation={[0, Math.PI / 4, 0]}>
            <coneGeometry args={[Math.max(b.w, b.d) * 0.72, 2.2, 4]} />
            <meshLambertMaterial color={b.roof} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// ─── District-Themed Streetlights ─────────────────────────────────────────────
function Streetlight({ position, color = '#ffd166' }: { position: [number, number, number]; color?: string }) {
  return (
    <group position={position}>
      <mesh position={[0, 2.2, 0]}>
        <cylinderGeometry args={[0.07, 0.11, 4.4, 6]} />
        <meshLambertMaterial color="#4a4e69" />
      </mesh>
      <mesh position={[0, 4.5, 0]}>
        <sphereGeometry args={[0.24, 8, 8]} />
        <meshStandardMaterial emissive={color} emissiveIntensity={2.0} color={color} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <circleGeometry args={[1.5, 14]} />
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

// ─── Stylized Trees ───────────────────────────────────────────────────────────
function Tree({ position, scale = 1, tint = 0 }: { position: [number, number, number]; scale?: number; tint?: number }) {
  const canopyColor = tint % 2 === 0 ? '#6b9080' : '#84a98c';

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.8, 0]}>
        <cylinderGeometry args={[0.14, 0.2, 1.6, 6]} />
        <meshLambertMaterial color="#7f5539" />
      </mesh>
      <mesh position={[0, 2.3, 0]}>
        <coneGeometry args={[1.05, 1.9, 7]} />
        <meshLambertMaterial color={canopyColor} />
      </mesh>
      <mesh position={[0, 3.3, 0]}>
        <coneGeometry args={[0.75, 1.4, 7]} />
        <meshLambertMaterial color={canopyColor} />
      </mesh>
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

// ─── Floating Ambient Particles ───────────────────────────────────────────────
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
      <octahedronGeometry args={[0.1, 0]} />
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

// ─── Sunlit Clouds ────────────────────────────────────────────────────────────
function Cloud({ position, speed, reducedMotion }: { position: [number, number, number]; speed: number; reducedMotion?: boolean }) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!reducedMotion && ref.current) {
      ref.current.position.x = position[0] + Math.sin(clock.elapsedTime * 0.04 * speed) * 14;
    }
  });

  return (
    <group ref={ref} position={position}>
      {[-0.85, 0, 0.85].map((dx, i) => (
        <mesh key={i} position={[dx * 1.4, i === 1 ? 0.5 : 0, 0]}>
          <sphereGeometry args={[1.8 + (i === 1 ? 0.4 : 0), 8, 8]} />
          <meshLambertMaterial color="#ffe8d6" transparent opacity={0.82} />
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
