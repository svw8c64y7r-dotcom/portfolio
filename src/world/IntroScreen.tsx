import React from 'react';
import { motion } from 'framer-motion';
import { Bike, LayoutGrid, Compass, ShieldCheck } from 'lucide-react';

interface IntroScreenProps {
  onStart: () => void;
  onSwitchTo2D: () => void;
  isMobile: boolean;
}

export const IntroScreen: React.FC<IntroScreenProps> = ({
  onStart,
  onSwitchTo2D,
  isMobile,
}) => {
  return (
    <motion.div
      className="fixed inset-0 z-[500] flex flex-col items-center justify-center p-6 text-center select-none"
      style={{
        background:
          'linear-gradient(180deg, rgba(20, 16, 32, 0.58) 0%, rgba(28, 20, 38, 0.72) 100%)',
        backdropFilter: 'blur(6px)',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6 } }}
    >
      <motion.div
        className="max-w-2xl w-full rounded-3xl p-7 sm:p-10 shadow-2xl"
        style={{
          background: 'rgba(18, 17, 22, 0.84)',
          border: '1px solid rgba(244, 196, 48, 0.35)',
          backdropFilter: 'blur(16px)',
        }}
        initial={{ y: 24, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-widest mb-5"
          style={{
            background: 'rgba(244, 196, 48, 0.14)',
            border: '1px solid rgba(244, 196, 48, 0.35)',
            color: '#ffd166',
          }}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Interactive 3D Cybersecurity Journey</span>
        </div>

        <h1 className="font-editorial text-4xl sm:text-6xl font-bold tracking-tight text-[#FFF8EE] mb-3">
          Sri Ragav Surya A.
        </h1>

        <p className="text-base sm:text-xl font-semibold text-[#ffd166] mb-2">
          Cybersecurity Engineer
        </p>

        <p className="text-xs sm:text-sm font-mono text-[#E6E2D8] mb-7 max-w-lg mx-auto leading-relaxed">
          M.Sc. Information Security & Digital Forensics · Ride through my career, split between
          Red Team & Blue Team districts, and inspect verified labs & projects.
        </p>

        {/* Controls Quick Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-7 text-[11px] font-mono">
          {isMobile ? (
            <>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#E6E2D8]">
                <div className="text-[#ffd166] font-bold mb-0.5">Joystick</div>
                <div>Ride & Steer</div>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#E6E2D8]">
                <div className="text-[#ffd166] font-bold mb-0.5">Swipe</div>
                <div>Rotate Camera</div>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#E6E2D8]">
                <div className="text-[#ffd166] font-bold mb-0.5">Brake / Enter</div>
                <div>Stop & Inspect</div>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#E6E2D8]">
                <div className="text-[#ffd166] font-bold mb-0.5">World Map</div>
                <div>Fast Travel</div>
              </div>
            </>
          ) : (
            <>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#E6E2D8]">
                <div className="text-[#ffd166] font-bold mb-0.5">W A S D / Arrows</div>
                <div>Ride & Steer</div>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#E6E2D8]">
                <div className="text-[#ffd166] font-bold mb-0.5">Space</div>
                <div>Brake / Stop</div>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#E6E2D8]">
                <div className="text-[#ffd166] font-bold mb-0.5">Press E / Click</div>
                <div>Explore Building</div>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#E6E2D8]">
                <div className="text-[#ffd166] font-bold mb-0.5">ESC / M</div>
                <div>World Map & Menu</div>
              </div>
            </>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={onStart}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-sm font-mono font-extrabold tracking-wider transition-transform hover:scale-105 shadow-xl cursor-pointer"
            style={{
              background: '#f4c430',
              color: '#1b1424',
              boxShadow: '0 10px 30px rgba(244, 196, 48, 0.35)',
            }}
          >
            <Bike className="w-4 h-4" />
            <span>START EXPLORING</span>
          </button>

          <button
            type="button"
            onClick={onSwitchTo2D}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs font-mono font-semibold transition-colors hover:bg-white/15 cursor-pointer"
            style={{
              background: 'rgba(255, 248, 238, 0.08)',
              border: '1px solid rgba(255, 248, 238, 0.25)',
              color: '#FFF8EE',
            }}
          >
            <LayoutGrid className="w-4 h-4 text-[#ffd166]" />
            <span>Classic 2D Portfolio</span>
          </button>
        </div>

        <p className="mt-4 text-[11px] font-mono text-[#CFCBC2] flex items-center justify-center gap-1.5">
          <Compass className="w-3.5 h-3.5 text-[#ffd166]" />
          <span>Red Team (Right) & Blue Team (Left) routes await ahead</span>
        </p>
      </motion.div>
    </motion.div>
  );
};
