import React from 'react';
import * as THREE from 'three';

interface BicycleRiderProps {
  chassisRef: React.RefObject<THREE.Group>;
  frontWheelRef: React.RefObject<THREE.Group>;
  rearWheelRef: React.RefObject<THREE.Group>;
  forkRef: React.RefObject<THREE.Group>;
  crankRef: React.RefObject<THREE.Group>;
  leftLegRef: React.RefObject<THREE.Group>;
  rightLegRef: React.RefObject<THREE.Group>;
  isBraking: boolean;
}

function SpokedWheel() {
  return (
    <group>
      {/* Rubber Tire */}
      <mesh rotation={[0, Math.PI / 2, 0]} castShadow>
        <torusGeometry args={[0.38, 0.055, 10, 24]} />
        <meshStandardMaterial color="#1f2421" roughness={0.85} />
      </mesh>
      {/* Alloy Rim */}
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.32, 0.02, 8, 20]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.75} roughness={0.25} />
      </mesh>
      {/* Center Hub */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.05, 0.05, 0.14, 10]} />
        <meshStandardMaterial color="#f4c430" metalness={0.7} roughness={0.25} />
      </mesh>
      {/* 4 Crossing Spokes */}
      {[0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4].map((rot, idx) => (
        <mesh key={idx} rotation={[rot, 0, 0]}>
          <boxGeometry args={[0.015, 0.64, 0.015]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.6} roughness={0.3} />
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
  leftLegRef,
  rightLegRef,
  isBraking,
}) => {
  return (
    <group ref={chassisRef}>
      {/* Rear Wheel */}
      <group ref={rearWheelRef} position={[0, 0.42, -0.68]}>
        <SpokedWheel />
      </group>

      {/* Steerable Front Fork + Front Wheel + Handlebars */}
      <group ref={forkRef} position={[0, 0.42, 0.68]}>
        <group ref={frontWheelRef}>
          <SpokedWheel />
        </group>
        {/* Front Fork Blades */}
        <mesh position={[-0.07, 0.34, -0.06]} rotation={[0.22, 0, 0]} castShadow>
          <cylinderGeometry args={[0.024, 0.02, 0.72, 8]} />
          <meshStandardMaterial color="#f4c430" metalness={0.45} roughness={0.35} />
        </mesh>
        <mesh position={[0.07, 0.34, -0.06]} rotation={[0.22, 0, 0]} castShadow>
          <cylinderGeometry args={[0.024, 0.02, 0.72, 8]} />
          <meshStandardMaterial color="#f4c430" metalness={0.45} roughness={0.35} />
        </mesh>
        {/* Stem & Handlebars */}
        <mesh position={[0, 0.78, -0.15]} rotation={[0.22, 0, 0]}>
          <cylinderGeometry args={[0.028, 0.028, 0.36, 8]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.75} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.94, -0.18]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.024, 0.024, 0.68, 8]} />
          <meshStandardMaterial color="#1f2421" roughness={0.5} />
        </mesh>
        {/* Handlebar Grips */}
        <mesh position={[-0.31, 0.94, -0.18]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.032, 0.032, 0.14, 8]} />
          <meshStandardMaterial color="#e07a5f" roughness={0.7} />
        </mesh>
        <mesh position={[0.31, 0.94, -0.18]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.032, 0.032, 0.14, 8]} />
          <meshStandardMaterial color="#e07a5f" roughness={0.7} />
        </mesh>
        {/* Front Headlamp */}
        <mesh position={[0, 0.78, -0.02]}>
          <sphereGeometry args={[0.075, 10, 10]} />
          <meshStandardMaterial emissive="#fff3b0" emissiveIntensity={2.0} color="#ffffff" />
        </mesh>
      </group>

      {/* Diamond Frame Tubes (Golden-Amber Cyber Frame) */}
      {/* Top Tube */}
      <mesh position={[0, 0.95, 0.09]} rotation={[1.55, 0, 0]} castShadow>
        <cylinderGeometry args={[0.032, 0.032, 0.88, 8]} />
        <meshStandardMaterial color="#f4c430" metalness={0.4} roughness={0.35} />
      </mesh>
      {/* Down Tube */}
      <mesh position={[0, 0.72, 0.24]} rotation={[0.78, 0, 0]} castShadow>
        <cylinderGeometry args={[0.035, 0.035, 0.85, 8]} />
        <meshStandardMaterial color="#f4c430" metalness={0.4} roughness={0.35} />
      </mesh>
      {/* Seat Tube */}
      <mesh position={[0, 0.78, -0.22]} rotation={[-0.25, 0, 0]} castShadow>
        <cylinderGeometry args={[0.032, 0.032, 0.72, 8]} />
        <meshStandardMaterial color="#f4c430" metalness={0.4} roughness={0.35} />
      </mesh>
      {/* Rear Stays */}
      <mesh position={[-0.07, 0.65, -0.45]} rotation={[-0.85, 0, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.65, 6]} />
        <meshStandardMaterial color="#f4c430" metalness={0.4} roughness={0.35} />
      </mesh>
      <mesh position={[0.07, 0.65, -0.45]} rotation={[-0.85, 0, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.65, 6]} />
        <meshStandardMaterial color="#f4c430" metalness={0.4} roughness={0.35} />
      </mesh>
      <mesh position={[-0.07, 0.44, -0.42]} rotation={[1.55, 0, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.56, 6]} />
        <meshStandardMaterial color="#f4c430" metalness={0.4} roughness={0.35} />
      </mesh>
      <mesh position={[0.07, 0.44, -0.42]} rotation={[1.55, 0, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.56, 6]} />
        <meshStandardMaterial color="#f4c430" metalness={0.4} roughness={0.35} />
      </mesh>

      {/* Leather Saddle & Rear Brake Light */}
      <mesh position={[0, 1.12, -0.28]} castShadow>
        <boxGeometry args={[0.22, 0.08, 0.34]} />
        <meshStandardMaterial color="#3d2b1f" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.96, -0.44]}>
        <boxGeometry args={[0.1, 0.07, 0.05]} />
        <meshStandardMaterial
          emissive="#ef233c"
          emissiveIntensity={isBraking ? 3.2 : 1.0}
          color="#ef233c"
        />
      </mesh>

      {/* Bottom Bracket Crankset & Pedals */}
      <group ref={crankRef} position={[0, 0.46, -0.08]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.11, 0.11, 0.04, 14]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.75} roughness={0.25} />
        </mesh>
        {/* Left Crank Arm + Pedal */}
        <mesh position={[-0.12, 0.08, 0]}>
          <boxGeometry args={[0.03, 0.2, 0.04]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.7} />
        </mesh>
        <mesh position={[-0.17, 0.16, 0]}>
          <boxGeometry args={[0.1, 0.03, 0.08]} />
          <meshStandardMaterial color="#1f2421" />
        </mesh>
        {/* Right Crank Arm + Pedal */}
        <mesh position={[0.12, -0.08, 0]}>
          <boxGeometry args={[0.03, 0.2, 0.04]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.7} />
        </mesh>
        <mesh position={[0.17, -0.16, 0]}>
          <boxGeometry args={[0.1, 0.03, 0.08]} />
          <meshStandardMaterial color="#1f2421" />
        </mesh>
      </group>

      {/* ── Stylized Cyber Explorer Rider ── */}
      {/* Torso leaning gently toward handlebars */}
      <mesh position={[0, 1.48, -0.08]} rotation={[0.42, 0, 0]} castShadow>
        <boxGeometry args={[0.44, 0.62, 0.26]} />
        <meshStandardMaterial color="#2b2135" roughness={0.6} />
      </mesh>
      {/* Cream Accent Collar / Backpack Strap */}
      <mesh position={[0, 1.54, -0.21]} rotation={[0.42, 0, 0]} castShadow>
        <boxGeometry args={[0.32, 0.44, 0.12]} />
        <meshStandardMaterial color="#e07a5f" roughness={0.7} />
      </mesh>
      {/* Head & Helmet/Visor */}
      <mesh position={[0, 1.92, 0.12]} castShadow>
        <sphereGeometry args={[0.21, 14, 14]} />
        <meshStandardMaterial color="#e0b899" roughness={0.6} />
      </mesh>
      {/* Sleek Helmet */}
      <mesh position={[0, 2.0, 0.1]} castShadow>
        <sphereGeometry args={[0.23, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
        <meshStandardMaterial color="#f4c430" roughness={0.35} metalness={0.25} />
      </mesh>
      {/* Cyber Visor Shades */}
      <mesh position={[0, 1.91, 0.31]}>
        <boxGeometry args={[0.26, 0.075, 0.05]} />
        <meshStandardMaterial color="#111827" metalness={0.7} roughness={0.2} />
      </mesh>
      {/* Arms reaching to Handlebars */}
      <mesh position={[-0.25, 1.52, 0.2]} rotation={[1.08, 0, -0.16]} castShadow>
        <boxGeometry args={[0.12, 0.58, 0.12]} />
        <meshStandardMaterial color="#2b2135" roughness={0.65} />
      </mesh>
      <mesh position={[0.25, 1.52, 0.2]} rotation={[1.08, 0, 0.16]} castShadow>
        <boxGeometry args={[0.12, 0.58, 0.12]} />
        <meshStandardMaterial color="#2b2135" roughness={0.65} />
      </mesh>

      {/* Animated Pedaling Legs */}
      <group ref={leftLegRef} position={[-0.17, 1.06, -0.22]}>
        <mesh position={[0, -0.28, 0.1]} rotation={[-0.35, 0, 0]} castShadow>
          <boxGeometry args={[0.14, 0.56, 0.15]} />
          <meshStandardMaterial color="#3d3448" roughness={0.75} />
        </mesh>
      </group>
      <group ref={rightLegRef} position={[0.17, 1.06, -0.22]}>
        <mesh position={[0, -0.28, 0.1]} rotation={[-0.35, 0, 0]} castShadow>
          <boxGeometry args={[0.14, 0.56, 0.15]} />
          <meshStandardMaterial color="#3d3448" roughness={0.75} />
        </mesh>
      </group>

      {/* Subtle Ground Ring Indicator */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <ringGeometry args={[0.75, 0.9, 28]} />
        <meshBasicMaterial color={isBraking ? '#ef233c' : '#f4c430'} transparent opacity={0.48} />
      </mesh>
    </group>
  );
};
