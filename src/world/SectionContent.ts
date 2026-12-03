import { personalData } from '../data/personal';
import { projectsData } from '../data/projects';
import { skillGroups } from '../data/skills';
import { achievementsData } from '../data/achievements';
import { educationData } from '../data/education';
import { experienceData } from '../data/experience';
import { certificationsData } from '../data/certifications';
import { researchArticles } from '../data/research';
import { vaptAssessmentData } from '../data/vaptReports';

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

export interface ResearchCard {
  id: string;
  title: string;
  category: string;
  status: string;
  datePlaceholder: string;
  summary: string;
  methodologyOverview: string;
  tools: string[];
  intendedFindings: string;
}

export interface SectionContent {
  title: string;
  subtitle?: string;
  body?: string;
  experience?: typeof experienceData;
  items?: { label: string; value?: string; description?: string; tags?: string[] }[];
  projects?: ProjectCard[];
  research?: ResearchCard[];
  vaptSummary?: typeof vaptAssessmentData;
  links?: { label: string; url: string; icon: string }[];
  stats?: { label: string; value: string }[];
  showContactForm?: boolean;
}

const mapProjects = (ids?: string[]): ProjectCard[] =>
  (ids ? projectsData.filter((p) => ids.includes(p.id)) : projectsData).map((p) => ({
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
  }));

const offensiveGroup = skillGroups.find((g) => g.id === 'offensive-security');
const defensiveGroup = skillGroups.find((g) => g.id === 'defensive-security');
const dfirGroup = skillGroups.find((g) => g.id === 'dfir');
const grcGroup = skillGroups.find((g) => g.id === 'grc');
const devGroup = skillGroups.find((g) => g.id === 'programming-development');
const autoGroup = skillGroups.find((g) => g.id === 'automation-testing');

