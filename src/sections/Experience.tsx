import React from 'react';
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  Building2, 
  ShieldCheck, 
  ArrowUpRight 
} from 'lucide-react';
import { experienceData } from '../data/experience';
import { useSound } from '../context/SoundContext';

export const Experience: React.FC = () => {
  const { playClick } = useSound();

  const keyFocusAreas = [
    {
      title: 'Production Web VAPT',
      desc: 'Executed systematic manual security assessments across production web applications, identifying injection flaws, access control weaknesses, and parameter manipulation vulnerabilities.'
    },
    {
      title: 'OWASP Top 10 Testing',
      desc: 'Tested endpoints against the OWASP Top 10 benchmark using Burp Suite Professional, Nmap, and Gobuster to detect BOLA, IDOR, and authentication boundary bypasses.'
    },
    {
      title: 'Risk Scoring & PoC Deliverables',
      desc: 'Authored structured technical reports with verified Proof-of-Concept steps, CVSS 3.1 severity scores, and risk classifications for executive stakeholders.'
    },
    {
      title: 'Developer Remediation Advisory',
      desc: 'Collaborated directly with engineering teams to explain root causes, recommend mitigation patterns, and verify code-level remediation patches.'
    }
  ];

  return (
    <section id="experience" className="py-24 bg-cream border-t border-navy/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-3">
            <span>Career History</span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-navy tracking-tight">
            Professional Experience
          </h2>
          <p className="font-sans text-base sm:text-lg text-navy/70 mt-3 max-w-2xl">
            Hands-on cybersecurity engineering experience conducting manual web penetration testing and remediation advisory.
          </p>
        </div>

        {/* Minimal Professional Timeline Container */}
        <div className="max-w-4xl mx-auto">
          
          {/* Main Experience Card: Pitowings */}
          <div className="p-8 sm:p-10 rounded-3xl bg-white border border-navy/10 shadow-soft relative overflow-hidden">
            
            {/* Top Role Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-navy/10">
              <div>
                <div className="flex items-center gap-3 flex-wrap">
                  <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-navy">
                    Cyber Security Engineer
                  </h3>
                  <span className="px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold">
                    Full-Time Role
                  </span>
                </div>

                <div className="flex items-center gap-4 text-xs sm:text-sm text-navy/60 font-sans mt-2 flex-wrap">
                  <span className="flex items-center gap-1.5 font-bold text-navy">
                    <Building2 className="w-4 h-4 text-forest" />
                    Pitowings
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    India
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-beige-50 border border-navy/10 text-xs font-mono text-navy/70 self-start sm:self-center">
                <Calendar className="w-3.5 h-3.5 text-forest" />
                <span>February 2025 – May 2025</span>
              </div>
            </div>

            {/* Core Responsibilities & Deliverables Grid */}
            <div className="mt-8">
              <h4 className="text-xs uppercase tracking-wider font-bold text-navy/70 mb-4">
                Key Contributions & Scope of Work
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {keyFocusAreas.map((area, idx) => (
                  <div 
                    key={idx}
                    className="p-5 rounded-2xl bg-beige-50/70 border border-navy/10 hover:border-forest/30 hover:bg-white transition-all duration-200"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle2 className="w-4 h-4 text-forest shrink-0" />
                      <h5 className="font-sans font-bold text-sm text-navy">
                        {area.title}
                      </h5>
                    </div>
                    <p className="font-sans text-xs text-navy/70 leading-relaxed pl-6">
                      {area.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tooling and Methodology Pills */}
            <div className="mt-8 pt-6 border-t border-navy/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-navy/70 mr-2">
                  Tooling:
                </span>
                {['Burp Suite Professional', 'Nmap', 'Dirb / Gobuster', 'Kali Linux', 'CVSS 3.1', 'OWASP WSTG'].map(tool => (
                  <span
                    key={tool}
                    className="px-2.5 py-1 rounded-md text-xs font-mono font-medium text-navy/75 bg-white border border-navy/10 shadow-soft-sm"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <a
                href="#projects"
                onClick={() => playClick && playClick()}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-forest-900 transition-colors"
              >
                <span>View VAPT Project</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
