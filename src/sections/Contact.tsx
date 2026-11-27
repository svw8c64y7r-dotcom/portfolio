import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Copy, 
  Check, 
  KeyRound,
  ArrowUpRight
} from 'lucide-react';
import { personalData } from '../data/personal';
import { PgpKeyModal } from '../components/PgpKeyModal';
import { useSound } from '../context/SoundContext';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isPgpModalOpen, setIsPgpModalOpen] = useState(false);
  const { playClick, playModalOpen } = useSound();

  const handleCopy = (text: string, field: string) => {
    if (playClick) playClick();
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) {
      errs.name = 'Full name is required.';
    }
    if (!formData.email.trim()) {
      errs.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please provide a valid email address.';
    }
    if (!formData.subject.trim()) {
      errs.subject = 'Subject line is required.';
    }
    if (!formData.message.trim()) {
      errs.message = 'Message body is required.';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const mailtoSubject = encodeURIComponent(`[Portfolio Inquiry] ${formData.subject}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    const mailtoUrl = `mailto:${personalData.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      window.location.href = mailtoUrl;
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    }, 400);
  };

  return (
    <section id="contact" className="py-24 bg-cream border-t border-navy/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-3">
            <span>Direct Channels</span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-navy tracking-tight">
            Get In Touch
          </h2>
          <p className="font-sans text-base sm:text-lg text-navy/70 mt-3 max-w-2xl">
            Available for Cybersecurity Engineer, Web VAPT Specialist, SOC Analyst, and Security Research opportunities.
          </p>
        </div>

        {/* Contact Layout: 2 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Direct Info Cards & Verification */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Channels Card */}
            <div className="p-8 rounded-3xl bg-white border border-navy/10 shadow-soft">
              <h3 className="font-editorial text-2xl font-bold text-navy mb-6">
                Contact Information
              </h3>

              <div className="space-y-5">
                {/* Email Item */}
                <div className="p-4 rounded-2xl bg-beige-50/80 border border-navy/10 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-forest/[0.08] text-forest flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-forest" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-wider font-bold text-navy/70">Email</p>
                      <a 
                        href={`mailto:${personalData.email}`} 
                        className="text-xs sm:text-sm font-semibold text-navy hover:text-forest transition-colors truncate block"
                      >
                        {personalData.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(personalData.email, 'email')}
                    className="p-2 rounded-lg text-navy/70 hover:text-navy hover:bg-white transition-colors"
                    title="Copy Email"
                  >
                    {copiedField === 'email' ? <Check className="w-4 h-4 text-forest" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Location Item */}
                <div className="p-4 rounded-2xl bg-beige-50/80 border border-navy/10 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-forest/[0.08] text-forest flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-forest" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider font-bold text-navy/70">Location</p>
                    <p className="text-xs sm:text-sm font-semibold text-navy">
                      {personalData.location}
                    </p>
                  </div>
                </div>

                {/* Social Links Grid */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <a
                    href={personalData.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playClick && playClick()}
                    className="p-3.5 rounded-2xl bg-white border border-navy/10 hover:border-forest/40 hover:bg-forest/[0.04] transition-all flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-2.5">
                      <Github className="w-4 h-4 text-forest" />
                      <span className="text-xs font-semibold text-navy group-hover:text-forest">GitHub</span>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-navy/40" />
                  </a>

                  <a
                    href={personalData.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playClick && playClick()}
                    className="p-3.5 rounded-2xl bg-white border border-navy/10 hover:border-forest/40 hover:bg-forest/[0.04] transition-all flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-2.5">
                      <Linkedin className="w-4 h-4 text-forest" />
                      <span className="text-xs font-semibold text-navy group-hover:text-forest">LinkedIn</span>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-navy/40" />
                  </a>
                </div>

              </div>

              {/* PGP Security Key Action */}
              <div className="mt-6 pt-6 border-t border-navy/10 flex items-center justify-between text-xs">
                <span className="text-navy/60 font-sans">Encrypted inquiries?</span>
                <button
                  type="button"
                  onClick={() => {
                    if (playModalOpen) playModalOpen();
                    setIsPgpModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-forest-900 transition-colors"
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>View PGP Public Key</span>
                </button>
              </div>

            </div>

          </div>

          {/* Right Column: Clean Editorial Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-navy/10 shadow-soft">
              <h3 className="font-editorial text-2xl font-bold text-navy mb-2">
                Send a Message
              </h3>
              <p className="font-sans text-xs sm:text-sm text-navy/60 mb-8">
                Inquire about technical roles, penetration testing engagements, or collaborative security research.
              </p>

              {submitSuccess && (
                <div className="mb-6 p-4 rounded-2xl bg-forest/[0.08] border border-forest/20 flex items-center gap-3 text-xs sm:text-sm text-forest font-semibold">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>Message prepared! Opening your mail client now...</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name Input */}
                  <div>
                    <label className="block text-xs font-semibold text-navy/70 uppercase tracking-wider mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Doe"
                      className={`w-full px-4 py-3 rounded-2xl bg-beige-50 border text-xs sm:text-sm text-navy placeholder:text-navy/60 focus:outline-none focus:bg-white transition-all ${
                        errors.name ? 'border-coral' : 'border-navy/10 focus:border-forest'
                      }`}
                    />
                    {errors.name && <p className="text-[11px] text-coral mt-1.5">{errors.name}</p>}
                  </div>

                  {/* Email Input */}
                  <div>
                    <label className="block text-xs font-semibold text-navy/70 uppercase tracking-wider mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane@company.com"
                      className={`w-full px-4 py-3 rounded-2xl bg-beige-50 border text-xs sm:text-sm text-navy placeholder:text-navy/30 focus:outline-none focus:bg-white transition-all ${
                        errors.email ? 'border-coral' : 'border-navy/10 focus:border-forest'
                      }`}
                    />
                    {errors.email && <p className="text-[11px] text-coral mt-1.5">{errors.email}</p>}
                  </div>
                </div>

                {/* Subject Input */}
                <div>
                  <label className="block text-xs font-semibold text-navy/70 uppercase tracking-wider mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Security Engineer Role / VAPT Consultation"
                    className={`w-full px-4 py-3 rounded-2xl bg-beige-50 border text-xs sm:text-sm text-navy placeholder:text-navy/30 focus:outline-none focus:bg-white transition-all ${
                      errors.subject ? 'border-coral' : 'border-navy/10 focus:border-forest'
                    }`}
                  />
                  {errors.subject && <p className="text-[11px] text-coral mt-1.5">{errors.subject}</p>}
                </div>

                {/* Message Input */}
                <div>
                  <label className="block text-xs font-semibold text-navy/70 uppercase tracking-wider mb-2">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hello Sri Ragav, we reviewed your security portfolio and would like to discuss..."
                    className={`w-full px-4 py-3 rounded-2xl bg-beige-50 border text-xs sm:text-sm text-navy placeholder:text-navy/30 focus:outline-none focus:bg-white transition-all resize-none ${
                      errors.message ? 'border-coral' : 'border-navy/10 focus:border-forest'
                    }`}
                  />
                  {errors.message && <p className="text-[11px] text-coral mt-1.5">{errors.message}</p>}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-forest text-cream font-semibold text-xs sm:text-sm hover:bg-forest-900 transition-all duration-200 shadow-soft"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Opening Mail Client...' : 'Send Message'}</span>
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>

      {/* PGP Public Key Modal */}
      <PgpKeyModal
        isOpen={isPgpModalOpen}
        onClose={() => setIsPgpModalOpen(false)}
      />
    </section>
  );
};
