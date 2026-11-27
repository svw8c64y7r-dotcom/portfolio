import React, { useState } from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  Github, 
  Layers, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  X, 
  ArrowUpRight,
  Sparkles,
  Terminal,
  Activity,
  Code,
  FileText,
  Lock
} from 'lucide-react';
import { projectsData } from '../data/projects';
import { Project } from '../types';
import { useSound } from '../context/SoundContext';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { playClick, playModalOpen } = useSound();

  const projectImages: Record<string, string> = {
    'web-vulnerability-scanner': '/projects/project-1.png',
    'cybertwin-ai': '/cards/card-1.png',
    'epoteck-fullstack': '/projects/project-2.png',
    'owasp-top-10-assessment': '/cards/card-2.png',
    'digital-forensics-lab': '/cards/card-3.png',
    'security-monitoring-soc-lab': '/cards/card-4.png'
  };

  const projectArchitectures: Record<string, string> = {
    'web-vulnerability-scanner': 'Client / CLI Engine -> Depth-Controlled Crawler -> Injection Test Vector Pipeline (SQLi, XSS, Path Traversal) -> Response Analyzer -> Markdown / Console Reporting.',
    'cybertwin-ai': 'Environment Telemetry & Topology Ingestion -> NetworkX Attack Graph Builder -> Constrained LLM Privilege Escalation Agent -> MITRE ATT&CK Mapping -> Blast Radius Simulator.',
    'epoteck-fullstack': 'React Frontend Client -> RESTful Gateway -> Spring Security Filter Chain (RBAC / JWT) -> Service Layer -> Spring Data JPA / Hibernate -> PostgreSQL.',
    'owasp-top-10-assessment': 'Scoping & Threat Modeling -> Burp Suite Active Proxy & Passive Interception -> Parameter Tampering & Auth Flaw Proof of Concept -> CVSS 3.1 Scoring -> Technical Remediation Report.',
    'digital-forensics-lab': 'Evidence Acquisition & Cryptographic Hashing -> Volatility 3 Memory Extraction (Processes, Handles, Sockets) -> Autopsy Filesystem Reconstruction -> Wireshark PCAP Correlation.',
    'security-monitoring-soc-lab': 'Endpoint Telemetry Agents (Windows Sysmon & Linux Auditd) -> Wazuh SIEM Server -> Rule Matching & MITRE ATT&CK Tagging -> Alert Correlation -> Incident Response Containment.'
  };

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

  return (
    <section id="projects" className="py-24 bg-cream border-t border-navy/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-3">
              <span>Selected Works</span>
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-navy tracking-tight">
              Featured Security Projects
            </h2>
            <p className="font-sans text-base sm:text-lg text-navy/70 mt-3 max-w-2xl">
              Production-grade vulnerability scanners, AI attack emulation engines, full-stack architectures, and practical investigative laboratories.
            </p>
          </div>

          <div className="text-xs font-mono text-navy/70 bg-white px-4 py-2 rounded-full border border-navy/10 shadow-soft-sm shrink-0">
            {projectsData.length} Verified Technical Projects
          </div>
        </div>

        {/* Modern Large Asymmetric / 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {projectsData.map((project, idx) => {
            const imgSrc = projectImages[project.id] || '/projects/project-1.png';

            return (
              <div 
                key={project.id}
                className="group rounded-3xl bg-white border border-navy/10 overflow-hidden shadow-soft hover:shadow-card-hover hover:border-forest/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Project Screenshot / Visual Header */}
                  <div 
                    onClick={() => handleOpenModal(project)}
                    className="relative aspect-[16/10] overflow-hidden bg-beige-100 cursor-pointer border-b border-navy/10"
                  >
                    <img 
                      src={imgSrc} 
                      alt={project.title}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/10 transition-colors duration-300" />
                    
                    {/* Category Pill on Image */}
                    <div className="absolute top-4 left-4">
                      <span className="text-[11px] font-semibold text-navy bg-white/95 backdrop-blur-md px-3 py-1 rounded-full border border-navy/10 shadow-sm">
                        {project.tag || project.category}
                      </span>
                    </div>

                    {/* Quick View Pill */}
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-cream bg-forest px-3 py-1.5 rounded-full shadow-md">
                        <span>View Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-7 sm:p-8">
                    
                    {/* Title */}
                    <h3 
                      onClick={() => handleOpenModal(project)}
                      className="font-editorial text-2xl font-bold text-navy hover:text-forest transition-colors cursor-pointer mb-3 leading-snug"
                    >
                      {project.title}
                    </h3>

                    {/* Short Description */}
                    <p className="font-sans text-sm text-navy/70 leading-relaxed mb-6 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Technology Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.slice(0, 5).map(tech => (
                        <span 
                          key={tech}
                          className="px-2.5 py-1 rounded-md text-xs font-mono font-medium text-navy/75 bg-beige-50 border border-navy/10"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 5 && (
                        <span className="px-2 py-1 rounded-md text-xs font-mono text-navy/40 bg-navy/[0.02]">
                          +{project.technologies.length - 5}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Actions: GitHub Button & View Details Button */}
                <div className="px-7 sm:px-8 pb-7 pt-2 flex items-center justify-between gap-4 border-t border-navy/[0.07]">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (playClick) playClick();
                    }}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-navy/70 hover:text-navy px-3.5 py-2 rounded-full border border-navy/15 hover:border-navy/30 transition-all duration-200"
                  >
                    <Github className="w-4 h-4" />
                    <span>Source Code</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleOpenModal(project)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-cream bg-forest hover:bg-forest-900 px-4 py-2 rounded-full transition-all duration-200 shadow-sm"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Elegant Project Details Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-navy/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div 
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-cream border border-navy/15 shadow-2xl p-6 sm:p-10 text-navy"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={handleCloseModal}
              className="absolute top-6 right-6 p-2 rounded-full text-navy/60 hover:text-navy hover:bg-navy/10 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Modal Header */}
            <div className="pr-12 mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold mb-3">
                <span>{selectedProject.tag || selectedProject.category}</span>
                <span>•</span>
                <span>{selectedProject.year}</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-navy">
                {selectedProject.title}
              </h2>
            </div>

            {/* Visual Screenshot */}
            <div className="rounded-2xl overflow-hidden border border-navy/10 bg-white mb-8 shadow-soft">
              <img 
                src={projectImages[selectedProject.id] || '/projects/project-1.png'} 
                alt={selectedProject.title} 
                className="w-full max-h-[380px] object-cover object-top"
              />
            </div>

            {/* Modal Body Grid */}
            <div className="space-y-8 font-sans">
              
              {/* Project Overview */}
              <div>
                <h4 className="font-editorial text-xl font-bold text-navy mb-2">
                  Project Overview
                </h4>
                <p className="text-sm sm:text-base text-navy/75 leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              {/* Problem & Solution Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 rounded-2xl bg-white border border-navy/10 shadow-soft-sm">
                  <h5 className="text-xs uppercase tracking-wider font-bold text-coral mb-2">
                    Problem Statement
                  </h5>
                  <p className="text-xs sm:text-sm text-navy/75 leading-relaxed">
                    {selectedProject.problemStatement}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-forest/[0.06] border border-forest/15 shadow-soft-sm">
                  <h5 className="text-xs uppercase tracking-wider font-bold text-forest mb-2">
                    Solution Provided
                  </h5>
                  <p className="text-xs sm:text-sm text-navy/80 leading-relaxed">
                    Delivered a robust, verifiable security solution engineered to automate discovery, mitigate risk exposure, and enforce strict boundary testing.
                  </p>
                </div>
              </div>

              {/* Architecture & Workflow Summary */}
              <div className="p-5 rounded-2xl bg-white border border-navy/10 shadow-soft-sm">
                <h4 className="text-xs uppercase tracking-wider font-bold text-navy/60 mb-2 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-forest" />
                  <span>Architecture & Workflow Summary</span>
                </h4>
                <p className="text-xs sm:text-sm font-mono text-navy/80 leading-relaxed bg-beige-50 p-3 rounded-xl border border-navy/10">
                  {projectArchitectures[selectedProject.id] || 'Modular security architecture structured for high throughput, verifiable telemetry, and deterministic test results.'}
                </p>
              </div>

              {/* Implementation Details */}
              <div>
                <h4 className="font-editorial text-xl font-bold text-navy mb-3">
                  Implementation Details
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedProject.implementationDetails.map((item, idx) => (
                    <div 
                      key={idx} 
                      className="p-3.5 rounded-xl bg-white border border-navy/10 flex items-start gap-2.5 text-xs text-navy/80"
                    >
                      <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies Used */}
              <div>
                <h4 className="text-xs uppercase tracking-wider font-bold text-navy/50 mb-3">
                  Technologies & Frameworks
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map(tech => (
                    <span 
                      key={tech}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium text-navy bg-white border border-navy/10 shadow-soft-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Results & Status */}
              <div className="p-5 rounded-2xl bg-beige-100 border border-navy/10">
                <h4 className="text-xs uppercase tracking-wider font-bold text-navy/60 mb-2">
                  Results & Current Status
                </h4>
                <p className="text-xs sm:text-sm text-navy/80 leading-relaxed">
                  {selectedProject.resultsOrStatus}
                </p>
              </div>

              {/* Modal Actions */}
              <div className="pt-4 border-t border-navy/10 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-navy text-cream text-xs font-semibold hover:bg-navy-800 transition-colors shadow-soft"
                >
                  <Github className="w-4 h-4" />
                  <span>View GitHub Repository</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-6 py-3 rounded-full bg-white text-navy text-xs font-semibold border border-navy/15 hover:bg-beige-50 transition-colors"
                >
                  Close Window
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </section>
  );
};
