export type ProjectCategory = 'Full Stack' | 'AI/ML' | 'App Dev';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  category: ProjectCategory;
  year: string;
  github?: string;
  live?: string;
  screenshots: string[];
  image: string;
}

export const projects: Project[] = [
  {
    id: 'snaplit',
    title: 'SnapLit',
    subtitle: 'AI-Powered Reading Tracker',
    description: 'A full-stack reading tracker with AI-powered book recommendations, reading streaks, and social features. Built with Next.js, Supabase, and OpenAI.',
    tech: ['Next.js', 'Supabase', 'OpenAI', 'Tailwind CSS', 'TypeScript'],
    category: 'Full Stack',
    year: '2024',
    github: 'https://github.com/SajanBisht/snaplit',
    live: 'https://snaplit.vercel.app',
    screenshots: [],
    image: '/projects/snaplit-cover.png',
  },
  {
    id: 'dealify',
    title: 'Dealify',
    subtitle: 'Real-time Price Drop Alerts',
    description: 'A price tracking platform that monitors e-commerce products and sends real-time alerts when prices drop. Features a scraping engine, WebSocket notifications, and a Chrome extension.',
    tech: ['Node.js', 'Express', 'MongoDB', 'WebSocket', 'Puppeteer'],
    category: 'Full Stack',
    year: '2024',
    github: 'https://github.com/SajanBisht/dealify',
    screenshots: [],
    image: '/projects/dealify-cover.png',
  },
  {
    id: 'url-shortener',
    title: 'ShortURL',
    subtitle: 'Distributed URL Shortener',
    description: 'A high-throughput URL shortening service with Redis caching, base62 encoding, and analytics. Handles 10K+ concurrent requests with sub-50ms latency.',
    tech: ['Spring Boot', 'Redis', 'PostgreSQL', 'Docker', 'Kafka'],
    category: 'Full Stack',
    year: '2024',
    github: 'https://github.com/SajanBisht/short-url',
    screenshots: [],
    image: '/projects/url-shortener-cover.png',
  },
  // New Full Stack project: TutorBoard
  {
    id: 'tutorboard',
    title: 'TutorBoard',
    subtitle: 'Collaborative Learning Platform',
    description: 'A full-stack tutoring platform for scheduling, live classes, and resource sharing. Built with React, Node.js, and PostgreSQL.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Socket.io', 'TypeScript'],
    category: 'Full Stack',
    year: '2025',
    github: 'https://github.com/SajanBisht/TutorBoard',
    screenshots: [],
    image: '/projects/snaplit-cover.png',
  },
  {
    id: 'anitenka',
    title: 'AniTenka',
    subtitle: 'Anime Recommendation Engine',
    description: 'A collaborative filtering recommendation system for anime, using matrix factorization and neural embeddings. Serves recommendations to 5K+ users.',
    tech: ['Python', 'PyTorch', 'FastAPI', 'NumPy', 'Pandas'],
    category: 'AI/ML',
    year: '2024',
    github: 'https://github.com/SajanBisht/anitenka',
    screenshots: [],
    image: '/projects/anitenka-cover.png',
  },
  {
    id: 'documind',
    title: 'DocuMind',
    subtitle: 'RAG-based Document Q&A',
    description: 'A retrieval-augmented generation system for querying PDF documents. Uses vector embeddings, semantic search, and LLM-powered answer synthesis.',
    tech: ['Python', 'LangChain', 'Pinecone', 'OpenAI', 'Streamlit'],
    category: 'AI/ML',
    year: '2024',
    github: 'https://github.com/SajanBisht/documind',
    screenshots: [],
    image: '/projects/documind-cover.png',
  },
  {
    id: 'llm-finetuning',
    title: 'Domain-Adapted LLM',
    subtitle: 'Fine-tuned Llama-2 for Medical QA',
    description: 'Fine-tuned Llama-2-7B on medical QA datasets using LoRA and QLoRA. Achieved 92% accuracy on the MedQA benchmark, up from 67% baseline.',
    tech: ['PyTorch', 'Hugging Face', 'LoRA', 'WandB', 'CUDA'],
    category: 'AI/ML',
    year: '2024',
    github: 'https://github.com/SajanBisht/med-llm',
    screenshots: [],
    image: '/projects/llm-finetuning-cover.png',
  },
  // New App Dev project: MediNex
  {
    id: 'medinex',
    title: 'MediNex',
    subtitle: 'Healthcare Companion App',
    description: 'A mobile app for managing medical records and appointments with a focus on usability and offline support. Built using Kotlin.',
    tech: ['Kotlin', 'Android', 'Room', 'Coroutines'],
    category: 'App Dev',
    year: '2025',
    github: 'https://github.com/SajanBisht/MediNex',
    screenshots: [],
    image: '/projects/snaplit-cover.png',
  },
];
