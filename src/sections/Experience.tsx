import React from 'react';
import { Building2, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { experienceData } from '../data/experience';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 lg:py-24 bg-cream border-t border-navy/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-12 max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-3">
            Experience
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-navy tracking-tight">
            Professional Experience
          </h2>
          <p className="font-sans text-base text-navy/75 mt-3">
            Industry security engineering experience focused on manual web application VAPT, risk reporting, and developer remediation support.
          </p>
        </div>

        {/* Clean Timeline */}
        <div className="relative pl-6 sm:pl-8 border-l-2 border-forest/25 space-y-8 max-w-4xl">
          {experienceData.map((exp, idx) => (
            <div key={idx} className="relative">
              {/* Timeline Node */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-7 w-3.5 h-3.5 rounded-full bg-forest ring-4 ring-cream" />

              <div className="p-7 sm:p-9 rounded-3xl bg-white border border-navy/10 shadow-soft">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-navy/10">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-navy">
                        {exp.position}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold">
                        {exp.badge}
                      </span>
                    </div>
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

                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cream border border-navy/10 text-xs font-mono text-navy/85 self-start sm:self-center">
                    <Calendar className="w-3.5 h-3.5 text-forest" />
                    {exp.duration}
                  </span>
                </div>

                {/* Role Context */}
                <p className="mt-5 font-sans text-sm text-navy/80 leading-relaxed">
                  Executed end-to-end web application security assessments in a production engineering environment, combining manual exploitation techniques with clear technical communication to help development teams resolve vulnerabilities before release.
                </p>

                {/* Responsibilities & Contributions */}
                <div className="mt-5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-navy/70 mb-3">
                    Key Responsibilities & Contributions
                  </h4>
                  <ul className="space-y-2.5">
                    {exp.responsibilities.map((item, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2.5 text-sm text-navy/85 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Practical Exposure & Technologies */}
                {exp.toolsUsed && exp.toolsUsed.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-navy/10">
                    <span className="text-xs font-bold uppercase tracking-wider text-navy/70 block mb-2.5">
                      Technologies & Methodologies Applied
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {exp.toolsUsed.map((tool) => (
                        <span
                          key={tool}
                          className="px-3 py-1 rounded-full bg-cream border border-navy/10 text-xs font-mono text-navy/85"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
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
