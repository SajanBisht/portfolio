export interface SkillCategory {
  id: string;
  name: string;
  icon: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    name: 'Languages',
    icon: 'Code2',
    skills: ['Python', 'Java', 'C++', 'TypeScript', 'JavaScript', 'SQL', 'Go'],
  },
  {
    id: 'frontend',
    name: 'Frontend',
    icon: 'Layout',
    skills: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'HTML5', 'CSS3'],
  },
  {
    id: 'backend',
    name: 'Backend',
    icon: 'Server',
    skills: ['Node.js', 'Express', 'Spring Boot', 'FastAPI', 'REST APIs', 'GraphQL'],
  },
  {
    id: 'database',
    name: 'Database & Cloud',
    icon: 'Database',
    skills: ['PostgreSQL', 'MongoDB', 'Redis', 'Supabase', 'Docker', 'AWS'],
  },
  {
    id: 'ml',
    name: 'AI/ML',
    icon: 'Brain',
    skills: ['PyTorch', 'TensorFlow', 'scikit-learn', 'LangChain', 'Hugging Face', 'OpenAI API'],
  },
  {
    id: 'tools',
    name: 'Tools & Practices',
    icon: 'Wrench',
    skills: ['Git', 'Linux', 'CI/CD', 'Jest', 'Postman', 'Figma'],
  },
];
