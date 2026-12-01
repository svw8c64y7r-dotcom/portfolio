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

  const handleResetCookies = () => {
    if (playClick) playClick();
    localStorage.removeItem('srs_cookie_consent');
    window.location.reload();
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
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer
      className="py-14 relative"
      style={{ background: '#0A0B09', borderTop: '1px solid rgba(245,243,237,0.06)', color: '#DDD9D0' }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10"
          style={{ borderBottom: '1px solid rgba(245,243,237,0.06)' }}
        >
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center font-editorial font-bold text-sm"
                style={{ background: '#B9A16A', color: '#10110F' }}
              >
                R
              </div>
              <h2 className="font-editorial text-2xl font-bold" style={{ color: '#F5F3ED' }}>
                Sri Ragav Surya A.
              </h2>
            </div>
            <p className="text-xs sm:text-sm max-w-md" style={{ color: '#B8B4AA' }}>
              Cybersecurity Engineer | VAPT | Security Research | Python Automation
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={personalData.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playClick && playClick()}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
              style={{ background: '#191B18', border: '1px solid rgba(245,243,237,0.08)', color: '#DDD9D0' }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(185,161,106,0.3)'; (e.currentTarget as HTMLAnchorElement).style.color = '#B9A16A'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(245,243,237,0.08)'; (e.currentTarget as HTMLAnchorElement).style.color = '#DDD9D0'; }}
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={personalData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playClick && playClick()}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
              style={{ background: '#191B18', border: '1px solid rgba(245,243,237,0.08)', color: '#DDD9D0' }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(185,161,106,0.3)'; (e.currentTarget as HTMLAnchorElement).style.color = '#B9A16A'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(245,243,237,0.08)'; (e.currentTarget as HTMLAnchorElement).style.color = '#DDD9D0'; }}
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${personalData.email}`}
              onClick={() => playClick && playClick()}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
              style={{ background: '#191B18', border: '1px solid rgba(245,243,237,0.08)', color: '#DDD9D0' }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(185,161,106,0.3)'; (e.currentTarget as HTMLAnchorElement).style.color = '#B9A16A'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(245,243,237,0.08)'; (e.currentTarget as HTMLAnchorElement).style.color = '#DDD9D0'; }}
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 ml-2"
              style={{ background: '#B9A16A', color: '#10110F' }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = '#CDB97E'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = '#B9A16A'; }}
              title="Scroll to Top"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans" style={{ color: '#B8B4AA' }}>
          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-[#B9A16A]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleResetCookies}
              className="underline transition-colors hover:text-[#B9A16A]"
            >
              Cookie Preferences
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-1 sm:gap-4 text-center sm:text-right">
            <span>Last Updated: November 2026</span>
            <p>© {new Date().getFullYear()} Sri Ragav Surya A. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
