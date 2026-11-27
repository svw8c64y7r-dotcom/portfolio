import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, ArrowUpRight } from 'lucide-react';
import { useSound } from '../context/SoundContext';

interface NavbarProps {
  onOpenResumeModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResumeModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { playModalOpen, playClick } = useSound();

  const navLinks = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Labs', href: '#labs', id: 'labs' },
    { label: 'Achievements', href: '#achievements', id: 'achievements' },
    { label: 'Research', href: '#research', id: 'research' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const sectionIds = [
        'home',
        'about',
        'skills',
        'experience',
        'projects',
        'labs',
        'achievements',
        'education',
        'certifications',
        'research',
        'contact',
      ];
      const scrollPos = window.scrollY + 160;

      for (const sectionId of sectionIds) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            const mapped =
              sectionId === 'education' || sectionId === 'certifications'
                ? 'achievements'
                : sectionId;
            setActiveSection(mapped);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleResumeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (playModalOpen) playModalOpen();
    if (onOpenResumeModal) {
      onOpenResumeModal();
    } else {
      window.open('/resume/Sri_Ragav_Surya_Resume.pdf', '_blank');
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-cream/95 backdrop-blur-md border-b border-navy/10 py-3 shadow-soft'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          {/* Brand Moniker */}
          <a
            href="#home"
            onClick={() => playClick && playClick()}
            className="flex items-center gap-2.5 group shrink-0"
          >
            <div className="w-8 h-8 rounded-full bg-forest text-cream flex items-center justify-center font-editorial font-bold text-sm shadow-sm transition-transform duration-300 group-hover:scale-105">
              R
            </div>
            <span className="font-sans font-bold text-sm tracking-widest uppercase text-navy group-hover:text-forest transition-colors">
              RAGAV
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-0.5 px-2.5 py-1.5 rounded-full bg-white/85 border border-navy/10 shadow-soft-sm">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => playClick && playClick()}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-forest text-cream shadow-sm font-semibold'
                      : 'text-navy/75 hover:text-navy hover:bg-navy/[0.04]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action: Clean Resume Button */}
          <div className="hidden xl:flex items-center shrink-0">
            <button
              type="button"
              onClick={handleResumeClick}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-forest bg-forest/[0.08] hover:bg-forest hover:text-cream border border-forest/20 transition-all duration-200 shadow-sm"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
              <ArrowUpRight className="w-3 h-3 opacity-70" />
            </button>
          </div>

          {/* Mobile / Tablet Menu Toggle Button */}
          <div className="flex xl:hidden items-center gap-2">
            <button
              type="button"
              onClick={handleResumeClick}
              className="px-3 py-1.5 rounded-full text-xs font-semibold text-forest bg-forest/[0.08] border border-forest/20"
            >
              Resume
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-navy hover:bg-navy/[0.05] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-cream/98 backdrop-blur-xl border-b border-navy/10 px-6 py-6 shadow-soft-lg animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => {
                  if (playClick) playClick();
                  setMobileMenuOpen(false);
                }}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-forest text-cream font-semibold'
                    : 'text-navy/80 hover:bg-navy/[0.05] hover:text-navy'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-4 mt-3 border-t border-navy/10">
            <button
              type="button"
              onClick={(e) => {
                setMobileMenuOpen(false);
                handleResumeClick(e);
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-forest text-cream text-sm font-semibold shadow-sm"
            >
              <FileText className="w-4 h-4" />
              <span>View Full Resume</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
