import React from 'react';
import {
  ShieldAlert,
  GlobeLock,
  Code2,
  Bot,
  HardDrive,
  Activity,
  FileCheck2,
} from 'lucide-react';

export const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: 'Offensive Security & VAPT',
      icon: ShieldAlert,
      application:
        'Applied during manual grey-box and black-box engagements to enumerate attack surfaces, chain business logic weaknesses, and score findings using CVSS 3.1.',
      items: ['VAPT Methodology', 'Burp Suite', 'Nmap', 'Metasploit', 'Gobuster / Dirb', 'CVSS 3.1 Risk Rating'],
    },
    {
      title: 'Web Application Security',
      icon: GlobeLock,
      application:
        'Used to test REST APIs and web platforms against OWASP Top 10 attack vectors, isolate injection sinks, and validate broken object-level authorization boundaries.',
      items: ['OWASP Top 10', 'SQL Injection', 'Cross-Site Scripting (XSS)', 'BOLA / IDOR', 'Authentication Testing', 'HTTP Header Auditing'],
    },
    {
      title: 'Programming & Scripting',
      icon: Code2,
      application:
        'Leveraged to build custom vulnerability scanners, graph-based threat modeling APIs, and secure full-stack backend services with role-based access controls.',
      items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'Bash', 'SQL', 'Spring Framework', 'REST APIs'],
    },
    {
      title: 'Automation Testing',
      icon: Bot,
      application:
        'Applied to automate recursive URL discovery, payload delivery, headless browser workflows, and repeatable security regression checks.',
      items: ['Playwright', 'Python Automation', 'Browser Automation', 'Automated Security Testing'],
    },
    {
      title: 'Digital Forensics & Incident Response',
      icon: HardDrive,
      application:
        'Used in forensic triage to inspect volatile RAM dumps for rogue processes, recover deleted filesystem artifacts, and correlate Windows Event Logs.',
      items: ['Memory Forensics', 'Volatility 3', 'Autopsy', 'FTK Imager', 'Windows Event Logs (.evtx)', 'PCAP Analysis'],
    },
    {
      title: 'Networking & Security Operations',
      icon: Activity,
      application:
        'Applied to monitor Windows and Linux endpoints, correlate suspicious telemetry in SIEM dashboards, and inspect packet captures for C2 anomalies.',
      items: ['SOC Monitoring', 'Wazuh SIEM / XDR', 'Wireshark', 'Sysmon & Auditd', 'Network Security', 'MITRE ATT&CK Mapping'],
    },
    {
      title: 'Governance, Risk & Compliance',
      icon: FileCheck2,
      application:
        'Used to align technical assessment deliverables, remediation priorities, and security policies with recognized governance and regulatory standards.',
      items: ['GRC', 'ISO/IEC 27001', 'GDPR', 'CCPA', 'Risk Assessment', 'Security Policies'],
    },
  ];

  return (
    <section id="skills" className="py-20 lg:py-24 bg-cream border-t border-navy/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-12 max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-3">
            Technical Capabilities
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-navy tracking-tight">
            Skills & Practical Application
          </h2>
          <p className="font-sans text-base text-navy/75 mt-3">
            Core security, engineering, and forensic capabilities grouped by how they are applied across assessments, labs, and tooling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((group) => {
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
                    {group.application}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-navy/[0.07]">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg bg-cream border border-navy/10 text-xs font-medium text-navy/85"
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
