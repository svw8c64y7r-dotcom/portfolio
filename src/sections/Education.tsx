import React from 'react';
import { 
  GraduationCap, 
  Calendar, 
  Award, 
  Building2,
  CheckCircle2
} from 'lucide-react';
import { educationData } from '../data/education';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 bg-cream border-t border-navy/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-3">
            <span>Academic Qualifications</span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-navy tracking-tight">
            Education & Degrees
          </h2>
          <p className="font-sans text-base sm:text-lg text-navy/70 mt-3 max-w-2xl">
            Specialized academic qualifications in Information Security, Cryptography, and Digital Forensics.
          </p>
        </div>

        {/* Education Timeline */}
        <div className="max-w-4xl mx-auto space-y-8">
          {educationData.map((edu, idx) => {
            return (
              <div 
                key={idx}
                className="p-8 sm:p-10 rounded-3xl bg-white border border-navy/10 shadow-soft hover:shadow-card-hover transition-all duration-300"
              >
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-navy/10">
                  <div>
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold uppercase tracking-wider">
                        {edu.level} Degree
                      </span>
                      <span className="text-xs font-semibold text-navy/60 bg-beige-50 px-2.5 py-0.5 rounded-full border border-navy/10">
                        {edu.cgpa}
                      </span>
                    </div>

                    <h3 className="font-editorial text-2xl font-bold text-navy mt-2">
                      {edu.degree}
                    </h3>

                    <div className="flex items-center gap-2 text-xs sm:text-sm text-navy/60 font-sans mt-1">
                      <Building2 className="w-4 h-4 text-forest" />
                      <span>{edu.institution}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-beige-50 border border-navy/10 text-xs font-mono text-navy/70 self-start sm:self-center">
                    <Calendar className="w-3.5 h-3.5 text-forest" />
                    <span>{edu.duration}</span>
                  </div>
                </div>

                {/* Core Courses / Highlights */}
                <div className="mt-6">
                  <h4 className="text-xs uppercase tracking-wider font-bold text-navy/70 mb-3">
                    Coursework & Technical Focus:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {edu.highlights?.map((subj, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-3 py-1 rounded-lg text-xs font-mono bg-beige-50 border border-navy/10 text-navy/80"
                      >
                        {subj}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
