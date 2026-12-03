import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  Github,
  FileText,
  ArrowLeft,
  ChevronRight,
  Briefcase,
  CheckCircle2,
  BookOpen,
  Send,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { SECTION_CONTENT, ProjectCard } from './SectionContent';
import { ProjectPreview } from '../components/ProjectPreview';
import { personalData } from '../data/personal';

interface SectionModalProps {
  sectionId: string | null;
  onClose: () => void;
  onOpenResumeModal?: () => void;
  onRestartJourney?: () => void;
}

export const SectionModal: React.FC<SectionModalProps> = ({
  sectionId,
  onClose,
  onOpenResumeModal,
  onRestartJourney,
}) => {
  const [selectedProject, setSelectedProject] = useState<ProjectCard | null>(null);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  useEffect(() => {
    setSelectedProject(null);
    setFormState('idle');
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

  const handleQuickContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || contactForm.message.trim().length < 5) {
      return;
    }
    setFormState('sending');
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${personalData.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: contactForm.name,
          email: contactForm.email,
          _subject: `[3D Portfolio Inquiry] Message from ${contactForm.name}`,
          message: contactForm.message,
          _template: 'table',
        }),
      });
      if (!res.ok) throw new Error('Submission failed');
      setFormState('sent');
      setContactForm({ name: '', email: '', message: '' });
    } catch {
      setFormState('error');
    }
  };

  const content = sectionId ? SECTION_CONTENT[sectionId] : null;

  return (
    <AnimatePresence>
      {sectionId && content && (
        <motion.div
          className="fixed inset-0 z-[1000] flex items-center justify-center p-4 sm:p-6"
          style={{ background: 'rgba(15, 23, 42, 0.45)', backdropFilter: 'blur(8px)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-2xl p-6 sm:p-8 shadow-2xl"
            style={{
              background: '#141512',
              border: '1px solid rgba(185, 161, 106, 0.3)',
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
              style={{ borderBottom: '1px solid rgba(245, 243, 237, 0.1)' }}
            >
              <div>
                <span
                  className="inline-block text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-full mb-2"
                  style={{ background: 'rgba(185,161,106,0.14)', color: '#D4B978' }}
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
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono font-semibold transition-colors shrink-0 cursor-pointer"
                style={{
                  background: '#191B18',
                  color: '#F5F3ED',
                  border: '1px solid rgba(245,243,237,0.15)',
                }}
                aria-label="Return to 3D World"
              >
                <X className="w-4 h-4 text-[#B9A16A]" />
                <span className="hidden sm:inline">Back to Ride</span>
              </button>
            </div>

            {/* Project Detail View */}
            {selectedProject ? (
              <div className="space-y-6">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#D4B978] hover:underline cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Section</span>
                </button>

                <div className="rounded-xl overflow-hidden border border-[rgba(245,243,237,0.08)] bg-[#10110F]">
                  <ProjectPreview projectId={selectedProject.id} title={selectedProject.title} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[#191B18] border border-[rgba(245,243,237,0.08)]">
                    <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#D4B978] font-bold mb-1.5">
                      Problem Statement
                    </h4>
                    <p className="text-xs sm:text-sm text-[#EAE7E0] leading-relaxed">
                      {selectedProject.problemStatement}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#191B18] border border-[rgba(245,243,237,0.08)]">
                    <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#A3B18A] font-bold mb-1.5">
                      Outcome & Status
                    </h4>
                    <p className="text-xs sm:text-sm text-[#EAE7E0] leading-relaxed">
                      {selectedProject.resultsOrStatus}
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-[#191B18] border border-[rgba(245,243,237,0.08)]">
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#D4B978] font-bold mb-3">
                    Implementation & Technical Architecture
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.implementationDetails.map((detail, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-[#EAE7E0]">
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
                          background: 'rgba(185,161,106,0.12)',
                          color: '#D4B978',
                          border: '1px solid rgba(185,161,106,0.25)',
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
                {content.body && (
                  <p className="text-sm text-[#EAE7E0] leading-relaxed whitespace-pre-line">
                    {content.body}
                  </p>
                )}

                {content.stats && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {content.stats.map((st) => (
                      <div
                        key={st.label}
                        className="p-3.5 rounded-xl bg-[#191B18] border border-[rgba(245,243,237,0.08)]"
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

                {/* VAPT Assessment Summary */}
                {content.vaptSummary && (
                  <div className="p-5 rounded-xl bg-[#191B18] border border-[rgba(239,68,68,0.3)] space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#fb7185] flex items-center gap-1.5">
                        <ShieldAlert className="w-4 h-4" />
                        <span>{content.vaptSummary.assessmentTitle} ({content.vaptSummary.dateConducted})</span>
                      </h3>
                      <span className="text-[11px] font-mono text-[#DDD9D0]">
                        {content.vaptSummary.methodology}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#EAE7E0] leading-relaxed">
                      {content.vaptSummary.summary}
                    </p>
                    <div className="flex flex-wrap gap-2 text-[11px] font-mono">
                      <span className="px-2.5 py-1 rounded bg-rose-500/20 text-rose-200">
                        High: {content.vaptSummary.statistics.high}
                      </span>
                      <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-200">
                        Medium: {content.vaptSummary.statistics.medium}
                      </span>
                      <span className="px-2.5 py-1 rounded bg-sky-500/20 text-sky-200">
                        Low: {content.vaptSummary.statistics.low}
                      </span>
                      <span className="px-2.5 py-1 rounded bg-white/10 text-[#DDD9D0]">
                        Info: {content.vaptSummary.statistics.info}
                      </span>
                    </div>
                  </div>
                )}

                {/* Experience Timeline */}
                {content.experience && content.experience.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#D4B978] flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5" />
                      <span>Industry Experience</span>
                    </h3>
                    {content.experience.map((exp, idx) => (
                      <div
                        key={idx}
                        className="p-5 rounded-xl bg-[#191B18] border border-[rgba(185,161,106,0.25)] space-y-3"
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
                            style={{ background: 'rgba(163,177,138,0.16)', color: '#B5C49B' }}
                          >
                            {exp.badge}
                          </span>
                        </div>
                        <ul className="space-y-1.5 text-xs sm:text-sm text-[#EAE7E0]">
                          {exp.responsibilities.map((r, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-[#D4B978] mt-0.5">▸</span>
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>
                        {exp.toolsUsed && (
                          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
                            {exp.toolsUsed.map((tool) => (
                              <span
                                key={tool}
                                className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#10110F] text-[#DDD9D0] border border-white/10"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Research Papers */}
                {content.research && content.research.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#A3B18A] flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Technical Research & Archive</span>
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {content.research.map((paper) => (
                        <div
                          key={paper.id}
                          className="p-4 rounded-xl bg-[#191B18] border border-white/10 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                            <span className="text-[#D4B978] uppercase">{paper.category}</span>
                            <span className="text-[#DDD9D0]">{paper.datePlaceholder}</span>
                          </div>
                          <h4 className="font-editorial text-base font-bold text-[#F5F3ED]">
                            {paper.title}
                          </h4>
                          <p className="text-xs text-[#EAE7E0] leading-relaxed">{paper.summary}</p>
                          <p className="text-[11px] text-[#DDD9D0]">
                            <strong className="text-[#D4B978]">Methodology:</strong> {paper.methodologyOverview}
                          </p>
                          <div className="flex flex-wrap gap-1 pt-1">
                            {paper.tools.map((t) => (
                              <span
                                key={t}
                                className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#10110F] text-[#B5C49B] border border-white/10"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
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
                        className="text-left p-5 rounded-xl bg-[#191B18] border border-[rgba(245,243,237,0.1)] hover:border-[#B9A16A]/60 transition-all group flex flex-col justify-between gap-4 cursor-pointer"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-[#D4B978]">
                              {proj.category}
                            </span>
                            <span className="text-[10px] font-mono text-[#DDD9D0]">{proj.year}</span>
                          </div>
                          <h3 className="font-editorial text-lg font-bold text-[#F5F3ED] group-hover:text-[#D4B978] transition-colors mb-2">
                            {proj.title}
                          </h3>
                          <p className="text-xs text-[#EAE7E0] leading-relaxed line-clamp-3">
                            {proj.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-[rgba(245,243,237,0.08)]">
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
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#D4B978]">
                            <span>Case Study</span>
                            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {/* Items List (Skills / Achievements / Education / Certifications / GRC) */}
                {content.items && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {content.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-[#191B18] border border-[rgba(245,243,237,0.08)] flex flex-col justify-between gap-2"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-semibold text-sm text-[#F5F3ED]">{item.label}</span>
                            {item.value && (
                              <span
                                className="text-[10px] font-mono px-2 py-0.5 rounded-full shrink-0"
                                style={{ background: 'rgba(185,161,106,0.14)', color: '#D4B978' }}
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
                            {item.tags.slice(0, 6).map((tag) => (
                              <span
                                key={tag}
                                className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#10110F] text-[#B5C49B] border border-[rgba(245,243,237,0.08)]"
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

                {/* Quick Contact Form in Contact Station */}
                {content.showContactForm && (
                  <form
                    onSubmit={handleQuickContact}
                    className="p-5 rounded-xl bg-[#191B18] border border-[rgba(185,161,106,0.25)] space-y-3"
                  >
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#D4B978]">
                      Send a Direct Message
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        value={contactForm.name}
                        onChange={(e) => setContactForm((p) => ({ ...p, name: e.target.value }))}
                        className="px-3.5 py-2.5 rounded-xl text-xs bg-[#10110F] border border-white/15 text-[#F5F3ED] focus:outline-none focus:border-[#B9A16A]"
                      />
                      <input
                        type="email"
                        required
                        placeholder="Your Email"
                        value={contactForm.email}
                        onChange={(e) => setContactForm((p) => ({ ...p, email: e.target.value }))}
                        className="px-3.5 py-2.5 rounded-xl text-xs bg-[#10110F] border border-white/15 text-[#F5F3ED] focus:outline-none focus:border-[#B9A16A]"
                      />
                    </div>
                    <textarea
                      required
                      rows={3}
                      placeholder="Message (min 5 characters)..."
                      value={contactForm.message}
                      onChange={(e) => setContactForm((p) => ({ ...p, message: e.target.value }))}
                      className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-[#10110F] border border-white/15 text-[#F5F3ED] focus:outline-none focus:border-[#B9A16A]"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="submit"
                        disabled={formState === 'sending'}
                        className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold cursor-pointer disabled:opacity-50"
                        style={{ background: '#B9A16A', color: '#10110F' }}
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{formState === 'sending' ? 'Sending...' : 'Send Message'}</span>
                      </button>
                      {formState === 'sent' && (
                        <span className="text-xs font-mono text-[#A3B18A]">
                          Message delivered successfully!
                        </span>
                      )}
                      {formState === 'error' && (
                        <span className="text-xs font-mono text-rose-300">
                          Could not send right now — please use direct email below.
                        </span>
                      )}
                    </div>
                  </form>
                )}

                {/* Action Links + Restart Journey */}
                {(content.links || (sectionId === 'contact' && onRestartJourney)) && (
                  <div className="flex flex-wrap gap-3 pt-2">
                    {content.links?.map((link) => {
                      const isResume = link.url.endsWith('.pdf');
                      if (isResume && onOpenResumeModal) {
                        return (
                          <button
                            key={link.label}
                            type="button"
                            onClick={onOpenResumeModal}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-transform hover:scale-105 cursor-pointer"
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
                            border: '1px solid rgba(245,243,237,0.14)',
                          }}
                        >
                          <span>{link.icon}</span>
                          <span>{link.label}</span>
                          <ExternalLink className="w-3 h-3 text-[#B9A16A]" />
                        </a>
                      );
                    })}

                    {sectionId === 'contact' && onRestartJourney && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onRestartJourney();
                        }}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-mono font-semibold cursor-pointer"
                        style={{
                          background: 'rgba(244,196,48,0.15)',
                          color: '#ffd166',
                          border: '1px solid rgba(244,196,48,0.4)',
                        }}
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Restart Bicycle Journey</span>
                      </button>
                    )}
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
