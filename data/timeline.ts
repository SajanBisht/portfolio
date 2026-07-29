export interface Milestone {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  type: 'milestone' | 'achievement' | 'learning';
}

export const milestones: Milestone[] = [
  {
    id: 'm1',
    year: '2020',
    title: 'First Lines of Code',
    subtitle: 'Class X — Python Basics',
    description: 'Wrote my first Python script during lockdown. Fell in love with problem-solving and algorithms.',
    icon: 'Code2',
    type: 'milestone',
  },
  {
    id: 'm2',
    year: '2022',
    title: 'Started Competitive Programming',
    subtitle: 'Codeforces & LeetCode',
    description: 'Began daily CP practice. Reached Specialist on Codeforces and solved 300+ problems on LeetCode.',
    icon: 'Trophy',
    type: 'achievement',
  },
  {
    id: 'm3',
    year: '2023',
    title: 'Joined Graphic Era University',
    subtitle: 'B.Tech CSE',
    description: 'Started my CS degree. Dived into DSA, system design, and full-stack development.',
    icon: 'GraduationCap',
    type: 'milestone',
  },
  {
    id: 'm4',
    year: '2024',
    title: 'Built First Full-Stack Projects',
    subtitle: 'SnapLit & Dealify',
    description: 'Shipped two production-grade web apps. Learned Next.js, Supabase, and deployment pipelines.',
    icon: 'Rocket',
    type: 'achievement',
  },
  {
    id: 'm5',
    year: '2024',
    title: 'Dived into AI/ML',
    subtitle: 'PyTorch & LLMs',
    description: 'Built recommendation engines and RAG systems. Fine-tuned Llama-2 for medical QA.',
    icon: 'Brain',
    type: 'learning',
  },
  {
    id: 'm6',
    year: '2026',
    title: 'Selected at Infosys',
    subtitle: 'Digital Specialist Engineer',
    description: 'On-campus placement at Infosys as DSE. One of the top selections in the batch.',
    icon: 'Briefcase',
    type: 'achievement',
  },
  {
    id: 'm7',
    year: '2026',
    title: 'Selected at TCS Prime',
    subtitle: 'Software Engineer',
    description: 'Selected for TCS Prime — the premium hiring track reserved for top engineering talent. Offers early exposure to high-impact enterprise projects.',
    icon: 'Trophy',
    type: 'achievement',
  },
];
