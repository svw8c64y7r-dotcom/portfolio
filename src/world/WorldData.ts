// Connected 3D Cybersecurity Career Journey — World Map & District Layout
// -Z is forward along the journey from Start (+90) to Final Contact Station (-132).

export type DistrictTheme =
  | 'intro'
  | 'experience'
  | 'redteam'
  | 'blueteam'
  | 'projects'
  | 'ai'
  | 'arena'
  | 'campus'
  | 'research'
  | 'contact';

export interface BuildingDef {
  id: string;
  label: string;
  sublabel: string;
  district: DistrictTheme;
  routeLabel: string;
  position: [number, number, number];
  size: [number, number, number]; // width, height, depth
  color: string;
  roofColor: string;
  accentColor: string;
  icon: string;
  section: string;
  style?: 'pavilion' | 'tower' | 'dome' | 'redlab' | 'soccenter' | 'arena' | 'campus';
  faceAngle?: number; // explicit override (radians)
}

export const START_POSITION: [number, number, number] = [0, 0, 88];
export const JUNCTION_POSITION: [number, number, number] = [0, 0, 8];

export const WORLD_BOUNDS = {
  minX: -58,
  maxX: 58,
  minZ: -146,
  maxZ: 102,
};

export const WORLD_SIZE = 165; // ground half-extent

