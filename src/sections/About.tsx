import React from 'react';
import { Award, GraduationCap, CheckCircle2 } from 'lucide-react';
import { certificationsData } from '../data/certifications';
import { educationData } from '../data/education';

export const About: React.FC = () => {
  const completedCerts = certificationsData.filter(c => c.status === 'Completed');
  const inProgressCerts = certificationsData.filter(c => c.status !== 'Completed');

  return (
    <section id="about" className="py-20 lg:py-24 bg-cream border-t border-navy/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-3">
            About
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-navy tracking-tight">
            Background, Education & Credentials
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: 3-Paragraph Narrative */}
          <div className="lg:col-span-7 p-8 rounded-3xl bg-white border border-navy/10 shadow-soft space-y-5">
            <h3 className="font-editorial text-2xl font-bold text-navy">
              Cybersecurity Background & Career Direction
            </h3>

            <div className="space-y-4 font-sans text-sm sm:text-base text-navy/85 leading-relaxed">
              <p>
                My academic foundation is rooted in Information Security and Digital Forensics at{' '}
                <strong className="text-navy font-semibold">Karunya Institute of Technology and Science</strong>, where I completed my B.Sc. (2022–2025) and am currently pursuing my{' '}
                <strong className="text-navy font-semibold">M.Sc. in Information Security and Digital Forensics</strong> (2025–2027, 8.3 CGPA). Across both degrees, I have focused on operating system internals, cryptography, network protocol security, volatile memory forensics, and enterprise governance frameworks.
              </p>

              <p>
                Beyond coursework, I gained industry experience as a{' '}
                <strong className="text-navy font-semibold">Cyber Security Engineer at Pitowings</strong> (February 2025 – May 2025), performing manual Vulnerability Assessment and Penetration Testing (VAPT) on web applications using Burp Suite, Nmap, and Dirb. My technical interests span offensive security, defensive SOC telemetry with Wazuh SIEM, digital forensics investigations with Volatility 3 and Autopsy, and building Python and Playwright automation tools to reduce repetitive manual testing overhead.
              </p>

              <p>
                I regularly test my problem-solving speed in competitive cybersecurity environments, earning{' '}
                <strong className="text-navy font-semibold">4th Place in an International-Level CTF</strong> hosted by Karunya Institute of Technology and Science and placing in the{' '}
                <strong className="text-navy font-semibold">Top 50 at DEFCON CTF</strong>. My career objective is to work as a Cybersecurity Engineer or Application Security Specialist—combining hands-on penetration testing, forensic rigor, and security automation to proactively identify and eliminate risk in production systems.
              </p>
            </div>
          </div>

          {/* Right Column: Education + Verified Certifications */}
          <div className="lg:col-span-5 space-y-6">
            {/* Academic Degrees */}
            <div className="p-7 rounded-3xl bg-white border border-navy/10 shadow-soft space-y-4">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-forest" />
                <h3 className="font-editorial text-xl font-bold text-navy">Education</h3>
              </div>

              <div className="space-y-4">
                {educationData.map((edu, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-cream/70 border border-navy/10">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-sans font-bold text-sm text-navy leading-snug">{edu.degree}</h4>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-forest/[0.08] text-forest font-semibold shrink-0">
                        {edu.duration}
                      </span>
                    </div>
                    <p className="text-xs text-muted mt-1">
                      {edu.institution} {edu.level === 'Postgraduate' ? `• CGPA: ${edu.cgpa}` : ''}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications Subsection */}
            <div className="p-7 rounded-3xl bg-white border border-navy/10 shadow-soft">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-forest" />
                <h3 className="font-editorial text-xl font-bold text-navy">
                  Certifications & Training
                </h3>
              </div>

              <div className="space-y-2.5">
                {completedCerts.map((cert) => (
                  <div
                    key={cert.id}
                    className="flex items-start justify-between gap-3 p-3 rounded-2xl bg-cream/60 border border-navy/10"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs sm:text-sm font-semibold text-navy leading-snug">{cert.title}</div>
                        <div className="text-[11px] text-muted mt-0.5">{cert.issuer}</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-forest/[0.08] text-forest shrink-0">
                      Completed
                    </span>
                  </div>
                ))}

                {inProgressCerts.length > 0 && (
                  <div className="pt-2 text-xs text-muted leading-relaxed">
                    <span className="font-semibold text-navy/80">In Progress / Training:</span>{' '}
                    {inProgressCerts.map(c => c.title).join(', ')}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
