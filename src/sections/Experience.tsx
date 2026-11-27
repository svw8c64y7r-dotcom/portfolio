import React from 'react';
import { Building2, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { experienceData } from '../data/experience';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-14 lg:py-16 bg-cream border-t border-navy/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-8">
          <span className="inline-block px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-2">
            Experience
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-navy tracking-tight">
            Professional Experience
          </h2>
        </div>

        <div className="relative pl-6 sm:pl-8 border-l-2 border-forest/25 max-w-4xl">
          {experienceData.map((exp, idx) => (
            <div key={idx} className="relative">
              <div className="absolute -left-[31px] sm:-left-[39px] top-6 w-3.5 h-3.5 rounded-full bg-forest ring-4 ring-cream" />

              <div className="p-6 sm:p-8 rounded-3xl bg-white border border-navy/10 shadow-soft">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-navy/10">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-editorial text-2xl font-bold text-navy">
                        {exp.position}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold">
                        {exp.badge}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted mt-1">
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

                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cream border border-navy/10 text-xs font-mono text-navy/85 self-start sm:self-center">
                    <Calendar className="w-3.5 h-3.5 text-forest" />
                    {exp.duration}
                  </span>
                </div>

                <ul className="mt-4 space-y-2">
                  {exp.responsibilities.map((item, rIdx) => (
                    <li key={rIdx} className="flex items-start gap-2.5 text-sm text-navy/85 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {exp.toolsUsed && exp.toolsUsed.length > 0 && (
                  <div className="mt-5 pt-4 border-t border-navy/10 flex flex-wrap gap-1.5">
                    {exp.toolsUsed.map((tool) => (
                      <span
                        key={tool}
                        className="px-2.5 py-1 rounded-full bg-cream border border-navy/10 text-xs font-mono text-navy/85"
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
