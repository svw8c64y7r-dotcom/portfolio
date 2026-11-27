import React from 'react';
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
      title: 'Automation',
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
    <section id="skills" className="py-14 lg:py-16 bg-cream border-t border-navy/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-2">
              Skill Matrix
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-navy tracking-tight">
              Technical Skills & Tooling
            </h2>
          </div>

          <div className="flex items-center gap-3 text-xs bg-white px-3.5 py-2 rounded-full border border-navy/10 shadow-soft-sm self-start md:self-end">
            <span className="inline-flex items-center gap-1.5 text-navy font-medium">
              <span className="w-2 h-2 rounded-full bg-forest" />
              Practical
            </span>
            <span className="text-navy/30">|</span>
            <span className="inline-flex items-center gap-1.5 text-muted font-medium">
              <span className="w-2 h-2 rounded-full bg-lime-accent" />
              Study / Theoretical
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.title}
                className="p-6 rounded-3xl bg-white border border-navy/10 shadow-soft hover:border-forest/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="w-9 h-9 rounded-xl bg-forest/[0.08] text-forest flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-editorial text-lg font-bold text-navy">{group.title}</h3>
                  </div>

                  <p className="font-sans text-xs text-navy/75 leading-relaxed mb-4">
                    {group.explanation}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-navy/[0.07]">
                  {group.items.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cream border border-navy/10 text-xs font-medium text-navy/85"
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          skill.level === 'Practical' ? 'bg-forest' : 'bg-lime-accent'
                        }`}
                      />
                      <span>{skill.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
