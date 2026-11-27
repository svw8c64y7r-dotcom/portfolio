import React from 'react';
import { BookOpen, Compass, ShieldCheck, Target } from 'lucide-react';

export const About: React.FC = () => {
  const subsections = [
    {
      code: 'A',
      title: 'Professional Background',
      icon: BookOpen,
      content:
        'My journey in cybersecurity began with a B.Sc. in Information Security and Digital Forensics (2022–2025) and continues through my M.Sc. in Information Security and Digital Forensics (2025–2027, 8.3 CGPA) at Karunya Institute of Technology and Science. Alongside my academic studies in operating system internals, cryptography, and computer crime investigation, I gained industry experience as a Cyber Security Engineer at Pitowings (February 2025 – May 2025), executing manual web application penetration testing and authoring structured remediation reports.',
    },
    {
      code: 'B',
      title: 'Cybersecurity Interests',
      icon: Compass,
      content:
        'My technical focus spans Vulnerability Assessment and Penetration Testing (VAPT), Web Application Security, Network Security, Digital Forensics and Incident Response (DFIR), Security Operations (SOC), Governance, Risk and Compliance (GRC), and Security Automation. Working across both offensive and defensive disciplines—from Burp Suite and Nmap to Volatility 3, Wazuh SIEM, and ISO 27001—helps me understand how attacks unfold and how controls detect or prevent them.',
    },
    {
      code: 'C',
      title: 'Professional Approach',
      icon: ShieldCheck,
      content:
        'I approach every security assessment methodically: first mapping the application or network attack surface, then testing authorization boundaries, business logic, and input handling against OWASP standards. Rather than relying solely on automated scanner output, I manually verify findings, capture reproducible Proof of Concepts (PoCs), assign contextual CVSS 3.1 risk ratings, and write clear, developer-friendly remediation guidance.',
    },
    {
      code: 'D',
      title: 'Career Goals',
      icon: Target,
      content:
        'My objective is to contribute to security engineering, VAPT, SOC, or DFIR teams by building practical security tooling and strengthening organizational resilience. Whether automating repetitive reconnaissance in Python, analyzing volatile memory dumps during incident triage, or partnering with developers to close access control gaps, I aim to deliver measurable security improvements grounded in technical rigor.',
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-24 bg-cream border-t border-navy/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-12 max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-3">
            About Me
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-navy tracking-tight">
            Professional Profile
          </h2>
          <p className="font-sans text-base text-navy/75 mt-3">
            Combining academic specialization in digital forensics with hands-on web application security testing, CTF problem-solving, and Python automation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {subsections.map((sub) => {
            const Icon = sub.icon;
            return (
              <div
                key={sub.code}
                className="p-7 sm:p-8 rounded-3xl bg-white border border-navy/10 shadow-soft hover:border-forest/30 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-forest/[0.08] text-forest flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-forest block">
                      Section {sub.code}
                    </span>
                    <h3 className="font-editorial text-xl sm:text-2xl font-bold text-navy">
                      {sub.title}
                    </h3>
                  </div>
                </div>

                <p className="font-sans text-sm sm:text-base text-navy/85 leading-relaxed">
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
