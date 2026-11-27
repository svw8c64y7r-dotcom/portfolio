import React, { useState } from 'react';
import {
  Github,
  ArrowUpRight,
  X,
  CheckCircle2,
  ShieldCheck,
  Layers,
  Target,
  AlertTriangle,
  FileWarning,
} from 'lucide-react';
import { projectsData } from '../data/projects';
import { vaptAssessmentData } from '../data/vaptReports';
import { Project } from '../types';
import { useSound } from '../context/SoundContext';

interface CaseStudyMeta {
  objective: string;
  challenges: string;
  architecture: string[];
  sections?: { title: string; detail: string }[];
}

const FEATURED_PROJECT_IDS = [
  'web-vulnerability-scanner',
  'cybertwin-ai',
  'owasp-top-10-assessment',
  'digital-forensics-lab',
];

const PROJECT_IMAGES: Record<string, string> = {
  'web-vulnerability-scanner': '/projects/project-1.png',
  'cybertwin-ai': '/cards/card-1.png',
  'owasp-top-10-assessment': '/cards/card-2.png',
  'digital-forensics-lab': '/cards/card-3.png',
};

const CASE_STUDY_META: Record<string, CaseStudyMeta> = {
  'web-vulnerability-scanner': {
    objective:
      'Automate URL surface discovery, HTTP header auditing, and common web vulnerability checks (SQL Injection, Reflected XSS, Open Redirect, and Directory Traversal) with configurable crawl depth.',
    challenges:
      'Preventing runaway recursive crawling and noisy false positives across dynamic parameters, addressed via depth-limited breadth-first traversal, domain-scoping safety controls, and signature-matched response inspection.',
    architecture: [
      'CLI / Argparse Configuration',
      'Depth-Controlled Crawler (Requests + BeautifulSoup)',
      'HTTP Request & Response Analyzer',
      'SQLi, XSS, Open Redirect & Traversal Modules',
      'Structured Terminal & File Vulnerability Report',
    ],
    sections: [
      {
        title: 'URL Discovery & Configurable Crawl Depth',
        detail:
          'Uses BeautifulSoup and Urllib to extract internal links recursively while enforcing user-defined crawl depth limits and strict domain-scoping controls.',
      },
      {
        title: 'Injection & Vulnerability Detection Modules',
        detail:
          'Tests discovered parameters for SQL Injection error/reflection signatures, Reflected XSS DOM contexts, Open Redirect location headers, and Directory Traversal patterns.',
      },
    ],
  },
  'cybertwin-ai': {
    objective:
      'Model virtual network topologies as directed attack graphs, map host/service exposures to MITRE ATT&CK techniques, and evaluate lateral movement, privilege escalation, and blast-radius countermeasures.',
    challenges:
      'Grounding language-model reasoning in deterministic asset topologies rather than unverified assumptions, handled by constraining path evaluation to NetworkX graph edges and NIST SP 800-53 control mappings.',
    architecture: [
      'Virtual Network Topology Ingestion',
      'NetworkX Attack Graph Builder',
      'MITRE ATT&CK Technique Mapper',
      'Constrained LLM Lateral Movement & Escalation Evaluator',
      'Blast-Radius Heatmap & Countermeasure Evaluation',
    ],
    sections: [
      {
        title: 'Virtual Topology & Attack-Path Analysis',
        detail:
          'Constructs interconnected asset graphs using NetworkX and exposes simulation outputs through a modular FastAPI REST service.',
      },
      {
        title: 'Privilege Escalation, Blast Radius & Countermeasures',
        detail:
          'Evaluates probable multi-stage pivot chains, visualizes blast-radius impact, and recommends mitigations mapped to NIST SP 800-53 controls.',
      },
    ],
  },
  'owasp-top-10-assessment': {
    objective:
      'Execute structured grey-box and black-box VAPT against OWASP WSTG v4.2 and NIST SP 800-115 to uncover access control, injection, and configuration flaws before deployment.',
    challenges:
      'Uncovering authorization boundary bypasses (BOLA / IDOR) and business logic weaknesses that automated scanners miss, requiring manual Burp Suite interception, parameter tampering, and CVSS 3.1 scoring.',
    architecture: [
      'Scope & Threat Modeling (OWASP WSTG v4.2)',
      'Reconnaissance & Surface Discovery (Nmap, Dirb / Gobuster)',
      'Manual OWASP Testing & PoC Evidence Collection',
      'CVSS 3.1 Risk Classification',
      'Final Assessment Report & Remediation Handoff',
    ],
  },
  'digital-forensics-lab': {
    objective:
      'Combine Wazuh SIEM log collection and network monitoring with Volatility 3 memory analysis, Autopsy disk triage, and Wireshark PCAP inspection to investigate simulated incidents end-to-end.',
    challenges:
      'Correlating high-volume Windows Sysmon and Linux Auditd telemetry with volatile RAM and disk artifacts while maintaining strict SHA-256 chain-of-custody integrity.',
    architecture: [
      'Log Collection (Sysmon, Linux Auditd) & Acquisition',
      'Wazuh SIEM Monitoring & MITRE ATT&CK Correlation',
      'Network Monitoring & PCAP Inspection (Wireshark)',
      'Memory & Disk Examination (Volatility 3, Autopsy)',
      'Incident Timeline & Lessons Learned Report',
    ],
    sections: [
      {
        title: 'Log Collection & Network Monitoring',
        detail:
          'Ingested Windows and Linux endpoint telemetry into Wazuh SIEM and inspected PCAP captures in Wireshark to spot C2 beaconing signatures and unencrypted credentials.',
      },
      {
        title: 'Memory Analysis & Evidence Examination',
        detail:
          'Used Volatility 3 to inspect running processes, DLL lists, and network sockets alongside Autopsy and FTK Imager for deleted file recovery and Windows Event Log (.evtx) correlation.',
      },
    ],
  },
};

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { playClick, playModalOpen } = useSound();

  const socLab = projectsData.find((p) => p.id === 'security-monitoring-soc-lab');

  const featuredProjects: Project[] = FEATURED_PROJECT_IDS.map((id) => {
    const found = projectsData.find((p) => p.id === id);
    if (!found) return null;
    if (id === 'digital-forensics-lab' && socLab) {
      return {
        ...found,
        title: 'SOC Monitoring and Digital Forensics Lab',
        category: 'Blue Team SOC & DFIR',
        description:
          'Integrated defensive monitoring and forensic investigation lab combining Wazuh SIEM log collection and network monitoring with Volatility 3 memory analysis, Autopsy disk triage, and Wireshark PCAP inspection.',
        technologies: ['Wazuh SIEM / XDR', 'Volatility 3', 'Autopsy', 'Wireshark', 'Sysmon', 'Linux Auditd', 'FTK Imager'],
        problemStatement:
          'Investigating simulated breaches, malware persistence, and C2 beaconing requires correlating real-time endpoint telemetry with volatile memory, disk filesystem, and packet-level evidence.',
        implementationDetails: [
          ...found.implementationDetails,
          ...socLab.implementationDetails.slice(0, 3),
        ],
        highlights: [
          'Wazuh SIEM Log Collection & Correlation',
          'Volatility 3 Volatile Memory Analysis',
          'Autopsy Disk & Event Log Triage',
          'Wireshark PCAP Traffic Investigation',
        ],
        resultsOrStatus:
          'Completed end-to-end SOC detection and DFIR investigation exercises demonstrating MITRE ATT&CK mapping, chain-of-custody hashing, and root-cause timeline reconstruction.',
      };
    }
    if (id === 'owasp-top-10-assessment') {
      return {
        ...found,
        title: 'Practical VAPT Assessment',
      };
    }
    return found;
  }).filter((p): p is Project => p !== null);

  const handleOpenModal = (project: Project) => {
    if (playModalOpen) playModalOpen();
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const handleCloseModal = () => {
    if (playClick) playClick();
    setSelectedProject(null);
    document.body.style.overflow = 'unset';
  };

  const selectedMeta = selectedProject ? CASE_STUDY_META[selectedProject.id] : undefined;

  return (
    <section id="projects" className="py-20 lg:py-24 bg-cream border-t border-navy/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-12 max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-3">
            Selected Works
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-navy tracking-tight">
            Featured Projects & Case Studies
          </h2>
          <p className="font-sans text-base text-navy/75 mt-3">
            Four core security engineering, threat modeling, penetration testing, and forensic projects. Click any card to inspect the full technical case study, architecture, and verified outcomes.
          </p>
        </div>

        {/* 2x2 Consistent Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredProjects.map((project, index) => {
            const imgSrc = PROJECT_IMAGES[project.id] || '/projects/project-1.png';

            return (
              <article
                key={project.id}
                className="group rounded-3xl bg-white border border-navy/10 overflow-hidden shadow-soft hover:shadow-card-hover hover:border-forest/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Screenshot / Preview */}
                  <div
                    onClick={() => handleOpenModal(project)}
                    className="relative aspect-[16/10] overflow-hidden bg-beige-100 cursor-pointer border-b border-navy/10"
                  >
                    <img
                      src={imgSrc}
                      alt={project.title}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <span className="absolute top-4 left-4 text-[11px] font-semibold text-navy bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full border border-navy/10 shadow-sm">
                      Project 0{index + 1} • {project.category}
                    </span>
                    <span className="absolute top-4 right-4 text-[11px] font-mono text-forest bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full border border-navy/10 shadow-sm">
                      {project.year}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-7">
                    <h3
                      onClick={() => handleOpenModal(project)}
                      className="font-editorial text-2xl font-bold text-navy group-hover:text-forest transition-colors cursor-pointer mb-2.5 leading-snug"
                    >
                      {project.title}
                    </h3>

                    <p className="font-sans text-sm text-navy/80 leading-relaxed mb-4 line-clamp-3">
                      {project.description}
                    </p>

                    {project.highlights && (
                      <ul className="space-y-1.5 mb-5">
                        {project.highlights.slice(0, 3).map((hl) => (
                          <li key={hl} className="flex items-center gap-2 text-xs text-navy/80">
                            <CheckCircle2 className="w-3.5 h-3.5 text-forest shrink-0" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-navy/[0.07]">
                      {project.technologies.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg bg-cream border border-navy/10 text-xs font-mono text-navy/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="px-7 pb-7 pt-4 border-t border-navy/[0.07] flex items-center justify-between gap-3">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => playClick && playClick()}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cream hover:bg-forest/[0.08] text-navy hover:text-forest border border-navy/15 text-xs font-semibold transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <span />
                  )}

                  <button
                    type="button"
                    onClick={() => handleOpenModal(project)}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-forest hover:bg-forest-900 text-cream text-xs font-semibold transition-colors shadow-soft-sm"
                  >
                    <span>View Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Detailed Case-Study Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={handleCloseModal}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] bg-cream border border-navy/15 rounded-3xl shadow-2xl overflow-y-auto text-navy"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 bg-white px-6 py-5 border-b border-navy/10 flex items-center justify-between z-10">
              <div>
                <span className="text-xs font-semibold text-forest uppercase tracking-wider">
                  {selectedProject.category} • {selectedProject.year}
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-navy mt-0.5">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={handleCloseModal}
                className="p-2 rounded-full bg-cream hover:bg-beige-200 text-navy/70 hover:text-navy transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="rounded-2xl overflow-hidden border border-navy/10 bg-white">
                <img
                  src={PROJECT_IMAGES[selectedProject.id] || '/projects/project-1.png'}
                  alt={selectedProject.title}
                  className="w-full max-h-64 object-cover object-top"
                />
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-forest mb-1.5">
                  Project Overview
                </h4>
                <p className="text-sm sm:text-base text-navy/85 leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white border border-navy/10">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-forest mb-1.5 flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Problem Statement</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-navy/80 leading-relaxed">
                    {selectedProject.problemStatement}
                  </p>
                </div>

                {selectedMeta && (
                  <div className="p-4 rounded-2xl bg-white border border-navy/10">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-forest mb-1.5 flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5" />
                      <span>Objectives</span>
                    </h4>
                    <p className="text-xs sm:text-sm text-navy/80 leading-relaxed">
                      {selectedMeta.objective}
                    </p>
                  </div>
                )}
              </div>

              {selectedMeta?.sections && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selectedMeta.sections.map((sec) => (
                    <div key={sec.title} className="p-4 rounded-2xl bg-white border border-navy/10">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                        {sec.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-navy/80 leading-relaxed">{sec.detail}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Architecture Flow */}
              {selectedMeta && (
                <div className="p-5 rounded-2xl bg-white border border-navy/10">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-navy/70 mb-3 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-forest" />
                    <span>Architecture & Investigation Workflow</span>
                  </h4>
                  <div className="flex flex-wrap items-center gap-2">
                    {selectedMeta.architecture.map((step, i) => (
                      <React.Fragment key={step}>
                        <span className="px-3 py-1.5 rounded-xl bg-cream border border-navy/10 text-xs font-mono text-navy/85">
                          {step}
                        </span>
                        {i < selectedMeta.architecture.length - 1 && (
                          <span className="text-forest font-bold text-xs">→</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              )}

              {/* Sanitized Sample Findings for Practical VAPT Assessment */}
              {selectedProject.id === 'owasp-top-10-assessment' && (
                <div className="p-5 rounded-2xl bg-white border border-navy/10 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-forest flex items-center gap-1.5">
                    <FileWarning className="w-3.5 h-3.5" />
                    <span>Sanitized Sample Findings ({vaptAssessmentData.methodology})</span>
                  </h4>
                  <div className="space-y-2.5">
                    {vaptAssessmentData.findings.slice(0, 2).map((f) => (
                      <div key={f.id} className="p-3.5 rounded-xl bg-cream/70 border border-navy/10">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="text-xs font-mono font-bold text-forest">{f.id}</span>
                          <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-orange-50 text-orange-800 border border-orange-200 font-bold">
                            {f.severity} • CVSS {f.cvssScore}
                          </span>
                          <span className="text-xs text-muted">{f.category}</span>
                        </div>
                        <div className="text-sm font-semibold text-navy">{f.title}</div>
                        <p className="text-xs text-navy/75 mt-1">{f.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Implementation Details */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-navy/70 mb-3">
                  Technical Implementation & Key Features
                </h4>
                <ul className="space-y-2">
                  {selectedProject.implementationDetails.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-navy/85 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedMeta && (
                <div className="p-4 rounded-2xl bg-white border border-navy/10">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-navy/70 mb-1.5">
                    Technical Challenges & Lessons Learned
                  </h4>
                  <p className="text-xs sm:text-sm text-navy/80 leading-relaxed">
                    {selectedMeta.challenges}
                  </p>
                </div>
              )}

              <div className="p-4 rounded-2xl bg-forest/[0.06] border border-forest/15 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-forest block mb-0.5">
                    Verified Outcomes & Status
                  </span>
                  <p className="text-sm text-navy/85 leading-relaxed">{selectedProject.resultsOrStatus}</p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-navy/70 mb-2">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-white border border-navy/10 text-xs font-mono text-navy/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 bg-white px-6 py-4 border-t border-navy/10 flex items-center justify-between">
              {selectedProject.githubUrl ? (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-forest hover:bg-forest-900 text-cream text-xs font-semibold transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>View GitHub Repository</span>
                </a>
              ) : (
                <span />
              )}

              <button
                type="button"
                onClick={handleCloseModal}
                className="px-5 py-2 rounded-full bg-cream hover:bg-beige-200 border border-navy/15 text-xs font-semibold text-navy transition-colors"
              >
                Close Case Study
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
