import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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

const cardVariant = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 },
  }),
};

export const Achievements: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'achievements' | 'education' | 'certifications'>('achievements');
  const { playClick } = useSound();

  const formalCerts = certificationsData.filter((c) => c.id === 'secops-sedp');
  const courses = certificationsData.filter((c) => c.id !== 'secops-sedp');

  const tabs = [
    { id: 'achievements', label: 'Achievements & CTFs', icon: Trophy },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'certifications', label: 'Certifications', icon: Award },
  ];

  return (
    <section
      id="achievements"
      className="py-16 lg:py-24 scroll-mt-20"
      style={{ background: '#10110F', borderTop: '1px solid rgba(245,243,237,0.06)' }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <span
              className="inline-block px-3 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ background: 'rgba(185,161,106,0.1)', border: '1px solid rgba(185,161,106,0.2)', color: '#B9A16A' }}
            >
              Credentials & Recognition
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight" style={{ color: '#F5F3ED' }}>
              Achievements, Education<br />& Certifications
            </h2>
          </div>

          {/* Tab Switcher */}
          <div
            className="flex flex-wrap gap-2 p-1.5 rounded-full self-start md:self-end"
            style={{ background: '#191B18', border: '1px solid rgba(245,243,237,0.07)' }}
          >
            {tabs.map((tab) => {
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
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-250"
                  style={isActive
                    ? { background: '#B9A16A', color: '#10110F' }
                    : { background: 'transparent', color: '#DDD9D0' }
                  }
                  onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.color = '#F5F3ED'; }}
                  onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.color = '#DDD9D0'; }}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'achievements' && (
            <motion.div
              key="achievements"
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              {achievementsData.map((item, i) => (
                <motion.div
                  key={item.id}
                  custom={i}
                  variants={cardVariant}
                  initial="hidden"
                  animate="show"
                  className="p-6 sm:p-7 rounded-2xl flex flex-col justify-between transition-all duration-300"
                  style={{ background: '#191B18', border: '1px solid rgba(245,243,237,0.07)' }}
                  whileHover={{
                    borderColor: 'rgba(185,161,106,0.3)',
                    y: -3,
                    boxShadow: '0 20px 40px -10px rgba(0,0,0,0.5)',
                    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                        style={{ background: 'rgba(185,161,106,0.1)', color: '#B9A16A' }}
                      >
                        <Trophy className="w-5 h-5" />
                      </div>
                      <span
                        className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold"
                        style={{ background: 'rgba(185,161,106,0.1)', border: '1px solid rgba(185,161,106,0.2)', color: '#B9A16A' }}
                      >
                        {item.rankBadge}
                      </span>
                    </div>

                    <h3 className="font-editorial text-xl font-bold mb-2 leading-snug" style={{ color: '#F5F3ED' }}>
                      {item.title}
                    </h3>

                    <div className="flex items-center gap-1.5 text-xs mb-3">
                      <Flag className="w-3.5 h-3.5 shrink-0" style={{ color: '#B9A16A' }} />
                      <span className="font-medium" style={{ color: '#DDD9D0' }}>{item.issuerOrHost}</span>
                    </div>

                    <p className="text-xs sm:text-sm leading-relaxed mb-4" style={{ color: '#B8B4AA' }}>
                      {item.description}
                    </p>
                  </div>

                  {item.platformsOrTopics && (
                    <div className="pt-3 flex flex-wrap gap-1.5" style={{ borderTop: '1px solid rgba(245,243,237,0.06)' }}>
                      {item.platformsOrTopics.map((topic) => (
                        <span
                          key={topic}
                          className="px-2.5 py-0.5 rounded-lg text-[11px] font-mono"
                          style={{ background: 'rgba(245,243,237,0.04)', border: '1px solid rgba(245,243,237,0.07)', color: '#B8B4AA' }}
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'education' && (
            <motion.div
              key="education"
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              {educationData.map((edu, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  variants={cardVariant}
                  initial="hidden"
                  animate="show"
                  className="p-6 sm:p-7 rounded-2xl flex flex-col justify-between"
                  style={{ background: '#191B18', border: '1px solid rgba(245,243,237,0.07)' }}
                >
                  <div>
                    <div
                      className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4"
                      style={{ borderBottom: '1px solid rgba(245,243,237,0.07)' }}
                    >
                      <div>
                        <span className="text-[11px] font-mono font-bold uppercase tracking-widest" style={{ color: '#B9A16A' }}>
                          {edu.level} · {edu.cgpa}
                        </span>
                        <h3 className="font-editorial text-xl font-bold mt-1" style={{ color: '#F5F3ED' }}>{edu.degree}</h3>
                        <div className="flex items-center gap-1.5 text-xs mt-1">
                          <Building2 className="w-3.5 h-3.5" style={{ color: '#B9A16A' }} />
                          <span style={{ color: '#DDD9D0' }}>{edu.institution}</span>
                        </div>
                      </div>
                      <span
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono self-start"
                        style={{ background: 'rgba(245,243,237,0.04)', border: '1px solid rgba(245,243,237,0.07)', color: '#DDD9D0' }}
                      >
                        <Calendar className="w-3.5 h-3.5" style={{ color: '#B9A16A' }} />
                        {edu.duration}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {edu.highlights?.map((subj) => (
                        <span
                          key={subj}
                          className="px-2.5 py-1 rounded-lg text-xs font-mono"
                          style={{ background: 'rgba(245,243,237,0.04)', border: '1px solid rgba(245,243,237,0.07)', color: '#DDD9D0' }}
                        >
                          {subj}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'certifications' && (
            <motion.div
              key="certifications"
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="lg:col-span-4 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: '#B9A16A' }}>
                  Completed Certification
                </h3>
                {formalCerts.map((cert) => (
                  <div
                    key={cert.id}
                    className="p-6 rounded-2xl"
                    style={{ background: '#191B18', border: '1px solid rgba(185,161,106,0.15)' }}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold"
                        style={{ background: 'rgba(185,161,106,0.1)', color: '#B9A16A' }}
                      >
                        {cert.badgeType}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium" style={{ color: '#A3B18A' }}>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {cert.status}
                      </span>
                    </div>
                    <h4 className="font-editorial text-lg font-bold mb-1" style={{ color: '#F5F3ED' }}>{cert.title}</h4>
                    <p className="text-xs mb-2" style={{ color: '#B8B4AA' }}>Issued by {cert.issuer}</p>
                    <p className="text-xs leading-relaxed" style={{ color: '#DDD9D0' }}>{cert.verificationNote}</p>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-8 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: '#B8B4AA' }}>
                  Courses & Ongoing Exam Preparation
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {courses.map((course, i) => {
                    const isDone = course.status === 'Completed';
                    return (
                      <motion.div
                        key={course.id}
                        custom={i}
                        variants={cardVariant}
                        initial="hidden"
                        animate="show"
                        className="p-5 rounded-2xl"
                        style={{ background: '#191B18', border: '1px solid rgba(245,243,237,0.07)' }}
                      >
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-[11px] font-mono" style={{ color: '#B8B4AA' }}>{course.issuer}</span>
                          <span
                            className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full"
                            style={isDone
                              ? { background: 'rgba(185,161,106,0.1)', color: '#B9A16A' }
                              : { background: 'rgba(163,177,138,0.1)', color: '#A3B18A' }
                            }
                          >
                            {isDone ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                            {course.status}
                          </span>
                        </div>
                        <h4 className="font-editorial text-base font-bold mb-1" style={{ color: '#F5F3ED' }}>{course.title}</h4>
                        <p className="text-xs leading-relaxed" style={{ color: '#B8B4AA' }}>{course.verificationNote}</p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
