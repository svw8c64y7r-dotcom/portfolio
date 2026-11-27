import React, { useState } from 'react';
import { 
  ShieldAlert, 
  ShieldCheck, 
  Search, 
  Terminal, 
  Binary, 
  Bot, 
  Globe, 
  Code2, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { skillGroups } from '../data/skills';
import { useSound } from '../context/SoundContext';

export const Skills: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const { playClick } = useSound();

  // Normalize groups into the requested categories
  const categories = [
    {
      id: 'offensive-security',
      title: 'Offensive Security',
      description: 'Web penetration testing, OWASP Top 10 auditing, parameter tampering, and exploitation methodology.',
      icon: ShieldAlert,
      tags: [
        'Web Application VAPT',
        'OWASP Top 10',
        'Burp Suite Professional',
        'SQL Injection Testing',
        'Reflected & Stored XSS',
        'Broken Object Level Auth (BOLA)',
        'Authentication Testing',
        'Nmap Network Recon',
        'Gobuster / Dirb',
        'Metasploit Framework'
      ]
    },
    {
      id: 'defensive-security',
      title: 'Defensive Security',
      description: 'Incident triage, security operations monitoring, protocol telemetry auditing, and MITRE ATT&CK mapping.',
      icon: ShieldCheck,
      tags: [
        'Security Operations (SOC)',
        'Wazuh SIEM / XDR',
        'Network Traffic Analysis',
        'Wireshark Protocol Auditing',
        'Sysmon & Linux Auditd Telemetry',
        'Threat Triage & Alert Correlation',
        'MITRE ATT&CK Framework',
        'Baseline Anomaly Detection'
      ]
    },
    {
      id: 'digital-forensics',
      title: 'Digital Forensics (DFIR)',
      description: 'Host, disk, and memory investigation, artifact reconstruction, and evidence integrity validation.',
      icon: Binary,
      tags: [
        'Volatility 3 Memory Forensics',
        'Autopsy Disk Investigation',
        'Windows Event Log Parsing (.evtx)',
        'PCAP Traffic Reconstruction',
        'Evidence Cryptographic Hashing',
        'FTK Imager Triage',
        'Timeline Reconstruction',
        'Chain of Custody Maintenance'
      ]
    },
    {
      id: 'programming',
      title: 'Programming',
      description: 'Core programming languages and backend scripting for software and systems development.',
      icon: Terminal,
      tags: [
        'Python 3',
        'Java',
        'TypeScript',
        'JavaScript (ES6+)',
        'Bash / Shell Scripting',
        'SQL & Relational Schemas',
        'Data Structures & Algorithms'
      ]
    },
    {
      id: 'automation',
      title: 'Automation',
      description: 'Security tooling development, automated scanning pipelines, and headless browser orchestration.',
      icon: Bot,
      tags: [
        'Python Security Automation',
        'Playwright Headless Testing',
        'Recursive Web Crawlers',
        'Custom Payload Delivery Engines',
        'CI/CD Pipeline Security',
        'Automated Reporting Scripts'
      ]
    },
    {
      id: 'web-development',
      title: 'Web Development',
      description: 'Full-stack application engineering, modern frameworks, RESTful APIs, and secure architecture.',
      icon: Globe,
      tags: [
        'Spring Framework',
        'Spring Security & RBAC',
        'RESTful API Architecture',
        'React & Vite',
        'Tailwind CSS',
        'PostgreSQL / JPA Hibernate',
        'Secure Coding Practices'
      ]
    }
  ];

  const filteredCategories = categories.filter(cat => {
    if (selectedFilter !== 'all' && cat.id !== selectedFilter) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const inTitle = cat.title.toLowerCase().includes(q);
      const inDesc = cat.description.toLowerCase().includes(q);
      const inTags = cat.tags.some(t => t.toLowerCase().includes(q));
      return inTitle || inDesc || inTags;
    }
    return true;
  });

  return (
    <section id="skills" className="py-24 bg-cream border-t border-navy/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-3">
              <span>Technical Capabilities</span>
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-navy tracking-tight">
              Skills & Methodologies
            </h2>
            <p className="font-sans text-base sm:text-lg text-navy/70 mt-3 max-w-2xl">
              Clean categorized inventory of offensive testing tools, defensive telemetry systems, forensic suites, and programming stacks.
            </p>
          </div>

          {/* Quick Search */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-navy/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search skill or tool..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-navy/15 text-xs text-navy placeholder:text-navy/60 focus:outline-none focus:border-forest shadow-soft-sm"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-12">
          <button
            type="button"
            onClick={() => {
              if (playClick) playClick();
              setSelectedFilter('all');
            }}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              selectedFilter === 'all'
                ? 'bg-forest text-cream shadow-sm'
                : 'bg-white text-navy/70 hover:text-navy border border-navy/10'
            }`}
          >
            All Categories
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                if (playClick) playClick();
                setSelectedFilter(cat.id);
              }}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                selectedFilter === cat.id
                  ? 'bg-forest text-cream shadow-sm'
                  : 'bg-white text-navy/70 hover:text-navy border border-navy/10'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Grouped Lists / Cards (No Progress Bars) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCategories.map((group) => {
            const Icon = group.icon;

            return (
              <div 
                key={group.id}
                className="p-7 sm:p-8 rounded-3xl bg-white border border-navy/10 shadow-soft hover:shadow-card-hover hover:border-forest/30 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-forest/[0.08] text-forest flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-forest" />
                    </div>
                    <h3 className="font-editorial text-xl font-bold text-navy">
                      {group.title}
                    </h3>
                  </div>

                  {/* Category Description */}
                  <p className="font-sans text-xs text-navy/65 leading-relaxed mb-6">
                    {group.description}
                  </p>

                  {/* Clean Tags List */}
                  <div className="flex flex-wrap gap-2">
                    {group.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium text-navy/80 bg-beige-50 border border-navy/10 hover:border-forest/40 hover:bg-forest/[0.04] transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Tag Count Indicator */}
                <div className="mt-8 pt-4 border-t border-navy/[0.07] flex items-center justify-between text-[11px] font-mono text-navy/70">
                  <span>Verified Competencies</span>
                  <span>{group.tags.length} skills</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
