import React from 'react';
import { 
  GraduationCap, 
  Briefcase, 
  Award, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowUpRight,
  Terminal,
  Cpu,
  Search,
  Lock
} from 'lucide-react';
import { personalData } from '../data/personal';
import { useSound } from '../context/SoundContext';

export const About: React.FC = () => {
  const { playClick } = useSound();

  const professionalInterests = [
    {
      title: 'Web Application VAPT',
      desc: 'Manual penetration testing, OWASP Top 10 auditing, authorization boundary testing, and technical remediation.',
      icon: Lock,
    },
    {
      title: 'Threat Detection & SOC',
      desc: 'Telemetry ingestion, Wazuh SIEM rule tuning, anomaly baseline analysis, and MITRE ATT&CK technique mapping.',
      icon: ShieldCheck,
    },
    {
      title: 'Digital Forensics (DFIR)',
      desc: 'Memory dump analysis with Volatility 3, disk artifact reconstruction in Autopsy, and packet inspection in Wireshark.',
      icon: Search,
    },
    {
      title: 'Security Automation',
      desc: 'Building Python security tools, crawler engines, and threat modeling pipelines to accelerate offensive and defensive workflows.',
      icon: Terminal,
    },
  ];

  const visualTimeline = [
    {
      period: '2025 – 2027 (Current)',
      title: 'M.Sc. Information Security & Digital Forensics',
      organization: 'Karunya Institute of Technology & Sciences',
      highlight: 'CGPA: 8.3 / 10',
      description: 'Specializing in volatile memory forensics, advanced web application security testing, and automated vulnerability scanning research.'
    },
    {
      period: 'Feb 2025 – May 2025',
      title: 'Cyber Security Engineer',
      organization: 'Pitowings',
      highlight: 'Practical VAPT Role',
      description: 'Conducted manual vulnerability assessments against web platforms using Burp Suite and Nmap, delivered remediation roadmaps, and validated fixes.'
    },
    {
      period: '2022 – 2025',
      title: 'B.Sc. Information Security & Digital Forensics',
      organization: 'Karunya Institute of Technology & Sciences',
      highlight: 'First Class Honors',
      description: 'Solidified core competencies in operating system internals, cryptographic systems, network protocol analysis, and incident triage.'
    }
  ];

  const highlightedAchievements = [
    {
      title: '4th Place — International CTF',
      issuer: 'Competitive Capture The Flag',
      detail: 'Ranked 4th globally across multi-discipline challenges including Web Exploitation, Cryptography, and Reverse Engineering.'
    },
    {
      title: 'Top 50 — DEFCON CTF',
      issuer: 'Global Competitive Standing',
      detail: 'Qualified among the top 50 teams worldwide solving advanced binary exploitation and vulnerability discovery scenarios.'
    },
    {
      title: 'ISO/IEC 27001 & NIST Alignment',
      issuer: 'GRC Standards',
      detail: 'Proficient in aligning security controls with ISO 27001 information security standards and NIST SP 800-115 testing methodologies.'
    }
  ];

  return (
    <section id="about" className="py-24 bg-cream border-t border-navy/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-3">
            <span>About Me</span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-navy tracking-tight">
            Background & Research Focus
          </h2>
          <p className="font-sans text-base sm:text-lg text-navy/70 mt-3 max-w-2xl">
            Bridging technical vulnerability discovery, defensive operations, digital evidence recovery, and pragmatic security engineering.
          </p>
        </div>

        {/* Content Layout: 2 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Short Introduction & Professional Interests */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            
            {/* Narrative Card */}
            <div className="p-8 rounded-3xl bg-white border border-navy/10 shadow-soft">
              <h3 className="font-editorial text-2xl font-bold text-navy mb-4">
                The Security Mindset
              </h3>
              <div className="space-y-4 font-sans text-sm sm:text-base text-navy/75 leading-relaxed">
                <p>
                  I am a security professional and researcher currently pursuing my{' '}
                  <strong className="text-navy font-semibold">M.Sc. in Information Security and Digital Forensics</strong>{' '}
                  at Karunya Institute of Technology and Sciences.
                </p>
                <p>
                  My work focuses on identifying vulnerabilities before attackers do, understanding adversary mechanics through hands-on laboratory investigation, and designing automated security tools that reduce manual testing overhead.
                </p>
                <p>
                  From engineering custom Python web scanners to triaging Wazuh SIEM telemetry and parsing volatile memory dumps, I take an evidence-based approach to every security challenge.
                </p>
              </div>
            </div>

            {/* Professional Interests Grid */}
            <div>
              <h4 className="text-xs uppercase tracking-wider text-navy/70 font-bold mb-4">
                Core Professional Interests
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {professionalInterests.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div 
                      key={item.title}
                      className="p-5 rounded-2xl bg-white/70 border border-navy/10 hover:border-forest/30 hover:bg-white transition-all duration-200 shadow-soft-sm"
                    >
                      <div className="w-8 h-8 rounded-lg bg-forest/[0.08] text-forest flex items-center justify-center mb-3">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h5 className="font-sans font-bold text-sm text-navy mb-1.5">
                        {item.title}
                      </h5>
                      <p className="font-sans text-xs text-navy/65 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column: Visual Timeline & Highlighted Achievements */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            
            {/* Visual Timeline */}
            <div className="p-8 rounded-3xl bg-white border border-navy/10 shadow-soft">
              <h3 className="font-editorial text-2xl font-bold text-navy mb-6">
                Milestones & Experience
              </h3>

              <div className="relative pl-6 space-y-8 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-navy/10">
                {visualTimeline.map((item, idx) => (
                  <div key={item.title} className="relative group">
                    {/* Timeline Node */}
                    <div className="absolute -left-[27px] top-1.5 w-3 h-3 rounded-full bg-forest ring-4 ring-white" />
                    
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-xs font-semibold text-forest bg-forest/[0.08] px-2.5 py-0.5 rounded-full">
                        {item.period}
                      </span>
                      <span className="text-xs text-navy/50 font-medium">
                        {item.highlight}
                      </span>
                    </div>

                    <h4 className="font-sans font-bold text-base text-navy">
                      {item.title}
                    </h4>
                    <p className="font-sans text-xs font-medium text-navy/60 mb-1.5">
                      {item.organization}
                    </p>
                    <p className="font-sans text-xs sm:text-sm text-navy/70 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Highlighted Achievements Card */}
            <div className="p-8 rounded-3xl bg-beige-100 border border-navy/10 shadow-soft">
              <h4 className="font-sans font-bold text-sm uppercase tracking-wider text-navy/60 mb-4 flex items-center gap-2">
                <Award className="w-4 h-4 text-forest" />
                <span>Highlighted Achievements</span>
              </h4>

              <div className="space-y-4">
                {highlightedAchievements.map((ach) => (
                  <div 
                    key={ach.title}
                    className="p-4 rounded-xl bg-white border border-navy/10"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-sans font-bold text-sm text-navy">
                        {ach.title}
                      </span>
                      <span className="text-[11px] font-semibold text-forest bg-forest/[0.08] px-2 py-0.5 rounded-md">
                        {ach.issuer}
                      </span>
                    </div>
                    <p className="font-sans text-xs text-navy/70 leading-relaxed">
                      {ach.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
