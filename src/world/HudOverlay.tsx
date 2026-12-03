import React from 'react';
import {
  Map as MapIcon,
  Volume2,
  VolumeX,
  FileText,
  MapPin,
  LayoutGrid,
  Sparkles,
  GitFork,
} from 'lucide-react';
import { BuildingDef } from './WorldData';
import { Minimap } from './Minimap';

interface HudOverlayProps {
  nearestBuilding: BuildingDef | null;
  playerPos: { x: number; z: number };
  onNavigateBuilding: (b: BuildingDef, openModal?: boolean) => void;
  onOpenWorldMap: () => void;
  onReturnToJunction: () => void;
  onOpenResumeModal: () => void;
  onSwitchTo2D: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
}

function getRouteDistrictLabel(pos: { x: number; z: number }): string {
  if (pos.x > 12 && pos.z <= 12 && pos.z >= -56) return 'Right Path · Red Team District';
  if (pos.x < -12 && pos.z <= 12 && pos.z >= -56) return 'Left Path · Blue Team District';
  if (pos.z > 68) return 'Entry Road · Welcome Gate Ahead';
  if (pos.z > 42) return '1 · Intro & About Me Road';
  if (pos.z > 14) return '2 · Experience District';
  if (pos.z > -4) return 'Junction · Right Red Team / Left Blue Team';
  if (pos.z > -54) return 'Bypass Avenue · Districts';
  if (pos.z > -80) return '3 · Central Projects & AI District';
  if (pos.z > -120) return '4 · CTF Arena, Campus & Research';
  return '5 · Final Contact & Resume Station';
}

