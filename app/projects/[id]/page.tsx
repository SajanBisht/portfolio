import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Github, ExternalLink } from 'lucide-react';
import { projects } from '@/data/projects';

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export default function ProjectDetail({ params }: { params: { id: string } }) {
  const project = projects.find((p) => p.id === params.id);
  if (!project) notFound();

  return (
    <main className="min-h-screen section-padding py-24">
      <Link href="/#projects" className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] mb-10 text-[13px] transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to projects
      </Link>

      <p className="section-label mb-3">Project</p>
      <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-3">{project.title}</h1>
      <p className="text-[var(--text-secondary)] text-lg mb-6">{project.subtitle}</p>
      <p className="text-[15px] text-[var(--text-secondary)] leading-relaxed mb-8 max-w-3xl">{project.description}</p>

      <div className="flex flex-wrap gap-2 mb-10">
        {project.tech.map((t) => (
          <span key={t} className="tag-mono text-[12px] px-2.5 py-1 rounded-md">{t}</span>
        ))}
      </div>

      <div className="flex gap-6">
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
            <Github className="w-4 h-4" /> View on GitHub
          </a>
        )}
        {project.live && (
          <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
            <ExternalLink className="w-4 h-4" /> Live demo
          </a>
        )}
      </div>
    </main>
  );
}