export const SECTION_CONTENT: Record<string, SectionContent> = {
  // ── 1. Intro Road: About Me & Profile Highlights ───────────────────────────
  about: {
    title: personalData.name,
    subtitle: 'Cybersecurity Engineer · Information Security & Digital Forensics',
    body: personalData.summary,
    stats: [
      { label: 'Location', value: personalData.location },
      { label: 'University', value: 'Karunya Institute of Technology and Science' },
      { label: 'Postgraduate Degree', value: 'M.Sc. Information Security & Digital Forensics (8.3 CGPA)' },
      { label: 'Undergraduate Degree', value: 'B.Sc. Information Security & Digital Forensics (2022–2025)' },
    ],
    links: [
      { label: 'LinkedIn', url: personalData.linkedin, icon: '💼' },
      { label: 'GitHub', url: personalData.github, icon: '⚙️' },
      { label: 'Email', url: `mailto:${personalData.email}`, icon: '📧' },
    ],
  },

  highlights: {
    title: 'Key Professional Highlights & Focus Areas',
    subtitle: personalData.headline,
    body: personalData.subtitle,
    stats: [
      { label: 'Availability', value: personalData.clearanceNotice || 'Available for Security Engineering, VAPT, DFIR & SOC Roles' },
      { label: 'Industry Role', value: 'Cyber Security Engineer — Pitowings (Feb–May 2025)' },
      { label: 'International CTF', value: '4th Place — Karunya International CTF' },
      { label: 'Global CTF', value: 'Top 50 — DEFCON CTF' },
    ],
    items: personalData.roles.map((role) => ({
      label: role,
      value: 'Verified Focus Area',
    })),
  },

  // ── 2. Experience District ─────────────────────────────────────────────────
  experience: {
    title: 'Professional Experience — Technology District',
    subtitle: 'Verified Industry Security Engineering Experience',
    body: 'Chronological industry experience conducting manual web application security testing, OWASP Top 10 verification, and developer remediation handoffs.',
    experience: experienceData,
  },

  // ── 3. Red Team World (Right Path) ─────────────────────────────────────────
  'redteam-skills': {
    title: 'Penetration Testing Facility — Offensive Security',
    subtitle: offensiveGroup?.description,
    body: 'Structured offensive security testing across authentication boundaries, injection sinks, business logic flaws, and network reconnaissance.',
    items: (offensiveGroup?.skills || []).map((s) => ({
      label: s.name,
      value: s.proficiency,
    })),
  },

  'redteam-tools': {
    title: 'Security Research Lab — Offensive Toolchain',
    subtitle: 'Burp Suite · Nmap · Metasploit · Gobuster · Kali Linux · Python',
    body: 'Core offensive reconnaissance, proxy interception, enumeration, and custom Python security automation tools used across VAPT engagements and labs.',
    items: [
      { label: 'Burp Suite', value: 'Hands-On', description: 'Manual HTTP request interception, Repeater parameter tampering, and Intruder fuzzing.' },
      { label: 'Nmap', value: 'Hands-On', description: 'Service/port discovery, NSE vulnerability scripts, and network perimeter enumeration.' },
      { label: 'Metasploit', value: 'Hands-On', description: 'Controlled vulnerability validation and post-exploitation lab exercises.' },
      { label: 'Gobuster & Dirb', value: 'Hands-On', description: 'Directory, endpoint, and virtual host brute-force enumeration.' },
      { label: 'Kali Linux', value: 'Primary OS', description: 'Dedicated offensive testing workstation environment.' },
      { label: 'Python Security Automation', value: 'Core Competency', description: 'Custom recursive crawlers, payload testers, and report generators.' },
    ],
  },

  'project-scanner': {
    title: 'Advanced Web Vulnerability Scanner',
    subtitle: 'Offensive Security / Python Security Automation',
    projects: mapProjects(['web-vulnerability-scanner']),
  },

  'project-vapt': {
    title: 'Practical VAPT Assessment & Report Lab',
    subtitle: 'OWASP Top 10 Web Application Security Assessment',
    vaptSummary: vaptAssessmentData,
    projects: mapProjects(['owasp-top-10-assessment']),
  },

  // ── 4. Blue Team World (Left Path) ─────────────────────────────────────────
  'blueteam-soc': {
    title: 'SOC Operations Centre — Defensive Security',
    subtitle: defensiveGroup?.description,
    body: 'Blue-team security monitoring, Wazuh SIEM log correlation, Wireshark traffic inspection, threat detection, and incident response triage.',
    items: (defensiveGroup?.skills || []).map((s) => ({
      label: s.name,
      value: s.proficiency,
    })),
  },

  'blueteam-dfir': {
    title: 'Digital Forensics Lab (DFIR)',
    subtitle: dfirGroup?.description,
    body: 'End-to-end host memory, disk image, Windows Event Log, and network PCAP investigation workflows maintaining cryptographic chain-of-custody.',
    items: (dfirGroup?.skills || []).map((s) => ({
      label: s.name,
      value: s.proficiency,
    })),
  },

  'project-bluelabs': {
    title: 'SOC Monitoring & Digital Forensics Projects',
    subtitle: 'Defensive Telemetry, SIEM Alerting & Forensic Investigation Labs',
    projects: mapProjects(['security-monitoring-soc-lab', 'digital-forensics-lab']),
  },

  // ── 5. Central Project District (All 6 Projects) ───────────────────────────
  projects: {
    title: 'Central Project District — Complete Portfolio Showcase',
    subtitle: 'Click any project card to view Problem Statement, Architecture, Preview & GitHub Repo',
    projects: mapProjects(),
  },

  // ── 6. AI & Python Automation District ─────────────────────────────────────
  'ai-automation': {
    title: 'AI, Automation & Software Engineering District',
    subtitle: 'CyberTwin AI · Epoteck Full-Stack · Python & Playwright Automation',
    body: `${devGroup?.description || ''} ${autoGroup?.description || ''}`,
    projects: mapProjects(['cybertwin-ai', 'epoteck-fullstack', 'web-vulnerability-scanner']),
    items: [...(devGroup?.skills || []), ...(autoGroup?.skills || [])].map((s) => ({
      label: s.name,
      value: s.proficiency,
    })),
  },

  // ── 7. Achievements & CTF Arena ────────────────────────────────────────────
  achievements: {
    title: 'CTF Tournament Arena — Verified Achievements',
    subtitle: 'International, Global DEFCON & National Competitive Standings',
    items: achievementsData.map((a) => ({
      label: a.title,
      value: a.rankBadge,
      description: `${a.issuerOrHost} — ${a.description}`,
      tags: a.platformsOrTopics,
    })),
  },

  // ── 8. Education & Certifications Campus ───────────────────────────────────
  education: {
    title: 'Karunya Institute of Technology and Science',
    subtitle: 'Undergraduate & Postgraduate Academic Qualifications',
    items: educationData.map((ed) => ({
      label: ed.degree,
      value: `${ed.duration} · CGPA ${ed.cgpa}`,
      description: `${ed.institution} (${ed.status})`,
      tags: ed.highlights,
    })),
  },

  certifications: {
    title: 'Certifications & Technical Training Hall',
    subtitle: 'Verified Certifications & Professional Coursework',
    items: certificationsData.map((c) => ({
      label: c.title,
      value: `${c.issuer} · ${c.status}`,
      description: c.verificationNote || '',
      tags: [c.badgeType],
    })),
  },

  // ── 9. Research & GRC Knowledge Centre ─────────────────────────────────────
  research: {
    title: 'Research & Governance Knowledge Centre',
    subtitle: 'Technical Research Papers & GRC Standards (ISO/IEC 27001, GDPR, CCPA)',
    body: grcGroup?.description,
    research: researchArticles,
    items: (grcGroup?.skills || []).map((s) => ({
      label: s.name,
      value: s.proficiency,
    })),
  },

  // ── 10. Final Destination: Contact & Resume Station ────────────────────────
  contact: {
    title: "Let's Build Something Secure Together",
    subtitle: 'Contact Station, Direct Profiles & Official Resume Download',
    body: 'Thank you for riding through my cybersecurity career journey. Reach out directly below, download my resume, or restart the ride.',
    stats: [
      { label: 'Direct Email', value: personalData.email },
      { label: 'Academic Email', value: personalData.academicEmail || 'sriragav@karunya.edu.in' },
      { label: 'Phone', value: personalData.phone },
      { label: 'Location', value: personalData.location },
    ],
    links: [
      { label: 'Download / View Resume', url: '/resume/Sri_Ragav_Surya_Resume.pdf', icon: '📄' },
      { label: 'LinkedIn Profile', url: personalData.linkedin, icon: '💼' },
      { label: 'GitHub Repositories', url: personalData.github, icon: '⚙️' },
      { label: 'Send Email', url: `mailto:${personalData.email}`, icon: '📧' },
    ],
    showContactForm: true,
  },
};
