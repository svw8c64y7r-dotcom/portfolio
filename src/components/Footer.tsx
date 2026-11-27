import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { personalData } from '../data/personal';
import { useSound } from '../context/SoundContext';

export const Footer: React.FC = () => {
  const { playClick } = useSound();

  const scrollToTop = () => {
    if (playClick) playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Labs', href: '#labs' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Research', href: '#research' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-cream border-t border-navy/10 text-navy py-14 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-navy/10">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-8 h-8 rounded-full bg-forest text-cream flex items-center justify-center font-editorial font-bold text-sm">
                R
              </div>
              <h2 className="font-editorial text-2xl font-bold text-navy">
                Sri Ragav Surya A.
              </h2>
            </div>
            <p className="font-sans text-xs sm:text-sm text-muted max-w-md">
              Cybersecurity Engineer | VAPT | Security Research | Python Automation
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={personalData.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playClick && playClick()}
              className="w-10 h-10 rounded-full bg-white border border-navy/10 flex items-center justify-center text-navy/75 hover:text-forest hover:border-forest/40 transition-all shadow-soft-sm"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={personalData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playClick && playClick()}
              className="w-10 h-10 rounded-full bg-white border border-navy/10 flex items-center justify-center text-navy/75 hover:text-forest hover:border-forest/40 transition-all shadow-soft-sm"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${personalData.email}`}
              onClick={() => playClick && playClick()}
              className="w-10 h-10 rounded-full bg-white border border-navy/10 flex items-center justify-center text-navy/75 hover:text-forest hover:border-forest/40 transition-all shadow-soft-sm"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full bg-forest text-cream flex items-center justify-center hover:bg-forest-900 transition-all shadow-soft-sm ml-2"
              title="Scroll to Top"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-muted">
          <div className="flex flex-wrap items-center gap-5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-forest transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <p>© {new Date().getFullYear()} Sri Ragav Surya A. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