export const HudOverlay: React.FC<HudOverlayProps> = ({
  nearestBuilding,
  playerPos,
  onNavigateBuilding,
  onOpenWorldMap,
  onReturnToJunction,
  onOpenResumeModal,
  onSwitchTo2D,
  soundEnabled,
  onToggleSound,
  reducedMotion,
  onToggleReducedMotion,
}) => {
  const routeLabel = getRouteDistrictLabel(playerPos);

  return (
    <div className="pointer-events-none fixed inset-0 z-30 flex flex-col justify-between p-3.5 sm:p-5">
      {/* Top Bar */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          {/* Identity Badge */}
          <div
            className="pointer-events-auto px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-full flex items-center gap-2 shadow-xl shrink-0"
            style={{
              background: 'rgba(16, 17, 15, 0.88)',
              border: '1px solid rgba(185, 161, 106, 0.3)',
              backdropFilter: 'blur(12px)',
            }}
          >
            <div
              className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center font-editorial font-bold text-xs shrink-0"
              style={{ background: '#f4c430', color: '#10110F' }}
            >
              R
            </div>
            <div className="leading-tight">
              <span className="text-xs font-bold tracking-wide text-[#F5F3ED] block sm:hidden">
                Ragav
              </span>
              <span className="hidden sm:block text-xs sm:text-sm font-bold tracking-wide text-[#F5F3ED]">
                Sri Ragav Surya A.
              </span>
              <span className="hidden md:block text-[10px] font-mono text-[#ffd166]">
                Cybersecurity Engineer
              </span>
            </div>
          </div>

          {/* Right Controls — clean single row on mobile */}
          <div className="pointer-events-auto flex items-center justify-end gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenWorldMap}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-mono font-semibold shadow-lg whitespace-nowrap cursor-pointer"
              style={{
                background: 'rgba(16, 17, 15, 0.9)',
                border: '1px solid rgba(244, 196, 48, 0.45)',
                color: '#F5F3ED',
                backdropFilter: 'blur(12px)',
              }}
              title="Open World Map & Navigation (ESC)"
            >
              <MapIcon className="w-3.5 h-3.5 text-[#ffd166] shrink-0" />
              <span>Map</span>
              <span className="hidden md:inline text-[10px] text-[#DDD9D0]">(ESC)</span>
            </button>

            <button
              type="button"
              onClick={onReturnToJunction}
              className="hidden sm:inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs font-mono font-semibold shadow-lg whitespace-nowrap cursor-pointer"
              style={{
                background: 'rgba(16, 17, 15, 0.9)',
                border: '1px solid rgba(245, 243, 237, 0.16)',
                color: '#EAE7E0',
                backdropFilter: 'blur(12px)',
              }}
              title="Return to Red Team / Blue Team Junction"
            >
              <GitFork className="w-3.5 h-3.5 text-[#ffd166] shrink-0" />
              <span>Junction</span>
            </button>

            <button
              type="button"
              onClick={onOpenResumeModal}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-bold transition-transform hover:scale-105 shadow-lg whitespace-nowrap cursor-pointer"
              style={{ background: '#f4c430', color: '#10110F' }}
              title="View & Download Resume"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={onSwitchTo2D}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-mono font-bold transition-transform hover:scale-105 shadow-lg whitespace-nowrap cursor-pointer"
              style={{
                background: '#F5F3ED',
                border: '1.5px solid #B9A16A',
                color: '#10110F',
              }}
              title="Switch to Classic 2D Portfolio"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-[#10110F] shrink-0" />
              <span>2D View</span>
            </button>

            <button
              type="button"
              onClick={onToggleReducedMotion}
              className="hidden lg:inline-flex p-2 rounded-full transition-colors shadow-lg cursor-pointer"
              style={{
                background: 'rgba(16, 17, 15, 0.88)',
                border: `1px solid ${reducedMotion ? '#B9A16A' : 'rgba(245, 243, 237, 0.14)'}`,
                color: reducedMotion ? '#ffd166' : '#DDD9D0',
              }}
              title={reducedMotion ? 'Reduced Motion: ON' : 'Reduced Motion: OFF'}
              aria-label="Toggle reduced motion"
            >
              <Sparkles className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              className="hidden lg:inline-flex p-2 rounded-full transition-colors shadow-lg cursor-pointer"
              style={{
                background: 'rgba(16, 17, 15, 0.88)',
                border: '1px solid rgba(245, 243, 237, 0.14)',
                color: soundEnabled ? '#ffd166' : '#DDD9D0',
              }}
              title={soundEnabled ? 'Mute Audio' : 'Enable Audio'}
              aria-label="Toggle sound"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Route / Proximity Indicator */}
        <div
          className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-full self-start text-[11px] font-mono max-w-[90vw] truncate"
          style={{
            background: 'rgba(16, 17, 15, 0.82)',
            border: `1px solid ${nearestBuilding ? 'rgba(244,196,48,0.55)' : 'rgba(245,243,237,0.14)'}`,
            backdropFilter: 'blur(10px)',
            color: nearestBuilding ? '#ffd166' : '#F5F3ED',
          }}
        >
          <MapPin className="w-3 h-3 shrink-0 text-[#ffd166]" />
          <span className="truncate">
            {nearestBuilding
              ? `${nearestBuilding.icon} ${nearestBuilding.label} — Press E / Tap Enter`
              : routeLabel}
          </span>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex items-end justify-between gap-4">
        <div
          className="hidden md:flex items-center gap-3 px-4 py-2.5 rounded-2xl text-[11px] font-mono pointer-events-auto shadow-xl"
          style={{
            background: 'rgba(16, 17, 15, 0.84)',
            border: '1px solid rgba(245, 243, 237, 0.12)',
            backdropFilter: 'blur(12px)',
            color: '#DDD9D0',
          }}
        >
          <span>
            <kbd className="px-1.5 py-0.5 rounded bg-[#222420] text-[#F5F3ED] border border-white/15">
              W A S D
            </kbd>{' '}
            / Arrows Ride
          </span>
          <span>·</span>
          <span>
            <kbd className="px-1.5 py-0.5 rounded bg-[#222420] text-[#F5F3ED] border border-white/15">
              Space
            </kbd>{' '}
            Brake
          </span>
          <span>·</span>
          <span>
            <kbd className="px-1.5 py-0.5 rounded bg-[#222420] text-[#ffd166] border border-[#B9A16A]/40">
              E
            </kbd>{' '}
            Explore Building
          </span>
          <span>·</span>
          <span>
            <kbd className="px-1.5 py-0.5 rounded bg-[#222420] text-[#F5F3ED] border border-white/15">
              ESC
            </kbd>{' '}
            World Map
          </span>
        </div>

        <div className="hidden sm:block pointer-events-auto ml-auto">
          <Minimap
            playerPos={playerPos}
            onSelectBuilding={(b) => onNavigateBuilding(b, false)}
            onOpenWorldMap={onOpenWorldMap}
          />
        </div>
      </div>
    </div>
  );
};
