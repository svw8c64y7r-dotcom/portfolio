import React, { useState } from 'react';
import { Mail, Linkedin, Github, Download, ArrowUpRight, Copy, Check, FileText } from 'lucide-react';
import { personalData } from '../data/personal';
import { useSound } from '../context/SoundContext';

interface ContactProps {
  onOpenResumeModal?: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenResumeModal }) => {
  const [copied, setCopied] = useState(false);
  const { playClick, playModalOpen } = useSound();

  const handleCopyEmail = () => {
    if (playClick) playClick();
    navigator.clipboard.writeText(personalData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-20 lg:py-24 bg-cream border-t border-navy/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-3">
            Contact
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-navy tracking-tight">
            Let’s Connect
          </h2>
          <p className="font-sans text-base sm:text-lg text-navy/75 mt-3">
            Open to Cybersecurity Engineer, VAPT, and Python Security Automation roles. Reach out directly through any of the channels below.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Email Card */}
          <div className="p-6 rounded-3xl bg-white border border-navy/10 shadow-soft hover:border-forest/30 transition-all flex flex-col justify-between gap-5">
            <div>
              <div className="w-10 h-10 rounded-xl bg-forest/[0.08] text-forest flex items-center justify-center mb-4">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="font-editorial text-lg font-bold text-navy">Email</h3>
              <a
                href={`mailto:${personalData.email}`}
                className="text-xs sm:text-sm text-navy/75 hover:text-forest transition-colors break-all mt-1 block"
              >
                {personalData.email}
              </a>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-cream hover:bg-forest/[0.08] border border-navy/10 text-xs font-semibold text-navy transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-forest" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Email'}</span>
            </button>
          </div>

          {/* LinkedIn Card */}
          <a
            href={personalData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playClick && playClick()}
            className="p-6 rounded-3xl bg-white border border-navy/10 shadow-soft hover:shadow-card-hover hover:border-forest/30 transition-all flex flex-col justify-between gap-5 group"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-forest/[0.08] text-forest flex items-center justify-center mb-4">
                <Linkedin className="w-5 h-5" />
              </div>
              <h3 className="font-editorial text-lg font-bold text-navy group-hover:text-forest transition-colors">
                LinkedIn
              </h3>
              <p className="text-xs sm:text-sm text-muted mt-1">
                /in/sri-ragav-surya
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest">
              <span>Connect</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>

          {/* GitHub Card */}
          <a
            href={personalData.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playClick && playClick()}
            className="p-6 rounded-3xl bg-white border border-navy/10 shadow-soft hover:shadow-card-hover hover:border-forest/30 transition-all flex flex-col justify-between gap-5 group"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-forest/[0.08] text-forest flex items-center justify-center mb-4">
                <Github className="w-5 h-5" />
              </div>
              <h3 className="font-editorial text-lg font-bold text-navy group-hover:text-forest transition-colors">
                GitHub
              </h3>
              <p className="text-xs sm:text-sm text-muted mt-1">
                @svw8c64y7r-dotcom
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest">
              <span>View Repositories</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>

          {/* Resume Download Card */}
          <div className="p-6 rounded-3xl bg-white border border-navy/10 shadow-soft hover:border-forest/30 transition-all flex flex-col justify-between gap-5">
            <div>
              <div className="w-10 h-10 rounded-xl bg-forest/[0.08] text-forest flex items-center justify-center mb-4">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="font-editorial text-lg font-bold text-navy">Resume</h3>
              <p className="text-xs sm:text-sm text-muted mt-1">
                PDF Format • Updated 2026
              </p>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="/resume/Sri_Ragav_Surya_Resume.pdf"
                download="Sri_Ragav_Surya_Resume.pdf"
                onClick={() => playClick && playClick()}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-forest hover:bg-forest-900 text-cream text-xs font-semibold transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </a>
              {onOpenResumeModal && (
                <button
                  type="button"
                  onClick={() => {
                    if (playModalOpen) playModalOpen();
                    onOpenResumeModal();
                  }}
                  className="px-3 py-2 rounded-full bg-cream hover:bg-beige-200 border border-navy/10 text-xs font-semibold text-navy transition-colors"
                >
                  View
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
