import React, { useState, useEffect } from 'react';
import { ShieldCheck, X, Settings2, Check } from 'lucide-react';

export const CookieBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [analyticsConsent, setAnalyticsConsent] = useState(true);

  useEffect(() => {
    const consent = localStorage.getItem('srs_cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem(
      'srs_cookie_consent',
      JSON.stringify({ essential: true, analytics: true, timestamp: new Date().toISOString() })
    );
    setIsVisible(false);
  };

  const handleRejectNonEssential = () => {
    localStorage.setItem(
      'srs_cookie_consent',
      JSON.stringify({ essential: true, analytics: false, timestamp: new Date().toISOString() })
    );
    setIsVisible(false);
  };

  const handleSavePreferences = () => {
    localStorage.setItem(
      'srs_cookie_consent',
      JSON.stringify({ essential: true, analytics: analyticsConsent, timestamp: new Date().toISOString() })
    );
    setIsVisible(false);
    setShowPreferences(false);
  };

  if (!isVisible) return null;

  return (
    <aside
      aria-label="Cookie and Privacy Consent"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 animate-in fade-in slide-in-from-bottom-5 duration-300"
    >
      <div
        className="rounded-2xl p-5 shadow-2xl"
        style={{ background: '#191B18', border: '1px solid rgba(245,243,237,0.1)', color: '#F5F3ED' }}
      >
        <div className="flex items-start gap-3">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5"
            style={{ background: 'rgba(185,161,106,0.1)', color: '#B9A16A' }}
          >
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div className="flex-1">
            <h4 className="font-editorial text-base font-bold" style={{ color: '#F5F3ED' }}>
              Privacy & Cookie Preferences
            </h4>
            <p className="font-sans text-xs mt-1 leading-relaxed" style={{ color: '#DDD9D0' }}>
              This portfolio uses strictly necessary session storage for UI preferences and anonymous performance telemetry to enhance security. No commercial advertising trackers are deployed.
            </p>

            {showPreferences && (
              <div className="my-3 pt-3 space-y-2 text-xs" style={{ borderTop: '1px solid rgba(245,243,237,0.08)' }}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold" style={{ color: '#F5F3ED' }}>Strictly Necessary</div>
                    <div className="text-[11px]" style={{ color: '#B8B4AA' }}>Theme, audio state, security.txt</div>
                  </div>
                  <span
                    className="text-[10px] uppercase font-bold px-2 py-0.5 rounded"
                    style={{ background: 'rgba(185,161,106,0.1)', color: '#B9A16A' }}
                  >
                    Always On
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold" style={{ color: '#F5F3ED' }}>Performance Telemetry</div>
                    <div className="text-[11px]" style={{ color: '#B8B4AA' }}>Anonymous load latency & error reports</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={analyticsConsent}
                    onChange={(e) => setAnalyticsConsent(e.target.checked)}
                    className="w-4 h-4 rounded cursor-pointer"
                    style={{ accentColor: '#B9A16A' }}
                  />
                </div>
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {!showPreferences ? (
                <>
                  <button
                    type="button"
                    onClick={handleAcceptAll}
                    className="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors shadow-sm"
                    style={{ background: '#B9A16A', color: '#10110F' }}
                  >
                    Accept All
                  </button>
                  <button
                    type="button"
                    onClick={handleRejectNonEssential}
                    className="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors"
                    style={{ background: 'rgba(245,243,237,0.06)', border: '1px solid rgba(245,243,237,0.1)', color: '#DDD9D0' }}
                  >
                    Reject Non-Essential
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPreferences(true)}
                    className="text-xs transition-colors underline ml-auto flex items-center gap-1"
                    style={{ color: '#B8B4AA' }}
                  >
                    <Settings2 className="w-3 h-3" />
                    Customize
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleSavePreferences}
                    className="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors"
                    style={{ background: '#B9A16A', color: '#10110F' }}
                  >
                    Save Preferences
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPreferences(false)}
                    className="px-3.5 py-1.5 rounded-full text-xs"
                    style={{ background: 'rgba(245,243,237,0.06)', color: '#DDD9D0' }}
                  >
                    Cancel
                  </button>
                </>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={handleRejectNonEssential}
            aria-label="Close cookie consent banner"
            className="transition-colors"
            style={{ color: '#B8B4AA' }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
