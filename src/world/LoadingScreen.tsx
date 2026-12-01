import React from 'react';
import { Shield } from 'lucide-react';

interface LoadingScreenProps {
  onSkipTo2D?: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onSkipTo2D }) => {
  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center p-6 text-center"
      style={{ background: '#10110F', color: '#F5F3ED' }}
    >
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 animate-pulse"
        style={{
          background: 'rgba(185, 161, 106, 0.12)',
          border: '1px solid rgba(185, 161, 106, 0.35)',
        }}
      >
        <Shield className="w-8 h-8 text-[#B9A16A]" />
      </div>

      <h2 className="font-editorial text-2xl sm:text-3xl font-bold tracking-tight mb-2">
        Initializing Cyber City
      </h2>
      <p className="text-xs sm:text-sm font-mono text-[#DDD9D0] max-w-md mb-6">
        Loading interactive 3D cybersecurity portfolio for Sri Ragav Surya A.
      </p>

      <div className="w-56 h-1.5 rounded-full overflow-hidden bg-[#191B18] border border-[rgba(245,243,237,0.08)]">
        <div
          className="h-full bg-[#B9A16A] rounded-full animate-[loading-bar_1.4s_ease-in-out_infinite]"
          style={{ width: '55%' }}
        />
      </div>

      {onSkipTo2D && (
        <button
          type="button"
          onClick={onSkipTo2D}
          className="mt-8 text-xs font-mono text-[#DDD9D0] hover:text-[#B9A16A] underline transition-colors"
        >
          Switch to Classic 2D View
        </button>
      )}
    </div>
  );
};
