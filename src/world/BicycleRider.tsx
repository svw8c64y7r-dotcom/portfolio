import React from 'react';
import * as THREE from 'three';

interface BicycleRiderProps {
  chassisRef: React.RefObject<THREE.Group>;
  frontWheelRef: React.RefObject<THREE.Group>;
  rearWheelRef: React.RefObject<THREE.Group>;
  forkRef: React.RefObject<THREE.Group>;
  crankRef: React.RefObject<THREE.Group>;
  torsoRef: React.RefObject<THREE.Group>;
  headRef: React.RefObject<THREE.Group>;
  leftThighRef: React.RefObject<THREE.Group>;
  leftCalfRef: React.RefObject<THREE.Group>;
  rightThighRef: React.RefObject<THREE.Group>;
  rightCalfRef: React.RefObject<THREE.Group>;
  isBraking: boolean;
}

function SpokedWheel({ isFront = false }: { isFront?: boolean }) {
  return (
    <group>
      {/* Grooved Rubber Tire */}
      <mesh rotation={[0, Math.PI / 2, 0]} castShadow>
        <torusGeometry args={[0.39, 0.058, 12, 28]} />
        <meshStandardMaterial color="#1a1d20" roughness={0.88} metalness={0.05} />
      </mesh>
      {/* Brushed Alloy Rim */}
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.325, 0.022, 10, 24]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.2} />
      </mesh>
      {/* Metallic Disc Brake Rotor */}
      <mesh position={[isFront ? -0.055 : 0.055, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.125, 0.125, 0.012, 18]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.22} />
      </mesh>
      {/* Gold Anodized Center Hub */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.048, 0.048, 0.15, 12]} />
        <meshStandardMaterial color="#f4c430" metalness={0.78} roughness={0.22} />
      </mesh>
      {/* 8 Radial Cross Spokes */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <mesh key={i} rotation={[(i * Math.PI) / 8, 0, 0]}>
          <boxGeometry args={[0.012, 0.64, 0.012]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.75} roughness={0.25} />
        </mesh>
      ))}
    </group>
  );
}

