import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  Github,
  FileText,
  ArrowLeft,
  ChevronRight,
  Shield,
  Briefcase,
  CheckCircle2,
  Layers,
} from 'lucide-react';
import { SECTION_CONTENT, ProjectCard } from './SectionContent';
import { ProjectPreview } from '../components/ProjectPreview';

interface SectionModalProps {
  sectionId: string | null;
  onClose: () => void;
  onOpenResumeModal?: () => void;
}

export const SectionModal: React.FC<SectionModalProps> = ({
  sectionId,
  onClose,
  onOpenResumeModal,
}) => {
  const [selectedProject, setSelectedProject] = useState<ProjectCard | null>(null);

  useEffect(() => {
    setSelectedProject(null);
  }, [sectionId]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedProject) setSelectedProject(null);
        else onClose();
      }
    };
    if (sectionId) {
      window.addEventListener('keydown', onKey);
    }
    return () => window.removeEventListener('keydown', onKey);
  }, [sectionId, selectedProject, onClose]);

  const content = sectionId ? SECTION_CONTENT[sectionId] : null;

  return (
    <AnimatePresence>
      {sectionId && content && (
        <motion.div
          className="fixed inset-0 z-[1000] flex items-center justify-center p-4 sm:p-6"
          style={{ background: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(8px)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-2xl p-6 sm:p-8 shadow-2xl"
            style={{
              background: '#141512',
              border: '1px solid rgba(185, 161, 106, 0.28)',
              color: '#F5F3ED',
            }}
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Bar */}
            <div
              className="flex items-start justify-between gap-4 pb-5 mb-6"
              style={{ borderBottom: '1px solid rgba(245, 243, 237, 0.08)' }}
            >
              <div>
                <span
                  className="inline-block text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-full mb-2"
                  style={{ background: 'rgba(185,161,106,0.12)', color: '#B9A16A' }}
                >
                  {sectionId.toUpperCase()} SECTOR
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#F5F3ED]">
                  {selectedProject ? selectedProject.title : content.title}
                </h2>
                {content.subtitle && !selectedProject && (
                  <p className="text-xs sm:text-sm mt-1 text-[#DDD9D0]">{content.subtitle}</p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono font-semibold transition-colors shrink-0"
                style={{
                  background: '#191B18',
                  color: '#F5F3ED',
                  border: '1px solid rgba(245,243,237,0.12)',
                }}
                aria-label="Return to 3D World"
              >
                <X className="w-4 h-4 text-[#B9A16A]" />
                <span className="hidden sm:inline">Return to World</span>
              </button>
            </div>

            {/* Project Detail View */}
            {selectedProject ? (
              <div className="space-y-6">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#B9A16A] hover:underline"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to All Projects</span>
                </button>

                {/* Interactive Preview Visual */}
                <div className="rounded-xl overflow-hidden border border-[rgba(245,243,237,0.08)] bg-[#10110F]">
                  <ProjectPreview projectId={selectedProject.id} title={selectedProject.title} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[#191B18] border border-[rgba(245,243,237,0.07)]">
                    <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#B9A16A] font-bold mb-1.5">
                      Problem Statement
                    </h4>
                    <p className="text-xs sm:text-sm text-[#D8D5CC] leading-relaxed">
                      {selectedProject.problemStatement}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#191B18] border border-[rgba(245,243,237,0.07)]">
                    <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#A3B18A] font-bold mb-1.5">
                      Outcome & Status
                    </h4>
                    <p className="text-xs sm:text-sm text-[#D8D5CC] leading-relaxed">
                      {selectedProject.resultsOrStatus}
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-[#191B18] border border-[rgba(245,243,237,0.07)]">
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#B9A16A] font-bold mb-3">
                    Implementation & Technical Architecture
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.implementationDetails.map((detail, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-[#D8D5CC]">
                        <CheckCircle2 className="w-4 h-4 text-[#A3B18A] shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono"
                        style={{
                          background: 'rgba(185,161,106,0.1)',
                          color: '#B9A16A',
                          border: '1px solid rgba(185,161,106,0.2)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-transform hover:scale-105"
                      style={{ background: '#B9A16A', color: '#10110F' }}
                    >
                      <Github className="w-4 h-4" />
                      <span>View on GitHub</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Summary / Body */}
                {content.body && (
                  <p className="text-sm text-[#D8D5CC] leading-relaxed whitespace-pre-line">
                    {content.body}
                  </p>
                )}

                {/* Stats Grid */}
                {content.stats && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {content.stats.map((st) => (
                      <div
                        key={st.label}
                        className="p-3.5 rounded-xl bg-[#191B18] border border-[rgba(245,243,237,0.07)]"
                      >
                        <div className="text-[10px] font-mono uppercase tracking-wider text-[#DDD9D0]">
                          {st.label}
                        </div>
                        <div className="text-xs sm:text-sm font-semibold text-[#F5F3ED] mt-0.5 break-all">
                          {st.value}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Experience Block (About section) */}
                {content.experience && content.experience.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#B9A16A] flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5" />
                      <span>Industry Experience</span>
                    </h3>
                    {content.experience.map((exp, idx) => (
                      <div
                        key={idx}
                        className="p-5 rounded-xl bg-[#191B18] border border-[rgba(185,161,106,0.2)] space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h4 className="font-editorial text-lg font-bold text-[#F5F3ED]">
                              {exp.position} — {exp.company}
                            </h4>
                            <p className="text-xs text-[#DDD9D0]">
                              {exp.duration} · {exp.location}
                            </p>
                          </div>
                          <span
                            className="text-[10px] font-mono px-2.5 py-1 rounded-full font-semibold"
                            style={{ background: 'rgba(163,177,138,0.12)', color: '#A3B18A' }}
                          >
                            {exp.badge}
                          </span>
                        </div>
                        <ul className="space-y-1.5 text-xs text-[#D8D5CC]">
                          {exp.responsibilities.map((r, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-[#B9A16A] mt-0.5">▸</span>
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {/* Items List (Skills / Achievements / Education) */}
                {content.items && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {content.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-[#191B18] border border-[rgba(245,243,237,0.07)] flex flex-col justify-between gap-2"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-semibold text-sm text-[#F5F3ED]">{item.label}</span>
                            {item.value && (
                              <span
                                className="text-[10px] font-mono px-2 py-0.5 rounded-full shrink-0"
                                style={{ background: 'rgba(185,161,106,0.12)', color: '#B9A16A' }}
                              >
                                {item.value}
                              </span>
                            )}
                          </div>
                          {item.description && (
                            <p className="text-xs text-[#DDD9D0] mt-1.5 leading-relaxed">
                              {item.description}
                            </p>
                          )}
                        </div>
                        {item.tags && item.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1 pt-1">
                            {item.tags.slice(0, 5).map((tag) => (
                              <span
                                key={tag}
                                className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#10110F] text-[#A3B18A] border border-[rgba(245,243,237,0.06)]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Projects Grid */}
                {content.projects && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {content.projects.map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => setSelectedProject(proj)}
                        className="text-left p-5 rounded-xl bg-[#191B18] border border-[rgba(245,243,237,0.08)] hover:border-[#B9A16A]/50 transition-all group flex flex-col justify-between gap-4"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-[#B9A16A]">
                              {proj.category}
                            </span>
                            <span className="text-[10px] font-mono text-[#B8B4AA]">{proj.year}</span>
                          </div>
                          <h3 className="font-editorial text-lg font-bold text-[#F5F3ED] group-hover:text-[#B9A16A] transition-colors mb-2">
                            {proj.title}
                          </h3>
                          <p className="text-xs text-[#DDD9D0] leading-relaxed line-clamp-3">
                            {proj.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-[rgba(245,243,237,0.06)]">
                          <div className="flex flex-wrap gap-1">
                            {proj.technologies.slice(0, 3).map((t) => (
                              <span
                                key={t}
                                className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#10110F] text-[#DDD9D0]"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B9A16A]">
                            <span>Case Study</span>
                            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {/* Action Links */}
                {content.links && (
                  <div className="flex flex-wrap gap-3 pt-2">
                    {content.links.map((link) => {
                      const isResume = link.url.endsWith('.pdf');
                      if (isResume && onOpenResumeModal) {
                        return (
                          <button
                            key={link.label}
                            type="button"
                            onClick={onOpenResumeModal}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-transform hover:scale-105"
                            style={{ background: '#B9A16A', color: '#10110F' }}
                          >
                            <FileText className="w-4 h-4" />
                            <span>{link.label}</span>
                          </button>
                        );
                      }
                      return (
                        <a
                          key={link.label}
                          href={link.url}
                          target={link.url.startsWith('http') ? '_blank' : undefined}
                          rel={link.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-colors hover:border-[#B9A16A]"
                          style={{
                            background: '#191B18',
                            color: '#F5F3ED',
                            border: '1px solid rgba(245,243,237,0.12)',
                          }}
                        >
                          <span>{link.icon}</span>
                          <span>{link.label}</span>
                          <ExternalLink className="w-3 h-3 text-[#B9A16A]" />
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
