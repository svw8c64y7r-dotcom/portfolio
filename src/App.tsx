import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Experience } from './sections/Experience';
import { Projects } from './sections/Projects';
import { Labs } from './sections/Labs';
import { Achievements } from './sections/Achievements';
import { Education } from './sections/Education';
import { Certifications } from './sections/Certifications';
import { Research } from './sections/Research';
import { Contact } from './sections/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { NotFound } from './components/NotFound';
import { OperatorModeProvider } from './context/OperatorModeContext';
import { SoundProvider } from './context/SoundContext';

export const App: React.FC = () => {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [isNotFound, setIsNotFound] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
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
    return <NotFound onBackToHome={() => {
      window.history.pushState({}, '', '/');
      setIsNotFound(false);
    }} />;
  }

  return (
    <SoundProvider>
      <OperatorModeProvider>
        <div className="min-h-screen bg-cream text-navy flex flex-col font-sans selection:bg-forest/15 selection:text-forest">
          {/* Top Editorial Scroll Progress Bar */}
          <div 
            className="fixed top-0 left-0 h-1 bg-forest z-50 transition-all duration-75 pointer-events-none"
            style={{ width: `${scrollProgress}%` }}
            role="progressbar"
            aria-valuenow={Math.round(scrollProgress)}
            aria-valuemin={0}
            aria-valuemax={100}
          />

          {/* Clean Navigation Bar */}
          <Navbar onOpenResumeModal={() => setIsResumeModalOpen(true)} />

          {/* Main Content Area */}
          <main className="flex-1">
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Labs />
            <Achievements />
            <Education />
            <Certifications />
            <Research />
            <Contact onOpenResumeModal={() => setIsResumeModalOpen(true)} />
          </main>

          {/* Footer */}
          <Footer />

          {/* Official Resume Viewer / Download Modal */}
          <ResumeModal
            isOpen={isResumeModalOpen}
            onClose={() => setIsResumeModalOpen(false)}
          />
        </div>
      </OperatorModeProvider>
    </SoundProvider>
  );
};

export default App;
