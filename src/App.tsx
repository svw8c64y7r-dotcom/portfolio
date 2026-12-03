import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Experience } from './sections/Experience';
import { Projects } from './sections/Projects';
import { Labs } from './sections/Labs';
import { Achievements } from './sections/Achievements';
import { Research } from './sections/Research';
import { Faq } from './sections/Faq';
import { Contact } from './sections/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { CommandPalette } from './components/CommandPalette';
import { CookieBanner } from './components/CookieBanner';
import { BackToTop } from './components/BackToTop';
import { NotFound } from './components/NotFound';
import { OperatorModeProvider } from './context/OperatorModeContext';
import { SoundProvider } from './context/SoundContext';
import { ThemeProvider } from './context/ThemeContext';
import { initUtmTracking } from './utils/analytics';
import { CyberCityExperience } from './world/CyberCityExperience';

export const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('2d');
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isNotFound, setIsNotFound] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    // Initialize privacy-preserving campaign attribution
    initUtmTracking();

    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }

    if (window.location.pathname !== '/' && window.location.pathname !== '') {
      setIsNotFound(true);
    }

    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (windowHeight > 0) {
        const scrollPercent = (totalScroll / windowHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, scrollPercent)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  if (isNotFound) {
    return (
      <NotFound
        onBackToHome={() => {
          window.history.pushState({}, '', '/');
          setIsNotFound(false);
        }}
      />
    );
  }

  return (
    <ThemeProvider>
      <SoundProvider>
        <OperatorModeProvider>
          {/* Feature 17: Accessible Skip to Content Link */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:bg-forest focus:text-cream focus:rounded-xl focus:shadow-xl focus:font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-forest"
          >
            Skip to main content
          </a>

          {viewMode === '3d' ? (
            <>
              <CyberCityExperience
                onSwitchTo2D={() => setViewMode('2d')}
                onOpenResumeModal={() => setIsResumeModalOpen(true)}
              />
              <ResumeModal
                isOpen={isResumeModalOpen}
                onClose={() => setIsResumeModalOpen(false)}
              />
            </>
          ) : (
          <div className="min-h-screen bg-[#10110F] text-[#F5F3ED] flex flex-col font-sans selection:bg-[rgba(185,161,106,0.2)] selection:text-[#B9A16A]">
            {/* Floating Return to 3D World Button */}
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] left-4 sm:bottom-6 sm:left-6 z-40 inline-flex items-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full text-[11px] sm:text-xs font-mono font-bold shadow-2xl transition-transform hover:scale-105"
              style={{
                background: '#B9A16A',
                color: '#10110F',
                border: '2px solid #F5F3ED',
              }}
            >
              <span>🚲</span>
              <span className="sm:hidden">3D Ride</span>
              <span className="hidden sm:inline">Explore 3D Bicycle Journey</span>
            </button>
            {/* Top Editorial Scroll Progress Bar */}
            <div
              className="fixed top-0 left-0 h-[2px] bg-[#B9A16A] z-50 transition-all duration-75 pointer-events-none"
              style={{ width: `${scrollProgress}%` }}
              role="progressbar"
              aria-valuenow={Math.round(scrollProgress)}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Reading progress"
            />

            {/* Clean Navigation Bar */}
            <Navbar
              onOpenResumeModal={() => setIsResumeModalOpen(true)}
              onOpenSearch={() => setIsCommandPaletteOpen(true)}
              onSwitch3D={() => setViewMode('3d')}
            />

            {/* Main Content Area */}
            <main id="main-content" className="flex-1 focus:outline-none">
              <Hero />
              <About />
              <Skills />
              <Experience />
              <Projects />
              <Labs />
              <Achievements />
              <Research />
              <Faq />
              <Contact onOpenResumeModal={() => setIsResumeModalOpen(true)} />
            </main>

            {/* Footer */}
            <Footer />

            {/* Floating Back to Top Button */}
            <BackToTop />

            {/* Cookie & Privacy Banner */}
            <CookieBanner />

            {/* Site Search & Command Palette Modal */}
            <CommandPalette
              isOpen={isCommandPaletteOpen}
              onClose={() => setIsCommandPaletteOpen(false)}
              onOpenResumeModal={() => setIsResumeModalOpen(true)}
            />

            {/* Official Resume Viewer / Download Modal */}
            <ResumeModal
              isOpen={isResumeModalOpen}
              onClose={() => setIsResumeModalOpen(false)}
            />
          </div>
          )}
        </OperatorModeProvider>
      </SoundProvider>
    </ThemeProvider>
  );
};

export default App;
