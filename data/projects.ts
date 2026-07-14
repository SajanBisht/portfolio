export type ProjectCategory = 'Full Stack' | 'AI/ML' | 'App Dev';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: ProjectCategory;
  year: string;
  tech: string[];
  github?: string;
  live?: string;
  featured: boolean;
  overview: string;
  architecture: string;
  challenges: string[];
  lessons: string[];
  screenshots: string[];
  image: string;
}

export const projects: Project[] = [
  {
    id: 'snaplit',
    title: 'Snaplit',
    subtitle: 'Full-Stack Social Media Platform',
    description: 'Scalable social platform with feeds, reels, stories, profiles. WebSocket real-time notifications, CDN-backed media pipeline, Redis caching.',
    category: 'Full Stack',
    year: '2024–2025',
    tech: ['Node.js', 'TypeScript', 'MongoDB', 'React', 'Redis', 'Docker', 'AWS', 'WebSocket', 'JWT'],
    github: 'https://github.com/SajanBisht/snaplit',
    live: '#',
    featured: true,
    overview: 'A production-grade social media platform supporting feeds, reels, stories, and user profiles. Built for scale with real-time capabilities and a CDN-backed media pipeline.',
    architecture: 'Microservices architecture with Node.js/TypeScript backend, MongoDB for primary storage, Redis for caching and session management, WebSocket for real-time notifications, and a CDN-backed media upload pipeline.',
    challenges: [
      'Handling concurrent WebSocket connections at scale',
      'Optimizing API response latency with compound indexing and Redis caching',
      'Designing a CDN-backed media upload pipeline with cursor-based pagination',
      'Implementing JWT + refresh-token auth with token-bucket rate limiting',
    ],
    lessons: [
      'Redis caching strategy significantly reduces database load for hot data',
      'Cursor-based pagination outperforms offset pagination for large datasets',
      'Structured logging is essential for production debugging',
      'Load testing early reveals bottlenecks before they hit production',
    ],
    screenshots: [],
    image: '/projects/snaplit-cover.png',
  },
  {
    id: 'dealify',
    title: 'Dealify',
    subtitle: 'Multi-Site Product Price Comparison & Availability Tracker',
    description: 'Full-stack price comparison engine scraping 8+ e-commerce sites. REST + GraphQL aggregation, Redis caching slashing load by 70%, AWS deployment.',
    category: 'Full Stack',
    year: '2026',
    tech: ['Node.js', 'TypeScript', 'GraphQL', 'Puppeteer', 'Playwright', 'Redis', 'Docker', 'AWS', 'React', 'Netlify'],
    live: '#',
    featured: true,
    overview: 'A full-stack product price comparison engine that aggregates data from Amazon, Flipkart, Croma, Reliance Digital and more. Provides live pricing, stock status, and historical price trends.',
    architecture: 'Distributed scraper workers (Puppeteer, Playwright) feed into a normalization pipeline. REST + GraphQL API serves the React frontend. Redis with TTL invalidation handles caching; cron jobs refresh stale data. AWS EC2 + S3 backend, Netlify frontend.',
    challenges: [
      'Reverse-engineering undocumented site structures for resilient product lookups',
      'Unified data normalization across heterogeneous e-commerce schemas',
      'Rotating user-agents and rate-limiting to avoid scraper detection',
      'Redis TTL strategy for freshness vs. latency trade-off',
    ],
    lessons: [
      'GraphQL is excellent for flexible aggregation queries across multiple data sources',
      'Docker-encapsulated scraper workers make scaling and isolation easy',
      'Cache invalidation strategy is as important as caching itself',
      'Background cron jobs for data freshness decouple scraping from request latency',
    ],
    screenshots: [],
    image: '/projects/dealify-cover.png',
  },
  {
    id: 'url-shortener',
    title: 'URL Shortener',
    subtitle: 'Scalable REST Service',
    description: 'Production-grade URL shortener using Spring Boot, PostgreSQL, and Redis. Base62 encoding, sub-5ms redirects, 5K req/sec throughput.',
    category: 'Full Stack',
    year: '2025',
    tech: ['Spring Boot', 'Java', 'PostgreSQL', 'Redis', 'Docker', 'AWS EC2', 'JUnit', 'JMeter'],
    github: 'https://github.com/SajanBisht/url-shortener',
    featured: false,
    overview: 'A production-grade URL shortening service with custom aliases, click analytics, TTL expiry, and token-bucket rate limiting. Handles 5K req/sec with zero error rate.',
    architecture: 'Spring Boot REST API with PostgreSQL for persistence and Redis for in-memory short-code caching. Deployed on AWS EC2 behind an Application Load Balancer. Docker containerization for reproducible deployments.',
    challenges: [
      'Designing collision-resistant Base62 encoding at scale',
      'Achieving sub-5ms redirect latency via Redis in-memory caching',
      'Token-bucket rate limiting to prevent abuse',
      'Load testing to validate 5K req/sec throughput on EC2',
    ],
    lessons: [
      'Redis is uniquely suited for low-latency key-value lookups',
      'JMeter load tests should be run early and often, not as an afterthought',
      'Application Load Balancers simplify horizontal scaling on AWS',
      'JUnit tests on core business logic catch regressions fast',
    ],
    screenshots: [],
    image: '/projects/url-shortener-cover.png',
  },
  {
    id: 'anitenka',
    title: 'Anitenka',
    subtitle: 'Production-Ready Neural Recommendation System',
    description: 'Two-Tower neural retrieval model on 7.8M interactions from 12M-record dataset. FAISS ANN index, ONNX Runtime sub-5ms inference, MLflow MLOps loop.',
    category: 'AI/ML',
    year: '2025–Present',
    tech: ['PyTorch', 'FAISS', 'ONNX Runtime', 'Sentence-Transformers', 'FastAPI', 'PostgreSQL', 'Redis', 'MLflow', 'DVC', 'Docker'],
    github: 'https://github.com/SajanBisht/anitenka',
    featured: true,
    overview: 'A production-grade anime recommendation engine using a Two-Tower neural retrieval model. Trained on 7.8M user-item interactions, achieving Recall@50 > 0.75. Deployed as a FastAPI microservice with FAISS ANN indexing.',
    architecture: 'Two-Tower model (PyTorch) produces 128-dim embeddings, exported to ONNX Runtime for sub-5ms inference. FAISS IVFFlat ANN index for approximate nearest-neighbor search. FastAPI microservice behind Express gateway with Redis caching. MLflow + DVC for MLOps, Prometheus + Grafana for monitoring.',
    challenges: [
      'Training on 12M records with chronological splits to prevent data leakage',
      'Achieving Recall@50 > 0.75 with BPR loss and in-batch negatives',
      'Exporting to ONNX Runtime while maintaining inference quality',
      'Building a nightly incremental retraining pipeline with MLOps tooling',
    ],
    lessons: [
      'Two-Tower retrieval architectures scale elegantly for recommendation tasks',
      'ONNX Runtime dramatically reduces inference latency vs raw PyTorch',
      'FAISS IVFFlat is the right trade-off between speed and recall at scale',
      'DVC + MLflow together create a robust experiment tracking and data versioning loop',
    ],
    screenshots: [],
    image: '/projects/anitenka-cover.png',
  },
  {
    id: 'documind',
    title: 'DocuMind',
    subtitle: 'Production RAG Pipeline & Autonomous Research Agent',
    description: 'Hybrid RAG pipeline over 50K docs. Reduced hallucination 38%. LangChain agent with 91% task-completion on multi-hop benchmark. 300+ concurrent sessions.',
    category: 'AI/ML',
    year: '2025',
    tech: ['Python', 'LangChain', 'LlamaIndex', 'GPT-4o', 'Pinecone', 'FastAPI', 'Redis', 'Docker', 'AWS Lambda', 'RAGAS'],
    github: 'https://github.com/SajanBisht/documind',
    featured: true,
    overview: 'A production RAG pipeline combining dense retrieval and BM25 with RRF re-ranking over 50,000 documents. Includes an autonomous LangChain agent capable of multi-hop reasoning with web search, code execution, PDF parsing, and SQL tools.',
    architecture: 'Hybrid RAG (dense + BM25 fusion, RRF re-ranking, Cohere Rerank). Pinecone vector store. FastAPI on AWS Lambda for serverless scaling. Redis semantic cache for cost reduction. LangChain agent with tool augmentation. Llama Guard for safety guardrails.',
    challenges: [
      'Reducing hallucination rate 38% vs dense-only RAG baseline',
      'Building a multi-hop benchmark with 4+ tool invocations per question',
      'Sustaining 300+ concurrent sessions on AWS Lambda under load',
      'Redis semantic cache design to cut LLM API costs 45%',
    ],
    lessons: [
      'Hybrid retrieval (dense + BM25 fusion) consistently outperforms single-strategy RAG',
      'RAGAS framework provides reliable hallucination evaluation metrics',
      'Semantic caching is a high-leverage optimization for LLM cost reduction',
      'Llama Guard enables safety-aware deployment without sacrificing latency',
    ],
    screenshots: [],
    image: '/projects/documind-cover.png',
  },
  {
    id: 'llm-finetuning',
    title: 'Domain-Adaptive LLM Fine-Tuning',
    subtitle: 'QLoRA & Direct Preference Optimization',
    description: 'Fine-tuned Mistral-7B with QLoRA on 120K samples. 23% MMLU gain, 65% GPU memory reduction. DPO alignment, ONNX INT8 export, 2.3x throughput improvement.',
    category: 'AI/ML',
    year: '2024',
    tech: ['PyTorch', 'Hugging Face PEFT', 'TRL', 'bitsandbytes', 'vLLM', 'Weights & Biases', 'ONNX', 'AWS EC2 A10G'],
    github: 'https://github.com/SajanBisht/llm-finetuning',
    featured: false,
    overview: 'Domain-adaptive fine-tuning of Mistral-7B using QLoRA (4-bit quantization) on a 120K-sample instruction dataset, followed by DPO alignment on 15K preference pairs. Evaluated across 8 benchmarks and served with vLLM.',
    architecture: 'QLoRA (r=64, α=128, 4-bit) fine-tuning on A10G GPU. DPO on 15K preference pairs for alignment. Adapter merging and ONNX INT8 export for 2.3x inference throughput. vLLM continuous batching for production serving. Weights & Biases for experiment tracking.',
    challenges: [
      'Managing GPU memory with 4-bit quantization while maintaining training quality',
      'Curating and formatting 15K preference pairs for DPO alignment',
      'Exporting merged LoRA adapters to ONNX INT8 without quality degradation',
      'Evaluating across 8 diverse benchmarks (MMLU, HellaSwag, TruthfulQA, GSM8K)',
    ],
    lessons: [
      'QLoRA makes fine-tuning large models feasible on a single GPU',
      'DPO significantly narrows the gap to GPT-4 on instruction-following tasks',
      'ONNX INT8 export is a high-leverage step for production inference efficiency',
      'vLLM continuous batching is essential for high-throughput serving',
    ],
    screenshots: [],
    image: '/projects/llm-finetuning-cover.png',
  },
];
