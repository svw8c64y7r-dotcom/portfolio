// 3D World layout data – Warm Sunset Boulevard inspired by award-winning 3D game portfolios
// Coordinate system: y is vertical (up), -Z is forward down the Grand Boulevard toward the Cyber Spire & Sunset.

export interface BuildingDef {
  id: string;
  label: string;
  sublabel: string;
  position: [number, number, number]; // x, y, z
  size: [number, number, number];     // width, height, depth
  color: string;
  roofColor: string;
  accentColor: string;
  icon: string;
  section: string; // portfolio section key
  style?: 'pavilion' | 'tower' | 'arch' | 'dome';
}

export const BUILDINGS: BuildingDef[] = [
  {
    id: 'entrance',
    label: 'HI! ABOUT ME',
    sublabel: 'Sri Ragav Surya A.',
    position: [-14, 0, 2],
    size: [9, 6, 7],
    color: '#f2cc8f',
    roofColor: '#e07a5f',
    accentColor: '#ffd166',
    icon: '👋',
    section: 'about',
    style: 'pavilion',
  },
  {
    id: 'redteam',
    label: 'RED TEAM HQ',
    sublabel: 'Offensive Security',
    position: [-18, 0, -14],
    size: [9, 7.5, 8],
    color: '#e07a5f',
    roofColor: '#9b2226',
    accentColor: '#ffb703',
    icon: '⚔️',
    section: 'redteam',
    style: 'pavilion',
  },
  {
    id: 'soc',
    label: 'SOC TOWER',
    sublabel: 'Security Operations',
    position: [18, 0, -14],
    size: [8.5, 11, 7.5],
    color: '#8ecae6',
    roofColor: '#219ebc',
    accentColor: '#ffd166',
    icon: '🛡️',
    section: 'soc',
    style: 'tower',
  },
  {
    id: 'forensics',
    label: 'FORENSICS LAB',
    sublabel: 'Digital Forensics & DFIR',
    position: [-18, 0, -30],
    size: [9, 6, 8],
    color: '#a3b18a',
    roofColor: '#588157',
    accentColor: '#dad7cd',
    icon: '🔬',
    section: 'forensics',
    style: 'pavilion',
  },
  {
    id: 'projects',
    label: 'MY WORK',
    sublabel: 'AI & Security Projects',
    position: [18, 0, -30],
    size: [10, 9, 8.5],
    color: '#b56576',
    roofColor: '#6d597a',
    accentColor: '#ffcdb2',
    icon: '🚀',
    section: 'projects',
    style: 'dome',
  },
  {
    id: 'achievements',
    label: 'ACHIEVEMENT PLAZA',
    sublabel: 'CTF & DEFCON Top 50',
    position: [-14, 0, -45],
    size: [8.5, 6.5, 7],
    color: '#f4a261',
    roofColor: '#e9c46a',
    accentColor: '#fff3b0',
    icon: '🏆',
    section: 'achievements',
    style: 'tower',
  },
  {
    id: 'education',
    label: 'EDUCATION CENTRE',
    sublabel: 'Karunya University',
    position: [14, 0, -45],
    size: [8.5, 7, 7],
    color: '#9a8c98',
    roofColor: '#4a4e69',
    accentColor: '#f2e9e4',
    icon: '🎓',
    section: 'education',
    style: 'dome',
  },
  {
    id: 'contact',
    label: 'GET IN TOUCH',
    sublabel: 'Connect & Resume',
    position: [0, 0, -58],
    size: [9, 5, 7],
    color: '#f2e9e4',
    roofColor: '#e07a5f',
    accentColor: '#f4c430',
    icon: '📡',
    section: 'contact',
    style: 'dome',
  },
];

export const WORLD_SIZE = 130; // half-extent of the ground plane
export const WORLD_BOUNDS = { minX: -44, maxX: 44, minZ: -66, maxZ: 34 };
export const ROAD_COLOR = '#6d6278';
export const GROUND_COLOR = '#e6b89c';
export const SIDEWALK_COLOR = '#f4decb';
