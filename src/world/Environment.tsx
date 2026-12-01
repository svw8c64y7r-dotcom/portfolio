import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { BUILDINGS, WORLD_SIZE } from './WorldData';

// ─── Procedural Canvas Sign Texture Helper (zero external font fetches) ───────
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

// ─── Sunset Gradient Sky Dome & Sun Disc ──────────────────────────────────────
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
        <sphereGeometry args={[210, 32, 24]} />
      </mesh>
      {/* Glowing Sunset Sun behind the Cyber Spire */}
      <mesh position={[0, 22, -135]}>
        <circleGeometry args={[18, 32]} />
        <meshBasicMaterial color="#fff3b0" transparent opacity={0.95} />
      </mesh>
      <mesh position={[0, 22, -137]}>
        <circleGeometry args={[34, 32]} />
        <meshBasicMaterial color="#ff9f1c" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

// ─── Ground, Reflective Sunset Pool, Bridge & Boulevards ──────────────────────
export function Ground() {
  const waterRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (waterRef.current) {
      const mat = waterRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.25 + Math.sin(clock.elapsedTime * 1.4) * 0.06;
    }
  });

  return (
    <group>
      {/* Warm Sandstone Stylized Terrain */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, -0.04, -10]}>
        <planeGeometry args={[WORLD_SIZE * 2, WORLD_SIZE * 2]} />
        <meshLambertMaterial color="#e6b89c" />
      </mesh>

      {/* Main North-South Grand Boulevard */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0.005, -16]}>
        <planeGeometry args={[8.5, 118]} />
        <meshLambertMaterial color="#6d6278" />
      </mesh>

      {/* Sandstone Boulevard Curbs */}
      <mesh position={[-4.5, 0.06, -16]} receiveShadow>
        <boxGeometry args={[0.5, 0.12, 118]} />
        <meshLambertMaterial color="#f4decb" />
      </mesh>
      <mesh position={[4.5, 0.06, -16]} receiveShadow>
        <boxGeometry args={[0.5, 0.12, 118]} />
        <meshLambertMaterial color="#f4decb" />
      </mesh>

      {/* Cross Avenues to Left & Right Plazas */}
      {[-14, -30, -45].map((z) => (
        <mesh key={`cross-${z}`} rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0.004, z]}>
          <planeGeometry args={[48, 6.2]} />
          <meshLambertMaterial color="#6d6278" />
        </mesh>
      ))}

      {/* Boulevard Center Cream Dashed Stripes */}
      {Array.from({ length: 16 }, (_, i) => {
        const z = 30 - i * 6;
        return (
          <mesh key={`dash-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, z]}>
            <planeGeometry args={[0.25, 2.6]} />
            <meshBasicMaterial color="#ffe8c2" transparent opacity={0.85} />
          </mesh>
        );
      })}

      {/* Scenic Reflective Sunset Water Basin (Start Plaza Bridge) */}
      <group position={[0, 0, 14.5]}>
        <mesh ref={waterRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
          <planeGeometry args={[52, 8]} />
          <meshStandardMaterial
            color="#6b9ac4"
            emissive="#f4a261"
            emissiveIntensity={0.25}
            roughness={0.12}
            metalness={0.75}
          />
        </mesh>
        {/* Warm Sandstone Canal Retaining Walls */}
        <mesh position={[-15.5, 0.25, 4.1]} receiveShadow>
          <boxGeometry args={[22, 0.55, 0.45]} />
          <meshLambertMaterial color="#f4decb" />
        </mesh>
        <mesh position={[15.5, 0.25, 4.1]} receiveShadow>
          <boxGeometry args={[22, 0.55, 0.45]} />
          <meshLambertMaterial color="#f4decb" />
        </mesh>
        <mesh position={[-15.5, 0.25, -4.1]} receiveShadow>
          <boxGeometry args={[22, 0.55, 0.45]} />
          <meshLambertMaterial color="#f4decb" />
        </mesh>
        <mesh position={[15.5, 0.25, -4.1]} receiveShadow>
          <boxGeometry args={[22, 0.55, 0.45]} />
          <meshLambertMaterial color="#f4decb" />
        </mesh>

        {/* Stone Bridge Deck & Balustrades */}
        <mesh position={[0, 0.12, 0]} receiveShadow>
          <boxGeometry args={[9.2, 0.24, 9.2]} />
          <meshLambertMaterial color="#f4decb" />
        </mesh>
        <mesh position={[-4.4, 0.55, 0]} castShadow>
          <boxGeometry args={[0.45, 0.75, 9.2]} />
          <meshLambertMaterial color="#ffe8d6" />
        </mesh>
        <mesh position={[4.4, 0.55, 0]} castShadow>
          <boxGeometry args={[0.45, 0.75, 9.2]} />
          <meshLambertMaterial color="#ffe8d6" />
        </mesh>
      </group>

      {/* Contact Atomium Plaza Circle */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -58]} receiveShadow>
        <circleGeometry args={[12, 36]} />
        <meshLambertMaterial color="#f4decb" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.016, -58]}>
        <ringGeometry args={[10.5, 11.2, 36]} />
        <meshBasicMaterial color="#e07a5f" transparent opacity={0.65} />
      </mesh>

      {/* Sidewalk Plaza Pads under Interactive Buildings */}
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
}

// ─── Grand Cyber Spire Watchtower (Eiffel-Inspired Horizon Landmark) ──────────
export function CyberSpireTower() {
  return (
    <group position={[0, 0, -86]}>
      {/* 4 Tapered Steel Base Legs */}
      {[
        [-4.2, -4.2],
        [4.2, -4.2],
        [-4.2, 4.2],
        [4.2, 4.2],
      ].map(([lx, lz], i) => (
        <mesh
          key={i}
          position={[lx * 0.65, 8, lz * 0.65]}
          rotation={[lz > 0 ? -0.22 : 0.22, 0, lx > 0 ? 0.22 : -0.22]}
        >
          <boxGeometry args={[1.4, 17, 1.4]} />
          <meshStandardMaterial color="#5e4352" roughness={0.6} metalness={0.35} />
        </mesh>
      ))}
      {/* Mid Observation Deck */}
      <mesh position={[0, 15.5, 0]}>
        <boxGeometry args={[7.2, 1.4, 7.2]} />
        <meshStandardMaterial color="#6d597a" roughness={0.5} />
      </mesh>
      {/* Upper Lattice Shaft */}
      <mesh position={[0, 27, 0]}>
        <cylinderGeometry args={[0.9, 2.8, 22, 4]} />
        <meshStandardMaterial color="#5e4352" roughness={0.55} metalness={0.4} />
      </mesh>
      {/* Top Spire & Beacon */}
      <mesh position={[0, 41, 0]}>
        <cylinderGeometry args={[0.12, 0.85, 8, 8]} />
        <meshStandardMaterial color="#f4c430" emissive="#ffb703" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[0, 45.5, 0]}>
        <sphereGeometry args={[0.75, 12, 12]} />
        <meshBasicMaterial color="#fff3b0" />
      </mesh>
    </group>
  );
}

// ─── Grand Boulevard Archways & Hero Sky Title ────────────────────────────────
function ArchwayGate({
  z,
  title,
  subtitle,
  color = '#f4decb',
}: {
  z: number;
  title: string;
  subtitle?: string;
  color?: string;
}) {
  const tex = useMemo(
    () =>
      makeSignTexture(title, subtitle, {
        bg: 'rgba(43, 33, 53, 0.82)',
        border: '#f4c430',
        titleColor: '#ffffff',
        subColor: '#ffd166',
        titleSize: 64,
        subSize: 30,
      }),
    [title, subtitle]
  );

  return (
    <group position={[0, 0, z]}>
      {/* Left & Right Pillars */}
      <mesh position={[-5.4, 4.2, 0]} castShadow>
        <boxGeometry args={[1.6, 8.4, 2.0]} />
        <meshLambertMaterial color={color} />
      </mesh>
      <mesh position={[5.4, 4.2, 0]} castShadow>
        <boxGeometry args={[1.6, 8.4, 2.0]} />
        <meshLambertMaterial color={color} />
      </mesh>
      {/* Top Stone Lintel */}
      <mesh position={[0, 8.7, 0]} castShadow>
        <boxGeometry args={[12.8, 1.8, 2.2]} />
        <meshLambertMaterial color={color} />
      </mesh>
      {/* Sign Banner (front & back readable) */}
      <mesh position={[0, 8.7, 1.15]}>
        <planeGeometry args={[10.8, 2.5]} />
        <meshBasicMaterial map={tex} transparent />
      </mesh>
      <mesh position={[0, 8.7, -1.15]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[10.8, 2.5]} />
        <meshBasicMaterial map={tex} transparent />
      </mesh>
    </group>
  );
}

export function HeroSkyTitle() {
  const tex = useMemo(
    () =>
      makeSignTexture('Sri Ragav Surya A.', 'CYBERSECURITY ENGINEER · 3D PORTFOLIO', {
        bg: 'transparent',
        titleColor: '#ffffff',
        subColor: '#fff3b0',
        width: 1400,
        height: 300,
        titleSize: 96,
        subSize: 36,
      }),
    []
  );

  return (
    <mesh position={[0, 14.5, -36]}>
      <planeGeometry args={[32, 6.8]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} />
    </mesh>
  );
}

export function BoulevardLandmarks({
  onSelectSection,
}: {
  onSelectSection: (sectionId: string) => void;
}) {
  const skillTex = useMemo(
    () =>
      makeSignTexture(
        'VAPT · SOC · DFIR · PYTHON · GRC',
        'Explore Red Team HQ, SOC Tower & Forensics Lab',
        {
          bg: 'rgba(255, 250, 244, 0.9)',
          border: '#e07a5f',
          titleColor: '#2b2135',
          subColor: '#b56576',
          width: 1200,
          height: 240,
          titleSize: 56,
          subSize: 28,
        }
      ),
    []
  );

  const projectSigns = useMemo(
    () => [
      {
        title: 'Web Vulnerability Scanner',
        sub: 'Automated OWASP Recon & Auth Audit',
        pos: [-9.5, 5.4, -27] as [number, number, number],
        rotY: 0.25,
        tex: makeSignTexture('Web Vulnerability Scanner', 'Automated OWASP Recon & Auth Audit', {
          bg: 'rgba(43, 33, 53, 0.88)',
          border: '#ffd166',
          titleColor: '#ffffff',
          subColor: '#ffcdb2',
          width: 900,
          height: 240,
          titleSize: 52,
          subSize: 28,
        }),
      },
      {
        title: 'CyberTwin AI',
        sub: 'AI Security Assistant & Threat Analysis',
        pos: [9.5, 5.4, -27] as [number, number, number],
        rotY: -0.25,
        tex: makeSignTexture('CyberTwin AI', 'AI Security Assistant & Threat Analysis', {
          bg: 'rgba(43, 33, 53, 0.88)',
          border: '#ffd166',
          titleColor: '#ffffff',
          subColor: '#ffcdb2',
          width: 900,
          height: 240,
          titleSize: 52,
          subSize: 28,
        }),
      },
      {
        title: 'Practical VAPT Assessment',
        sub: 'OWASP WSTG v4.2 Manual Testing & PoCs',
        pos: [-9.5, 5.4, -34] as [number, number, number],
        rotY: 0.22,
        tex: makeSignTexture('Practical VAPT Assessment', 'OWASP WSTG v4.2 Manual Testing & PoCs', {
          bg: 'rgba(43, 33, 53, 0.88)',
          border: '#e07a5f',
          titleColor: '#ffffff',
          subColor: '#ffcdb2',
          width: 900,
          height: 240,
          titleSize: 50,
          subSize: 27,
        }),
      },
      {
        title: 'SOC & Digital Forensics Lab',
        sub: 'Wazuh SIEM Alerts & Volatility 3 RAM DFIR',
        pos: [9.5, 5.4, -34] as [number, number, number],
        rotY: -0.22,
        tex: makeSignTexture('SOC & Digital Forensics Lab', 'Wazuh SIEM Alerts & Volatility 3 RAM DFIR', {
          bg: 'rgba(43, 33, 53, 0.88)',
          border: '#8ecae6',
          titleColor: '#ffffff',
          subColor: '#ffcdb2',
          width: 900,
          height: 240,
          titleSize: 48,
          subSize: 26,
        }),
      },
    ],
    []
  );

  return (
    <group>
      {/* Grand Arches along the Boulevard */}
      <ArchwayGate z={8} title="WELCOME TO MY WORLD" subtitle="RIDE FORWARD TO EXPLORE" />
      <ArchwayGate z={-7} title="THE SKILL ZONE" subtitle="OFFENSIVE · DEFENSIVE · DFIR" />
      <ArchwayGate z={-24} title="MY WORK & LABS" subtitle="PROJECTS · ACHIEVEMENTS" />

      {/* Floating Skill Zone Billboard (00:18 style) */}
      <mesh position={[0, 5.2, -16]}>
        <planeGeometry args={[12.5, 2.5]} />
        <meshBasicMaterial map={skillTex} transparent />
      </mesh>

      {/* Interactive Floating Project Showcase Frames */}
      {projectSigns.map((ps) => (
        <mesh
          key={ps.title}
          position={ps.pos}
          rotation={[0, ps.rotY, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectSection('projects');
          }}
        >
          <planeGeometry args={[7.2, 2.0]} />
          <meshBasicMaterial map={ps.tex} transparent />
        </mesh>
      ))}
    </group>
  );
}

// ─── Contact Station Cyber Atomium Monument (00:30 silhouette) ────────────────
export function CyberAtomiumMonument({
  onSelectContact,
}: {
  onSelectContact: () => void;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.elapsedTime * 0.25;
    }
  });

  const signTex = useMemo(
    () =>
      makeSignTexture('GET IN TOUCH', 'Email · LinkedIn · GitHub · Resume', {
        bg: 'rgba(255, 250, 244, 0.94)',
        border: '#e07a5f',
        titleColor: '#2b2135',
        subColor: '#e07a5f',
        titleSize: 78,
        subSize: 34,
      }),
    []
  );

  const corners: [number, number, number][] = [
    [-2.2, 2.8, -2.2],
    [2.2, 2.8, -2.2],
    [-2.2, 2.8, 2.2],
    [2.2, 2.8, 2.2],
    [-2.2, 7.2, -2.2],
    [2.2, 7.2, -2.2],
    [-2.2, 7.2, 2.2],
    [2.2, 7.2, 2.2],
  ];

  return (
    <group position={[0, 0, -58]}>
      <group
        ref={ref}
        position={[0, 5.2, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectContact();
        }}
      >
        {/* Center Sphere */}
        <mesh position={[0, 5, 0]}>
          <sphereGeometry args={[1.35, 18, 18]} />
          <meshStandardMaterial color="#f4c430" metalness={0.65} roughness={0.22} />
        </mesh>
        {/* 8 Outer Network Spheres */}
        {corners.map((c, idx) => (
          <mesh key={idx} position={c}>
            <sphereGeometry args={[0.85, 16, 16]} />
            <meshStandardMaterial color="#fff8ee" metalness={0.6} roughness={0.25} />
          </mesh>
        ))}
      </group>
      {/* Floating GET IN TOUCH Banner */}
      <mesh position={[0, 15.5, 0]}>
        <planeGeometry args={[11, 2.8]} />
        <meshBasicMaterial map={signTex} transparent />
      </mesh>
    </group>
  );
}

// ─── Cohesive Warm Terracotta / Sandstone City Perimeter Skyline ───────────────
export function SurroundingCitySkyline() {
  const blocks = useMemo(() => {
    const palette = ['#d98a6c', '#e5989b', '#b56576', '#e07a5f', '#c99789', '#9a8c98'];
    const roofPalette = ['#6d597a', '#4a4e69', '#5e548e', '#7f4f24'];
    const items: Array<{
      x: number;
      z: number;
      w: number;
      h: number;
      d: number;
      color: string;
      roof: string;
    }> = [];

    // Left & right backdrop skyline rows
    for (let i = 0; i < 11; i++) {
      const z = 22 - i * 9;
      items.push({
        x: -36 - (i % 3) * 4,
        z,
        w: 8 + (i % 3) * 2,
        h: 9 + (i % 4) * 3.5,
        d: 7.5,
        color: palette[i % palette.length],
        roof: roofPalette[i % roofPalette.length],
      });
      items.push({
        x: 36 + ((i + 1) % 3) * 4,
        z,
        w: 8 + ((i + 1) % 3) * 2,
        h: 10 + ((i + 2) % 4) * 3.5,
        d: 7.5,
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

// ─── Stylized Streetlights ────────────────────────────────────────────────────
function Streetlight({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 2.2, 0]}>
        <cylinderGeometry args={[0.07, 0.11, 4.4, 6]} />
        <meshLambertMaterial color="#4a4e69" />
      </mesh>
      <mesh position={[0, 4.5, 0]}>
        <sphereGeometry args={[0.24, 8, 8]} />
        <meshStandardMaterial emissive="#ffd166" emissiveIntensity={2.0} color="#fff3b0" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <circleGeometry args={[1.6, 16]} />
        <meshBasicMaterial color="#ffd166" transparent opacity={0.14} />
      </mesh>
    </group>
  );
}

export function Streetlights() {
  const positions: [number, number, number][] = [
    [-5.5, 0, 22], [5.5, 0, 22],
    [-5.5, 0, 2],  [5.5, 0, 2],
    [-5.5, 0, -14],[5.5, 0, -14],
    [-5.5, 0, -30],[5.5, 0, -30],
    [-5.5, 0, -45],[5.5, 0, -45],
  ];

  return (
    <group>
      {positions.map((pos, i) => (
        <Streetlight key={i} position={pos} />
      ))}
    </group>
  );
}

// ─── Stylized Trees ───────────────────────────────────────────────────────────
function Tree({
  position,
  scale = 1,
  tint = 0,
}: {
  position: [number, number, number];
  scale?: number;
  tint?: number;
}) {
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
    [-8, 0, 21], [8, 0, 21],
    [-8, 0, 6],  [8, 0, 6],
    [12, 0, 2],  [15, 0, -2],
    [-9, 0, -22], [9, 0, -22],
    [-9, 0, -38], [9, 0, -38],
    [-10, 0, -54], [10, 0, -54],
  ];

  return (
    <group>
      {positions.map((pos, i) => (
        <Tree key={i} position={pos} scale={0.9 + (i % 3) * 0.16} tint={i} />
      ))}
    </group>
  );
}

// ─── Warm Sunset Floating Dust Motes ──────────────────────────────────────────
function FloatingParticle({
  position,
  reducedMotion,
}: {
  position: [number, number, number];
  reducedMotion?: boolean;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!reducedMotion && ref.current) {
      ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * 0.8 + position[0]) * 0.35;
      ref.current.rotation.y = clock.elapsedTime * 0.4;
    }
  });

  return (
    <mesh ref={ref} position={position}>
      <octahedronGeometry args={[0.09, 0]} />
      <meshStandardMaterial
        emissive="#ffd166"
        emissiveIntensity={2.0}
        color="#fff3b0"
        transparent
        opacity={0.7}
      />
    </mesh>
  );
}

export function AmbientParticles({
  reducedMotion = false,
  isMobile = false,
}: {
  reducedMotion?: boolean;
  isMobile?: boolean;
}) {
  const count = isMobile ? 8 : 16;
  const positions = useMemo<[number, number, number][]>(
    () =>
      Array.from({ length: count }, (_, i) => [
        ((i * 17) % 44) - 22,
        2.2 + (i % 4) * 0.85,
        24 - ((i * 7) % 80),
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

// ─── Warm Sunlit Clouds ───────────────────────────────────────────────────────
function Cloud({
  position,
  speed,
  reducedMotion,
}: {
  position: [number, number, number];
  speed: number;
  reducedMotion?: boolean;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!reducedMotion && ref.current) {
      ref.current.position.x = position[0] + Math.sin(clock.elapsedTime * 0.04 * speed) * 12;
    }
  });

  return (
    <group ref={ref} position={position}>
      {[-0.85, 0, 0.85].map((dx, i) => (
        <mesh key={i} position={[dx * 1.4, i === 1 ? 0.5 : 0, 0]}>
          <sphereGeometry args={[1.6 + (i === 1 ? 0.4 : 0), 8, 8]} />
          <meshLambertMaterial color="#ffe8d6" transparent opacity={0.82} />
        </mesh>
      ))}
    </group>
  );
}

export function Clouds({ reducedMotion = false }: { reducedMotion?: boolean }) {
  return (
    <group>
      <Cloud position={[-24, 28, -42]} speed={0.7} reducedMotion={reducedMotion} />
      <Cloud position={[28, 30, -56]} speed={0.5} reducedMotion={reducedMotion} />
      <Cloud position={[-12, 26, -12]} speed={0.6} reducedMotion={reducedMotion} />
      <Cloud position={[30, 27, 8]} speed={0.4} reducedMotion={reducedMotion} />
    </group>
  );
}
