import React from 'react';
import { BookOpen, Compass, ShieldCheck, Target } from 'lucide-react';

export const About: React.FC = () => {
  const subsections = [
    {
      code: 'A',
      title: 'Professional Background',
      icon: BookOpen,
      content:
        'B.Sc. (2022–2025) and M.Sc. (2025–2027, 8.3 CGPA) in Information Security & Digital Forensics at Karunya Institute of Technology and Science, paired with industry VAPT experience as a Cyber Security Engineer at Pitowings.',
    },
    {
      code: 'B',
      title: 'Cybersecurity Interests',
      icon: Compass,
      content:
        'Spanning VAPT, Web & Network Security, Digital Forensics & Incident Response (DFIR), SOC monitoring (Wazuh SIEM), GRC standards (ISO 27001, GDPR), and Python/Playwright security automation.',
    },
    {
      code: 'C',
      title: 'Professional Approach',
      icon: ShieldCheck,
      content:
        'Map attack surfaces methodically, test authorization boundaries and input handling against OWASP standards, verify findings manually with reproducible PoCs, and document CVSS 3.1 remediation guidance.',
    },
    {
      code: 'D',
      title: 'Career Goals',
      icon: Target,
      content:
        'Contribute to Security Engineering, VAPT, SOC, or DFIR teams by building practical security tooling, automating repetitive testing workflows, and hardening production applications.',
    },
  ];

  return (
    <section id="about" className="py-14 lg:py-16 bg-cream border-t border-navy/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-8 max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-2">
            About Me
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-navy tracking-tight">
            Professional Profile
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {subsections.map((sub) => {
            const Icon = sub.icon;
            return (
              <div
                key={sub.code}
                className="p-6 rounded-3xl bg-white border border-navy/10 shadow-soft hover:border-forest/30 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-2.5">
                  <div className="w-9 h-9 rounded-xl bg-forest/[0.08] text-forest flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-editorial text-lg sm:text-xl font-bold text-navy">
                    {sub.title}
                  </h3>
                </div>

                <p className="font-sans text-sm text-navy/85 leading-relaxed">
                  {sub.content}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
