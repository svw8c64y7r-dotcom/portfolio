import React from 'react';
import { Building2, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { experienceData } from '../data/experience';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 lg:py-24 bg-cream border-t border-navy/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-3">
            Experience
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-navy tracking-tight">
            Professional Experience
          </h2>
        </div>

        {/* Clean Timeline */}
        <div className="relative pl-6 sm:pl-8 border-l-2 border-forest/25 space-y-8 max-w-4xl">
          {experienceData.map((exp, idx) => (
            <div key={idx} className="relative">
              {/* Timeline Node */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-7 w-3.5 h-3.5 rounded-full bg-forest ring-4 ring-cream" />

              <div className="p-7 sm:p-8 rounded-3xl bg-white border border-navy/10 shadow-soft">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-navy/10">
                  <div>
                    <h3 className="font-editorial text-2xl font-bold text-navy">
                      {exp.position}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted mt-1.5">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-forest">
                        <Building2 className="w-4 h-4" />
                        {exp.company}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cream border border-navy/10 text-xs font-mono text-navy/80 self-start sm:self-center">
                    <Calendar className="w-3.5 h-3.5 text-forest" />
                    {exp.duration}
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {exp.responsibilities.map((item, rIdx) => (
                    <li key={rIdx} className="flex items-start gap-2.5 text-sm text-navy/80 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {exp.toolsUsed && exp.toolsUsed.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-navy/10 flex flex-wrap gap-2">
                    {exp.toolsUsed.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1 rounded-full bg-cream border border-navy/10 text-xs font-mono text-navy/80"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
