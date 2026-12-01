import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Compass, ShieldCheck, Target, Sparkles } from 'lucide-react';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

const staggerContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
};

export const About: React.FC = () => {
  const subsections = [
    {
      code: 'A',
      title: 'Professional Background',
      icon: BookOpen,
      lead: 'Academic rigor paired with practical security engineering:',
      content: (
        <>
          Graduated with a <span className="text-[#F5F3ED] font-semibold">B.Sc. (2022–2025)</span> and currently pursuing{' '}
          <span className="text-[#B9A16A] font-semibold">M.Sc. in Information Security & Digital Forensics (2025–2027, 8.3 CGPA)</span> at Karunya Institute of Technology and Sciences.
          Gained hands-on industry experience as a <span className="text-[#F5F3ED] font-semibold">Cyber Security Engineer at Pitowings</span> executing real-world VAPT assessments.
        </>
      ),
      tags: ['8.3 CGPA', 'M.Sc. InfoSec & DFIR', 'Pitowings VAPT']
    },
    {
      code: 'B',
      title: 'Cybersecurity Interests',
      icon: Compass,
      lead: 'Multi-disciplinary offensive and defensive focus:',
      content: (
        <>
          Spanning <span className="text-[#B9A16A] font-semibold">Web Application VAPT</span>, Network Penetration Testing,{' '}
          <span className="text-[#F5F3ED] font-semibold">Digital Forensics & Incident Response (DFIR)</span>, Blue Team SOC monitoring with <span className="text-[#B9A16A] font-semibold">Wazuh SIEM</span>,{' '}
          compliance frameworks (<span className="text-[#F5F3ED] font-semibold">ISO 27001, GDPR</span>), and security automation using Python and Playwright.
        </>
      ),
      tags: ['VAPT & OWASP', 'Wazuh SIEM', 'DFIR', 'GRC Standards']
    },
    {
      code: 'C',
      title: 'Professional Approach',
      icon: ShieldCheck,
      lead: 'Systematic threat modeling and evidence verification:',
      content: (
        <>
          Map attack surfaces methodically, test authorization boundaries and input handling against{' '}
          <span className="text-[#B9A16A] font-semibold">OWASP WSTG v4.2 standards</span>, verify findings manually with reproducible PoCs to eliminate false positives, and document{' '}
          <span className="text-[#F5F3ED] font-semibold">CVSS 3.1 contextual remediation guidance</span> for engineering teams.
        </>
      ),
      tags: ['OWASP WSTG', 'Manual PoC Verification', 'CVSS 3.1 Scoring']
    },
    {
      code: 'D',
      title: 'Career Direction & Goals',
      icon: Target,
      lead: 'Practical defense building and scalable automation:',
      content: (
        <>
          Contribute to high-impact <span className="text-[#B9A16A] font-semibold">Security Engineering, VAPT, SOC, or DFIR teams</span> by building custom security automation tools, eliminating repetitive manual verification cycles, and hardening production systems against advanced threat actors.
        </>
      ),
      tags: ['Security Engineering', 'VAPT Roles', 'SOC Analyst', 'Security Automation']
    },
  ];

  return (
    <section
      id="about"
      className="py-16 lg:py-24 scroll-mt-20 relative bg-grid-pattern"
      style={{ background: '#10110F', borderTop: '1px solid rgba(245,243,237,0.06)' }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">

        {/* Header */}
        <motion.div
          className="mb-14 max-w-3xl"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.span
            variants={fadeUpVariant}
            className="inline-block px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4 font-mono"
            style={{ background: 'rgba(185,161,106,0.1)', border: '1px solid rgba(185,161,106,0.25)', color: '#B9A16A' }}
          >
            About Me
          </motion.span>
          <motion.h2
            variants={fadeUpVariant}
            className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight mb-4"
            style={{ color: '#F5F3ED' }}
          >
            Professional Profile
          </motion.h2>
          <motion.p
            variants={fadeUpVariant}
            className="text-base leading-relaxed"
            style={{ color: '#DDD9D0' }}
          >
            Cybersecurity professional combining academic depth in Information Security & Digital Forensics
            with real-world penetration testing, automation development, and incident investigation.
          </motion.p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {subsections.map((sub) => {
            const Icon = sub.icon;
            return (
              <motion.div
                key={sub.code}
                variants={cardVariant}
                className="group p-7 rounded-2xl transition-all duration-350 cursor-default flex flex-col justify-between hover-gold-glow"
                style={{
                  background: '#191B18',
                  border: '1px solid rgba(245,243,237,0.07)',
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 6 }}
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300"
                      style={{ background: 'rgba(185,161,106,0.1)', color: '#B9A16A', border: '1px solid rgba(185,161,106,0.15)' }}
                    >
                      <Icon className="w-4 h-4" />
                    </motion.div>
                    <span
                      className="text-xs font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-full"
                      style={{ background: 'rgba(245,243,237,0.03)', color: '#B9A16A', border: '1px solid rgba(185,161,106,0.15)' }}
                    >
                      0{sub.code.charCodeAt(0) - 64}
                    </span>
                  </div>

                  <h3 className="font-editorial text-xl sm:text-2xl font-bold mb-2.5 leading-tight" style={{ color: '#F5F3ED' }}>
                    {sub.title}
                  </h3>

                  <p className="text-sm leading-relaxed mb-4" style={{ color: '#DDD9D0' }}>
                    {sub.content}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[rgba(245,243,237,0.06)]">
                  {sub.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2.5 py-0.5 rounded-md"
                      style={{ background: 'rgba(185,161,106,0.06)', color: '#DDD9D0', border: '1px solid rgba(185,161,106,0.12)' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom highlight banner */}
        <motion.div
          className="mt-12 p-7 rounded-2xl flex items-start sm:items-center gap-4"
          style={{ background: 'linear-gradient(135deg, rgba(185,161,106,0.08) 0%, rgba(163,177,138,0.04) 100%)', border: '1px solid rgba(185,161,106,0.18)' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(185,161,106,0.15)', color: '#B9A16A' }}>
            <Sparkles className="w-4 h-4" />
          </div>
          <p className="text-sm sm:text-base leading-relaxed font-medium" style={{ color: '#DDD9D0' }}>
            Currently pursuing <span className="text-[#F5F3ED] font-semibold">M.Sc. Information Security & Digital Forensics</span> while actively contributing to real-world{' '}
            <span className="text-[#B9A16A] font-semibold">VAPT assessments, security automation, and threat research</span>.
            Open to full-time Security Engineer, VAPT, SOC, and DFIR roles.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
