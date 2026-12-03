import React, { useRef, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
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
      gl={{ antialias: !isMobile, powerPreference: 'high-performance' }}
      onCreated={() => {
        onReady?.();
      }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      {/* Warm Sunset Horizon Fog */}
      <fog attach="fog" args={['#f2a882', 65, 220]} />

      {/* Warm Sunset Lighting Rig */}
      <ambientLight intensity={0.82} color="#fff1e6" />
      <hemisphereLight args={['#ffd6ba', '#6d597a', 0.92]} />
      <directionalLight
        position={[32, 46, -65]}
        intensity={1.7}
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

      {/* Bicycle Rider & Third-Person Follow Camera */}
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
