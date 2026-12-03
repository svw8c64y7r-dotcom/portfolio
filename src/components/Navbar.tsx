import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileText, ArrowUpRight, Search } from 'lucide-react';
import { useSound } from '../context/SoundContext';

interface NavbarProps {
  onOpenResumeModal?: () => void;
  onOpenSearch?: () => void;
  onSwitch3D?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResumeModal, onOpenSearch, onSwitch3D }) => {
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
    { label: 'FAQ', href: '#faq', id: 'faq' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const sectionIds = [
        'home', 'about', 'skills', 'experience', 'projects',
        'labs', 'achievements', 'education', 'certifications', 'research', 'faq', 'contact',
      ];
      const scrollPos = window.scrollY + 160;

      for (const sectionId of sectionIds) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            const mapped = (sectionId === 'education' || sectionId === 'certifications') ? 'achievements' : sectionId;
            setActiveSection(mapped);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [mobileMenuOpen]);

  const handleResumeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (playModalOpen) playModalOpen();
    if (onOpenResumeModal) onOpenResumeModal();
    else window.open('/resume/Sri_Ragav_Surya_Resume.pdf', '_blank');
  };

  const handleSearchClick = () => {
    if (playClick) playClick();
    if (onOpenSearch) onOpenSearch();
  };

  const navBg = isScrolled
    ? 'rgba(16,17,15,0.92)'
    : 'transparent';

  const navBorder = isScrolled
    ? '1px solid rgba(245,243,237,0.07)'
    : '1px solid transparent';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <motion.div
        className="w-full transition-all duration-300"
        style={{
          background: navBg,
          borderBottom: navBorder,
          backdropFilter: isScrolled ? 'blur(20px)' : 'none',
          paddingTop: isScrolled ? '12px' : '20px',
          paddingBottom: isScrolled ? '12px' : '20px',
        }}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between gap-4">

          {/* Brand */}
          <a
            href="#home"
            onClick={() => playClick && playClick()}
            className="flex items-center gap-2.5 group shrink-0"
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="w-8 h-8 rounded-full flex items-center justify-center font-editorial font-bold text-sm shadow-md"
              style={{ background: '#B9A16A', color: '#10110F' }}
            >
              R
            </motion.div>
            <span
              className="font-sans font-bold text-sm tracking-widest uppercase transition-colors duration-200"
              style={{ color: '#F5F3ED' }}
              onMouseEnter={e => { (e.currentTarget as HTMLSpanElement).style.color = '#B9A16A'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLSpanElement).style.color = '#F5F3ED'; }}
            >
              RAGAV
            </span>
          </a>

          {/* Desktop Nav with Animated Pill Indicator */}
          <nav
            className="hidden xl:flex items-center gap-1 px-3 py-1.5 rounded-full relative"
            style={{ background: 'rgba(25,27,24,0.92)', border: '1px solid rgba(245,243,237,0.08)' }}
          >
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => playClick && playClick()}
                  className="relative px-3 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 z-10"
                  style={{
                    color: isActive ? '#10110F' : 'rgba(245,243,237,0.65)',
                  }}
                  onMouseEnter={e => {
                    if (!isActive) (e.currentTarget as HTMLAnchorElement).style.color = '#F5F3ED';
                  }}
                  onMouseLeave={e => {
                    if (!isActive) (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(245,243,237,0.65)';
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className="absolute inset-0 rounded-full"
                      style={{ background: '#B9A16A', zIndex: -1 }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 font-semibold">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="hidden xl:flex items-center gap-2 shrink-0">
            {/* 3D City Button */}
            {onSwitch3D && (
              <motion.button
                type="button"
                onClick={() => { if (playClick) playClick(); onSwitch3D(); }}
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.96 }}
                aria-label="Explore 3D Cyber City"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200"
                style={{ background: 'rgba(100,120,200,0.1)', border: '1px solid rgba(100,120,200,0.3)', color: '#8899dd' }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(100,120,200,0.22)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(100,120,200,0.1)'; }}
              >
                <span>🏙️</span>
                <span>3D City</span>
              </motion.button>
            )}
            {/* Search */}
            <motion.button
              type="button"
              onClick={handleSearchClick}
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.96 }}
              aria-label="Search portfolio (Ctrl+K)"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs transition-colors duration-200"
              style={{ background: 'rgba(245,243,237,0.04)', border: '1px solid rgba(245,243,237,0.08)', color: '#DDD9D0' }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(185,161,106,0.3)'; (e.currentTarget as HTMLButtonElement).style.color = '#B9A16A'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(245,243,237,0.08)'; (e.currentTarget as HTMLButtonElement).style.color = '#DDD9D0'; }}
            >
              <Search className="w-3.5 h-3.5" />
              <span>Search</span>
              <kbd
                className="text-[10px] font-mono px-1.5 rounded"
                style={{ background: 'rgba(245,243,237,0.06)', border: '1px solid rgba(245,243,237,0.1)', color: '#B8B4AA' }}
              >⌘K</kbd>
            </motion.button>

            {/* Resume Button */}
            <motion.button
              type="button"
              onClick={handleResumeClick}
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 shadow-sm"
              style={{ background: 'rgba(185,161,106,0.1)', border: '1px solid rgba(185,161,106,0.25)', color: '#B9A16A' }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = '#B9A16A'; (e.currentTarget as HTMLButtonElement).style.color = '#10110F'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(185,161,106,0.1)'; (e.currentTarget as HTMLButtonElement).style.color = '#B9A16A'; }}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
              <ArrowUpRight className="w-3 h-3 opacity-70" />
            </motion.button>
          </div>

          {/* Mobile Actions */}
          <div className="flex xl:hidden items-center gap-1.5 sm:gap-2">
            {onSwitch3D && (
              <button
                type="button"
                onClick={() => { if (playClick) playClick(); onSwitch3D(); }}
                aria-label="Explore 3D Bicycle Journey"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-semibold"
                style={{ background: 'rgba(100,120,200,0.16)', border: '1px solid rgba(100,120,200,0.35)', color: '#a5b4fc' }}
              >
                <span>🚲</span>
                <span>3D</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleSearchClick}
              aria-label="Search portfolio"
              className="p-2 rounded-full transition-colors"
              style={{ background: 'rgba(245,243,237,0.06)', border: '1px solid rgba(245,243,237,0.1)', color: '#DDD9D0' }}
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleResumeClick}
              className="px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold"
              style={{ background: 'rgba(185,161,106,0.1)', border: '1px solid rgba(185,161,106,0.25)', color: '#B9A16A' }}
            >
              Resume
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg transition-colors"
              style={{ color: '#F5F3ED' }}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="xl:hidden px-6 py-6"
            style={{ background: 'rgba(16,17,15,0.98)', borderBottom: '1px solid rgba(245,243,237,0.08)', backdropFilter: 'blur(20px)' }}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    if (playClick) playClick();
                    setMobileMenuOpen(false);
                  }}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium transition-colors"
                  style={activeSection === item.id
                    ? { background: '#B9A16A', color: '#10110F', fontWeight: 600 }
                    : { color: 'rgba(245,243,237,0.7)', background: 'transparent' }
                  }
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div
              className="pt-4 mt-3 flex gap-2"
              style={{ borderTop: '1px solid rgba(245,243,237,0.07)' }}
            >
              {onSwitch3D && (
                <button
                  type="button"
                  onClick={() => { setMobileMenuOpen(false); if (playClick) playClick(); onSwitch3D(); }}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold"
                  style={{ background: 'rgba(100,120,200,0.15)', border: '1px solid rgba(100,120,200,0.3)', color: '#8899dd' }}
                >
                  <span>🏙️</span>
                  <span>3D City</span>
                </button>
              )}
              <button
                type="button"
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  handleResumeClick(e);
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold"
                style={{ background: '#B9A16A', color: '#10110F' }}
              >
                <FileText className="w-4 h-4" />
                <span>View Full Resume</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
