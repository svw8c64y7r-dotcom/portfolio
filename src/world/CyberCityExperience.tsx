import React, { useState, useRef, useEffect, useCallback, Suspense, lazy } from 'react';
import * as THREE from 'three';
import { BUILDINGS, BuildingDef } from './WorldData';
import { HudOverlay } from './HudOverlay';
import { MobileControls } from './MobileControls';
import { SectionModal } from './SectionModal';
import { LoadingScreen } from './LoadingScreen';
import { WelcomeGuide } from './WelcomeGuide';
import { useSound } from '../context/SoundContext';

const CyberCityScene = lazy(() => import('./CyberCityScene'));

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

interface CyberCityExperienceProps {
  onSwitchTo2D: () => void;
  onOpenResumeModal: () => void;
}

export const CyberCityExperience: React.FC<CyberCityExperienceProps> = ({
  onSwitchTo2D,
  onOpenResumeModal,
}) => {
  const { soundEnabled, toggleSound, playClick, playModalOpen } = useSound();

  const [webglSupported] = useState<boolean>(() => isWebGLAvailable());
  const [sceneReady, setSceneReady] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [nearestBuilding, setNearestBuilding] = useState<BuildingDef | null>(null);
  const [playerPos, setPlayerPos] = useState<{ x: number; z: number }>({ x: 0, z: 24 });
  const [teleportPos, setTeleportPos] = useState<[number, number, number] | null>(null);

  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const interactKeyRef = useRef(false);
  const touchKeysRef = useRef<Record<string, boolean>>({});
  const lastHudPosRef = useRef({ x: 0, z: 24 });
  const lastNearestIdRef = useRef<string | null>(null);

  // Automatic fallback if WebGL is unsupported
  useEffect(() => {
    if (!webglSupported) {
      onSwitchTo2D();
    }
  }, [webglSupported, onSwitchTo2D]);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleOpenSection = useCallback(
    (sectionId: string) => {
      playModalOpen?.();
      setActiveSection(sectionId);
    },
    [playModalOpen]
  );

  const handleNavigateBuilding = useCallback(
    (b: BuildingDef) => {
      playClick?.();
      // Place scooter neatly on the boulevard facing the building's entrance
      if (b.position[0] < -4) {
        setTeleportPos([b.position[0] + b.size[0] / 2 + 3.4, 0, b.position[2]]);
      } else if (b.position[0] > 4) {
        setTeleportPos([b.position[0] - b.size[0] / 2 - 3.4, 0, b.position[2]]);
      } else {
        setTeleportPos([b.position[0], 0, b.position[2] + b.size[2] / 2 + 3.6]);
      }
    },
    [playClick]
  );

  const handleTeleportComplete = useCallback(() => {
    setTeleportPos(null);
  }, []);

  const handlePlayerMove = useCallback((pos: THREE.Vector3) => {
    // Update minimap coords only when moved >= 0.6 units
    const dxMap = pos.x - lastHudPosRef.current.x;
    const dzMap = pos.z - lastHudPosRef.current.z;
    if (dxMap * dxMap + dzMap * dzMap > 0.36) {
      lastHudPosRef.current = { x: pos.x, z: pos.z };
      setPlayerPos({ x: pos.x, z: pos.z });
    }

    // Check nearest building
    let closest: BuildingDef | null = null;
    let minDist = Infinity;
    for (const b of BUILDINGS) {
      const dx = pos.x - b.position[0];
      const dz = pos.z - b.position[2];
      const dist = Math.sqrt(dx * dx + dz * dz);
      const radius = Math.max(b.size[0], b.size[2]) / 2 + 5.2;
      if (dist < radius && dist < minDist) {
        minDist = dist;
        closest = b;
      }
    }

    const nextId = closest ? closest.id : null;
    if (nextId !== lastNearestIdRef.current) {
      lastNearestIdRef.current = nextId;
      setNearestBuilding(closest);
    }
  }, []);

  const handleTouchMove = useCallback((dx: number, dy: number) => {
    touchKeysRef.current['KeyW'] = dy < -16;
    touchKeysRef.current['KeyS'] = dy > 16;
    touchKeysRef.current['KeyA'] = dx < -16;
    touchKeysRef.current['KeyD'] = dx > 16;
  }, []);

  const handleTouchStop = useCallback(() => {
    touchKeysRef.current = {};
  }, []);

  const handleTouchInteract = useCallback(() => {
    if (nearestBuilding) {
      handleOpenSection(nearestBuilding.section);
    } else {
      interactKeyRef.current = true;
      setTimeout(() => {
        interactKeyRef.current = false;
      }, 120);
    }
  }, [nearestBuilding, handleOpenSection]);

  if (!webglSupported) {
    return null;
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#f2a882] select-none">
      {!sceneReady && <LoadingScreen onSkipTo2D={onSwitchTo2D} />}

      {/* Welcome guide — shown once, dismisses via localStorage */}
      <WelcomeGuide isMobile={isMobile} onSwitchTo2D={onSwitchTo2D} />

      <Suspense fallback={<LoadingScreen onSkipTo2D={onSwitchTo2D} />}>
        <CyberCityScene
          onInteract={handleOpenSection}
          interactKeyRef={interactKeyRef}
          touchKeysRef={touchKeysRef}
          teleportPos={teleportPos}
          onTeleportComplete={handleTeleportComplete}
          onPlayerMove={handlePlayerMove}
          modalOpen={activeSection !== null}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
          onReady={() => setSceneReady(true)}
        />
      </Suspense>

      {/* Minimal HUD Overlay + Minimap + Navigation */}
      <HudOverlay
        nearestBuilding={nearestBuilding}
        playerPos={playerPos}
        onNavigateBuilding={handleNavigateBuilding}
        onOpenSection={handleOpenSection}
        onOpenResumeModal={onOpenResumeModal}
        onSwitchTo2D={onSwitchTo2D}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        reducedMotion={reducedMotion}
        onToggleReducedMotion={() => setReducedMotion((prev) => !prev)}
      />

      {/* Mobile Touch Controls */}
      <MobileControls
        onMove={handleTouchMove}
        onStop={handleTouchStop}
        onInteract={handleTouchInteract}
        visible={isMobile && activeSection === null}
        nearBuilding={nearestBuilding !== null}
      />

      {/* Interactive Building Panel Modal */}
      <SectionModal
        sectionId={activeSection}
        onClose={() => setActiveSection(null)}
        onOpenResumeModal={onOpenResumeModal}
      />
    </div>
  );
};
