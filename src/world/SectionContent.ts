import { personalData } from '../data/personal';
import { projectsData } from '../data/projects';
import { skillGroups } from '../data/skills';
import { achievementsData } from '../data/achievements';
import { educationData } from '../data/education';
import { experienceData } from '../data/experience';
import { certificationsData } from '../data/certifications';

export interface ProjectCard {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  problemStatement: string;
  implementationDetails: string[];
  resultsOrStatus: string;
  technologies: string[];
  githubUrl?: string;
  highlights: string[];
}

export interface SectionContent {
  title: string;
  subtitle?: string;
  body?: string;
  experience?: typeof experienceData;
  items?: { label: string; value?: string; description?: string; tags?: string[] }[];
  projects?: ProjectCard[];
  links?: { label: string; url: string; icon: string }[];
  stats?: { label: string; value: string }[];
}

const FEATURED_PROJECT_IDS = [
  'web-vulnerability-scanner',
  'cybertwin-ai',
  'owasp-top-10-assessment',
  'digital-forensics-lab',
  'security-monitoring-soc-lab',
];

export const SECTION_CONTENT: Record<string, SectionContent> = {
  about: {
    title: personalData.name,
    subtitle: 'Cybersecurity Engineer · Information Security & Digital Forensics',
    body: personalData.summary,
    experience: experienceData,
    stats: [
      { label: 'Location', value: personalData.location },
      { label: 'University', value: 'Karunya Institute of Technology and Science' },
      { label: 'Degree', value: 'M.Sc. Information Security & Digital Forensics' },
      { label: 'Status', value: 'Available for VAPT, SOC & DFIR Roles' },
    ],
    links: [
      { label: 'LinkedIn', url: personalData.linkedin, icon: '💼' },
      { label: 'GitHub', url: personalData.github, icon: '⚙️' },
      { label: 'Email', url: `mailto:${personalData.email}`, icon: '📧' },
    ],
  },

  redteam: {
    title: 'RED TEAM HQ — Offensive Security',
    subtitle: 'Vulnerability Assessment & Penetration Testing',
    body: 'Hands-on offensive security testing across web applications, APIs, and network perimeters using industry-standard reconnaissance and exploitation toolchains.',
    items: skillGroups
      .filter((g) => g.id === 'offensive-security')
      .flatMap((g) => g.skills)
      .map((s): { label: string; value?: string } => ({ label: s.name, value: s.proficiency }))
      .concat([
        { label: 'Kali Linux', value: 'Primary OS' },
        { label: 'Dirb / Gobuster', value: 'Hands-On' },
      ]),
  },

  soc: {
    title: 'SOC TOWER — Security Operations',
    subtitle: 'Security Monitoring · SIEM · Incident Response · Log Analysis',
    body: 'Blue-team telemetry engineering, endpoint log correlation, threat detection rules, and incident response triage workflows.',
    items: skillGroups
      .filter((g) => g.id === 'defensive-security')
      .flatMap((g) => g.skills)
      .map((s) => ({ label: s.name, value: s.proficiency })),
  },

  forensics: {
    title: 'FORENSICS LAB — Digital Forensics & DFIR',
    subtitle: 'Memory Forensics · Network Forensics · Evidence Preservation',
    body: 'Volatile memory investigation, disk image triage, Windows Event Log correlation, and network PCAP inspection following forensic chain-of-custody standards.',
    items: skillGroups
      .filter((g) => g.id === 'dfir')
      .flatMap((g) => g.skills)
      .map((s) => ({ label: s.name, value: s.proficiency })),
  },

  projects: {
    title: 'AI RESEARCH CENTRE — Featured Projects',
    subtitle: 'Click any project card to inspect architecture, implementation, and live GitHub repository',
    projects: projectsData
      .filter((p) => FEATURED_PROJECT_IDS.includes(p.id))
      .map((p) => ({
        id: p.id,
        title: p.title,
        category: p.category,
        year: p.year || '2026',
        description: p.description,
        problemStatement: p.problemStatement,
        implementationDetails: p.implementationDetails,
        resultsOrStatus: p.resultsOrStatus,
        technologies: p.technologies,
        githubUrl: p.githubUrl,
        highlights: p.highlights || [],
      })),
  },

  achievements: {
    title: 'ACHIEVEMENT PLAZA — CTF & Competitions',
    subtitle: 'International rankings and competitive cybersecurity standing',
    items: achievementsData.map((a) => ({
      label: a.title.replace(/â€“/g, '–'),
      value: a.rankBadge,
      description: a.description,
      tags: a.platformsOrTopics,
    })),
  },

  education: {
    title: 'EDUCATION CENTRE — Karunya University',
    subtitle: 'Karunya Institute of Technology and Science · Academic & Professional Credentials',
    items: educationData
      .map((e) => ({
        label: e.degree,
        value: `${e.duration.replace(/â€“/g, '–')} · CGPA ${e.cgpa} · ${e.status}`,
        description: e.institution,
        tags: e.highlights,
      }))
      .concat(
        certificationsData.slice(0, 4).map((c) => ({
          label: `Certification: ${c.title}`,
          value: `${c.issuer} · ${c.status}`,
          description: c.verificationNote,
          tags: [c.badgeType],
        }))
      ),
  },

  contact: {
    title: 'CONTACT STATION — Get In Touch',
    subtitle: 'Available for Cybersecurity Engineering, VAPT, DFIR, and SOC opportunities',
    links: [
      { label: 'Send Email', url: `mailto:${personalData.email}`, icon: '📧' },
      { label: 'LinkedIn Profile', url: personalData.linkedin, icon: '💼' },
      { label: 'GitHub Repositories', url: personalData.github, icon: '⚙️' },
      { label: 'Download Resume (PDF)', url: '/resume/Sri_Ragav_Surya_Resume.pdf', icon: '📄' },
    ],
    stats: [
      { label: 'Personal Email', value: personalData.email },
      { label: 'Academic Email', value: personalData.academicEmail || personalData.email },
      { label: 'Phone', value: personalData.phone },
      { label: 'Location', value: personalData.location },
    ],
  },
};
