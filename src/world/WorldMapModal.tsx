import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Compass,
  RotateCcw,
  GitFork,
  FileText,
  LayoutGrid,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { BUILDINGS, BuildingDef } from './WorldData';

interface WorldMapModalProps {
  isOpen: boolean;
  onClose: () => void;
  playerPos: { x: number; z: number };
  visitedIds: string[];
  onFastTravel: (b: BuildingDef, openModal?: boolean) => void;
  onReturnToJunction: () => void;
  onRestartJourney: () => void;
  onOpenResumeModal: () => void;
  onSwitchTo2D: () => void;
}

const MAP_W = 240;
const MAP_H = 340;
const MIN_X = -56;
const MAX_X = 56;
const MIN_Z = -142;
const MAX_Z = 98;

export const WorldMapModal: React.FC<WorldMapModalProps> = ({
  isOpen,
  onClose,
  playerPos,
  visitedIds,
  onFastTravel,
  onReturnToJunction,
  onRestartJourney,
  onOpenResumeModal,
  onSwitchTo2D,
}) => {
  const toX = (x: number) => ((x - MIN_X) / (MAX_X - MIN_X)) * MAP_W;
  const toY = (z: number) => ((z - MIN_Z) / (MAX_Z - MIN_Z)) * MAP_H;

  const grouped: Array<{ title: string; badgeClass: string; items: BuildingDef[] }> = [
    {
      title: 'Intro & Experience Roads',
      badgeClass: 'text-[#ffd166]',
      items: BUILDINGS.filter((b) => b.district === 'intro' || b.district === 'experience'),
    },
    {
      title: 'Right Path — Red Team World',
      badgeClass: 'text-[#fb7185]',
      items: BUILDINGS.filter((b) => b.district === 'redteam'),
    },
    {
      title: 'Left Path — Blue Team World',
      badgeClass: 'text-[#38bdf8]',
      items: BUILDINGS.filter((b) => b.district === 'blueteam'),
    },
    {
      title: 'Projects, AI, CTF, Campus & Contact',
      badgeClass: 'text-[#c4b5fd]',
      items: BUILDINGS.filter(
        (b) =>
          b.district !== 'intro' &&
          b.district !== 'experience' &&
          b.district !== 'redteam' &&
          b.district !== 'blueteam'
      ),
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[1100] flex items-center justify-center p-4 sm:p-6"
          style={{ background: 'rgba(12, 10, 18, 0.72)', backdropFilter: 'blur(10px)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl p-5 sm:p-7 shadow-2xl"
            style={{
              background: '#141512',
              border: '1px solid rgba(185, 161, 106, 0.35)',
              color: '#F5F3ED',
            }}
            initial={{ scale: 0.95, y: 16, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 16, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5"
              style={{ borderBottom: '1px solid rgba(245, 243, 237, 0.1)' }}
            >
              <div>
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#B9A16A]">
                  <Compass className="w-3.5 h-3.5" />
                  <span>Interactive Career World Map · Navigation (ESC)</span>
                </div>
                <h2 className="font-editorial text-2xl font-bold text-[#F5F3ED] mt-1">
                  Cybersecurity Journey Map ({visitedIds.length}/{BUILDINGS.length} Explored)
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono font-semibold cursor-pointer"
                style={{
                  background: '#191B18',
                  border: '1px solid rgba(245,243,237,0.15)',
                  color: '#F5F3ED',
                }}
              >
                <X className="w-4 h-4 text-[#B9A16A]" />
                <span>Resume Ride</span>
              </button>
            </div>

            {/* Quick Action Bar */}
            <div className="flex flex-wrap gap-2 mb-6">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onReturnToJunction();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono font-semibold cursor-pointer"
                style={{ background: 'rgba(244,196,48,0.14)', border: '1px solid rgba(244,196,48,0.4)', color: '#ffd166' }}
              >
                <GitFork className="w-3.5 h-3.5" />
                <span>Return to Red/Blue Junction</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRestartJourney();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono font-semibold cursor-pointer"
                style={{ background: '#191B18', border: '1px solid rgba(245,243,237,0.15)', color: '#E6E2D8' }}
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#B9A16A]" />
                <span>Restart Journey</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenResumeModal();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono font-bold cursor-pointer"
                style={{ background: '#B9A16A', color: '#10110F' }}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Official Resume</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSwitchTo2D();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono font-semibold cursor-pointer"
                style={{ background: '#F5F3ED', color: '#10110F' }}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Classic 2D Portfolio</span>
              </button>
            </div>

            {/* Interactive SVG Map + Fast-Travel Directory */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Visual Route Map */}
              <div
                className="lg:col-span-4 rounded-2xl p-4 flex flex-col items-center"
                style={{ background: '#191B18', border: '1px solid rgba(245,243,237,0.08)' }}
              >
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#DDD9D0] mb-2">
                  Tap Any Location Node to Ride There
                </span>
                <svg
                  width={MAP_W}
                  height={MAP_H}
                  viewBox={`0 0 ${MAP_W} ${MAP_H}`}
                  className="rounded-xl bg-[#10110F] border border-white/10"
                >
                  {/* Roads */}
                  <line x1={toX(0)} y1={toY(92)} x2={toX(0)} y2={toY(8)} stroke="#6d6278" strokeWidth="6" />
                  {/* Fork Right (Red Team) */}
                  <polyline
                    points={`${toX(0)},${toY(8)} ${toX(33)},${toY(8)} ${toX(33)},${toY(-52)} ${toX(0)},${toY(-52)}`}
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="4"
                    strokeOpacity="0.65"
                  />
                  {/* Fork Left (Blue Team) */}
                  <polyline
                    points={`${toX(0)},${toY(8)} ${toX(-33)},${toY(8)} ${toX(-33)},${toY(-52)} ${toX(0)},${toY(-52)}`}
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="4"
                    strokeOpacity="0.65"
                  />
                  {/* Central Continuation */}
                  <line x1={toX(0)} y1={toY(-52)} x2={toX(0)} y2={toY(-136)} stroke="#6d6278" strokeWidth="6" />

                  {/* Building Nodes */}
                  {BUILDINGS.map((b) => {
                    const bx = toX(b.position[0]);
                    const by = toY(b.position[2]);
                    const visited = visitedIds.includes(b.id);
                    return (
                      <g
                        key={b.id}
                        className="cursor-pointer"
                        onClick={() => {
                          onClose();
                          onFastTravel(b, false);
                        }}
                      >
                        <circle
                          cx={bx}
                          cy={by}
                          r={visited ? 6.5 : 5.5}
                          fill={b.roofColor}
                          stroke={visited ? '#ffffff' : '#10110F'}
                          strokeWidth="1.5"
                        />
                        <title>{`${b.label} — Click to fast-travel`}</title>
                      </g>
                    );
                  })}

                  {/* Player Bicycle Position */}
                  <circle
                    cx={Math.min(MAP_W - 8, Math.max(8, toX(playerPos.x)))}
                    cy={Math.min(MAP_H - 8, Math.max(8, toY(playerPos.z)))}
                    r={6}
                    fill="#f4c430"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                </svg>
                <div className="flex items-center gap-4 text-[10px] font-mono text-[#DDD9D0] mt-2">
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#f4c430] inline-block" /> Bicycle
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444] inline-block" /> Red Team
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#38bdf8] inline-block" /> Blue Team
                  </span>
                </div>
              </div>

              {/* Directory Lists */}
              <div className="lg:col-span-8 space-y-4">
                {grouped.map((group) => (
                  <div key={group.title}>
                    <h3 className={`text-xs font-mono font-bold uppercase tracking-wider mb-2 ${group.badgeClass}`}>
                      {group.title}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {group.items.map((b) => {
                        const visited = visitedIds.includes(b.id);
                        return (
                          <div
                            key={b.id}
                            className="p-3 rounded-xl bg-[#191B18] border border-white/10 flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 text-xs font-bold text-[#F5F3ED] truncate">
                                <span>{b.icon}</span>
                                <span className="truncate">{b.label}</span>
                                {visited && <CheckCircle2 className="w-3.5 h-3.5 text-[#A3B18A] shrink-0" />}
                              </div>
                              <div className="text-[11px] text-[#DDD9D0] truncate">{b.sublabel}</div>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => {
                                  onClose();
                                  onFastTravel(b, false);
                                }}
                                title="Teleport bicycle outside building"
                                className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-semibold bg-white/10 hover:bg-white/20 text-[#F5F3ED] cursor-pointer"
                              >
                                <MapPin className="w-3 h-3 inline mr-0.5" />
                                Go
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  onClose();
                                  onFastTravel(b, true);
                                }}
                                className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold bg-[#B9A16A] text-[#10110F] cursor-pointer"
                              >
                                Open
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
