export type ArchiveCategory =
  | 'All'
  | 'Extensions'
  | 'AI & OSS'
  | 'Full-Stack'
  | 'Hardware & 3D'
  | 'Milestones';

export interface ArchiveEntry {
  id: string;
  date: string;
  quarter: string;
  title: string;
  category: Exclude<ArchiveCategory, 'All'>;
  kind: 'Project' | 'Open Source' | 'Award' | 'Cert' | 'Application';
  summary: string;
  stack: string[];
  url?: string;
  highlight?: string;
}

export interface Goal2027 {
  id: string;
  title: string;
  target: string;
  track: 'Open Source' | 'Career' | 'Building' | 'Craft';
  detail: string;
}

export const PROFILE = {
  name: 'Shivansh Srivastava',
  handle: 'shivansh01-24',
  role: 'B.Tech CSE @ LPU (2024–2028)',
  tagline:
    'A living time capsule of browser extensions, open-source PRs, late-night hardware builds, and the jump toward 2027.',
  githubUrl: 'https://github.com/shivansh01-24',
  linkedinUrl: 'https://www.linkedin.com/in/shivansh-srivastava-67b7892b9',
  xUrl: 'https://x.com/Shivans16057897',
  leetcodeHandle: '0777AJ',
};

export const STATS_BASELINE = [
  { label: 'LeetCode (C++)', value: '150+', note: 'Handle: 0777AJ' },
  { label: 'Hackathon Rank', value: '#1', note: 'Infosys College Hackathon' },
  { label: 'OCI Certs (2026)', value: '2', note: 'AI Foundations & Data Platform' },
  { label: 'Web Store Release', value: 'Chinh', note: 'Published Chrome Extension' },
];

export const ARCHIVE_ENTRIES: ArchiveEntry[] = [
  {
    id: 'chinh-store',
    date: '2026',
    quarter: 'Shipped',
    title: 'Chinh — Published Chrome Extension',
    category: 'Extensions',
    kind: 'Project',
    summary:
      'Built and shipped Chinh to the Chrome Web Store using Manifest V3, DOM overlays, and local storage.',
    stack: ['Manifest V3', 'TypeScript', 'Chrome APIs'],
    highlight: 'Live on Chrome Web Store',
  },
  {
    id: 'infosys-win',
    date: '2026',
    quarter: 'Award',
    title: '1st Rank — Infosys College Hackathon',
    category: 'Milestones',
    kind: 'Award',
    summary:
      'Won 1st place at the Infosys College Hackathon, turning a fast prototype into a working demo under pressure.',
    stack: ['Full-Stack', 'Pitch', 'Rapid Prototyping'],
    highlight: '1st Place',
  },
  {
    id: 'oci-certs',
    date: '2026',
    quarter: 'Certs',
    title: 'Oracle OCI AI Foundations & Data Platform',
    category: 'Milestones',
    kind: 'Cert',
    summary:
      'Earned two Oracle 2026 certifications covering foundational AI systems and cloud data platforms.',
    stack: ['OCI', 'AI Foundations', 'Data Platform'],
    highlight: 'Oracle 2026',
  },
  {
    id: 'tab-guardian',
    date: '2026',
    quarter: 'Build',
    title: 'Tab Guardian',
    category: 'Extensions',
    kind: 'Project',
    summary:
      'A 3D cartoon anti-distraction Chrome Extension (Manifest V3) that shuts down doomscrolling tabs with comedic guilt.',
    stack: ['Chrome MV3', 'JavaScript', '3D UI'],
    url: 'https://github.com/shivansh01-24/tab-guardian',
  },
  {
    id: 'esp-emo',
    date: '2026',
    quarter: 'Build',
    title: 'ESP-EMO',
    category: 'Hardware & 3D',
    kind: 'Project',
    summary:
      'An ESP32 desktop robot with animated OLED eyes, moods, Spotify status, live F1 timing, weather, and a WebSocket dashboard.',
    stack: ['ESP32', 'WebSockets', 'OLED', 'IoT'],
    url: 'https://github.com/shivansh01-24/ESP-EMO',
  },
  {
    id: 'careerforge',
    date: '2026',
    quarter: 'Build',
    title: 'CAREERFORGE',
    category: 'Full-Stack',
    kind: 'Project',
    summary:
      'An intelligent placement preparation and career readiness ecosystem built to organize prep workflows.',
    stack: ['TypeScript', 'React', 'Full-Stack'],
    url: 'https://github.com/shivansh01-24/CAREERFORGE',
  },
  {
    id: 'sillage3d',
    date: '2026',
    quarter: 'Explore',
    title: 'sillage3D',
    category: 'Hardware & 3D',
    kind: 'Project',
    summary:
      'Forked and explored a browser 3D engine that renders Gaussian splats as painterly brush marks.',
    stack: ['WebGL', '3D Graphics', 'Gaussian Splatting'],
    url: 'https://github.com/shivansh01-24/sillage3D',
  },
  {
    id: 'safecampus',
    date: '2026',
    quarter: 'Build',
    title: 'SafeCampus & NexaAuth',
    category: 'Full-Stack',
    kind: 'Project',
    summary:
      'Campus safety and authentication projects strengthening full-stack architecture, routing, and state handling.',
    stack: ['React', 'Node.js', 'Auth', 'MongoDB'],
    url: 'https://github.com/shivansh01-24/safecampus',
  },
  {
    id: 'mlh-spring-2027',
    date: 'Dec 29, 2026',
    quarter: 'Q4',
    title: 'Applied to MLH Fellowship Spring A 2027',
    category: 'Milestones',
    kind: 'Application',
    summary:
      'Submitted application for the Jan 25 – Apr 16, 2027 batch. Currently under rolling admissions review.',
    stack: ['Open Source', 'MLH Fellowship'],
    url: 'https://www.mlh.com/fellowship',
    highlight: 'Pending Review',
  },
  {
    id: 'livekit-pr-9687',
    date: 'Dec 30, 2026',
    quarter: 'Q4',
    title: 'livekit/agents PR #9687 — Dead WebSocket Detection',
    category: 'AI & OSS',
    kind: 'Open Source',
    summary:
      'Moved GPT-Live sessions onto WebSocketMonitor with autoping=False, fixed retry/redaction review feedback, and added regression tests.',
    stack: ['Python', 'WebSockets', 'Voice AI', 'pytest'],
    url: 'https://github.com/livekit/agents/pull/9687',
    highlight: 'All CI Green',
  },
  {
    id: 'shogo-pr-2532',
    date: 'Dec 30, 2026',
    quarter: 'Q4',
    title: 'shogo-labs/shogo-ai PR #2532 — Rate-Limit GC Fix',
    category: 'AI & OSS',
    kind: 'Open Source',
    summary:
      'Retained long rate-limit windows during GC and avoided filter churn. Signed CLA and followed up on cancelled CI.',
    stack: ['TypeScript', 'API', 'Open Source'],
    url: 'https://github.com/shogo-labs/shogo-ai/pull/2532',
    highlight: 'CLA Signed',
  },
  {
    id: 'wxt-branches',
    date: 'Dec 30, 2026',
    quarter: 'Q4',
    title: 'wxt-dev/wxt Fixes — Issues #1674 & #1281',
    category: 'Extensions',
    kind: 'Open Source',
    summary:
      'Fixed runtime content-script reload crashes when matches are omitted (Vitest 8/8, oxlint clean) and corrected the addEntrypoint JSDoc example.',
    stack: ['TypeScript', 'WXT', 'Chrome MV3', 'Vitest'],
    url: 'https://github.com/shivansh01-24/wxt',
    highlight: 'Pushed to Fork',
  },
];

