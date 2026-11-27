import React from 'react';
import { 
  Award, 
  CheckCircle2, 
  Clock, 
  ShieldCheck,
  FileCheck
} from 'lucide-react';
import { certificationsData } from '../data/certifications';
import { useSound } from '../context/SoundContext';

export const Certifications: React.FC = () => {
  const { playClick } = useSound();

  return (
    <section id="certifications" className="py-24 bg-cream border-t border-navy/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-3">
            <span>Verified Credentials</span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-navy tracking-tight">
            Certifications & Training
          </h2>
          <p className="font-sans text-base sm:text-lg text-navy/70 mt-3 max-w-2xl">
            Professional certifications, coursework credentials, and specialized engineering training.
          </p>
        </div>

        {/* Clean Verified Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificationsData.map((cert) => {
            const isCompleted = cert.status === 'Completed' || cert.status === 'Verified';

            return (
              <div
                key={cert.id}
                className="p-7 sm:p-8 rounded-3xl bg-white border border-navy/10 shadow-soft hover:shadow-card-hover hover:border-forest/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Status & Badge Type */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-wider text-forest bg-forest/[0.08] border border-forest/15">
                      {cert.badgeType}
                    </span>

                    <span className={`inline-flex items-center gap-1.5 text-xs font-mono font-medium px-2.5 py-0.5 rounded-full ${
                      isCompleted
                        ? 'text-forest bg-forest/[0.08]'
                        : 'text-amber-700 bg-amber-50'
                    }`}>
                      {isCompleted ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-forest" />
                          <span>Verified</span>
                        </>
                      ) : (
                        <>
                          <Clock className="w-3.5 h-3.5 text-amber-600" />
                          <span>{cert.status}</span>
                        </>
                      )}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-editorial text-xl font-bold text-navy mb-1.5 leading-snug">
                    {cert.title}
                  </h3>

                  {/* Issuer */}
                  <p className="font-sans text-xs font-medium text-navy/60 mb-4">
                    Issued by: <strong className="text-navy">{cert.issuer}</strong>
                  </p>

                  {/* Verification Note */}
                  <p className="font-sans text-xs text-navy/70 leading-relaxed mb-6">
                    {cert.verificationNote}
                  </p>
                </div>

                {/* Card Footer Status */}
                <div className="pt-4 border-t border-navy/10 flex items-center justify-between text-xs">
                  <span className="text-[11px] font-mono text-navy/70">Curriculum Audit</span>
                  <span className="text-xs font-semibold text-forest flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verified</span>
                  </span>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
