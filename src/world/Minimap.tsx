import React from 'react';
import { BUILDINGS, BuildingDef } from './WorldData';

interface MinimapProps {
  playerPos: { x: number; z: number };
  onSelectBuilding: (b: BuildingDef) => void;
  onOpenWorldMap?: () => void;
}

const MAP_W = 132;
const MAP_H = 186;
const MIN_X = -56;
const MAX_X = 56;
const MIN_Z = -142;
const MAX_Z = 98;

export const Minimap: React.FC<MinimapProps> = ({
  playerPos,
  onSelectBuilding,
  onOpenWorldMap,
}) => {
  const toMapX = (x: number) => ((x - MIN_X) / (MAX_X - MIN_X)) * MAP_W;
  const toMapZ = (z: number) => ((z - MIN_Z) / (MAX_Z - MIN_Z)) * MAP_H;

  const px = Math.min(MAP_W - 6, Math.max(6, toMapX(playerPos.x)));
  const pz = Math.min(MAP_H - 6, Math.max(6, toMapZ(playerPos.z)));

  return (
    <div
      className="hidden md:flex flex-col gap-1.5 p-2.5 rounded-2xl select-none shadow-2xl"
      style={{
        background: 'rgba(16, 17, 15, 0.88)',
        border: '1px solid rgba(185, 161, 106, 0.28)',
        backdropFilter: 'blur(12px)',
      }}
    >
      <div className="flex items-center justify-between px-1 gap-2">
        <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#B9A16A]">
          ROUTE RADAR
        </span>
        {onOpenWorldMap && (
          <button
            type="button"
            onClick={onOpenWorldMap}
            className="text-[9px] font-mono underline text-[#DDD9D0] hover:text-[#ffd166] cursor-pointer"
          >
            Full Map
          </button>
        )}
      </div>

      <div
        className="relative rounded-xl overflow-hidden"
        style={{
          width: MAP_W,
          height: MAP_H,
          background: '#10110F',
          border: '1px solid rgba(245, 243, 237, 0.1)',
        }}
      >
        <svg width={MAP_W} height={MAP_H} className="absolute inset-0 pointer-events-none">
          <line x1={toMapX(0)} y1={toMapZ(92)} x2={toMapX(0)} y2={toMapZ(8)} stroke="rgba(255,255,255,0.16)" strokeWidth="4" />
          <polyline
            points={`${toMapX(0)},${toMapZ(8)} ${toMapX(33)},${toMapZ(8)} ${toMapX(33)},${toMapZ(-52)} ${toMapX(0)},${toMapZ(-52)}`}
            fill="none"
            stroke="rgba(239,68,68,0.45)"
            strokeWidth="2.5"
          />
          <polyline
            points={`${toMapX(0)},${toMapZ(8)} ${toMapX(-33)},${toMapZ(8)} ${toMapX(-33)},${toMapZ(-52)} ${toMapX(0)},${toMapZ(-52)}`}
            fill="none"
            stroke="rgba(56,189,248,0.45)"
            strokeWidth="2.5"
          />
          <line x1={toMapX(0)} y1={toMapZ(-52)} x2={toMapX(0)} y2={toMapZ(-136)} stroke="rgba(255,255,255,0.16)" strokeWidth="4" />
        </svg>

        {BUILDINGS.map((b) => {
          const bx = toMapX(b.position[0]);
          const bz = toMapZ(b.position[2]);
          return (
            <button
              key={b.id}
              type="button"
              onClick={() => onSelectBuilding(b)}
              title={`Fast-travel to ${b.label}`}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full transition-transform hover:scale-150 focus:outline-none cursor-pointer"
              style={{
                left: bx,
                top: bz,
                background: b.roofColor,
                boxShadow: `0 0 6px ${b.roofColor}`,
              }}
            />
          );
        })}

        {/* Bicycle Dot */}
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full pointer-events-none"
          style={{
            left: px,
            top: pz,
            background: '#F5F3ED',
            border: '2px solid #f4c430',
            boxShadow: '0 0 10px #f4c430',
          }}
        />
      </div>
    </div>
  );
};
