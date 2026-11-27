import React from 'react';
import { Award, CheckCircle2, BookOpen, Clock } from 'lucide-react';
import { certificationsData } from '../data/certifications';

export const Certifications: React.FC = () => {
  const formalCertifications = certificationsData.filter(
    (c) => c.id === 'secops-sedp'
  );
  const coursesAndTraining = certificationsData.filter(
    (c) => c.id !== 'secops-sedp'
  );

  return (
    <section id="certifications" className="py-20 lg:py-24 bg-cream border-t border-navy/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-12 max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-3">
            Credentials & Learning
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-navy tracking-tight">
            Certifications & Professional Development
          </h2>
          <p className="font-sans text-base text-navy/75 mt-3">
            Verified certifications separated from technical courses and ongoing industry exam preparation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Completed Certifications */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest mb-2">
              <Award className="w-4 h-4" />
              <span>Completed Certification</span>
            </div>

            {formalCertifications.map((cert) => (
              <div
                key={cert.id}
                className="p-7 rounded-3xl bg-white border border-navy/10 shadow-soft"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-wider text-forest bg-forest/[0.08] border border-forest/15">
                    {cert.badgeType}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-forest">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{cert.status}</span>
                  </span>
                </div>

                <h3 className="font-editorial text-xl font-bold text-navy mb-1">
                  {cert.title}
                </h3>
                <p className="text-xs font-semibold text-muted mb-3">
                  Issuing Organization: <span className="text-navy">{cert.issuer}</span>
                </p>
                <p className="text-sm text-navy/80 leading-relaxed">
                  {cert.verificationNote}
                </p>
              </div>
            ))}
          </div>

          {/* Courses & Self-Learning */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy/70 mb-2">
              <BookOpen className="w-4 h-4 text-forest" />
              <span>Courses, Technical Training & Self-Learning</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {coursesAndTraining.map((course) => {
                const isDone = course.status === 'Completed';
                return (
                  <div
                    key={course.id}
                    className="p-6 rounded-3xl bg-white border border-navy/10 shadow-soft flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[11px] font-mono font-semibold text-navy/70">
                          {course.issuer}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full ${
                            isDone
                              ? 'bg-forest/[0.08] text-forest'
                              : 'bg-amber-50 text-amber-800 border border-amber-200'
                          }`}
                        >
                          {isDone ? (
                            <CheckCircle2 className="w-3 h-3" />
                          ) : (
                            <Clock className="w-3 h-3" />
                          )}
                          <span>{course.status}</span>
                        </span>
                      </div>

                      <h4 className="font-editorial text-lg font-bold text-navy mb-2 leading-snug">
                        {course.title}
                      </h4>
                      <p className="text-xs text-navy/75 leading-relaxed">
                        {course.verificationNote}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
