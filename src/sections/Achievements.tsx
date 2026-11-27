import React, { useState } from 'react';
import {
  Trophy,
  Flag,
  GraduationCap,
  Award,
  CheckCircle2,
  Clock,
  Building2,
  Calendar,
} from 'lucide-react';
import { achievementsData } from '../data/achievements';
import { educationData } from '../data/education';
import { certificationsData } from '../data/certifications';
import { useSound } from '../context/SoundContext';

export const Achievements: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'achievements' | 'education' | 'certifications'>('achievements');
  const { playClick } = useSound();

  const formalCerts = certificationsData.filter((c) => c.id === 'secops-sedp');
  const courses = certificationsData.filter((c) => c.id !== 'secops-sedp');

  return (
    <section id="achievements" className="py-14 lg:py-16 bg-cream border-t border-navy/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-2">
              Credentials & Recognition
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-navy tracking-tight">
              Achievements, Education & Certifications
            </h2>
          </div>

          {/* Interactive Switcher Tabs */}
          <div className="flex flex-wrap gap-2 self-start md:self-end">
            {[
              { id: 'achievements', label: 'Achievements & CTFs', icon: Trophy },
              { id: 'education', label: 'Education', icon: GraduationCap },
              { id: 'certifications', label: 'Certifications & Courses', icon: Award },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    if (playClick) playClick();
                    setActiveTab(tab.id as 'achievements' | 'education' | 'certifications');
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-forest text-cream shadow-soft-sm'
                      : 'bg-white text-navy/80 hover:text-navy border border-navy/10'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 1: Achievements & Competitions */}
        {activeTab === 'achievements' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievementsData.map((item) => (
              <div
                key={item.id}
                className="p-6 sm:p-7 rounded-3xl bg-white border border-navy/10 shadow-soft hover:border-forest/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-forest/[0.08] text-forest flex items-center justify-center shrink-0">
                      <Trophy className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold text-forest bg-forest/[0.08] border border-forest/15">
                      {item.rankBadge}
                    </span>
                  </div>

                  <h3 className="font-editorial text-xl font-bold text-navy mb-1.5 leading-snug">
                    {item.title}
                  </h3>

                  <div className="flex items-center gap-1.5 text-xs text-muted mb-3">
                    <Flag className="w-3.5 h-3.5 text-forest shrink-0" />
                    <span className="font-medium text-navy/80">{item.issuerOrHost}</span>
                  </div>

                  <p className="font-sans text-xs sm:text-sm text-navy/80 leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                {item.platformsOrTopics && (
                  <div className="pt-3 border-t border-navy/10 flex flex-wrap gap-1.5">
                    {item.platformsOrTopics.map((topic) => (
                      <span
                        key={topic}
                        className="px-2.5 py-0.5 rounded-lg bg-cream border border-navy/10 text-[11px] font-mono text-navy/85"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Education */}
        {activeTab === 'education' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {educationData.map((edu, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-7 rounded-3xl bg-white border border-navy/10 shadow-soft flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-navy/10">
                    <div>
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-forest">
                        {edu.level} • {edu.cgpa}
                      </span>
                      <h3 className="font-editorial text-xl font-bold text-navy mt-1">{edu.degree}</h3>
                      <div className="flex items-center gap-1.5 text-xs text-muted mt-1">
                        <Building2 className="w-3.5 h-3.5 text-forest" />
                        <span>{edu.institution}</span>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cream border border-navy/10 text-xs font-mono text-navy/80 self-start">
                      <Calendar className="w-3.5 h-3.5 text-forest" />
                      {edu.duration}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {edu.highlights?.map((subj) => (
                      <span
                        key={subj}
                        className="px-2.5 py-1 rounded-lg bg-cream border border-navy/10 text-xs font-mono text-navy/85"
                      >
                        {subj}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Certifications & Courses */}
        {activeTab === 'certifications' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-forest">
                Completed Certification
              </h3>
              {formalCerts.map((cert) => (
                <div key={cert.id} className="p-6 rounded-3xl bg-white border border-navy/10 shadow-soft">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold text-forest bg-forest/[0.08]">
                      {cert.badgeType}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-forest">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {cert.status}
                    </span>
                  </div>
                  <h4 className="font-editorial text-lg font-bold text-navy mb-1">{cert.title}</h4>
                  <p className="text-xs text-muted mb-2">Issued by {cert.issuer}</p>
                  <p className="text-xs text-navy/80 leading-relaxed">{cert.verificationNote}</p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-8 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-navy/70">
                Courses & Ongoing Exam Preparation
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {courses.map((course) => {
                  const isDone = course.status === 'Completed';
                  return (
                    <div key={course.id} className="p-5 rounded-3xl bg-white border border-navy/10 shadow-soft">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-mono text-muted">{course.issuer}</span>
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full ${
                            isDone ? 'bg-forest/[0.08] text-forest' : 'bg-amber-50 text-amber-800'
                          }`}
                        >
                          {isDone ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                          {course.status}
                        </span>
                      </div>
                      <h4 className="font-editorial text-base font-bold text-navy mb-1">{course.title}</h4>
                      <p className="text-xs text-navy/75 leading-relaxed">{course.verificationNote}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
