import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Linkedin,
  Github,
  Download,
  ArrowUpRight,
  Copy,
  Check,
  FileText,
  Send,
  AlertCircle,
  CheckCircle2,
  Trash2,
  X
} from 'lucide-react';
import { personalData } from '../data/personal';
import { useSound } from '../context/SoundContext';

interface ContactProps {
  onOpenResumeModal?: () => void;
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

export const Contact: React.FC<ContactProps> = ({ onOpenResumeModal }) => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const { playClick, playModalOpen } = useSound();

  const handleCopyEmail = () => {
    if (playClick) playClick();
    navigator.clipboard.writeText(personalData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Full name is required.';
    if (!formData.email.trim()) {
      errs.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please provide a valid email address.';
    }
    if (!formData.subject.trim()) errs.subject = 'Subject line is required.';
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    setSubmitSuccess(false);
    setSubmitError(null);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${personalData.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _subject: `[Portfolio Inquiry] ${formData.subject}`,
          message: formData.message,
          _template: 'table',
        }),
      });

      if (!response.ok) throw new Error('Submission service returned an error.');

      setSubmitSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch {
      setSubmitError(`Direct submission could not complete. You can email me directly at ${personalData.email}.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClearRequest = () => {
    if (formData.name || formData.email || formData.subject || formData.message) {
      setShowClearConfirm(true);
    }
  };

  const handleConfirmClear = () => {
    if (playClick) playClick();
    setFormData({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setShowClearConfirm(false);
  };

  const inputStyle = {
    background: 'rgba(245,243,237,0.04)',
    border: '1px solid rgba(245,243,237,0.1)',
    color: '#F5F3ED',
  };

  const socialLinks = [
    {
      icon: Mail,
      label: 'Email',
      value: personalData.email,
      href: `mailto:${personalData.email}`,
      action: handleCopyEmail,
      actionIcon: copied ? Check : Copy,
      actionLabel: copied ? 'Copied!' : 'Copy',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/sri-ragav-surya',
      href: personalData.linkedin,
      external: true,
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/svw8c64y7r-dotcom',
      href: personalData.github,
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      className="py-16 lg:py-24 scroll-mt-20"
      style={{ background: '#10110F', borderTop: '1px solid rgba(245,243,237,0.06)' }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

        {/* Large heading */}
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span
            className="inline-block px-3 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-5"
            style={{ background: 'rgba(185,161,106,0.1)', border: '1px solid rgba(185,161,106,0.2)', color: '#B9A16A' }}
          >
            Contact & Professional Links
          </span>
          <h2 className="font-editorial text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-4 leading-tight" style={{ color: '#F5F3ED' }}>
            Let's Build<br />
            <span style={{ color: '#B9A16A' }}>Something Secure.</span>
          </h2>
          <p className="text-sm sm:text-base leading-relaxed max-w-lg" style={{ color: '#DDD9D0' }}>
            Open to Cybersecurity Engineer, VAPT, SOC, and DFIR roles. Recruiters, security professionals, and organizations are welcome to reach out below.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

          {/* Left Column */}
          <motion.div
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
          >
            {/* Email */}
            <motion.div
              variants={fadeUp}
              className="p-5 rounded-2xl flex items-center justify-between gap-4"
              style={{ background: '#191B18', border: '1px solid rgba(245,243,237,0.07)' }}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: 'rgba(185,161,106,0.1)', color: '#B9A16A' }}>
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold uppercase tracking-widest mb-0.5" style={{ color: '#B8B4AA' }}>Email</div>
                  <a
                    href={`mailto:${personalData.email}`}
                    className="text-sm font-semibold truncate block transition-colors"
                    style={{ color: '#F5F3ED' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#B9A16A'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#F5F3ED'; }}
                  >
                    {personalData.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="p-2 rounded-full transition-all duration-200 shrink-0"
                style={{ background: 'rgba(245,243,237,0.04)', border: '1px solid rgba(245,243,237,0.08)', color: '#DDD9D0' }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = '#B9A16A'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = '#DDD9D0'; }}
                aria-label="Copy email address"
              >
                {copied ? <Check className="w-4 h-4" style={{ color: '#B9A16A' }} /> : <Copy className="w-4 h-4" />}
              </button>
            </motion.div>

            {/* LinkedIn */}
            <motion.a
              variants={fadeUp}
              href={personalData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playClick && playClick()}
              className="p-5 rounded-2xl flex items-center justify-between gap-4 group transition-all duration-300"
              style={{ background: '#191B18', border: '1px solid rgba(245,243,237,0.07)' }}
              whileHover={{ borderColor: 'rgba(185,161,106,0.3)', y: -2, transition: { duration: 0.25 } }}
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: 'rgba(185,161,106,0.1)', color: '#B9A16A' }}>
                  <Linkedin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest mb-0.5" style={{ color: '#B8B4AA' }}>LinkedIn</div>
                  <div className="text-sm font-semibold transition-colors" style={{ color: '#F5F3ED' }}>
                    linkedin.com/in/sri-ragav-surya
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 shrink-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: '#B8B4AA' }} />
            </motion.a>

            {/* GitHub */}
            <motion.a
              variants={fadeUp}
              href={personalData.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playClick && playClick()}
              className="p-5 rounded-2xl flex items-center justify-between gap-4 group transition-all duration-300"
              style={{ background: '#191B18', border: '1px solid rgba(245,243,237,0.07)' }}
              whileHover={{ borderColor: 'rgba(185,161,106,0.3)', y: -2, transition: { duration: 0.25 } }}
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: 'rgba(185,161,106,0.1)', color: '#B9A16A' }}>
                  <Github className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest mb-0.5" style={{ color: '#B8B4AA' }}>GitHub</div>
                  <div className="text-sm font-semibold" style={{ color: '#F5F3ED' }}>
                    github.com/svw8c64y7r-dotcom
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 shrink-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: '#B8B4AA' }} />
            </motion.a>

            {/* Resume */}
            <motion.div
              variants={fadeUp}
              className="p-5 rounded-2xl flex items-center justify-between gap-4"
              style={{ background: '#191B18', border: '1px solid rgba(245,243,237,0.07)' }}
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: 'rgba(185,161,106,0.1)', color: '#B9A16A' }}>
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest mb-0.5" style={{ color: '#B8B4AA' }}>Resume</div>
                  <div className="text-sm font-semibold" style={{ color: '#F5F3ED' }}>PDF · Updated 2026</div>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {onOpenResumeModal && (
                  <button
                    type="button"
                    onClick={() => { if (playModalOpen) playModalOpen(); onOpenResumeModal(); }}
                    className="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200"
                    style={{ background: 'rgba(245,243,237,0.06)', border: '1px solid rgba(245,243,237,0.1)', color: '#DDD9D0' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = '#F5F3ED'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = '#DDD9D0'; }}
                  >
                    View
                  </button>
                )}
                <a
                  href="/resume/Sri_Ragav_Surya_Resume.pdf"
                  download="Sri_Ragav_Surya_Resume.pdf"
                  onClick={() => playClick && playClick()}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200"
                  style={{ background: '#B9A16A', color: '#10110F' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = '#CDB97E'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = '#B9A16A'; }}
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>PDF</span>
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            className="lg:col-span-7 p-7 sm:p-8 rounded-2xl"
            style={{ background: '#191B18', border: '1px solid rgba(245,243,237,0.07)' }}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-editorial text-2xl font-bold" style={{ color: '#F5F3ED' }}>
                Send a Direct Message
              </h3>
              {(formData.name || formData.email || formData.subject || formData.message) && (
                <button
                  type="button"
                  onClick={handleClearRequest}
                  className="text-xs flex items-center gap-1 transition-colors"
                  style={{ color: '#B8B4AA' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = '#C0442A'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = '#B8B4AA'; }}
                >
                  <Trash2 className="w-3 h-3" />
                  Clear
                </button>
              )}
            </div>
            <p className="text-xs sm:text-sm mb-6" style={{ color: '#B8B4AA' }}>
              Messages are delivered directly to {personalData.email}.
            </p>

            {submitSuccess && (
              <div
                className="mb-6 p-4 rounded-xl flex items-center gap-2.5 text-sm font-medium"
                style={{ background: 'rgba(163,177,138,0.1)', border: '1px solid rgba(163,177,138,0.2)', color: '#A3B18A' }}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Message sent successfully! Thank you for reaching out.</span>
              </div>
            )}

            {submitError && (
              <div
                className="mb-6 p-4 rounded-xl flex items-center gap-2.5 text-sm font-medium"
                style={{ background: 'rgba(192,68,42,0.08)', border: '1px solid rgba(192,68,42,0.2)', color: '#E07A5F' }}
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold mb-1.5" style={{ color: '#DDD9D0' }}>
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Recruiter or Hiring Manager"
                    className="w-full px-4 py-2.5 rounded-xl text-sm placeholder:text-[#3A3C38] focus:outline-none transition-colors"
                    style={{ ...inputStyle }}
                    onFocus={e => { (e.currentTarget as HTMLInputElement).style.borderColor = 'rgba(185,161,106,0.4)'; }}
                    onBlur={e => { (e.currentTarget as HTMLInputElement).style.borderColor = 'rgba(245,243,237,0.1)'; }}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs flex items-center gap-1" style={{ color: '#E07A5F' }}>
                      <AlertCircle className="w-3 h-3" />{errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold mb-1.5" style={{ color: '#DDD9D0' }}>
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full px-4 py-2.5 rounded-xl text-sm placeholder:text-[#3A3C38] focus:outline-none transition-colors"
                    style={{ ...inputStyle }}
                    onFocus={e => { (e.currentTarget as HTMLInputElement).style.borderColor = 'rgba(185,161,106,0.4)'; }}
                    onBlur={e => { (e.currentTarget as HTMLInputElement).style.borderColor = 'rgba(245,243,237,0.1)'; }}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs flex items-center gap-1" style={{ color: '#E07A5F' }}>
                      <AlertCircle className="w-3 h-3" />{errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-semibold mb-1.5" style={{ color: '#DDD9D0' }}>
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Security Engineer Opportunity / VAPT Inquiry"
                  className="w-full px-4 py-2.5 rounded-xl text-sm placeholder:text-[#3A3C38] focus:outline-none transition-colors"
                  style={{ ...inputStyle }}
                  onFocus={e => { (e.currentTarget as HTMLInputElement).style.borderColor = 'rgba(185,161,106,0.4)'; }}
                  onBlur={e => { (e.currentTarget as HTMLInputElement).style.borderColor = 'rgba(245,243,237,0.1)'; }}
                />
                {errors.subject && (
                  <p className="mt-1 text-xs flex items-center gap-1" style={{ color: '#E07A5F' }}>
                    <AlertCircle className="w-3 h-3" />{errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold mb-1.5" style={{ color: '#DDD9D0' }}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share role details, assessment scope, or interview availability..."
                  className="w-full px-4 py-2.5 rounded-xl text-sm placeholder:text-[#3A3C38] focus:outline-none transition-colors resize-none"
                  style={{ ...inputStyle }}
                  onFocus={e => { (e.currentTarget as HTMLTextAreaElement).style.borderColor = 'rgba(185,161,106,0.4)'; }}
                  onBlur={e => { (e.currentTarget as HTMLTextAreaElement).style.borderColor = 'rgba(245,243,237,0.1)'; }}
                />
                {errors.message && (
                  <p className="mt-1 text-xs flex items-center gap-1" style={{ color: '#E07A5F' }}>
                    <AlertCircle className="w-3 h-3" />{errors.message}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full text-sm font-semibold transition-all disabled:opacity-50"
                  style={{ background: '#B9A16A', color: '#10110F' }}
                  onMouseEnter={e => { if (!isSubmitting) (e.currentTarget as HTMLButtonElement).style.background = '#CDB97E'; }}
                  onMouseLeave={e => { if (!isSubmitting) (e.currentTarget as HTMLButtonElement).style.background = '#B9A16A'; }}
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Clear confirm modal */}
      {showClearConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="clear-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(10,11,9,0.8)', backdropFilter: 'blur(12px)' }}
          onClick={() => setShowClearConfirm(false)}
        >
          <motion.div
            className="w-full max-w-sm rounded-2xl p-6"
            style={{ background: '#191B18', border: '1px solid rgba(245,243,237,0.1)' }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h4 id="clear-modal-title" className="font-editorial text-lg font-bold mb-2" style={{ color: '#F5F3ED' }}>
              Discard Message Draft?
            </h4>
            <p className="text-xs leading-relaxed mb-5" style={{ color: '#DDD9D0' }}>
              Are you sure you want to clear your message fields? All entered details will be reset.
            </p>
            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowClearConfirm(false)}
                className="px-4 py-2 rounded-full text-xs font-semibold transition-colors"
                style={{ background: 'rgba(245,243,237,0.06)', border: '1px solid rgba(245,243,237,0.1)', color: '#DDD9D0' }}
              >
                Keep Editing
              </button>
              <button
                type="button"
                onClick={handleConfirmClear}
                className="px-4 py-2 rounded-full text-xs font-semibold transition-colors"
                style={{ background: '#C0442A', color: '#F5F3ED' }}
              >
                Discard Draft
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};
