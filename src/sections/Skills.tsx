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
  level: 'Practical' | 'Theoretical / Study';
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
      explanation:
        'Applied during manual grey-box and black-box assessments to enumerate endpoints, validate OWASP Top 10 weaknesses, and document reproducible Proof of Concepts.',
      items: [
        { name: 'VAPT', level: 'Practical' },
        { name: 'OWASP Top 10', level: 'Practical' },
        { name: 'Web Application Security', level: 'Practical' },
        { name: 'Network Scanning', level: 'Practical' },
        { name: 'Reconnaissance', level: 'Practical' },
        { name: 'Vulnerability Analysis', level: 'Practical' },
      ],
    },
    {
      title: 'Defensive Security',
      icon: ShieldCheck,
      explanation:
        'Practiced in security monitoring labs focused on endpoint log ingestion, alert correlation, and inspecting anomalous traffic flows.',
      items: [
        { name: 'SOC Fundamentals', level: 'Practical' },
        { name: 'SIEM Monitoring', level: 'Practical' },
        { name: 'Log Analysis', level: 'Practical' },
        { name: 'Network Traffic Analysis', level: 'Practical' },
        { name: 'Security Monitoring', level: 'Practical' },
      ],
    },
    {
      title: 'Digital Forensics',
      icon: HardDrive,
      explanation:
        'Applied in academic and lab investigations to examine volatile RAM images, recover filesystem artifacts, and preserve chain-of-custody evidence.',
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
      explanation:
        'Used to build custom vulnerability scanners, threat-modeling APIs, database-backed web services, and command-line security utilities.',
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
      explanation:
        'Leveraged to automate recursive URL discovery, payload delivery, REST API checks, and headless browser validation workflows.',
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
      explanation:
        'Studied across postgraduate coursework to align technical risk ratings, security policies, and data protection controls with regulatory standards.',
      items: [
        { name: 'ISO 27001', level: 'Theoretical / Study' },
        { name: 'GDPR', level: 'Theoretical / Study' },
        { name: 'CCPA', level: 'Theoretical / Study' },
        { name: 'Risk Assessment', level: 'Practical' },
        { name: 'Security Policies', level: 'Theoretical / Study' },
        { name: 'Compliance Fundamentals', level: 'Theoretical / Study' },
      ],
    },
    {
      title: 'Tools',
      icon: Wrench,
      explanation:
        'Core security, reconnaissance, SIEM, and forensic toolsets used across assessments, competitive CTFs, and laboratory exercises.',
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
    <section id="skills" className="py-20 lg:py-24 bg-cream border-t border-navy/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-3">
              Skill Matrix
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-navy tracking-tight">
              Technical Skills & Tooling
            </h2>
            <p className="font-sans text-base text-navy/75 mt-3">
              Organized by domain with practical context, distinguishing hands-on implementation from academic/framework study.
            </p>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center gap-3 text-xs bg-white px-4 py-2.5 rounded-full border border-navy/10 shadow-soft-sm self-start md:self-end">
            <span className="inline-flex items-center gap-1.5 text-navy font-medium">
              <span className="w-2 h-2 rounded-full bg-forest" />
              Practical Experience
            </span>
            <span className="text-navy/30">|</span>
            <span className="inline-flex items-center gap-1.5 text-muted font-medium">
              <span className="w-2 h-2 rounded-full bg-lime-accent" />
              Theoretical / Study
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.title}
                className="p-7 rounded-3xl bg-white border border-navy/10 shadow-soft hover:shadow-card-hover hover:border-forest/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-forest/[0.08] text-forest flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-editorial text-xl font-bold text-navy leading-snug">
                      {group.title}
                    </h3>
                  </div>

                  <p className="font-sans text-xs sm:text-sm text-navy/75 leading-relaxed mb-5">
                    {group.explanation}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-navy/[0.07]">
                  {group.items.map((skill) => (
                    <span
                      key={skill.name}
                      title={skill.level}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-medium ${
                        skill.level === 'Practical'
                          ? 'bg-cream border-navy/10 text-navy/90'
                          : 'bg-beige-50 border-navy/10 text-navy/70'
                      }`}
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
