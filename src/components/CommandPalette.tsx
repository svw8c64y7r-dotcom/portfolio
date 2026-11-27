import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Terminal, 
  Download, 
  Mail, 
  Github, 
  Linkedin, 
  Shield, 
  Layers, 
  FolderGit2, 
  Award, 
  BookOpen, 
  FileSearch,
  BookText,
  X,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { personalData } from '../data/personal';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResumeModal: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ 
  isOpen, 
  onClose,
  onOpenResumeModal 
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    {
      id: 'resume',
      title: 'Download Resume PDF',
      subtitle: 'Official 159 KB verified document',
      icon: <Download className="w-4 h-4 text-purple-400" />,
      perform: () => {
        onClose();
        onOpenResumeModal();
      }
    },
    {
      id: 'terminal',
      title: 'Open Cyber Terminal',
      subtitle: 'Jump to interactive CLI (ragav@cybersecurity:~)',
      icon: <Terminal className="w-4 h-4 text-cyber-green" />,
      perform: () => {
        onClose();
        window.location.hash = '#terminal';
      }
    },
    {
      id: 'vapt',
      title: 'VAPT Security Assessment Reports',
      subtitle: 'OWASP WSTG v4.2 methodology, CVSS scoring & remediation',
      icon: <FileSearch className="w-4 h-4 text-rose-400" />,
      perform: () => {
        onClose();
        window.location.hash = '#vapt';
      }
    },
    {
      id: 'blog',
      title: 'Cybersecurity Blog & Intelligence',
      subtitle: 'Technical research in VAPT, DFIR, SOC & GRC',
      icon: <BookText className="w-4 h-4 text-amber-400" />,
      perform: () => {
        onClose();
        window.location.hash = '#blog';
      }
    },
    {
      id: 'projects',
      title: 'Explore Security Projects & Labs',
      subtitle: 'Advanced Web Vulnerability Scanner, Epoteck, DFIR Lab',
      icon: <FolderGit2 className="w-4 h-4 text-cyber-blue" />,
      perform: () => {
        onClose();
        window.location.hash = '#projects';
      }
    },
    {
      id: 'skills',
      title: 'View Skills Dashboard',
      subtitle: 'Offensive Security, Defensive, DFIR, GRC & Dev',
      icon: <Layers className="w-4 h-4 text-indigo-400" />,
      perform: () => {
        onClose();
        window.location.hash = '#skills';
      }
    },
    {
      id: 'experience',
      title: 'Inspect Work Experience',
      subtitle: 'Cyber Security Engineer @ Pitowings (VAPT)',
      icon: <Shield className="w-4 h-4 text-purple-300" />,
      perform: () => {
        onClose();
        window.location.hash = '#experience';
      }
    },
    {
      id: 'achievements',
      title: 'View CTF Achievements',
      subtitle: '4th Place International CTF & Top 50 DEFCON CTF',
      icon: <Award className="w-4 h-4 text-amber-400" />,
      perform: () => {
        onClose();
        window.location.hash = '#achievements';
      }
    },
    {
      id: 'education',
      title: 'Academic Qualifications',
      subtitle: 'M.Sc. (8.3 CGPA) & B.Sc. (6.0 CGPA) at Karunya',
      icon: <BookOpen className="w-4 h-4 text-emerald-400" />,
      perform: () => {
        onClose();
        window.location.hash = '#education';
      }
    },
    {
      id: 'contact',
      title: 'Contact Sri Ragav Surya A',
      subtitle: 'Send direct encrypted inquiry or email',
      icon: <Mail className="w-4 h-4 text-cyber-green" />,
      perform: () => {
        onClose();
        window.location.hash = '#contact';
      }
    },
    {
      id: 'github',
      title: 'Open GitHub Profile',
      subtitle: 'github.com/svw8c64y7r-dotcom',
      icon: <Github className="w-4 h-4 text-white" />,
      perform: () => {
        onClose();
        window.open(personalData.github, '_blank');
      }
    },
    {
      id: 'linkedin',
      title: 'Connect on LinkedIn',
      subtitle: 'linkedin.com/in/sri-ragav-surya',
      icon: <Linkedin className="w-4 h-4 text-cyber-blue" />,
      perform: () => {
        onClose();
        window.open(personalData.linkedin, '_blank');
      }
    }
  ];

  const filtered = actions.filter(a => 
    a.title.toLowerCase().includes(query.toLowerCase()) || 
    a.subtitle.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-navy/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="relative w-full max-w-xl bg-cream border border-navy/15 rounded-3xl shadow-2xl overflow-hidden font-sans flex flex-col text-navy">
        
        {/* Search Input Bar */}
        <div className="flex items-center px-5 py-4 border-b border-navy/10 bg-white">
          <Search className="w-5 h-5 text-forest shrink-0 mr-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search commands, sections, projects, or shortcuts..."
            className="w-full bg-transparent border-none outline-none text-navy text-sm placeholder-navy/40 font-sans"
            autoFocus
          />
          <button 
            onClick={onClose}
            className="p-1 rounded-lg text-navy/40 hover:text-navy"
          >
            <kbd className="px-2 py-0.5 rounded-full bg-navy/[0.06] text-[10px] font-mono">ESC</kbd>
          </button>
        </div>

        {/* Action List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="p-6 text-center text-xs font-sans text-navy/50">
              No matching actions or navigation targets found for &quot;{query}&quot;.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                onClick={item.perform}
                className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-white transition-colors text-left group"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-xl bg-forest/[0.08] text-forest group-hover:scale-105 transition-transform">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-navy group-hover:text-forest transition-colors">
                      {item.title}
                    </div>
                    <div className="text-xs text-navy/55 font-sans">
                      {item.subtitle}
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-navy/30 group-hover:text-forest group-hover:translate-x-1 transition-all" />
              </button>
            ))
          )}
        </div>

        {/* Footer shortcuts helper */}
        <div className="px-5 py-2.5 bg-beige-50 border-t border-navy/10 flex items-center justify-between text-[11px] font-sans text-navy/60">
          <span>Navigate with mouse or keyboard</span>
          <div className="flex items-center gap-1.5 font-mono">
            <span>Toggle:</span>
            <kbd className="px-1.5 py-0.5 rounded bg-white border border-navy/10 text-[10px]">Ctrl</kbd>
            <span>+</span>
            <kbd className="px-1.5 py-0.5 rounded bg-white border border-navy/10 text-[10px]">K</kbd>
          </div>
        </div>

      </div>
    </div>
  );
};

