export interface Skill {
  name: string;
  level: number;
}

export interface SkillCategory {
  category: string;
  icon: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'Languages',
    icon: 'Code2',
    skills: [
      { name: 'C++', level: 90 },
      { name: 'Python', level: 92 },
      { name: 'TypeScript', level: 88 },
      { name: 'JavaScript', level: 85 },
      { name: 'Java', level: 82 },
      { name: 'SQL', level: 80 },
      { name: 'Go', level: 65 },
    ],
  },
  {
    category: 'Frontend',
    icon: 'Layout',
    skills: [
      { name: 'React', level: 88 },
      { name: 'Next.js', level: 85 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'HTML5/CSS3', level: 88 },
      { name: 'Framer Motion', level: 75 },
    ],
  },
  {
    category: 'Backend',
    icon: 'Server',
    skills: [
      { name: 'Node.js', level: 90 },
      { name: 'Express.js', level: 88 },
      { name: 'Spring Boot', level: 82 },
      { name: 'FastAPI', level: 85 },
      { name: 'GraphQL', level: 78 },
      { name: 'REST APIs', level: 92 },
      { name: 'WebSocket', level: 80 },
    ],
  },
  {
    category: 'AI/ML',
    icon: 'Brain',
    skills: [
      { name: 'PyTorch', level: 85 },
      { name: 'TensorFlow', level: 75 },
      { name: 'Scikit-learn', level: 80 },
      { name: 'LangChain', level: 82 },
      { name: 'HuggingFace', level: 85 },
      { name: 'FAISS', level: 80 },
      { name: 'ONNX Runtime', level: 75 },
      { name: 'MLflow', level: 78 },
      { name: 'LlamaIndex', level: 75 },
    ],
  },
  {
    category: 'Databases',
    icon: 'Database',
    skills: [
      { name: 'PostgreSQL', level: 85 },
      { name: 'MongoDB', level: 82 },
      { name: 'Redis', level: 88 },
      { name: 'MySQL', level: 78 },
      { name: 'Pinecone', level: 72 },
    ],
  },
  {
    category: 'DevOps & Tools',
    icon: 'Terminal',
    skills: [
      { name: 'Docker', level: 85 },
      { name: 'AWS (EC2/S3/Lambda)', level: 80 },
      { name: 'GitHub Actions', level: 82 },
      { name: 'Git', level: 90 },
      { name: 'Postman', level: 85 },
      { name: 'JMeter', level: 72 },
      { name: 'DVC', level: 72 },
    ],
  },
];
