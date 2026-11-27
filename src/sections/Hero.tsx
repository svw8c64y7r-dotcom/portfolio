import React from 'react';
import { ArrowRight, Download, Mail, Github, Linkedin } from 'lucide-react';
import { personalData } from '../data/personal';
import { useSound } from '../context/SoundContext';

export const Hero: React.FC = () => {
  const { playClick } = useSound();

  const verifiedHighlights = [
    { label: 'Education', value: 'M.Sc. InfoSec & DFIR', sub: '8.3 CGPA • Karunya Institute' },
    { label: 'CTF Standing', value: '4th Place & Top 50', sub: 'International & DEFCON CTF' },
    { label: 'Experience', value: 'Pitowings', sub: 'Cyber Security Engineer (2025)' },
    { label: 'Case Studies', value: '4 Core Projects', sub: 'Scanner, CyberTwin, VAPT, SOC/DFIR' },
  ];

  return (
    <section
      id="home"
      className="relative flex items-center pt-24 pb-12 lg:pt-28 lg:pb-16 bg-cream overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-[460px] h-[460px] bg-forest/[0.04] rounded-full blur-3xl pointer-events-none -translate-y-1/3 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[380px] h-[380px] bg-lime-accent/[0.06] rounded-full blur-3xl pointer-events-none translate-y-1/3 -translate-x-1/4" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/[0.08] border border-forest/15 mb-4">
              <span className="w-2 h-2 rounded-full bg-lime-accent" />
              <span className="text-xs font-semibold tracking-wide text-forest uppercase">
                Cybersecurity Portfolio • VAPT & Research
              </span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-navy leading-[1.08] mb-3">
              Sri Ragav Surya A.
            </h1>

            <h2 className="font-sans text-base sm:text-xl font-semibold text-forest mb-4 tracking-tight">
              Cybersecurity Engineer | VAPT | Security Research | Python Automation
            </h2>

            <p className="font-sans text-sm sm:text-base text-navy/85 leading-relaxed max-w-2xl mb-6">
              M.Sc. Information Security & Digital Forensics researcher with industry VAPT experience at Pitowings. I specialize in manual web penetration testing, Python-based security automation, and forensic/SOC threat analysis to identify vulnerabilities and build practical defenses.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 mb-6 w-full sm:w-auto">
              <a
                href="#projects"
                onClick={() => playClick && playClick()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-forest text-cream font-medium text-sm hover:bg-forest-900 transition-all shadow-soft group"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="/resume/Sri_Ragav_Surya_Resume.pdf"
                download="Sri_Ragav_Surya_Resume.pdf"
                onClick={() => playClick && playClick()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-navy font-medium text-sm border border-navy/15 hover:border-forest/40 hover:bg-forest/[0.04] transition-all shadow-soft-sm"
              >
                <Download className="w-4 h-4 text-forest" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                onClick={() => playClick && playClick()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-navy/85 hover:text-forest font-medium text-sm transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-5 pt-4 border-t border-navy/10 w-full">
              <span className="text-xs uppercase tracking-wider text-muted font-bold">
                Profiles
              </span>
              <a
                href={personalData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClick && playClick()}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-navy/80 hover:text-forest transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={personalData.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClick && playClick()}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-navy/80 hover:text-forest transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean Editorial Portrait */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative w-full max-w-xs sm:max-w-sm">
              <div className="relative rounded-3xl overflow-hidden bg-white p-2.5 shadow-soft-xl border border-navy/10">
                <div className="relative aspect-[4/4.5] rounded-2xl overflow-hidden bg-beige-100">
                  <img
                    src="/assets/profile.jpg"
                    alt="Sri Ragav Surya A."
                    className="w-full h-full object-cover object-top filter contrast-[1.02]"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-white/95 backdrop-blur-md border border-white/70 shadow-sm flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-navy">M.Sc. InfoSec & Digital Forensics</p>
                      <p className="text-[11px] text-muted">Coimbatore, India • Open to Roles</p>
                    </div>
                    <span className="w-2.5 h-2.5 rounded-full bg-lime-accent shrink-0" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Verified Highlights Strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {verifiedHighlights.map((stat) => (
            <div
              key={stat.label}
              className="p-4 rounded-2xl bg-white border border-navy/10 shadow-soft-sm"
            >
              <span className="text-[10px] font-semibold uppercase tracking-wider text-forest block mb-0.5">
                {stat.label}
              </span>
              <div className="font-editorial text-lg font-bold text-navy">{stat.value}</div>
              <div className="text-[11px] text-muted mt-0.5">{stat.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
