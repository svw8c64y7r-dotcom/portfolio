import React from 'react';
import { Award, GraduationCap, CheckCircle2 } from 'lucide-react';
import { certificationsData } from '../data/certifications';

export const About: React.FC = () => {
  const completedCerts = certificationsData.filter(c => c.status === 'Completed');
  const inProgressCerts = certificationsData.filter(c => c.status !== 'Completed');

  return (
    <section id="about" className="py-20 lg:py-24 bg-cream border-t border-navy/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-3">
            About
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-navy tracking-tight">
            Background & Certifications
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Short Introduction (3-4 lines) + Education */}
          <div className="lg:col-span-7 p-8 rounded-3xl bg-white border border-navy/10 shadow-soft space-y-6">
            <p className="font-sans text-base sm:text-lg text-navy/85 leading-relaxed">
              I am pursuing an <strong className="text-navy font-semibold">M.Sc. in Information Security and Digital Forensics</strong> at Karunya Institute of Technology and Sciences (8.3 CGPA), building on hands-on experience in web penetration testing and competitive CTFs. My focus spans vulnerability assessment, penetration testing, security research, and Python automation.
            </p>

            <div className="pt-5 border-t border-navy/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-cream/70 border border-navy/10 flex items-start gap-3">
                <GraduationCap className="w-5 h-5 text-forest shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-sans font-bold text-sm text-navy">M.Sc. InfoSec & Digital Forensics</h3>
                  <p className="text-xs text-muted mt-0.5">Karunya Institute • 2025 – 2027 • 8.3 CGPA</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-cream/70 border border-navy/10 flex items-start gap-3">
                <GraduationCap className="w-5 h-5 text-forest shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-sans font-bold text-sm text-navy">B.Sc. InfoSec & Digital Forensics</h3>
                  <p className="text-xs text-muted mt-0.5">Karunya Institute • 2022 – 2025</p>
                </div>
              </div>
            </div>
          </div>

          {/* Compact Verified Certifications Subsection */}
          <div className="lg:col-span-5 p-8 rounded-3xl bg-white border border-navy/10 shadow-soft">
            <div className="flex items-center gap-2 mb-5">
              <Award className="w-5 h-5 text-forest" />
              <h3 className="font-editorial text-xl font-bold text-navy">
                Certifications & Training
              </h3>
            </div>

            <div className="space-y-3">
              {completedCerts.map((cert) => (
                <div
                  key={cert.id}
                  className="flex items-start justify-between gap-3 p-3 rounded-2xl bg-cream/60 border border-navy/10"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-navy leading-snug">{cert.title}</div>
                      <div className="text-xs text-muted mt-0.5">{cert.issuer}</div>
                    </div>
                  </div>
                  <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-forest/[0.08] text-forest shrink-0">
                    Completed
                  </span>
                </div>
              ))}

              {inProgressCerts.length > 0 && (
                <div className="pt-2 text-xs text-muted">
                  <span className="font-semibold text-navy/80">In Progress:</span>{' '}
                  {inProgressCerts.map(c => c.title).join(', ')}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
