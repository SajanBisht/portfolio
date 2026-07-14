export interface Milestone {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  description: string;
  type: 'education' | 'project' | 'achievement' | 'experience';
  icon: string;
}

export const milestones: Milestone[] = [
  {
    id: '1',
    year: '2023',
    title: 'Started B.Tech CSE',
    subtitle: 'Graphic Era University, Dehradun',
    description: 'Began my engineering journey with a focus on Computer Science. Achieved 8.9 CGPA while diving deep into DSA, System Design, and competitive programming.',
    type: 'education',
    icon: 'GraduationCap',
  },
  {
    id: '2',
    year: '2023',
    title: 'Joined GEU Tech & Dev Society',
    subtitle: 'Backend Engineering Lead',
    description: 'Took on leadership as Backend Engineering Lead, guiding a 4-member team building campus applications for 1,000+ students. Ran workshops on distributed systems and REST APIs.',
    type: 'experience',
    icon: 'Users',
  },
  {
    id: '3',
    year: '2024',
    title: 'LeetCode 1500 Rating',
    subtitle: '600+ Problems Solved',
    description: 'Reached 1500 rating on LeetCode with 600+ problems solved across graphs, DP, greedy, trees, and binary search. Also hit 1500 on Codeforces.',
    type: 'achievement',
    icon: 'Trophy',
  },
  {
    id: '4',
    year: '2024',
    title: 'LLM Fine-Tuning Research',
    subtitle: 'QLoRA & DPO on Mistral-7B',
    description: 'Fine-tuned Mistral-7B with QLoRA achieving 23% MMLU gain and 65% GPU memory reduction. Applied DPO alignment and exported to ONNX INT8 for 2.3x throughput.',
    type: 'project',
    icon: 'Brain',
  },
  {
    id: '5',
    year: '2024',
    title: 'Built Snaplit',
    subtitle: 'Full-Stack Social Media Platform',
    description: 'Developed a scalable social platform with feeds, reels, stories. WebSocket real-time notifications, Redis caching, CDN-backed media pipeline, Docker + GitHub Actions CI/CD.',
    type: 'project',
    icon: 'Camera',
  },
  {
    id: '6',
    year: '2025',
    title: 'Anitenka Recommendation System',
    subtitle: 'Neural ML System in Production',
    description: 'Built a Two-Tower neural retrieval model on 7.8M interactions. FAISS ANN + ONNX Runtime at sub-5ms inference. Full MLOps loop with MLflow, DVC, Prometheus.',
    type: 'project',
    icon: 'Sparkles',
  },
  {
    id: '7',
    year: '2025',
    title: 'DocuMind RAG Agent',
    subtitle: 'Production AI Pipeline',
    description: 'Hybrid RAG pipeline reducing hallucination 38%. Autonomous LangChain agent achieving 91% task-completion. 300+ concurrent sessions on AWS Lambda.',
    type: 'project',
    icon: 'Bot',
  },
  {
    id: '8',
    year: '2025',
    title: 'NPTEL Certification',
    subtitle: 'Parallel & Multicore Systems — IIT Kharagpur',
    description: 'Completed SWAYAM NPTEL course on Parallel & Multicore Systems from IIT Kharagpur. Also completed AR/VR Development from IIT Guwahati.',
    type: 'achievement',
    icon: 'Award',
  },
  {
    id: '9',
    year: '2026',
    title: 'Infosys DSE Selection',
    subtitle: 'Digital Specialist Engineer Role',
    description: 'Selected for Infosys Digital Specialist Engineer role — one of the competitive on-campus placements offered to top engineering students.',
    type: 'achievement',
    icon: 'Star',
  },
  {
    id: '10',
    year: '2026',
    title: 'ServiceNow Virtual Internship',
    subtitle: 'Now Platform Development',
    description: 'Completed hands-on development labs on the ServiceNow Now Platform covering workflow automation, scripting, and application development.',
    type: 'experience',
    icon: 'Briefcase',
  },
  {
    id: '11',
    year: '2026',
    title: 'Dealify Price Tracker',
    subtitle: 'Full-Stack Scraping Engine',
    description: 'Launched Dealify — scraping 8+ e-commerce sites with Puppeteer & Playwright. 70% reduction in scrape load with Redis caching. REST + GraphQL aggregation layer.',
    type: 'project',
    icon: 'ShoppingCart',
  },
];
