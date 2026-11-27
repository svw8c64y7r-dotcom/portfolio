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
} from 'lucide-react';
import { projectsData } from '../data/projects';
import { Project } from '../types';
import { useSound } from '../context/SoundContext';

interface CaseStudyMeta {
  objective: string;
  challenges: string;
  architecture: string[];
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
      'Automate preliminary web attack-surface enumeration and common injection checks with strict crawl-depth and domain-scoping controls so testers can focus on complex business logic flaws.',
    challenges:
      'Preventing unbounded recursive crawling and noisy false positives across dynamic parameters, addressed via configurable depth limits, domain-scope filtering, and signature-verified response analysis.',
    architecture: [
      'CLI / Argparse Configuration',
      'Depth-Limited Recursive Crawler',
      'Injection Vector Pipeline (SQLi, XSS, Open Redirect, Traversal)',
      'HTTP Header & Response Analyzer',
      'Structured Vulnerability Report',
    ],
  },
  'cybertwin-ai': {
    objective:
      'Build an automated attack-graph emulation prototype that models interconnected host topologies, maps exposures to MITRE ATT&CK techniques, and prioritizes remediations against NIST SP 800-53 controls.',
    challenges:
      'Constraining LLM reasoning to verified graph edges rather than speculative paths, solved by grounding the agent in deterministic NetworkX asset topologies and explicit MITRE ATT&CK mappings.',
    architecture: [
      'Asset & Topology Ingestion',
      'NetworkX Attack Graph Builder',
      'MITRE ATT&CK Technique Mapper',
      'Constrained LLM Path Evaluator',
      'Blast-Radius & NIST Control Report',
    ],
  },
  'owasp-top-10-assessment': {
    objective:
      'Conduct structured black-box and grey-box penetration testing against OWASP Top 10 categories to uncover authorization bypasses and input handling weaknesses prior to production release.',
    challenges:
      'Validating subtle authorization boundary bypasses (BOLA/IDOR) and business logic flaws that automated scanners miss, requiring manual request interception, parameter manipulation, and reproducible PoCs.',
    architecture: [
      'Scoping & Threat Modeling',
      'Burp Suite Interception & Recon (Nmap, Dirb)',
      'Manual Auth & Injection Testing',
      'CVSS 3.1 Scoring & PoC Creation',
      'Developer Remediation Handoff',
    ],
  },
  'digital-forensics-lab': {
    objective:
      'Reconstruct simulated security incidents end-to-end by combining SIEM telemetry correlation (Wazuh) with volatile memory extraction (Volatility 3), disk forensics (Autopsy), and PCAP inspection.',
    challenges:
      'Filtering high-volume endpoint telemetry noise and preserving strict chain-of-custody integrity across volatile RAM dumps and disk artifacts, mitigated via cryptographic hashing and MITRE-aligned correlation rules.',
    architecture: [
      'Endpoint Telemetry (Sysmon / Auditd) & Acquisition',
      'Wazuh SIEM Alert Correlation',
      'Volatility 3 RAM & Autopsy Disk Triage',
      'Wireshark PCAP Traffic Reconstruction',
      'Incident Timeline & Evidence Report',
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
        title: 'SOC Monitoring / Digital Forensics Lab',
        category: 'Blue Team SOC & DFIR',
        description:
          'Integrated defensive monitoring and forensic investigation laboratory combining Wazuh SIEM log correlation with Volatility 3 memory forensics, Autopsy disk triage, Windows Event Log parsing, and Wireshark PCAP analysis.',
        technologies: ['Wazuh SIEM / XDR', 'Volatility 3', 'Autopsy', 'Wireshark', 'Sysmon', 'Linux Auditd', 'FTK Imager'],
        problemStatement:
          'Investigating simulated security breaches, malware persistence, and C2 beaconing requires correlating real-time endpoint telemetry with deep host memory, filesystem, and packet artifacts.',
        implementationDetails: [
          ...found.implementationDetails,
          ...socLab.implementationDetails.slice(0, 3),
        ],
        highlights: [
          'Memory Forensics (Volatility 3)',
          'Wazuh SIEM Alert Correlation',
          'Disk & Event Log Triage',
          'Network PCAP Inspection',
          'Evidence Chain of Custody',
        ],
        resultsOrStatus:
          'Completed practical SOC and DFIR laboratory exercises demonstrating end-to-end threat detection, MITRE ATT&CK mapping, and forensically sound evidence analysis.',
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
            Featured Security Case Studies
          </h2>
          <p className="font-sans text-base text-navy/75 mt-3">
            Four core security engineering, penetration testing, and forensic projects. Open any case study to inspect the full methodology, architecture, and verified outcomes.
          </p>
        </div>

        {/* 2x2 Consistent Grid for 4 Featured Case Studies */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredProjects.map((project) => {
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
                      {project.category}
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

                    {/* Key Highlights */}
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

                    {/* Technologies */}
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
                    <span>View Details</span>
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
              {/* Preview Image */}
              <div className="rounded-2xl overflow-hidden border border-navy/10 bg-white">
                <img
                  src={PROJECT_IMAGES[selectedProject.id] || '/projects/project-1.png'}
                  alt={selectedProject.title}
                  className="w-full max-h-64 object-cover object-top"
                />
              </div>

              {/* Project Overview */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-forest mb-1.5">
                  Project Overview
                </h4>
                <p className="text-sm sm:text-base text-navy/85 leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              {/* Problem Statement & Objective */}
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
                      <span>Objective</span>
                    </h4>
                    <p className="text-xs sm:text-sm text-navy/80 leading-relaxed">
                      {selectedMeta.objective}
                    </p>
                  </div>
                )}
              </div>

              {/* Architecture Flow */}
              {selectedMeta && (
                <div className="p-5 rounded-2xl bg-white border border-navy/10">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-navy/70 mb-3 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-forest" />
                    <span>Methodology & Architecture Pipeline</span>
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

              {/* Implementation & Key Features */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-navy/70 mb-3">
                  Implementation Details & Key Features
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

              {/* Technical Challenges */}
              {selectedMeta && (
                <div className="p-4 rounded-2xl bg-white border border-navy/10">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-navy/70 mb-1.5">
                    Technical Challenges & Engineering Controls
                  </h4>
                  <p className="text-xs sm:text-sm text-navy/80 leading-relaxed">
                    {selectedMeta.challenges}
                  </p>
                </div>
              )}

              {/* Verified Outcomes */}
              <div className="p-4 rounded-2xl bg-forest/[0.06] border border-forest/15 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-forest block mb-0.5">
                    Verified Outcomes & Status
                  </span>
                  <p className="text-sm text-navy/85 leading-relaxed">{selectedProject.resultsOrStatus}</p>
                </div>
              </div>

              {/* Technologies Used */}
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