export const TIMELINE_2026 = [
  {
    phase: 'Foundations',
    window: 'Early 2026',
    note: 'Kept grinding C++ DSA past 150+ LeetCode problems (0777AJ) and doubled down on full-stack TypeScript & React.',
  },
  {
    phase: 'Shipping & Hardware',
    window: 'Mid 2026',
    note: 'Built Chrome MV3 extensions (Chinh, Tab Guardian), full-stack apps (CAREERFORGE, SafeCampus), and ESP-EMO with live WebSockets.',
  },
  {
    phase: 'Validation',
    window: '2026',
    note: 'Won 1st rank at the Infosys College Hackathon and completed Oracle OCI AI Foundations & Data Platform certifications.',
  },
  {
    phase: 'Open Source Ignition',
    window: 'Dec 2026',
    note: 'Submitted MLH Fellowship Spring A 2027, pushed WXT MV3 fixes (#1674, #1281), signed CLA on shogo-ai#2532, and turned CI green on livekit/agents#9687.',
  },
];

export const GOALS_2027: Goal2027[] = [
  {
    id: 'g-mlh',
    title: 'Hear back from MLH Fellowship Spring A 2027',
    target: 'Q1 2027',
    track: 'Career',
    detail: 'Follow up on the Dec 29 application and prepare for technical interview pairing.',
  },
  {
    id: 'g-lfx',
    title: 'Apply to LFX Mentorship 2027 Term 1',
    target: 'Feb 3–16, 2027',
    track: 'Open Source',
    detail: 'Target TypeScript/UI/React projects in CNCF ecosystems.',
  },
  {
    id: 'g-gsoc',
    title: 'Submit strong Google Summer of Code 2027 proposals',
    target: 'Mar 15–30, 2027',
    track: 'Open Source',
    detail: 'Land merged PRs ahead of the Feb 18 org announcement.',
  },
  {
    id: 'g-oss-merged',
    title: 'Merge first 5+ high-signal external PRs',
    target: 'H1 2027',
    track: 'Open Source',
    detail: 'Close out livekit/agents#9687, shogo-ai#2532, and WXT #1674/#1281 first.',
  },
  {
    id: 'g-paid',
    title: 'Land a paid remote engineering internship or OSS role',
    target: '2027',
    track: 'Career',
    detail: 'Focus on AI agent tooling, browser extensions, and real-time web systems.',
  },
  {
    id: 'g-dsa',
    title: 'Push LeetCode from 150+ past 350+',
    target: '2027',
    track: 'Craft',
    detail: 'Stay sharp in C++ for systems thinking and technical interviews.',
  },
];
