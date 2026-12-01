import React, { useRef, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { BUILDINGS } from './WorldData';
import {
  Ground,
  Streetlights,
  Trees,
  AmbientParticles,
  Clouds,
  Sky,
  CyberSpireTower,
  HeroSkyTitle,
  BoulevardLandmarks,
  CyberAtomiumMonument,
  SurroundingCitySkyline,
} from './Environment';
import { Building } from './Building';
import { Player } from './Player';

interface CyberCitySceneProps {
  onInteract: (sectionId: string) => void;
  interactKeyRef: React.MutableRefObject<boolean>;
  touchKeysRef: React.MutableRefObject<Record<string, boolean>>;
  teleportPos: [number, number, number] | null;
  onTeleportComplete: () => void;
  onPlayerMove: (pos: THREE.Vector3) => void;
  modalOpen: boolean;
  reducedMotion: boolean;
  isMobile: boolean;
  onReady?: () => void;
}

const CyberCityScene: React.FC<CyberCitySceneProps> = ({
  onInteract,
  interactKeyRef,
  touchKeysRef,
  teleportPos,
  onTeleportComplete,
  onPlayerMove,
  modalOpen,
  reducedMotion,
  isMobile,
  onReady,
}) => {
  const playerPositionRef = useRef(new THREE.Vector3(0, 0, 24));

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
      camera={{ position: [6.5, 9.5, 34], fov: isMobile ? 58 : 48, near: 0.5, far: 260 }}
      gl={{ antialias: !isMobile, powerPreference: 'high-performance' }}
      onCreated={() => {
        onReady?.();
      }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      {/* Warm Golden-Hour Atmospheric Fog */}
      <fog attach="fog" args={['#f2a882', 52, 165]} />

      {/* Warm Sunset Lighting Rig */}
      <ambientLight intensity={0.78} color="#fff1e6" />
      <hemisphereLight args={['#ffd6ba', '#6d597a', 0.92]} />
      <directionalLight
        position={[24, 38, -45]}
        intensity={1.75}
        color="#ffe5b4"
        castShadow={!isMobile}
        shadow-mapSize-width={isMobile ? 512 : 1024}
        shadow-mapSize-height={isMobile ? 512 : 1024}
        shadow-camera-near={5}
        shadow-camera-far={150}
        shadow-camera-left={-55}
        shadow-camera-right={55}
        shadow-camera-top={55}
        shadow-camera-bottom={-55}
      />

      {/* Sunset Sky & Grand Landmarks */}
      <Sky />
      {!isMobile && <Clouds reducedMotion={reducedMotion} />}
      <Ground />
      <CyberSpireTower />
      <HeroSkyTitle />
      <BoulevardLandmarks onSelectSection={onInteract} />
      <CyberAtomiumMonument onSelectContact={() => onInteract('contact')} />
      <SurroundingCitySkyline />
      <Streetlights />
      <Trees />
      <AmbientParticles reducedMotion={reducedMotion} isMobile={isMobile} />

      {/* Interactive Portfolio Buildings */}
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

      {/* Third-Person Rider & Golden Scooter */}
      <Player
        onPositionUpdate={handlePositionUpdate}
        interactKeyRef={interactKeyRef}
        touchKeysRef={touchKeysRef}
        teleportPos={teleportPos}
        onTeleportComplete={onTeleportComplete}
        disabled={modalOpen}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  );
};

export default CyberCityScene;
