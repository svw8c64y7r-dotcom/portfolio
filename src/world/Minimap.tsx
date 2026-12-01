import React from 'react';
import { BUILDINGS, BuildingDef } from './WorldData';

interface MinimapProps {
  playerPos: { x: number; z: number };
  onSelectBuilding: (b: BuildingDef) => void;
}

const MAP_SIZE = 136;
const MIN_X = -40;
const MAX_X = 40;
const MIN_Z = -68;
const MAX_Z = 34;

export const Minimap: React.FC<MinimapProps> = ({ playerPos, onSelectBuilding }) => {
  const toMapX = (x: number) => ((x - MIN_X) / (MAX_X - MIN_X)) * MAP_SIZE;
  const toMapZ = (z: number) => ((z - MIN_Z) / (MAX_Z - MIN_Z)) * MAP_SIZE;

  const px = Math.min(MAP_SIZE - 6, Math.max(6, toMapX(playerPos.x)));
  const pz = Math.min(MAP_SIZE - 6, Math.max(6, toMapZ(playerPos.z)));

  return (
    <div
      className="hidden md:flex flex-col gap-1.5 p-2.5 rounded-2xl select-none shadow-2xl"
      style={{
        background: 'rgba(16, 17, 15, 0.85)',
        border: '1px solid rgba(185, 161, 106, 0.25)',
        backdropFilter: 'blur(12px)',
      }}
    >
      <div className="flex items-center justify-between px-1">
        <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#B9A16A]">
          CITY RADAR
        </span>
        <span className="text-[9px] font-mono text-[#DDD9D0]">
          {Math.round(playerPos.x)}, {Math.round(playerPos.z)}
        </span>
      </div>

      <div
        className="relative rounded-xl overflow-hidden"
        style={{
          width: MAP_SIZE,
          height: MAP_SIZE,
          background: '#10110F',
          border: '1px solid rgba(245, 243, 237, 0.08)',
        }}
      >
        {/* Grand Boulevard + Cross Avenues */}
        <div
          className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-2.5"
          style={{ background: 'rgba(245, 243, 237, 0.1)' }}
        />

        {/* Building Markers */}
        {BUILDINGS.map((b) => {
          const bx = toMapX(b.position[0]);
          const bz = toMapZ(b.position[2]);
          return (
            <button
              key={b.id}
              type="button"
              onClick={() => onSelectBuilding(b)}
              title={`Teleport to ${b.label}`}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-sm transition-transform hover:scale-150 focus:outline-none"
              style={{
                left: bx,
                top: bz,
                background: b.roofColor,
                boxShadow: `0 0 6px ${b.roofColor}`,
              }}
            />
          );
        })}

        {/* Player Dot */}
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full pointer-events-none"
          style={{
            left: px,
            top: pz,
            background: '#F5F3ED',
            border: '2px solid #B9A16A',
            boxShadow: '0 0 10px #B9A16A',
          }}
        />
      </div>
    </div>
  );
};