export const BUILDINGS: BuildingDef[] = [
  // ── STAGE 4: FIRST ROAD SECTION (Intro & Professional Summary) ─────────────
  {
    id: 'about',
    label: 'ABOUT ME CENTRE',
    sublabel: 'Summary & Biography',
    district: 'intro',
    routeLabel: '1 · Intro Road',
    position: [-15, 0, 56],
    size: [9, 6, 7],
    color: '#f2cc8f',
    roofColor: '#e07a5f',
    accentColor: '#ffd166',
    icon: '👋',
    section: 'about',
    style: 'pavilion',
  },
  {
    id: 'highlights',
    label: 'PROFILE HIGHLIGHTS',
    sublabel: 'CGPA · Roles · Focus Areas',
    district: 'intro',
    routeLabel: '1 · Intro Road',
    position: [15, 0, 56],
    size: [9, 5.5, 7],
    color: '#e8c59e',
    roofColor: '#b56576',
    accentColor: '#ffcdb2',
    icon: '⭐',
    section: 'highlights',
    style: 'dome',
  },

  // ── STAGE 4 / SECTION 5: SECOND ROAD SECTION (Experience District) ─────────
  {
    id: 'experience',
    label: 'PITOWINGS HQ',
    sublabel: 'Cyber Security Engineer · 2025',
    district: 'experience',
    routeLabel: '2 · Experience District',
    position: [-16, 0, 28],
    size: [10, 8.5, 8],
    color: '#d98a6c',
    roofColor: '#6d597a',
    accentColor: '#ffd166',
    icon: '🏢',
    section: 'experience',
    style: 'tower',
  },

  // ── STAGE 5 / RIGHT PATH (x > 0): RED TEAM DISTRICT ────────────────────────
  {
    id: 'red-pentest',
    label: 'VAPT FACILITY',
    sublabel: 'Offensive Security Skills',
    district: 'redteam',
    routeLabel: 'Right · Red Team World',
    position: [22, 0, -4],
    size: [9, 7, 8],
    color: '#8c2f39',
    roofColor: '#d62828',
    accentColor: '#ff7b54',
    icon: '⚔️',
    section: 'redteam-skills',
    style: 'redlab',
    faceAngle: Math.PI / 2,
  },
  {
    id: 'red-tools',
    label: 'SECURITY RESEARCH LAB',
    sublabel: 'Burp Suite · Nmap · Kali',
    district: 'redteam',
    routeLabel: 'Right · Red Team World',
    position: [44, 0, -16],
    size: [9, 7.5, 8],
    color: '#7f1d1d',
    roofColor: '#f77f00',
    accentColor: '#ff9f1c',
    icon: '🧰',
    section: 'redteam-tools',
    style: 'redlab',
    faceAngle: -Math.PI / 2,
  },
  {
    id: 'red-scanner',
    label: 'WEB VULN SCANNER',
    sublabel: 'Python Automated Crawler & SQLi/XSS',
    district: 'redteam',
    routeLabel: 'Right · Red Team World',
    position: [22, 0, -28],
    size: [9, 6.5, 8],
    color: '#9b2226',
    roofColor: '#e63946',
    accentColor: '#ffb703',
    icon: '🕷️',
    section: 'project-scanner',
    style: 'redlab',
    faceAngle: Math.PI / 2,
  },
  {
    id: 'red-vapt-report',
    label: 'PRACTICAL VAPT LAB',
    sublabel: 'OWASP Top 10 & CVSS Findings',
    district: 'redteam',
    routeLabel: 'Right · Red Team World',
    position: [44, 0, -40],
    size: [9, 6.5, 8],
    color: '#6b1d2f',
    roofColor: '#d90429',
    accentColor: '#ff758f',
    icon: '📋',
    section: 'project-vapt',
    style: 'redlab',
    faceAngle: -Math.PI / 2,
  },

  // ── STAGE 5 / LEFT PATH (x < 0): BLUE TEAM DISTRICT ────────────────────────
  {
    id: 'blue-soc',
    label: 'SOC OPERATIONS CENTRE',
    sublabel: 'SIEM · Threat Monitoring · IR',
    district: 'blueteam',
    routeLabel: 'Left · Blue Team World',
    position: [-22, 0, -4],
    size: [9.5, 9, 8],
    color: '#1d3557',
    roofColor: '#0096c7',
    accentColor: '#48cae4',
    icon: '🛡️',
    section: 'blueteam-soc',
    style: 'soccenter',
    faceAngle: -Math.PI / 2,
  },
  {
    id: 'blue-forensics',
    label: 'DIGITAL FORENSICS LAB',
    sublabel: 'Volatility 3 · Autopsy · PCAP',
    district: 'blueteam',
    routeLabel: 'Left · Blue Team World',
    position: [-44, 0, -18],
    size: [9.5, 6.5, 8],
    color: '#264653',
    roofColor: '#00b4d8',
    accentColor: '#90e0ef',
    icon: '🔬',
    section: 'blueteam-dfir',
    style: 'soccenter',
    faceAngle: Math.PI / 2,
  },
  {
    id: 'blue-projects',
    label: 'SOC & DFIR PROJECTS',
    sublabel: 'Wazuh SIEM & Forensics Labs',
    district: 'blueteam',
    routeLabel: 'Left · Blue Team World',
    position: [-22, 0, -34],
    size: [9.5, 7, 8],
    color: '#1b4965',
    roofColor: '#38bdf8',
    accentColor: '#bae6fd',
    icon: '📡',
    section: 'project-bluelabs',
    style: 'soccenter',
    faceAngle: -Math.PI / 2,
  },

  // ── STAGE 6: RECONNECTED CENTRAL PROJECT & AI DISTRICTS ────────────────────
  {
    id: 'central-projects',
    label: 'CENTRAL PROJECT HUB',
    sublabel: 'All 6 Projects & Case Studies',
    district: 'projects',
    routeLabel: '3 · Project District',
    position: [-16, 0, -66],
    size: [10.5, 8.5, 8.5],
    color: '#b56576',
    roofColor: '#6d597a',
    accentColor: '#ffcdb2',
    icon: '🚀',
    section: 'projects',
    style: 'dome',
  },
  {
    id: 'ai-automation',
    label: 'AI & PYTHON DISTRICT',
    sublabel: 'CyberTwin AI · Epoteck · Playwright',
    district: 'ai',
    routeLabel: '4 · AI & Dev District',
    position: [16, 0, -66],
    size: [10.5, 9, 8.5],
    color: '#5e548e',
    roofColor: '#9f86c0',
    accentColor: '#72efdd',
    icon: '🤖',
    section: 'ai-automation',
    style: 'tower',
  },

  // ── STAGE 6: ACHIEVEMENTS, EDUCATION, CERTIFICATIONS & RESEARCH ────────────
  {
    id: 'achievements',
    label: 'CTF TOURNAMENT ARENA',
    sublabel: '4th Intl CTF · DEFCON Top 50',
    district: 'arena',
    routeLabel: '5 · Achievements Arena',
    position: [-16, 0, -90],
    size: [10, 7, 8],
    color: '#f4a261',
    roofColor: '#e9c46a',
    accentColor: '#fff3b0',
    icon: '🏆',
    section: 'achievements',
    style: 'arena',
  },
  {
    id: 'education',
    label: 'KARUNYA UNIVERSITY',
    sublabel: 'B.Sc. & M.Sc. InfoSec & DFIR',
    district: 'campus',
    routeLabel: '6 · Education Campus',
    position: [16, 0, -90],
    size: [10, 7.5, 8],
    color: '#9a8c98',
    roofColor: '#4a4e69',
    accentColor: '#f2e9e4',
    icon: '🎓',
    section: 'education',
    style: 'campus',
  },
  {
    id: 'certifications',
    label: 'CERTIFICATIONS HALL',
    sublabel: 'SecOps SEDP · CompTIA · Dev',
    district: 'campus',
    routeLabel: '6 · Certifications Hall',
    position: [16, 0, -110],
    size: [9.5, 6.5, 8],
    color: '#7d8597',
    roofColor: '#33415c',
    accentColor: '#ffd166',
    icon: '📜',
    section: 'certifications',
    style: 'campus',
  },
  {
    id: 'research',
    label: 'RESEARCH & GRC CENTRE',
    sublabel: '4 Technical Papers · ISO 27001',
    district: 'research',
    routeLabel: '7 · Research Centre',
    position: [-16, 0, -110],
    size: [9.5, 7, 8],
    color: '#6b9080',
    roofColor: '#354f52',
    accentColor: '#cce3de',
    icon: '📚',
    section: 'research',
    style: 'dome',
  },

  // ── STAGE 6: FINAL DESTINATION — CONTACT & RESUME STATION ──────────────────
  {
    id: 'contact',
    label: 'CONTACT & RESUME',
    sublabel: "Let's Build Something Secure",
    district: 'contact',
    routeLabel: '8 · Final Destination',
    position: [0, 0, -132],
    size: [10, 5.5, 7.5],
    color: '#f2e9e4',
    roofColor: '#e07a5f',
    accentColor: '#f4c430',
    icon: '📡',
    section: 'contact',
    style: 'dome',
    faceAngle: 0,
  },
];
