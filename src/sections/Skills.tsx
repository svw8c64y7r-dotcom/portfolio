import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldAlert,
  ShieldCheck,
  HardDrive,
  Code2,
  Bot,
  FileCheck2,
  Wrench,
} from 'lucide-react';

interface SkillItem {
  name: string;
  level: 'Practical' | 'Study';
}

interface SkillCategory {
  title: string;
  icon: React.ElementType;
  explanation: string;
  items: SkillItem[];
}

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
};

export const Skills: React.FC = () => {
  const categories: SkillCategory[] = [
    {
      title: 'Offensive Security',
      icon: ShieldAlert,
      explanation: 'Manual grey/black-box VAPT, endpoint enumeration, and OWASP Top 10 PoC verification.',
      items: [
        { name: 'VAPT', level: 'Practical' },
        { name: 'OWASP Top 10', level: 'Practical' },
        { name: 'Web App Security', level: 'Practical' },
        { name: 'Network Scanning', level: 'Practical' },
        { name: 'Reconnaissance', level: 'Practical' },
        { name: 'Vulnerability Analysis', level: 'Practical' },
      ],
    },
    {
      title: 'Defensive Security',
      icon: ShieldCheck,
      explanation: 'Endpoint log ingestion, SIEM alert correlation, and network traffic inspection.',
      items: [
        { name: 'SOC Fundamentals', level: 'Practical' },
        { name: 'SIEM Monitoring', level: 'Practical' },
        { name: 'Log Analysis', level: 'Practical' },
        { name: 'Traffic Analysis', level: 'Practical' },
        { name: 'Security Monitoring', level: 'Practical' },
      ],
    },
    {
      title: 'Digital Forensics',
      icon: HardDrive,
      explanation: 'Volatile RAM inspection, disk artifact recovery, and chain-of-custody investigation.',
      items: [
        { name: 'Memory Forensics', level: 'Practical' },
        { name: 'Disk Forensics', level: 'Practical' },
        { name: 'Network Forensics', level: 'Practical' },
        { name: 'Evidence Analysis', level: 'Practical' },
        { name: 'Incident Investigation', level: 'Practical' },
      ],
    },
    {
      title: 'Programming',
      icon: Code2,
      explanation: 'Building security scanners, threat-modeling APIs, and database-backed services.',
      items: [
        { name: 'Python', level: 'Practical' },
        { name: 'JavaScript', level: 'Practical' },
        { name: 'TypeScript', level: 'Practical' },
        { name: 'SQL', level: 'Practical' },
        { name: 'Bash', level: 'Practical' },
      ],
    },
    {
      title: 'Automation Testing',
      icon: Bot,
      explanation: 'Automating recursive crawling, payload delivery, API checks, and headless testing.',
      items: [
        { name: 'Playwright', level: 'Practical' },
        { name: 'Python Automation', level: 'Practical' },
        { name: 'API Testing', level: 'Practical' },
        { name: 'Automated Security Testing', level: 'Practical' },
      ],
    },
    {
      title: 'GRC',
      icon: FileCheck2,
      explanation: 'Aligning risk assessments, security policies, and data controls with compliance standards.',
      items: [
        { name: 'ISO 27001', level: 'Study' },
        { name: 'GDPR', level: 'Study' },
        { name: 'CCPA', level: 'Study' },
        { name: 'Risk Assessment', level: 'Practical' },
        { name: 'Security Policies', level: 'Study' },
        { name: 'Compliance Fundamentals', level: 'Study' },
      ],
    },
    {
      title: 'Tools',
      icon: Wrench,
      explanation: 'Core offensive, network, SIEM, and forensic toolsets used in assessments and labs.',
      items: [
        { name: 'Burp Suite', level: 'Practical' },
        { name: 'Nmap', level: 'Practical' },
        { name: 'Wireshark', level: 'Practical' },
        { name: 'Metasploit', level: 'Practical' },
        { name: 'Volatility 3', level: 'Practical' },
        { name: 'Autopsy', level: 'Practical' },
        { name: 'Zeek', level: 'Practical' },
        { name: 'Wazuh', level: 'Practical' },
        { name: 'Kali Linux', level: 'Practical' },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="py-16 lg:py-24 scroll-mt-20"
      style={{ background: '#10110F', borderTop: '1px solid rgba(245,243,237,0.06)' }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <span
              className="inline-block px-3 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ background: 'rgba(185,161,106,0.1)', border: '1px solid rgba(185,161,106,0.2)', color: '#B9A16A' }}
            >
              Skill Matrix
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight" style={{ color: '#F5F3ED' }}>
              Technical Skills & Tooling
            </h2>
          </div>

          <div
            className="flex items-center gap-3 text-xs px-4 py-2.5 rounded-full self-start md:self-end"
            style={{ background: '#191B18', border: '1px solid rgba(245,243,237,0.07)' }}
          >
            <span className="inline-flex items-center gap-1.5 font-medium" style={{ color: '#F5F3ED' }}>
              <span className="w-2 h-2 rounded-full bg-[#B9A16A]" />
              Practical
            </span>
            <span style={{ color: 'rgba(245,243,237,0.2)' }}>|</span>
            <span className="inline-flex items-center gap-1.5 font-medium" style={{ color: '#DDD9D0' }}>
              <span className="w-2 h-2 rounded-full bg-[#A3B18A]" />
              Study / Theoretical
            </span>
          </div>
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
        >
          {categories.map((group) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.title}
                variants={cardVariant}
                className="p-6 rounded-2xl flex flex-col justify-between transition-all duration-300"
                style={{ background: '#191B18', border: '1px solid rgba(245,243,237,0.07)' }}
                whileHover={{
                  borderColor: 'rgba(185,161,106,0.3)',
                  y: -3,
                  boxShadow: '0 20px 40px -10px rgba(0,0,0,0.5)',
                  transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
                }}
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: 'rgba(185,161,106,0.1)', color: '#B9A16A' }}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-editorial text-lg font-bold" style={{ color: '#F5F3ED' }}>
                      {group.title}
                    </h3>
                  </div>

                  <p className="text-xs leading-relaxed mb-4" style={{ color: '#B8B4AA' }}>
                    {group.explanation}
                  </p>
                </div>

                <div
                  className="flex flex-wrap gap-1.5 pt-3"
                  style={{ borderTop: '1px solid rgba(245,243,237,0.06)' }}
                >
                  {group.items.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium"
                      style={{
                        background: 'rgba(245,243,237,0.04)',
                        border: '1px solid rgba(245,243,237,0.08)',
                        color: '#DDD9D0',
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ background: skill.level === 'Practical' ? '#B9A16A' : '#A3B18A' }}
                      />
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
