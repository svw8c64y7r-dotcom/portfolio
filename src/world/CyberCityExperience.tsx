import React, { useState, useRef, useEffect, useCallback, Suspense, lazy } from 'react';
import { AnimatePresence } from 'framer-motion';
import * as THREE from 'three';
import { BUILDINGS, BuildingDef, JUNCTION_POSITION, START_POSITION } from './WorldData';
import { HudOverlay } from './HudOverlay';
import { MobileControls } from './MobileControls';
import { SectionModal } from './SectionModal';
import { WorldMapModal } from './WorldMapModal';
import { LoadingScreen } from './LoadingScreen';
import { IntroScreen } from './IntroScreen';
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
  const [started, setStarted] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [worldMapOpen, setWorldMapOpen] = useState(false);
  const [nearestBuilding, setNearestBuilding] = useState<BuildingDef | null>(null);
  const [visitedIds, setVisitedIds] = useState<string[]>([]);
  const [playerPos, setPlayerPos] = useState<{ x: number; z: number }>({
    x: START_POSITION[0],
    z: START_POSITION[2],
  });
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
  const brakeRef = useRef(false);
  const lastHudPosRef = useRef({ x: START_POSITION[0], z: START_POSITION[2] });
  const lastNearestIdRef = useRef<string | null>(null);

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

  // ESC or M toggles Interactive World Map / Pause Navigation when no building modal is open
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!started) return;
      if (e.key === 'Escape' && activeSection === null) {
        setWorldMapOpen((prev) => !prev);
      } else if ((e.key === 'm' || e.key === 'M') && activeSection === null) {
        setWorldMapOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [started, activeSection]);

  const markVisited = useCallback((id: string) => {
    setVisitedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const handleOpenSection = useCallback(
    (sectionId: string) => {
      playModalOpen?.();
      setActiveSection(sectionId);
      const match = BUILDINGS.find((b) => b.section === sectionId);
      if (match) markVisited(match.id);
    },
    [playModalOpen, markVisited]
  );

  const handleNavigateBuilding = useCallback(
    (b: BuildingDef, openModal = false) => {
      playClick?.();
      const angle =
        b.faceAngle !== undefined
          ? b.faceAngle
          : b.position[0] < -4
            ? Math.PI / 2
            : b.position[0] > 4
              ? -Math.PI / 2
              : 0;
      const distOut = Math.max(b.size[0], b.size[2]) / 2 + 4.2;
      const tx = b.position[0] + Math.sin(angle) * distOut;
      const tz = b.position[2] + Math.cos(angle) * distOut;
      setTeleportPos([tx, 0, tz]);
      markVisited(b.id);
      if (openModal) {
        handleOpenSection(b.section);
      }
    },
    [playClick, markVisited, handleOpenSection]
  );

  const handleReturnToJunction = useCallback(() => {
    playClick?.();
    setTeleportPos([...JUNCTION_POSITION]);
  }, [playClick]);

  const handleRestartJourney = useCallback(() => {
    playClick?.();
    setTeleportPos([...START_POSITION]);
  }, [playClick]);

  const handleTeleportComplete = useCallback(() => {
    setTeleportPos(null);
  }, []);

  const handlePlayerMove = useCallback(
    (pos: THREE.Vector3) => {
      const dxMap = pos.x - lastHudPosRef.current.x;
      const dzMap = pos.z - lastHudPosRef.current.z;
      if (dxMap * dxMap + dzMap * dzMap > 0.49) {
        lastHudPosRef.current = { x: pos.x, z: pos.z };
        setPlayerPos({ x: pos.x, z: pos.z });
      }

      let closest: BuildingDef | null = null;
      let minDist = Infinity;
      for (const b of BUILDINGS) {
        const dx = pos.x - b.position[0];
        const dz = pos.z - b.position[2];
        const dist = Math.sqrt(dx * dx + dz * dz);
        const radius = Math.max(b.size[0], b.size[2]) / 2 + 5.6;
        if (dist < radius && dist < minDist) {
          minDist = dist;
          closest = b;
        }
      }

      const nextId = closest ? closest.id : null;
      if (nextId !== lastNearestIdRef.current) {
        lastNearestIdRef.current = nextId;
        setNearestBuilding(closest);
        if (closest) markVisited(closest.id);
      }
    },
    [markVisited]
  );

  const handleTouchMove = useCallback((dx: number, dy: number) => {
    touchKeysRef.current['KeyW'] = dy < -14;
    touchKeysRef.current['KeyS'] = dy > 14;
    touchKeysRef.current['KeyA'] = dx < -14;
    touchKeysRef.current['KeyD'] = dx > 14;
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

  const anyModalOpen = activeSection !== null || worldMapOpen;

  return (
    <div className="relative w-screen h-[100dvh] overflow-hidden bg-[#f2a882] select-none">
      {!sceneReady && <LoadingScreen onSkipTo2D={onSwitchTo2D} />}

      <Suspense fallback={<LoadingScreen onSkipTo2D={onSwitchTo2D} />}>
        <CyberCityScene
          onInteract={handleOpenSection}
          interactKeyRef={interactKeyRef}
          touchKeysRef={touchKeysRef}
          brakeRef={brakeRef}
          teleportPos={teleportPos}
          onTeleportComplete={handleTeleportComplete}
          onPlayerMove={handlePlayerMove}
          started={started}
          modalOpen={anyModalOpen}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
          onReady={() => setSceneReady(true)}
        />
      </Suspense>

      {/* Cinematic Entry Introduction */}
      <AnimatePresence>
        {sceneReady && !started && (
          <IntroScreen
            isMobile={isMobile}
            onStart={() => {
              playClick?.();
              setStarted(true);
            }}
            onSwitchTo2D={onSwitchTo2D}
          />
        )}
      </AnimatePresence>

      {/* Minimal Exploration HUD + Minimap */}
      {started && (
        <HudOverlay
          nearestBuilding={nearestBuilding}
          playerPos={playerPos}
          onNavigateBuilding={handleNavigateBuilding}
          onOpenWorldMap={() => setWorldMapOpen(true)}
          onReturnToJunction={handleReturnToJunction}
          onOpenResumeModal={onOpenResumeModal}
          onSwitchTo2D={onSwitchTo2D}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
          reducedMotion={reducedMotion}
          onToggleReducedMotion={() => setReducedMotion((prev) => !prev)}
        />
      )}

      {/* Mobile Touch Bicycle Controls */}
      <MobileControls
        onMove={handleTouchMove}
        onStop={handleTouchStop}
        onBrakeStart={() => {
          brakeRef.current = true;
        }}
        onBrakeEnd={() => {
          brakeRef.current = false;
        }}
        onInteract={handleTouchInteract}
        visible={started && isMobile && !anyModalOpen}
        nearBuilding={nearestBuilding !== null}
      />

      {/* Interactive World Map & Pause Navigation Modal (ESC / M) */}
      <WorldMapModal
        isOpen={worldMapOpen}
        onClose={() => setWorldMapOpen(false)}
        playerPos={playerPos}
        visitedIds={visitedIds}
        onFastTravel={handleNavigateBuilding}
        onReturnToJunction={handleReturnToJunction}
        onRestartJourney={handleRestartJourney}
        onOpenResumeModal={onOpenResumeModal}
        onSwitchTo2D={onSwitchTo2D}
      />

      {/* Interactive Location Information Panel Modal */}
      <SectionModal
        sectionId={activeSection}
        onClose={() => setActiveSection(null)}
        onOpenResumeModal={onOpenResumeModal}
        onRestartJourney={handleRestartJourney}
      />
    </div>
  );
};
