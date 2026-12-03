import React, { useRef, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { BUILDINGS, START_POSITION } from './WorldData';
import {
  Ground,
  Streetlights,
  Trees,
  AmbientParticles,
  Clouds,
  Sky,
  CyberSpireTower,
  CyberAtomiumMonument,
  SurroundingCitySkyline,
} from './Environment';
import { RoadSystem } from './RoadSystem';
import { Building } from './Building';
import { Player } from './Player';

interface CyberCitySceneProps {
  onInteract: (sectionId: string) => void;
  interactKeyRef: React.MutableRefObject<boolean>;
  touchKeysRef: React.MutableRefObject<Record<string, boolean>>;
  brakeRef: React.MutableRefObject<boolean>;
  teleportPos: [number, number, number] | null;
  onTeleportComplete: () => void;
  onPlayerMove: (pos: THREE.Vector3) => void;
  started: boolean;
  modalOpen: boolean;
  reducedMotion: boolean;
  isMobile: boolean;
  onReady?: () => void;
}

const CyberCityScene: React.FC<CyberCitySceneProps> = ({
  onInteract,
  interactKeyRef,
  touchKeysRef,
  brakeRef,
  teleportPos,
  onTeleportComplete,
  onPlayerMove,
  started,
  modalOpen,
  reducedMotion,
  isMobile,
  onReady,
}) => {
  const playerPositionRef = useRef(new THREE.Vector3(...START_POSITION));

  const handlePositionUpdate = useCallback(
    (pos: THREE.Vector3) => {
      playerPositionRef.current.copy(pos);
      onPlayerMove(pos);
    },
    [onPlayerMove]
  );

  return (
    <Canvas
      shadows={!isMobile}
      dpr={isMobile ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [6, 8.2, 99], fov: isMobile ? 62 : 48, near: 0.5, far: 320 }}
      gl={{
        antialias: !isMobile,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
      onCreated={() => {
        onReady?.();
      }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      {/* Procedural Offline GPU Reflection Cubemap for Realistic Metal, Glass & Water */}
      <Environment frames={1} resolution={64}>
        <Lightformer intensity={2.2} color="#ffb974" position={[0, 12, -30]} scale={[40, 12, 1]} />
        <Lightformer intensity={1.4} color="#7c98c8" position={[0, 25, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[40, 40, 1]} />
        <Lightformer intensity={1.1} color="#ffe8d6" position={[20, 8, 20]} scale={[15, 8, 1]} />
        <Lightformer intensity={0.8} color="#c97b84" position={[-20, 8, 10]} scale={[15, 8, 1]} />
      </Environment>

      {/* Warm Sunset Horizon Fog */}
      <fog attach="fog" args={['#f2a882', 68, 225]} />

      {/* Balanced ACES Sunset Lighting Rig */}
      <ambientLight intensity={0.62} color="#fff1e6" />
      <hemisphereLight args={['#ffd6ba', '#6d597a', 0.85]} />
      <directionalLight
        position={[32, 46, -65]}
        intensity={1.95}
        color="#ffe5b4"
        castShadow={!isMobile}
        shadow-mapSize-width={isMobile ? 512 : 1024}
        shadow-mapSize-height={isMobile ? 512 : 1024}
        shadow-camera-near={5}
        shadow-camera-far={200}
        shadow-camera-left={-65}
        shadow-camera-right={65}
        shadow-camera-top={65}
        shadow-camera-bottom={-65}
      />

      {/* Sunset Sky, Connected Road Network & District Landmarks */}
      <Sky />
      {!isMobile && <Clouds reducedMotion={reducedMotion} />}
      <Ground />
      <RoadSystem />
      <CyberSpireTower />
      <CyberAtomiumMonument onSelectContact={() => onInteract('contact')} />
      <SurroundingCitySkyline isMobile={isMobile} />
      <Streetlights />
      <Trees />
      <AmbientParticles reducedMotion={reducedMotion} isMobile={isMobile} />

      {/* All 17 Portfolio Locations & Interactive Buildings */}
      {BUILDINGS.map((b) => (
        <Building
          key={b.id}
          def={b}
          playerPositionRef={playerPositionRef}
          onInteract={onInteract}
          interactKeyRef={interactKeyRef}
          modalOpen={modalOpen}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
        />
      ))}

      {/* Articulated Bicycle & Rider + Third-Person Camera */}
      <Player
        onPositionUpdate={handlePositionUpdate}
        interactKeyRef={interactKeyRef}
        touchKeysRef={touchKeysRef}
        brakeRef={brakeRef}
        teleportPos={teleportPos}
        onTeleportComplete={onTeleportComplete}
        started={started}
        disabled={modalOpen}
        reducedMotion={reducedMotion}
        isMobile={isMobile}
      />
    </Canvas>
  );
};

export default CyberCityScene;
