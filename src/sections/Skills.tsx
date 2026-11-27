import React from 'react';
import { ShieldAlert, Code2, Bot, HardDrive, Activity, FileCheck2 } from 'lucide-react';

export const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: 'Cybersecurity',
      icon: ShieldAlert,
      items: ['VAPT', 'OWASP Top 10', 'Web Application Security', 'Burp Suite', 'Nmap'],
    },
    {
      title: 'Programming',
      icon: Code2,
      items: ['Python', 'JavaScript', 'TypeScript', 'Java', 'SQL'],
    },
    {
      title: 'Automation',
      icon: Bot,
      items: ['Playwright', 'Python Automation', 'Automated Security Testing'],
    },
    {
      title: 'Digital Forensics',
      icon: HardDrive,
      items: ['Memory Forensics', 'Network Forensics', 'Volatility 3', 'Autopsy'],
    },
    {
      title: 'Security Operations',
      icon: Activity,
      items: ['SOC', 'SIEM', 'Network Security', 'Wazuh', 'Wireshark'],
    },
    {
      title: 'Compliance',
      icon: FileCheck2,
      items: ['GRC', 'ISO/IEC 27001', 'GDPR', 'Risk Assessment'],
    },
  ];

  return (
    <section id="skills" className="py-20 lg:py-24 bg-cream border-t border-navy/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-3">
            Core Capabilities
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-navy tracking-tight">
            Technical Skills
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.title}
                className="p-7 rounded-3xl bg-white border border-navy/10 shadow-soft hover:shadow-card-hover hover:border-forest/30 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-forest/[0.08] text-forest flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-editorial text-xl font-bold text-navy">
                    {group.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-xl bg-cream border border-navy/10 text-xs font-medium text-navy/85"
                    >
                      {skill}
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
