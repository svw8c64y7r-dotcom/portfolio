import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  Terminal, 
  Download, 
  Mail, 
  Github, 
  Linkedin, 
  ShieldCheck, 
  Layers, 
  FolderGit2, 
  Award, 
  BookOpen, 
  FileSearch,
  BookText,
  X,
  ArrowRight,
  ExternalLink,
  HelpCircle,
  Cpu,
  Flame
} from 'lucide-react';
import { personalData } from '../data/personal';
import { useSound } from '../context/SoundContext';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResumeModal: () => void;
}

interface SearchItem {
  id: string;
  title: string;
  category: string;
  keywords: string;
  icon: React.ReactNode;
  perform: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ 
  isOpen, 
  onClose,
  onOpenResumeModal 
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { playClick, playModalOpen } = useSound();

  const searchIndex: SearchItem[] = [
    {
      id: 'resume',
      title: 'Download Resume (Verified PDF)',
      category: 'Quick Action',
      keywords: 'resume cv pdf download education experience contact credentials',
      icon: <Download className="w-4 h-4 text-forest dark:text-emerald-400" />,
      perform: () => {
        onClose();
        onOpenResumeModal();
      }
    },
    {
      id: 'projects',
      title: 'Featured Projects & Case Studies',
      category: 'Section',
      keywords: 'web vulnerability scanner cybertwin ai owasp vapt dfir lab projects python code',
      icon: <FolderGit2 className="w-4 h-4 text-forest dark:text-emerald-400" />,
      perform: () => {
        onClose();
        const el = document.getElementById('projects');
        el?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'skills',
      title: 'Technical Skills Matrix',
      category: 'Section',
      keywords: 'offensive defensive forensics programming automation grc tools burp nmap wireshark python',
      icon: <Cpu className="w-4 h-4 text-forest dark:text-emerald-400" />,
      perform: () => {
        onClose();
        const el = document.getElementById('skills');
        el?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'labs',
      title: 'Security Labs & CLI Playbooks',
      category: 'Section',
      keywords: 'vapt dfir malware cloud lab volatility autopsy wireshark wazuh nmap commands',
      icon: <Terminal className="w-4 h-4 text-forest dark:text-emerald-400" />,
      perform: () => {
        onClose();
        const el = document.getElementById('labs');
        el?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'achievements',
      title: 'CTF Achievements & Certifications',
      category: 'Section',
      keywords: 'defcon ctf ranking 4th place international karunya b.tech education degree certs',
      icon: <Award className="w-4 h-4 text-forest dark:text-emerald-400" />,
      perform: () => {
        onClose();
        const el = document.getElementById('achievements');
        el?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'research',
      title: 'Vulnerability Disclosures & Research',
      category: 'Section',
      keywords: 'research whitepapers cve cwe idor auth bypass security writeups disclosures',
      icon: <BookOpen className="w-4 h-4 text-forest dark:text-emerald-400" />,
      perform: () => {
        onClose();
        const el = document.getElementById('research');
        el?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'faq',
      title: 'Frequently Asked Questions (FAQ)',
      category: 'Section',
      keywords: 'faq questions hiring availability methodology vapt confidential rules of engagement',
      icon: <HelpCircle className="w-4 h-4 text-forest dark:text-emerald-400" />,
      perform: () => {
        onClose();
        const el = document.getElementById('faq');
        el?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'contact',
      title: 'Contact Sri Ragav Surya',
      category: 'Direct Link',
      keywords: 'contact email message get in touch hire coimbatore india phone linkedin',
      icon: <Mail className="w-4 h-4 text-forest dark:text-emerald-400" />,
      perform: () => {
        onClose();
        const el = document.getElementById('contact');
        el?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'github',
      title: 'GitHub Profile (svw8c64y7r-dotcom)',
      category: 'External Link',
      keywords: 'github repository source code open source commits tools',
      icon: <Github className="w-4 h-4 text-navy/70 dark:text-slate-300" />,
      perform: () => {
        onClose();
        window.open('https://github.com/svw8c64y7r-dotcom', '_blank', 'noopener,noreferrer');
      }
    },
    {
      id: 'linkedin',
      title: 'LinkedIn Professional Profile',
      category: 'External Link',
      keywords: 'linkedin network connections career experience recruiter',
      icon: <Linkedin className="w-4 h-4 text-[#0077b5]" />,
      perform: () => {
        onClose();
        window.open('https://linkedin.com/in/sri-ragav-surya', '_blank', 'noopener,noreferrer');
      }
    }
  ];

  const filtered = searchIndex.filter(item => {
    if (!query.trim()) return true;
    const clean = query.toLowerCase().trim();
    return (
      item.title.toLowerCase().includes(clean) ||
      item.category.toLowerCase().includes(clean) ||
      item.keywords.toLowerCase().includes(clean)
    );
  });

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setSelectedIndex(0);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      } else if (isOpen) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          setSelectedIndex(prev => (prev + 1) % (filtered.length || 1));
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          setSelectedIndex(prev => (prev - 1 + (filtered.length || 1)) % (filtered.length || 1));
        } else if (e.key === 'Enter' && filtered[selectedIndex]) {
          e.preventDefault();
          filtered[selectedIndex].perform();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, filtered, selectedIndex]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Site Navigation Search"
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-navy/60 dark:bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden"
        style={{ background: '#191B18', border: '1px solid rgba(245,243,237,0.1)', color: '#F5F3ED' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="flex items-center px-4 py-3.5 gap-3" style={{ borderBottom: '1px solid rgba(245,243,237,0.08)' }}>
          <Search className="w-5 h-5 shrink-0" style={{ color: '#B9A16A' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Search portfolio, projects, skills, labs, FAQs... (Press Esc to close)"
            className="w-full bg-transparent border-none outline-none text-sm placeholder:text-[#B8B4AA] font-sans"
            style={{ color: '#F5F3ED' }}
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg transition-colors"
            style={{ color: '#DDD9D0' }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-2 space-y-1">
          {filtered.length > 0 ? (
            filtered.map((item, index) => {
              const isSelected = selectedIndex === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (playClick) playClick();
                    item.perform();
                  }}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className="w-full flex items-center justify-between p-3 rounded-xl text-left transition-colors duration-150"
                  style={isSelected
                    ? { background: 'rgba(185,161,106,0.12)', color: '#F5F3ED' }
                    : { background: 'transparent', color: '#DDD9D0' }
                  }
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: 'rgba(245,243,237,0.04)', border: '1px solid rgba(245,243,237,0.08)', color: '#B9A16A' }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-semibold font-editorial" style={{ color: '#F5F3ED' }}>
                        {item.title}
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-wider" style={{ color: '#B8B4AA' }}>
                        {item.category}
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform" style={{ color: isSelected ? '#B9A16A' : '#B8B4AA' }} />
                </button>
              );
            })
          ) : (
            <div className="p-8 text-center" style={{ color: '#DDD9D0' }}>
              <Search className="w-8 h-8 mx-auto mb-2" style={{ color: '#B8B4AA' }} />
              <p className="font-editorial text-base font-semibold" style={{ color: '#F5F3ED' }}>
                No matching results found for "{query}"
              </p>
              <p className="font-sans text-xs mt-1" style={{ color: '#B8B4AA' }}>
                Try searching for keywords like "VAPT", "Wazuh", "CTF", "Python", "Resume", or "Contact".
              </p>
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div
          className="px-4 py-2.5 flex items-center justify-between text-[11px] font-mono"
          style={{ background: '#10110F', borderTop: '1px solid rgba(245,243,237,0.08)', color: '#B8B4AA' }}
        >
          <div className="flex items-center gap-2">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>Esc Close</span>
          </div>
          <span style={{ color: '#B9A16A' }}>Sri Ragav Surya Portfolio</span>
        </div>
      </div>
    </div>
  );
};
