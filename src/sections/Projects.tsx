import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
  Compass,
  Star,
  Image as ImageIcon,
  Terminal as TerminalIcon,
} from 'lucide-react';
import { projectsData } from '../data/projects';
import { vaptAssessmentData } from '../data/vaptReports';
import { Project } from '../types';
import { useSound } from '../context/SoundContext';
import { ProjectPreview } from '../components/ProjectPreview';

interface CaseStudyMeta {
  objective: string;
  methodology: string;
  challenges: string;
  architecture: string[];
  keyFeatures: string[];
  screenshotUrl: string;
  screenshotCaption: string;
  sections?: { title: string; detail: string }[];
}

const FEATURED_PROJECT_IDS = [
  'web-vulnerability-scanner',
  'cybertwin-ai',
  'owasp-top-10-assessment',
  'digital-forensics-lab',
];

const CASE_STUDY_META: Record<string, CaseStudyMeta> = {
  'web-vulnerability-scanner': {
    objective:
      'Automate target URL surface discovery, HTTP header auditing, and common web vulnerability detection (SQL Injection, Reflected XSS, Open Redirect, and Directory Traversal) with user-configurable crawl depth.',
    methodology:
      'Breadth-First Search (BFS) Automated Crawling, Heuristic Parameter Reflection Testing, and OWASP Web Security Testing Guide (WSTG v4.2) injection signature analysis.',
    challenges:
      'Preventing runaway recursive crawling and noisy false positives across dynamic parameters, solved via depth-limited breadth-first traversal, strict domain-scoping safety controls, and dual-phase signature-matched response inspection.',
    architecture: [
      'CLI / Argparse Engine',
      'BFS Scoped Crawler (Requests + BeautifulSoup)',
      'HTTP Header & Protocol Analyzer',
      'Payload Delivery & Reflection Engine',
      'Structured JSON & Terminal Reporting',
    ],
    keyFeatures: [
      'Configurable recursive crawl depth with strict boundary domain scoping',
      'SQL Injection reflection and SQL syntax error heuristics',
      'Reflected Cross-Site Scripting (XSS) DOM context analysis',
      'Open Redirect verification via HTTP status code & location header parsing',
      'Directory Traversal and Local File Inclusion (LFI) signature tests',
      'Comprehensive HTTP response header security auditing (CSP, HSTS, X-Frame-Options)',
    ],
    screenshotUrl: '/projects/project-1.png',
    screenshotCaption: 'Perimeter URL Discovery & Injection Testing Engine',
    sections: [
      {
        title: 'URL Discovery & Configurable Crawl Depth',
        detail:
          'Utilizes BeautifulSoup and Urllib to extract internal endpoints recursively while enforcing user-defined crawl depth limits and domain-scoping safety controls.',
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
    methodology:
      'Graph Theory Attack Surface Modeling (NetworkX) + MITRE ATT&CK Matrix v14 + Constrained LLM Path Evaluation + NIST SP 800-53 r5 Mitigation Mapping.',
    challenges:
      'Grounding language-model reasoning in deterministic asset topologies rather than unverified assumptions, handled by constraining path evaluation strictly to NetworkX graph edges and verified CVE/CPE configurations.',
    architecture: [
      'Topology & Asset Ingestion',
      'NetworkX Attack Graph Construction',
      'MITRE ATT&CK Technique Resolver',
      'Constrained LLM Pivot Chain Evaluator',
      'Blast-Radius Heatmap & Defense Generator',
    ],
    keyFeatures: [
      'Virtual topology ingestion modeling routers, firewalls, and multi-cloud hosts',
      'Dynamic attack path generation mapping probable adversary pivot vectors',
      'Automated MITRE ATT&CK Enterprise technique correlation per exposed service',
      'Privilege escalation simulation identifying lateral movement risks',
      'Quantitative blast-radius scoring evaluating business impact per compromised node',
      'Automated countermeasure prioritization mapped to NIST SP 800-53 security controls',
    ],
    screenshotUrl: '/projects/project-2.png',
    screenshotCaption: 'Adversarial Attack Graph & MITRE ATT&CK Pivot Emulation',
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
      'Execute structured grey-box and black-box VAPT against OWASP WSTG v4.2 and NIST SP 800-115 to uncover access control, injection, and configuration flaws before production deployment.',
    methodology:
      'OWASP Web Security Testing Guide (WSTG v4.2), NIST SP 800-115 Technical Guide to Information Security Testing, and PTES with manual HTTP parameter interception.',
    challenges:
      'Uncovering authorization boundary bypasses (BOLA / IDOR) and business logic weaknesses that automated scanners miss, requiring manual Burp Suite interception, parameter tampering, and CVSS 3.1 contextual scoring.',
    architecture: [
      'Rules of Engagement & Scope Modeling',
      'Passive & Active Surface Reconnaissance',
      'Manual Proxy Interception & Tampering',
      'PoC Evidence Verification & CVSS 3.1 Scoring',
      'Remediation Handoff & Developer Retesting',
    ],
    keyFeatures: [
      'Manual parameter tampering and authorization boundary testing (BOLA / IDOR)',
      'Verification against OWASP Top 10 vulnerabilities (Injection, Broken Auth, Misconfiguration)',
      'Elimination of false positives through reproducible curl and HTTP raw request PoCs',
      'CVSS v3.1 vector string calculation and contextual severity classification',
      'Developer-friendly remediation advisories with code-level hardening guidance',
    ],
    screenshotUrl: '/cards/card-3.png',
    screenshotCaption: 'OWASP Top 10 Manual Verification & Vulnerability Scoring',
  },
  'digital-forensics-lab': {
    objective:
      'Combine Wazuh SIEM log collection and network monitoring with Volatility 3 memory analysis, Autopsy disk triage, and Wireshark PCAP inspection to investigate simulated incidents end-to-end.',
    methodology:
      'NIST SP 800-86 (Guide to Integrating Forensic Techniques into Incident Response), ISO/IEC 27037 (Digital Evidence Handling), and MITRE ATT&CK Tactic Mapping.',
    challenges:
      'Correlating high-volume Windows Sysmon and Linux Auditd telemetry with volatile RAM and disk artifacts while maintaining strict SHA-256 chain-of-custody cryptographic integrity.',
    architecture: [
      'Forensic Acquisition & SHA-256 Hashing',
      'Volatility 3 Volatile Memory Parsing',
      'Autopsy & FTK Disk & Event Log Triage',
      'Wireshark Network Traffic Inspection',
      'Root-Cause Timeline & Incident Report',
    ],
    keyFeatures: [
      'Volatile memory triage (extracting hidden process trees, injected DLLs, and sockets with Volatility 3)',
      'Filesystem artifact examination and deleted file recovery using Autopsy and FTK Imager',
      'Windows Event Log (.evtx) parsing (identifying Event IDs 4624, 4625, 4688, and Sysmon Event ID 1)',
      'Wireshark PCAP analysis for C2 beaconing frequencies and unencrypted credential transmission',
      'Cryptographic evidence integrity verification via SHA-256 checksums throughout the investigation lifecycle',
    ],
    screenshotUrl: '/cards/card-4.png',
    screenshotCaption: 'Volatility 3 Memory Artifact Triaging & Wazuh SIEM Correlation',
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

const cardVariant = {
  hidden: { opacity: 0, y: 32 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 },
  }),
};

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [modalPreviewMode, setModalPreviewMode] = useState<'interactive' | 'screenshot'>('interactive');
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
      return { ...found, title: 'Practical VAPT Assessment' };
    }
    return found;
  }).filter((p): p is Project => p !== null);

  const handleOpenModal = (project: Project) => {
    if (playModalOpen) playModalOpen();
    setSelectedProject(project);
    setModalPreviewMode('interactive');
    document.body.style.overflow = 'hidden';
  };

  const handleCloseModal = () => {
    if (playClick) playClick();
    setSelectedProject(null);
    document.body.style.overflow = 'unset';
  };

  const selectedMeta = selectedProject ? CASE_STUDY_META[selectedProject.id] : undefined;

  return (
    <section
      id="projects"
      className="py-16 lg:py-24 scroll-mt-20"
      style={{ background: '#10110F', borderTop: '1px solid rgba(245,243,237,0.06)' }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

        {/* Header */}
        <motion.div
          className="mb-12 max-w-2xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span
            className="inline-block px-3 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ background: 'rgba(185,161,106,0.1)', border: '1px solid rgba(185,161,106,0.2)', color: '#B9A16A' }}
          >
            Selected Works
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight mb-3" style={{ color: '#F5F3ED' }}>
            Featured Projects &<br />Case Studies
          </h2>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: '#DDD9D0' }}>
            Click any project to open the comprehensive technical case study, architecture workflow, verified methodology, and practical outcomes.
          </p>
        </motion.div>

        {/* 2x2 Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              custom={index}
              variants={cardVariant}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.1 }}
              className="group rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-350"
              style={{ background: '#191B18', border: '1px solid rgba(245,243,237,0.07)' }}
              whileHover={{
                borderColor: 'rgba(185,161,106,0.3)',
                y: -4,
                boxShadow: '0 24px 48px -12px rgba(0,0,0,0.6)',
                transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
              }}
            >
              {/* Preview */}
              <div
                onClick={() => handleOpenModal(project)}
                className="relative h-36 sm:h-44 overflow-hidden cursor-pointer"
                style={{ background: '#141513', borderBottom: '1px solid rgba(245,243,237,0.06)' }}
              >
                <div className="absolute inset-0 flex items-center justify-center transition-transform duration-700 group-hover:scale-105">
                  <ProjectPreview projectId={project.id} title={project.title} />
                </div>
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(to top, rgba(25,27,24,0.4), transparent)' }}
                />
                <span
                  className="absolute top-3 left-3 text-[11px] font-semibold pointer-events-none px-2.5 py-0.5 rounded-full"
                  style={{ background: 'rgba(16,17,15,0.85)', border: '1px solid rgba(245,243,237,0.1)', color: '#DDD9D0', backdropFilter: 'blur(8px)' }}
                >
                  0{index + 1} · {project.category}
                </span>
              </div>

              {/* Body */}
              <div className="p-6 flex-1">
                <h3
                  onClick={() => handleOpenModal(project)}
                  className="font-editorial text-xl sm:text-2xl font-bold mb-2 leading-snug cursor-pointer transition-colors duration-200"
                  style={{ color: '#F5F3ED' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#B9A16A'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#F5F3ED'; }}
                >
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed mb-4 line-clamp-2" style={{ color: '#DDD9D0' }}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-lg text-xs font-mono"
                      style={{ background: 'rgba(245,243,237,0.04)', border: '1px solid rgba(245,243,237,0.08)', color: '#B8B4AA' }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div
                className="px-6 pb-6 pt-4 flex items-center justify-between gap-3"
                style={{ borderTop: '1px solid rgba(245,243,237,0.06)' }}
              >
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playClick && playClick()}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200"
                    style={{ background: 'rgba(245,243,237,0.04)', border: '1px solid rgba(245,243,237,0.08)', color: '#DDD9D0' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(185,161,106,0.3)'; (e.currentTarget as HTMLAnchorElement).style.color = '#B9A16A'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(245,243,237,0.08)'; (e.currentTarget as HTMLAnchorElement).style.color = '#DDD9D0'; }}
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
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-semibold transition-all duration-200"
                  style={{ background: '#B9A16A', color: '#10110F' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = '#CDB97E'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = '#B9A16A'; }}
                >
                  <span>View Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            style={{ background: 'rgba(10,11,9,0.85)', backdropFilter: 'blur(16px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={handleCloseModal}
          >
            <motion.div
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl"
              style={{ background: '#191B18', border: '1px solid rgba(245,243,237,0.1)' }}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div
                className="sticky top-0 px-6 py-5 flex items-center justify-between z-10"
                style={{ background: '#191B18', borderBottom: '1px solid rgba(245,243,237,0.08)' }}
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#B9A16A' }}>
                    {selectedProject.category} · {selectedProject.year}
                  </span>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-bold mt-0.5" style={{ color: '#F5F3ED' }}>
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="p-2 rounded-full transition-colors"
                  style={{ background: 'rgba(245,243,237,0.06)', color: '#DDD9D0' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(245,243,237,0.1)'; (e.currentTarget as HTMLButtonElement).style.color = '#F5F3ED'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(245,243,237,0.06)'; (e.currentTarget as HTMLButtonElement).style.color = '#DDD9D0'; }}
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 space-y-6">

                {/* Visual View Switcher (Emulation vs Screenshot) */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider font-semibold" style={{ color: '#B8B4AA' }}>
                      Visual Evidence & Simulation
                    </span>
                    <div
                      className="inline-flex items-center gap-1 p-1 rounded-full text-xs font-sans"
                      style={{ background: 'rgba(245,243,237,0.04)', border: '1px solid rgba(245,243,237,0.08)' }}
                    >
                      <button
                        type="button"
                        onClick={() => setModalPreviewMode('interactive')}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold transition-colors"
                        style={modalPreviewMode === 'interactive'
                          ? { background: '#B9A16A', color: '#10110F' }
                          : { color: '#DDD9D0' }
                        }
                      >
                        <TerminalIcon className="w-3 h-3" />
                        <span>Interactive Emulation</span>
                      </button>
                      {selectedMeta?.screenshotUrl && (
                        <button
                          type="button"
                          onClick={() => setModalPreviewMode('screenshot')}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold transition-colors"
                          style={modalPreviewMode === 'screenshot'
                            ? { background: '#B9A16A', color: '#10110F' }
                            : { color: '#DDD9D0' }
                          }
                        >
                          <ImageIcon className="w-3 h-3" />
                          <span>Artifact Visual</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <div
                    className="rounded-xl overflow-hidden h-44 sm:h-52 flex items-center justify-center relative"
                    style={{ background: '#141513', border: '1px solid rgba(245,243,237,0.07)' }}
                  >
                    {modalPreviewMode === 'interactive' ? (
                      <ProjectPreview projectId={selectedProject.id} title={selectedProject.title} />
                    ) : (
                      selectedMeta?.screenshotUrl && (
                        <div className="w-full h-full relative group">
                          <img
                            src={selectedMeta.screenshotUrl}
                            alt={selectedMeta.screenshotCaption}
                            className="w-full h-full object-cover"
                          />
                          <div
                            className="absolute bottom-2 left-2 right-2 p-2 rounded-lg text-[11px] font-mono text-center"
                            style={{ background: 'rgba(16,17,15,0.85)', backdropFilter: 'blur(8px)', color: '#DDD9D0' }}
                          >
                            {selectedMeta.screenshotCaption}
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* Overview */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#B9A16A' }}>
                    1. Project Overview
                  </h4>
                  <p className="text-sm sm:text-base leading-relaxed" style={{ color: '#DDD9D0' }}>
                    {selectedProject.description}
                  </p>
                </div>

                {/* Problem Statement & Objectives */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl" style={{ background: 'rgba(245,243,237,0.03)', border: '1px solid rgba(245,243,237,0.07)' }}>
                    <h4 className="text-xs font-bold uppercase tracking-widest mb-2 flex items-center gap-1.5" style={{ color: '#B9A16A' }}>
                      <AlertTriangle className="w-3.5 h-3.5" />
                      Problem Statement
                    </h4>
                    <p className="text-xs sm:text-sm leading-relaxed" style={{ color: '#DDD9D0' }}>
                      {selectedProject.problemStatement}
                    </p>
                  </div>

                  {selectedMeta && (
                    <div className="p-4 rounded-xl" style={{ background: 'rgba(245,243,237,0.03)', border: '1px solid rgba(245,243,237,0.07)' }}>
                      <h4 className="text-xs font-bold uppercase tracking-widest mb-2 flex items-center gap-1.5" style={{ color: '#B9A16A' }}>
                        <Target className="w-3.5 h-3.5" />
                        Objectives
                      </h4>
                      <p className="text-xs sm:text-sm leading-relaxed" style={{ color: '#DDD9D0' }}>
                        {selectedMeta.objective}
                      </p>
                    </div>
                  )}
                </div>

                {/* Methodology & Standards */}
                {selectedMeta?.methodology && (
                  <div className="p-4 rounded-xl" style={{ background: 'rgba(185,161,106,0.05)', border: '1px solid rgba(185,161,106,0.15)' }}>
                    <h4 className="text-xs font-bold uppercase tracking-widest mb-2 flex items-center gap-1.5" style={{ color: '#B9A16A' }}>
                      <Compass className="w-3.5 h-3.5" />
                      Testing Methodology & Security Frameworks
                    </h4>
                    <p className="text-xs sm:text-sm leading-relaxed" style={{ color: '#F5F3ED' }}>
                      {selectedMeta.methodology}
                    </p>
                  </div>
                )}

                {/* Architecture Pipeline */}
                {selectedMeta && (
                  <div className="p-5 rounded-xl" style={{ background: 'rgba(245,243,237,0.03)', border: '1px solid rgba(245,243,237,0.07)' }}>
                    <h4 className="text-xs font-bold uppercase tracking-widest mb-3 flex items-center gap-1.5" style={{ color: '#DDD9D0' }}>
                      <Layers className="w-3.5 h-3.5" style={{ color: '#B9A16A' }} />
                      Architecture & Investigation Pipeline
                    </h4>
                    <div className="flex flex-wrap items-center gap-2">
                      {selectedMeta.architecture.map((step, i) => (
                        <React.Fragment key={step}>
                          <span
                            className="px-3 py-1.5 rounded-lg text-xs font-mono"
                            style={{ background: 'rgba(185,161,106,0.08)', border: '1px solid rgba(185,161,106,0.15)', color: '#DDD9D0' }}
                          >
                            {step}
                          </span>
                          {i < selectedMeta.architecture.length - 1 && (
                            <span className="text-xs font-bold" style={{ color: '#B9A16A' }}>→</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Features */}
                {selectedMeta?.keyFeatures && selectedMeta.keyFeatures.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest mb-3 flex items-center gap-1.5" style={{ color: '#B9A16A' }}>
                      <Star className="w-3.5 h-3.5" />
                      Key Capabilities & Security Features
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {selectedMeta.keyFeatures.map((feat, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-xl flex items-start gap-2.5 text-xs leading-relaxed"
                          style={{ background: 'rgba(245,243,237,0.03)', border: '1px solid rgba(245,243,237,0.06)', color: '#DDD9D0' }}
                        >
                          <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: '#B9A16A' }} />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Sanitized Findings (for Practical VAPT Assessment) */}
                {selectedProject.id === 'owasp-top-10-assessment' && (
                  <div className="p-5 rounded-xl space-y-3" style={{ background: 'rgba(245,243,237,0.03)', border: '1px solid rgba(245,243,237,0.07)' }}>
                    <h4 className="text-xs font-bold uppercase tracking-widest flex items-center gap-1.5" style={{ color: '#B9A16A' }}>
                      <FileWarning className="w-3.5 h-3.5" />
                      Sanitized Sample Findings ({vaptAssessmentData.methodology})
                    </h4>
                    <div className="space-y-2.5">
                      {vaptAssessmentData.findings.slice(0, 2).map((f) => (
                        <div key={f.id} className="p-3.5 rounded-xl" style={{ background: 'rgba(245,243,237,0.03)', border: '1px solid rgba(245,243,237,0.07)' }}>
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="text-xs font-mono font-bold" style={{ color: '#B9A16A' }}>{f.id}</span>
                            <span className="text-[11px] font-mono px-2 py-0.5 rounded-full" style={{ background: 'rgba(192,68,42,0.1)', border: '1px solid rgba(192,68,42,0.2)', color: '#E07A5F' }}>
                              {f.severity} · CVSS {f.cvssScore}
                            </span>
                            <span className="text-xs" style={{ color: '#B8B4AA' }}>{f.category}</span>
                          </div>
                          <div className="text-sm font-semibold" style={{ color: '#F5F3ED' }}>{f.title}</div>
                          <p className="text-xs mt-1" style={{ color: '#B8B4AA' }}>{f.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Implementation Details */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: '#B8B4AA' }}>
                    Technical Implementation & Execution
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.implementationDetails.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed" style={{ color: '#DDD9D0' }}>
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#B9A16A' }} />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Challenges & Lessons Learned */}
                {selectedMeta && (
                  <div className="p-4 rounded-xl" style={{ background: 'rgba(245,243,237,0.03)', border: '1px solid rgba(245,243,237,0.07)' }}>
                    <h4 className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#B8B4AA' }}>
                      Technical Challenges & Engineering Mitigations
                    </h4>
                    <p className="text-xs sm:text-sm leading-relaxed" style={{ color: '#DDD9D0' }}>
                      {selectedMeta.challenges}
                    </p>
                  </div>
                )}

                {/* Results & Status */}
                <div
                  className="p-4 rounded-xl flex items-start gap-2.5"
                  style={{ background: 'rgba(185,161,106,0.06)', border: '1px solid rgba(185,161,106,0.15)' }}
                >
                  <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#B9A16A' }} />
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest block mb-0.5" style={{ color: '#B9A16A' }}>
                      Verified Outcomes & Operational Status
                    </span>
                    <p className="text-sm leading-relaxed" style={{ color: '#DDD9D0' }}>{selectedProject.resultsOrStatus}</p>
                  </div>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#B8B4AA' }}>
                    Technologies & Frameworks
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg text-xs font-mono"
                        style={{ background: 'rgba(245,243,237,0.04)', border: '1px solid rgba(245,243,237,0.08)', color: '#DDD9D0' }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div
                className="sticky bottom-0 px-6 py-4 flex items-center justify-between"
                style={{ background: '#191B18', borderTop: '1px solid rgba(245,243,237,0.08)' }}
              >
                {selectedProject.githubUrl ? (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold transition-all duration-200"
                    style={{ background: '#B9A16A', color: '#10110F' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = '#CDB97E'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = '#B9A16A'; }}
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
                  className="px-5 py-2 rounded-full text-xs font-semibold transition-all duration-200"
                  style={{ background: 'rgba(245,243,237,0.06)', border: '1px solid rgba(245,243,237,0.1)', color: '#DDD9D0' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(245,243,237,0.1)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(245,243,237,0.06)'; }}
                >
                  Close Case Study
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
