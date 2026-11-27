import React from 'react';
import { 
  ArrowRight, 
  Download, 
  Github, 
  Linkedin, 
  Mail, 
  ShieldCheck, 
  Award,
  Terminal,
  FileText,
  Lock,
  Compass
} from 'lucide-react';
import { personalData } from '../data/personal';
import { useSound } from '../context/SoundContext';

interface HeroProps {
  onOpenResumeModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResumeModal }) => {
  const { playClick, playModalOpen } = useSound();

  const handleResumeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (playModalOpen) playModalOpen();
    if (onOpenResumeModal) {
      onOpenResumeModal();
    } else {
      window.open('/resume/Sri_Ragav_Surya_Resume.pdf', '_blank');
    }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-[92vh] flex items-center pt-28 pb-16 lg:pt-36 lg:pb-24 bg-cream overflow-hidden"
    >
      {/* Subtle organic editorial backdrop gradient */}
      <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-forest/[0.04] rounded-full blur-3xl pointer-events-none -translate-y-1/3 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-lime-accent/[0.05] rounded-full blur-3xl pointer-events-none translate-y-1/3 -translate-x-1/4" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Headline, Typography, Copy, CTAs, Socials */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Small Introductory Label */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest/[0.07] border border-forest/15 mb-6">
              <span className="w-2 h-2 rounded-full bg-forest animate-pulse" />
              <span className="text-xs font-semibold tracking-wide text-forest uppercase">
                Security Engineering & Research
              </span>
            </div>

            {/* My Name: Large Elegant Typography */}
            <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-navy leading-[1.08] mb-4">
              Sri Ragav Surya
            </h1>

            {/* Professional Headline / Subheadline */}
            <h2 className="font-sans text-xl sm:text-2xl lg:text-3xl font-medium text-navy/80 mb-6 tracking-tight">
              Cybersecurity Professional & <span className="text-forest font-semibold">Security Researcher</span>
            </h2>

            {/* Supporting Text with Forest Green Selected Highlights */}
            <p className="font-sans text-base sm:text-lg text-navy/70 leading-relaxed max-w-2xl mb-8">
              I explore{' '}
              <span className="text-forest font-semibold underline decoration-forest/30 underline-offset-4">
                vulnerabilities
              </span>
              , build{' '}
              <span className="text-forest font-semibold underline decoration-forest/30 underline-offset-4">
                security tools
              </span>
              , investigate{' '}
              <span className="text-forest font-semibold underline decoration-forest/30 underline-offset-4">
                digital threats
              </span>{' '}
              and work toward making digital systems{' '}
              <span className="text-forest font-semibold underline decoration-forest/30 underline-offset-4">
                more secure
              </span>
              .
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto">
              <a
                href="#projects"
                onClick={() => playClick && playClick()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-forest text-cream font-medium text-sm tracking-wide hover:bg-forest-900 transition-all duration-200 shadow-soft-lg hover:shadow-card-hover group"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <button
                type="button"
                onClick={handleResumeClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-navy font-medium text-sm tracking-wide border border-navy/15 hover:border-forest/40 hover:bg-forest/[0.04] transition-all duration-200 shadow-soft"
              >
                <Download className="w-4 h-4 text-forest" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Social Links & Trust Indicators */}
            <div className="flex items-center gap-5 pt-6 border-t border-navy/10 w-full">
              <span className="text-xs uppercase tracking-wider text-navy/70 font-bold">
                Connect
              </span>

              <a
                href={personalData.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClick && playClick()}
                className="inline-flex items-center gap-2 text-xs font-medium text-navy/70 hover:text-forest transition-colors"
                aria-label="GitHub profile"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <a
                href={personalData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClick && playClick()}
                className="inline-flex items-center gap-2 text-xs font-medium text-navy/70 hover:text-forest transition-colors"
                aria-label="LinkedIn profile"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${personalData.email}`}
                onClick={() => playClick && playClick()}
                className="inline-flex items-center gap-2 text-xs font-medium text-navy/70 hover:text-forest transition-colors"
                aria-label="Email Sri Ragav Surya"
              >
                <Mail className="w-4 h-4" />
                <span>Email</span>
              </a>
            </div>

          </div>

          {/* Right Column: Visually Interesting Composition */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-md">
              
              {/* Main Editorial Image Frame */}
              <div className="relative rounded-3xl overflow-hidden bg-white p-3.5 shadow-soft-xl border border-navy/10">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-beige-100">
                  <img
                    src="/assets/profile.jpg"
                    alt="Sri Ragav Surya"
                    className="w-full h-full object-cover object-top filter contrast-[1.03] transition-transform duration-700 hover:scale-[1.02]"
                    loading="eager"
                  />
                  {/* Subtle editorial warm gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent opacity-60" />
                  
                  {/* Bottom caption pill inside image */}
                  <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-white/90 backdrop-blur-md border border-white/60 shadow-sm flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-navy">M.Sc. InfoSec & Digital Forensics</p>
                      <p className="text-[11px] text-navy/60">Karunya Institute • 8.3 CGPA</p>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-forest" />
                  </div>
                </div>
              </div>

              {/* Top-Right Floating Achievement Badge */}
              <div className="absolute -top-4 -right-4 sm:-right-6 bg-white rounded-2xl p-3.5 shadow-soft-lg border border-navy/10 flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-500">
                <div className="w-10 h-10 rounded-xl bg-forest/[0.09] text-forest flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5 text-forest" />
                </div>
                <div>
                  <div className="text-xs font-bold text-navy leading-none">4th Place</div>
                  <div className="text-[11px] text-navy/60 mt-0.5">International CTF</div>
                </div>
              </div>

              {/* Bottom-Left Floating Skill Badge */}
              <div className="absolute -bottom-5 -left-4 sm:-left-6 bg-white rounded-2xl p-3.5 shadow-soft-lg border border-navy/10 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="w-10 h-10 rounded-xl bg-forest/[0.09] text-forest flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-forest" />
                </div>
                <div>
                  <div className="text-xs font-bold text-navy leading-none">DEFCON CTF</div>
                  <div className="text-[11px] text-navy/60 mt-0.5">Top 50 Global Standing</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