export const BicycleRider: React.FC<BicycleRiderProps> = ({
  chassisRef,
  frontWheelRef,
  rearWheelRef,
  forkRef,
  crankRef,
  torsoRef,
  headRef,
  leftThighRef,
  leftCalfRef,
  rightThighRef,
  rightCalfRef,
  isBraking,
}) => {
  return (
    <group ref={chassisRef}>
      {/* Rear Wheel + Rear Mudguard */}
      <group ref={rearWheelRef} position={[0, 0.43, -0.7]}>
        <SpokedWheel />
      </group>
      <mesh position={[0, 0.43, -0.7]} rotation={[Math.PI * 0.25, Math.PI / 2, 0]}>
        <torusGeometry args={[0.47, 0.032, 6, 16, Math.PI * 0.85]} />
        <meshStandardMaterial color="#2b2135" metalness={0.35} roughness={0.45} />
      </mesh>

      {/* Steerable Front Fork + Front Wheel + Fender + Handlebars + Headlamp */}
      <group ref={forkRef} position={[0, 0.43, 0.7]}>
        <group ref={frontWheelRef}>
          <SpokedWheel isFront />
        </group>
        {/* Front Mudguard */}
        <mesh rotation={[Math.PI * 0.3, Math.PI / 2, 0]}>
          <torusGeometry args={[0.47, 0.03, 6, 16, Math.PI * 0.75]} />
          <meshStandardMaterial color="#2b2135" metalness={0.35} roughness={0.45} />
        </mesh>
        {/* Fork Blades & Crown */}
        <mesh position={[-0.075, 0.35, -0.06]} rotation={[0.22, 0, 0]} castShadow>
          <cylinderGeometry args={[0.025, 0.02, 0.74, 8]} />
          <meshStandardMaterial color="#f4c430" metalness={0.55} roughness={0.28} />
        </mesh>
        <mesh position={[0.075, 0.35, -0.06]} rotation={[0.22, 0, 0]} castShadow>
          <cylinderGeometry args={[0.025, 0.02, 0.74, 8]} />
          <meshStandardMaterial color="#f4c430" metalness={0.55} roughness={0.28} />
        </mesh>
        <mesh position={[0, 0.52, -0.1]}>
          <boxGeometry args={[0.18, 0.055, 0.06]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Stem & Cruiser Handlebars */}
        <mesh position={[0, 0.79, -0.15]} rotation={[0.22, 0, 0]}>
          <cylinderGeometry args={[0.028, 0.028, 0.38, 10]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.82} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.96, -0.18]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.022, 0.022, 0.72, 10]} />
          <meshStandardMaterial color="#1f2421" metalness={0.5} roughness={0.4} />
        </mesh>
        {/* Ergonomic Grips & Brake Levers */}
        <mesh position={[-0.33, 0.96, -0.18]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.03, 0.03, 0.14, 10]} />
          <meshStandardMaterial color="#e07a5f" roughness={0.65} />
        </mesh>
        <mesh position={[0.33, 0.96, -0.18]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.03, 0.03, 0.14, 10]} />
          <meshStandardMaterial color="#e07a5f" roughness={0.65} />
        </mesh>
        {/* Chrome Headlamp Housing & Beam */}
        <mesh position={[0, 0.79, 0.01]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.075, 0.055, 0.12, 12]} />
          <meshStandardMaterial color="#2b2135" metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.79, 0.075]}>
          <sphereGeometry args={[0.065, 10, 10]} />
          <meshStandardMaterial emissive="#fff3b0" emissiveIntensity={2.4} color="#ffffff" />
        </mesh>
      </group>

      {/* Diamond Bicycle Frame Tubes (Metallic Golden-Amber) */}
      <mesh position={[0, 0.97, 0.08]} rotation={[1.55, 0, 0]} castShadow>
        <cylinderGeometry args={[0.032, 0.032, 0.92, 10]} />
        <meshStandardMaterial color="#f4c430" metalness={0.55} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.73, 0.25]} rotation={[0.78, 0, 0]} castShadow>
        <cylinderGeometry args={[0.036, 0.036, 0.88, 10]} />
        <meshStandardMaterial color="#f4c430" metalness={0.55} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.8, -0.23]} rotation={[-0.25, 0, 0]} castShadow>
        <cylinderGeometry args={[0.032, 0.032, 0.74, 10]} />
        <meshStandardMaterial color="#f4c430" metalness={0.55} roughness={0.28} />
      </mesh>
      {/* Head Tube */}
      <mesh position={[0, 0.94, 0.56]} rotation={[0.22, 0, 0]}>
        <cylinderGeometry args={[0.042, 0.042, 0.24, 10]} />
        <meshStandardMaterial color="#2b2135" metalness={0.5} roughness={0.35} />
      </mesh>
      {/* Water Bottle on Down Tube */}
      <mesh position={[0, 0.74, 0.18]} rotation={[0.78, 0, 0]}>
        <cylinderGeometry args={[0.048, 0.045, 0.22, 10]} />
        <meshStandardMaterial color="#38bdf8" roughness={0.35} metalness={0.2} />
      </mesh>
      {/* Rear Stays & Gear Rack */}
      {[-0.075, 0.075].map((sx, idx) => (
        <React.Fragment key={idx}>
          <mesh position={[sx, 0.67, -0.47]} rotation={[-0.85, 0, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 0.68, 8]} />
            <meshStandardMaterial color="#f4c430" metalness={0.55} roughness={0.28} />
          </mesh>
          <mesh position={[sx, 0.45, -0.43]} rotation={[1.55, 0, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 0.58, 8]} />
            <meshStandardMaterial color="#f4c430" metalness={0.55} roughness={0.28} />
          </mesh>
        </React.Fragment>
      ))}
      {/* Rear Pannier Rack */}
      <mesh position={[0, 0.94, -0.68]}>
        <boxGeometry args={[0.26, 0.03, 0.44]} />
        <meshStandardMaterial color="#1f2421" metalness={0.5} roughness={0.4} />
      </mesh>

      {/* Leather Saddle & Tail Brake Light */}
      <mesh position={[0, 1.15, -0.3]} castShadow>
        <boxGeometry args={[0.22, 0.075, 0.34]} />
        <meshStandardMaterial color="#4a2c20" roughness={0.65} />
      </mesh>
      <mesh position={[0, 0.93, -0.9]}>
        <boxGeometry args={[0.12, 0.065, 0.04]} />
        <meshStandardMaterial
          emissive="#ef233c"
          emissiveIntensity={isBraking ? 3.5 : 1.1}
          color="#ef233c"
        />
      </mesh>

      {/* Bottom Bracket Chainring & Crank Arms */}
      <group ref={crankRef} position={[0, 0.47, -0.08]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.12, 0.12, 0.035, 16]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[-0.12, 0.085, 0]}>
          <boxGeometry args={[0.028, 0.21, 0.04]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.8} />
        </mesh>
        <mesh position={[-0.17, 0.175, 0]}>
          <boxGeometry args={[0.1, 0.028, 0.08]} />
          <meshStandardMaterial color="#1a1d20" />
        </mesh>
        <mesh position={[0.12, -0.085, 0]}>
          <boxGeometry args={[0.028, 0.21, 0.04]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.8} />
        </mesh>
        <mesh position={[0.17, -0.175, 0]}>
          <boxGeometry args={[0.1, 0.028, 0.08]} />
          <meshStandardMaterial color="#1a1d20" />
        </mesh>
      </group>

      {/* ── Articulated Cyber Explorer Rider ── */}
      {/* Pelvis / Hip Pivot */}
      <mesh position={[0, 1.19, -0.26]} castShadow>
        <boxGeometry args={[0.36, 0.16, 0.24]} />
        <meshStandardMaterial color="#2b2d42" roughness={0.75} />
      </mesh>

      {/* Articulated Upper Torso + Head + Arms */}
      <group ref={torsoRef} position={[0, 1.24, -0.24]}>
        {/* Torso Jacket */}
        <mesh position={[0, 0.29, 0.12]} rotation={[0.38, 0, 0]} castShadow>
          <boxGeometry args={[0.42, 0.58, 0.25]} />
          <meshStandardMaterial color="#2b2135" roughness={0.62} />
        </mesh>
        {/* Terracotta Tech Backpack */}
        <mesh position={[0, 0.32, -0.04]} rotation={[0.38, 0, 0]} castShadow>
          <boxGeometry args={[0.32, 0.44, 0.14]} />
          <meshStandardMaterial color="#e07a5f" roughness={0.65} />
        </mesh>
        <mesh position={[0, 0.36, -0.115]} rotation={[0.38, 0, 0]}>
          <boxGeometry args={[0.24, 0.05, 0.02]} />
          <meshStandardMaterial emissive="#ffd166" emissiveIntensity={1.2} color="#ffd166" />
        </mesh>

        {/* Articulated Head & Helmet */}
        <group ref={headRef} position={[0, 0.65, 0.28]}>
          <mesh castShadow>
            <sphereGeometry args={[0.2, 16, 16]} />
            <meshStandardMaterial color="#e0b899" roughness={0.58} />
          </mesh>
          <mesh position={[0, 0.08, -0.02]} castShadow>
            <sphereGeometry args={[0.225, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
            <meshStandardMaterial color="#f4c430" roughness={0.32} metalness={0.3} />
          </mesh>
          {/* Helmet Vents */}
          <mesh position={[0, 0.19, 0.06]}>
            <boxGeometry args={[0.12, 0.04, 0.18]} />
            <meshStandardMaterial color="#2b2135" roughness={0.5} />
          </mesh>
          {/* Visor Shades */}
          <mesh position={[0, 0, 0.185]}>
            <boxGeometry args={[0.25, 0.07, 0.05]} />
            <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.12} />
          </mesh>
        </group>

        {/* Left & Right Arms reaching to Handlebars */}
        <mesh position={[-0.25, 0.28, 0.38]} rotation={[1.05, 0, -0.16]} castShadow>
          <boxGeometry args={[0.115, 0.56, 0.115]} />
          <meshStandardMaterial color="#2b2135" roughness={0.62} />
        </mesh>
        <mesh position={[0.25, 0.28, 0.38]} rotation={[1.05, 0, 0.16]} castShadow>
          <boxGeometry args={[0.115, 0.56, 0.115]} />
          <meshStandardMaterial color="#2b2135" roughness={0.62} />
        </mesh>
      </group>

      {/* Two-Segment Articulated Left Leg (Thigh -> Knee -> Calf -> Shoe) */}
      <group ref={leftThighRef} position={[-0.16, 1.13, -0.22]}>
        <mesh position={[0, -0.16, 0.07]} rotation={[-0.38, 0, 0]} castShadow>
          <boxGeometry args={[0.13, 0.36, 0.14]} />
          <meshStandardMaterial color="#334155" roughness={0.75} />
        </mesh>
        <group ref={leftCalfRef} position={[0, -0.32, 0.14]}>
          <mesh position={[0, -0.17, -0.04]} rotation={[0.22, 0, 0]} castShadow>
            <boxGeometry args={[0.105, 0.36, 0.11]} />
            <meshStandardMaterial color="#334155" roughness={0.75} />
          </mesh>
          <mesh position={[0, -0.35, 0.03]} castShadow>
            <boxGeometry args={[0.11, 0.08, 0.2]} />
            <meshStandardMaterial color="#e07a5f" roughness={0.6} />
          </mesh>
        </group>
      </group>

      {/* Two-Segment Articulated Right Leg */}
      <group ref={rightThighRef} position={[0.16, 1.13, -0.22]}>
        <mesh position={[0, -0.16, 0.07]} rotation={[-0.38, 0, 0]} castShadow>
          <boxGeometry args={[0.13, 0.36, 0.14]} />
          <meshStandardMaterial color="#334155" roughness={0.75} />
        </mesh>
        <group ref={rightCalfRef} position={[0, -0.32, 0.14]}>
          <mesh position={[0, -0.17, -0.04]} rotation={[0.22, 0, 0]} castShadow>
            <boxGeometry args={[0.105, 0.36, 0.11]} />
            <meshStandardMaterial color="#334155" roughness={0.75} />
          </mesh>
          <mesh position={[0, -0.35, 0.03]} castShadow>
            <boxGeometry args={[0.11, 0.08, 0.2]} />
            <meshStandardMaterial color="#e07a5f" roughness={0.6} />
          </mesh>
        </group>
      </group>

      {/* Ground Glow Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]}>
        <ringGeometry args={[0.76, 0.89, 28]} />
        <meshBasicMaterial color={isBraking ? '#ef233c' : '#f4c430'} transparent opacity={0.42} />
      </mesh>
    </group>
  );
};
