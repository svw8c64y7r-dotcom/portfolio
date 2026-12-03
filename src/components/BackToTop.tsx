import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { useSound } from '../context/SoundContext';

export const BackToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { playClick } = useSound();

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    if (playClick) playClick();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (!isVisible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top of page"
      className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] right-4 sm:bottom-6 sm:right-6 z-40 p-3 rounded-full text-[#10110F] shadow-xl transition-all duration-300 hover:scale-110 focus:outline-none animate-in fade-in zoom-in-75 duration-200"
      style={{ background: '#B9A16A', boxShadow: '0 4px 20px rgba(185,161,106,0.3)' }}
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
};
