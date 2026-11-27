import React, { useState } from 'react';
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
} from 'lucide-react';
import { personalData } from '../data/personal';
import { useSound } from '../context/SoundContext';

interface ContactProps {
  onOpenResumeModal?: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenResumeModal }) => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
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
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _subject: `[Portfolio Inquiry] ${formData.subject}`,
          message: formData.message,
          _template: 'table',
        }),
      });

      if (!response.ok) {
        throw new Error('Submission service returned an error.');
      }

      setSubmitSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch {
      setSubmitError(
        `Direct submission could not complete. You can email me directly at ${personalData.email}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-14 lg:py-16 bg-cream border-t border-navy/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-8">
          <span className="inline-block px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-2">
            Contact & Professional Links
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-navy tracking-tight">
            Connect & Collaborate
          </h2>
          <p className="font-sans text-sm sm:text-base text-navy/80 mt-2 leading-relaxed">
            Open to Cybersecurity Engineer, VAPT, SOC, and DFIR roles. Recruiters, security professionals, and organizations are welcome to reach out below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Channels & Resume */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="p-5 rounded-3xl bg-white border border-navy/10 shadow-soft flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-forest/[0.08] text-forest flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold uppercase tracking-wider text-muted">Email</div>
                  <a
                    href={`mailto:${personalData.email}`}
                    className="text-sm font-semibold text-navy hover:text-forest truncate block"
                  >
                    {personalData.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="p-2 rounded-full bg-cream hover:bg-forest/[0.08] border border-navy/10 text-navy/70 hover:text-forest transition-colors shrink-0"
                aria-label="Copy email"
              >
                {copied ? <Check className="w-4 h-4 text-forest" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <a
              href={personalData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playClick && playClick()}
              className="p-5 rounded-3xl bg-white border border-navy/10 shadow-soft hover:border-forest/30 transition-all flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-forest/[0.08] text-forest flex items-center justify-center shrink-0">
                  <Linkedin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-muted">LinkedIn</div>
                  <div className="text-sm font-semibold text-navy group-hover:text-forest transition-colors">
                    linkedin.com/in/sri-ragav-surya
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-forest transition-colors shrink-0" />
            </a>

            <a
              href={personalData.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playClick && playClick()}
              className="p-5 rounded-3xl bg-white border border-navy/10 shadow-soft hover:border-forest/30 transition-all flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-forest/[0.08] text-forest flex items-center justify-center shrink-0">
                  <Github className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-muted">GitHub</div>
                  <div className="text-sm font-semibold text-navy group-hover:text-forest transition-colors">
                    github.com/svw8c64y7r-dotcom
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-forest transition-colors shrink-0" />
            </a>

            <div className="p-5 rounded-3xl bg-white border border-navy/10 shadow-soft flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-forest/[0.08] text-forest flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-muted">Resume</div>
                  <div className="text-sm font-semibold text-navy">PDF • Updated 2026</div>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {onOpenResumeModal && (
                  <button
                    type="button"
                    onClick={() => {
                      if (playModalOpen) playModalOpen();
                      onOpenResumeModal();
                    }}
                    className="px-3.5 py-1.5 rounded-full bg-cream hover:bg-beige-200 border border-navy/10 text-xs font-semibold text-navy transition-colors"
                  >
                    View
                  </button>
                )}
                <a
                  href="/resume/Sri_Ragav_Surya_Resume.pdf"
                  download="Sri_Ragav_Surya_Resume.pdf"
                  onClick={() => playClick && playClick()}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-forest hover:bg-forest-900 text-cream text-xs font-semibold transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>PDF</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Functional Contact Form */}
          <div className="lg:col-span-7 p-7 sm:p-8 rounded-3xl bg-white border border-navy/10 shadow-soft">
            <h3 className="font-editorial text-2xl font-bold text-navy mb-2">
              Send a Direct Message
            </h3>
            <p className="text-xs sm:text-sm text-muted mb-6">
              Messages are delivered directly to {personalData.email}.
            </p>

            {submitSuccess && (
              <div className="mb-6 p-4 rounded-2xl bg-forest/[0.08] border border-forest/20 flex items-center gap-2.5 text-sm text-forest font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Message sent successfully! Thank you for reaching out.</span>
              </div>
            )}

            {submitError && (
              <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 flex items-center gap-2.5 text-sm text-red-800 font-medium">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-navy/80 mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Recruiter or Hiring Manager"
                    className="w-full px-4 py-2.5 rounded-xl bg-cream border border-navy/15 text-sm text-navy placeholder:text-muted focus:outline-none focus:border-forest transition-colors"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-coral flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-navy/80 mb-1.5">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-cream border border-navy/15 text-sm text-navy placeholder:text-muted focus:outline-none focus:border-forest transition-colors"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-coral flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-semibold text-navy/80 mb-1.5">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Security Engineer Opportunity / VAPT Inquiry"
                  className="w-full px-4 py-2.5 rounded-xl bg-cream border border-navy/15 text-sm text-navy placeholder:text-muted focus:outline-none focus:border-forest transition-colors"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-coral flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-navy/80 mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share role details, assessment scope, or interview availability..."
                  className="w-full px-4 py-2.5 rounded-xl bg-cream border border-navy/15 text-sm text-navy placeholder:text-muted focus:outline-none focus:border-forest transition-colors resize-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-coral flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-forest hover:bg-forest-900 text-cream text-sm font-semibold transition-all shadow-soft disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? 'Preparing...' : 'Send Message'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
