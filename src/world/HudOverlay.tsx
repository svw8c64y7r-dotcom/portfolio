import React, { useState } from 'react';
import {
  Compass,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  FileText,
  MapPin,
  LayoutGrid,
  Sparkles,
  ChevronDown,
} from 'lucide-react';
import { BUILDINGS, BuildingDef } from './WorldData';
import { Minimap } from './Minimap';

interface HudOverlayProps {
  nearestBuilding: BuildingDef | null;
  playerPos: { x: number; z: number };
  onNavigateBuilding: (b: BuildingDef) => void;
  onOpenSection: (sectionId: string) => void;
  onOpenResumeModal: () => void;
  onSwitchTo2D: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
}

export const HudOverlay: React.FC<HudOverlayProps> = ({
  nearestBuilding,
  playerPos,
  onNavigateBuilding,
  onOpenSection,
  onOpenResumeModal,
  onSwitchTo2D,
  soundEnabled,
  onToggleSound,
  reducedMotion,
  onToggleReducedMotion,
}) => {
  const [navOpen, setNavOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-30 flex flex-col justify-between p-4 sm:p-5">
      {/* Top Bar */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          {/* Compact Identity Badge */}
          <div
            className="pointer-events-auto px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-full flex items-center gap-2 shadow-xl shrink-0"
            style={{
              background: 'rgba(16, 17, 15, 0.88)',
              border: '1px solid rgba(185, 161, 106, 0.28)',
              backdropFilter: 'blur(12px)',
            }}
          >
            <div
              className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center font-editorial font-bold text-xs shrink-0"
              style={{ background: '#B9A16A', color: '#10110F' }}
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
              <span className="hidden md:block text-[10px] font-mono text-[#B9A16A]">
                Cybersecurity Engineer
              </span>
            </div>
          </div>

          {/* Right Controls — single clean row on mobile, full controls on desktop */}
          <div className="pointer-events-auto flex items-center justify-end gap-1.5 sm:gap-2 relative shrink-0">
            {/* Quick Navigation Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNavOpen((prev) => !prev)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-mono font-semibold transition-colors shadow-lg whitespace-nowrap"
                style={{
                  background: 'rgba(16, 17, 15, 0.9)',
                  border: '1px solid rgba(185, 161, 106, 0.35)',
                  color: '#F5F3ED',
                  backdropFilter: 'blur(12px)',
                }}
              >
                <Compass className="w-3.5 h-3.5 text-[#B9A16A] shrink-0" />
                <span>Locations</span>
                <ChevronDown className={`w-3 h-3 transition-transform ${navOpen ? 'rotate-180' : ''}`} />
              </button>

              {navOpen && (
                <div
                  className="absolute right-0 mt-2 w-64 rounded-2xl p-2 shadow-2xl z-50 space-y-1 max-h-[70vh] overflow-y-auto"
                  style={{
                    background: 'rgba(20, 21, 18, 0.97)',
                    border: '1px solid rgba(185, 161, 106, 0.28)',
                    backdropFilter: 'blur(16px)',
                  }}
                >
                  <div className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest text-[#DDD9D0]">
                    Fast Travel & Explore
                  </div>
                  {BUILDINGS.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => {
                        setNavOpen(false);
                        onNavigateBuilding(b);
                        onOpenSection(b.section);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between gap-2 transition-colors hover:bg-[rgba(185,161,106,0.14)]"
                      style={{ color: '#F5F3ED' }}
                    >
                      <span className="flex items-center gap-2 font-medium">
                        <span>{b.icon}</span>
                        <span>{b.label}</span>
                      </span>
                      <span className="text-[10px] font-mono text-[#DDD9D0]">{b.sublabel}</span>
                    </button>
                  ))}

                  {/* Mobile-accessible Sound & Reduced Motion toggles inside menu */}
                  <div
                    className="flex lg:hidden items-center justify-between gap-2 pt-2 mt-1 px-2"
                    style={{ borderTop: '1px solid rgba(245, 243, 237, 0.1)' }}
                  >
                    <button
                      type="button"
                      onClick={onToggleSound}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-[11px] font-mono"
                      style={{
                        background: 'rgba(245,243,237,0.06)',
                        color: soundEnabled ? '#B9A16A' : '#DDD9D0',
                      }}
                    >
                      {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                      <span>{soundEnabled ? 'Sound On' : 'Muted'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={onToggleReducedMotion}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-[11px] font-mono"
                      style={{
                        background: 'rgba(245,243,237,0.06)',
                        color: reducedMotion ? '#B9A16A' : '#DDD9D0',
                      }}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{reducedMotion ? 'Motion Off' : 'Motion On'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Direct Resume Button */}
            <button
              type="button"
              onClick={onOpenResumeModal}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-bold transition-transform hover:scale-105 shadow-lg whitespace-nowrap"
              style={{ background: '#B9A16A', color: '#10110F' }}
              title="View & Download Resume"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span>Resume</span>
            </button>

            {/* 2D Classic View Switch */}
            <button
              type="button"
              onClick={onSwitchTo2D}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-mono font-bold transition-transform hover:scale-105 shadow-lg whitespace-nowrap"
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

            {/* Desktop-only utility icons (kept in Locations menu on mobile/tablet) */}
            <button
              type="button"
              onClick={onToggleReducedMotion}
              className="hidden lg:inline-flex p-2 rounded-full transition-colors shadow-lg"
              style={{
                background: 'rgba(16, 17, 15, 0.88)',
                border: `1px solid ${reducedMotion ? '#B9A16A' : 'rgba(245, 243, 237, 0.14)'}`,
                color: reducedMotion ? '#B9A16A' : '#DDD9D0',
                backdropFilter: 'blur(12px)',
              }}
              title={reducedMotion ? 'Reduced Motion: ON' : 'Reduced Motion: OFF'}
              aria-label="Toggle reduced motion"
            >
              <Sparkles className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              className="hidden lg:inline-flex p-2 rounded-full transition-colors shadow-lg"
              style={{
                background: 'rgba(16, 17, 15, 0.88)',
                border: '1px solid rgba(245, 243, 237, 0.14)',
                color: soundEnabled ? '#B9A16A' : '#DDD9D0',
                backdropFilter: 'blur(12px)',
              }}
              title={soundEnabled ? 'Mute Audio' : 'Enable Audio'}
              aria-label="Toggle sound"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              className="hidden lg:inline-flex p-2 rounded-full transition-colors shadow-lg"
              style={{
                background: 'rgba(16, 17, 15, 0.88)',
                border: '1px solid rgba(245, 243, 237, 0.14)',
                color: '#DDD9D0',
                backdropFilter: 'blur(12px)',
              }}
              title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
              aria-label="Toggle fullscreen"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Clean single-line Location Status Pill */}
        <div
          className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-full self-start text-[11px] font-mono max-w-[85vw] truncate"
          style={{
            background: 'rgba(16, 17, 15, 0.78)',
            border: '1px solid rgba(245, 243, 237, 0.12)',
            backdropFilter: 'blur(10px)',
            color: nearestBuilding ? '#B9A16A' : '#E2E8F0',
          }}
        >
          <MapPin className="w-3 h-3 shrink-0 text-[#B9A16A]" />
          <span className="truncate">
            {nearestBuilding
              ? `${nearestBuilding.icon} ${nearestBuilding.label} (${nearestBuilding.sublabel})`
              : 'Sunset Boulevard · Ride Forward'}
          </span>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex items-end justify-between gap-4">
        {/* Controls Hint (Desktop) */}
        <div
          className="hidden md:flex items-center gap-3 px-4 py-2.5 rounded-2xl text-[11px] font-mono pointer-events-auto shadow-xl"
          style={{
            background: 'rgba(16, 17, 15, 0.82)',
            border: '1px solid rgba(245, 243, 237, 0.1)',
            backdropFilter: 'blur(12px)',
            color: '#DDD9D0',
          }}
        >
          <span>
            <kbd className="px-1.5 py-0.5 rounded bg-[#222420] text-[#F5F3ED] border border-[rgba(245,243,237,0.12)]">
              WASD
            </kbd>{' '}
            / Arrows Move
          </span>
          <span>·</span>
          <span>
            <kbd className="px-1.5 py-0.5 rounded bg-[#222420] text-[#F5F3ED] border border-[rgba(245,243,237,0.12)]">
              Shift
            </kbd>{' '}
            Run
          </span>
          <span>·</span>
          <span>
            <kbd className="px-1.5 py-0.5 rounded bg-[#222420] text-[#B9A16A] border border-[rgba(185,161,106,0.3)]">
              E
            </kbd>{' '}
            or Click Building
          </span>
          <span>·</span>
          <span>Drag to Orbit</span>
        </div>

        {/* Minimap (hidden on small mobile so it never overlaps touch controls; use Locations menu on mobile) */}
        <div className="hidden sm:block pointer-events-auto ml-auto">
          <Minimap
            playerPos={playerPos}
            onSelectBuilding={(b) => {
              onNavigateBuilding(b);
              onOpenSection(b.section);
            }}
          />
        </div>
      </div>
    </div>
  );
};
