import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useSound } from '../context/SoundContext';

interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    category: 'VAPT & Security Assessments',
    question: 'What methodologies and frameworks guide your penetration testing engagements?',
    answer:
      'Assessments follow structured industry standards including the OWASP Web Security Testing Guide (WSTG v4.2), NIST SP 800-115 Technical Guide to Information Security Testing, and PTES. Every identified vulnerability is verified manually to eliminate false positives, categorized according to the OWASP Top 10, scored with CVSS v3.1 vector strings, and paired with clear remediation steps.',
  },
  {
    category: 'VAPT & Security Assessments',
    question: 'How do you handle sensitive customer data and confidentiality during testing?',
    answer:
      'All engagements operate under strictly documented rules of engagement (RoE) with defined scope boundaries, explicit written authorization, and signed Non-Disclosure Agreements (NDAs). Evidence files, proof-of-concept payloads, and technical reports are stored in encrypted volumes, and sensitive artifacts are securely purged upon client handoff.',
  },
  {
    category: 'Blue Team & DFIR',
    question: 'What practical experience do you have with Digital Forensics and Incident Response (DFIR)?',
    answer:
      'Academic and practical lab investigations focus on volatile memory triage using Volatility 3 (process injection, DLL listing, network sockets), disk examination via Autopsy and FTK Imager, Windows Event Log (.evtx) correlation with Sysmon, and network packet analysis using Wireshark for C2 beacon detection—all upholding SHA-256 chain-of-custody integrity.',
  },
  {
    category: 'CTF Competitions',
    question: 'What is your background in competitive Capture The Flag (CTF) tournaments?',
    answer:
      'I actively compete in national and global CTFs, securing 4th Place in an International CTF and achieving a Top 50 global ranking in DEFCON CTF challenges. These exercises hone practical proficiency in web exploitation, binary analysis, reverse engineering, digital forensics, and cryptographic puzzle solving.',
  },
  {
    category: 'Security Tooling & Automation',
    question: 'How do you leverage Python in your cybersecurity workflow?',
    answer:
      'Python is my primary automation language for security tooling. I build breadth-first crawlers, automated parameter reflection checkers, custom wordlist generators, Burp Suite extensibility scripts, and integration wrappers around APIs for continuous threat modeling and attack surface mapping.',
  },
  {
    category: 'Career & Availability',
    question: 'Are you available for full-time roles, internships, or consulting engagements?',
    answer:
      'Yes. I am actively seeking full-time opportunities, high-impact security internships, and consulting engagements in Vulnerability Assessment and Penetration Testing (VAPT), Security Operations Center (SOC) analysis, and Security Automation. Relocation and remote positions are both welcomed.',
  },
];

export const Faq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { playClick } = useSound();

  const toggleItem = (index: number) => {
    if (playClick) playClick();
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="py-16 lg:py-24 scroll-mt-20"
      style={{ background: '#10110F', borderTop: '1px solid rgba(245,243,237,0.06)' }}
    >
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ background: 'rgba(185,161,106,0.1)', border: '1px solid rgba(185,161,106,0.2)', color: '#B9A16A' }}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            Frequently Asked Questions
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight mb-3" style={{ color: '#F5F3ED' }}>
            Technical FAQs & Standards
          </h2>
          <p className="text-sm sm:text-base leading-relaxed max-w-xl mx-auto" style={{ color: '#DDD9D0' }}>
            Practical answers regarding my VAPT methodology, forensics lab workflows, security automation, and professional availability.
          </p>
        </motion.div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="rounded-2xl overflow-hidden transition-all duration-200"
                style={{
                  background: '#191B18',
                  border: isOpen ? '1px solid rgba(185,161,106,0.25)' : '1px solid rgba(245,243,237,0.07)'
                }}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <div className="flex-1 pr-2">
                    <span className="text-[11px] font-mono font-medium uppercase tracking-wider block mb-1" style={{ color: '#B9A16A' }}>
                      {item.category}
                    </span>
                    <span className="font-editorial text-base sm:text-lg font-bold leading-snug" style={{ color: '#F5F3ED' }}>
                      {item.question}
                    </span>
                  </div>
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300"
                    style={isOpen
                      ? { background: '#B9A16A', color: '#10110F', transform: 'rotate(180deg)' }
                      : { background: 'rgba(245,243,237,0.04)', color: '#DDD9D0', border: '1px solid rgba(245,243,237,0.08)' }
                    }
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div
                        className="px-6 pb-6 pt-2 text-sm leading-relaxed"
                        style={{ borderTop: '1px solid rgba(245,243,237,0.05)', color: '#DDD9D0' }}
                      >
                        <p>{item.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
