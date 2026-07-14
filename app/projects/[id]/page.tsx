import { notFound } from 'next/navigation';
import Link from 'next/link';
import { projects } from '@/data/projects';
import { ArrowLeft, Github, ExternalLink, CheckCircle, AlertCircle, Lightbulb } from 'lucide-react';

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const project = projects.find((p) => p.id === params.id);
  if (!project) return { title: 'Project Not Found' };
  return {
    title: `${project.title} — Sajan Bisht`,
    description: project.description,
    openGraph: {
      title: `${project.title} — Sajan Bisht`,
      description: project.description,
    },
  };
}

export default function ProjectPage({ params }: { params: { id: string } }) {
  const project = projects.find((p) => p.id === params.id);
  if (!project) notFound();

  return (
    <main className="min-h-screen pt-24 pb-20 section-padding">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-sky-400 transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" /> Back to projects
      </Link>

      {/* Header */}
      <div className="mb-12">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="text-xs px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">{project.category}</span>
          <span className="text-xs font-mono text-muted-foreground">{project.year}</span>
        </div>
        <h1 className="text-4xl sm:text-6xl font-bold mb-2">{project.title}</h1>
        <p className="text-lg text-sky-400/80">{project.subtitle}</p>
      </div>

      {/* Links */}
      <div className="flex flex-wrap gap-4 mb-12">
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-medium flex items-center gap-2 transition-colors"
          >
            <ExternalLink className="w-4 h-4" /> Live Demo
          </a>
        )}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl glass hover:glow-border font-medium flex items-center gap-2 transition-all"
          >
            <Github className="w-4 h-4" /> View Source
          </a>
        )}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Overview */}
        <section className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-3">Overview</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">{project.overview}</p>
        </section>

        {/* Architecture */}
        <section className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-3">Architecture</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">{project.architecture}</p>
        </section>

        {/* Tech Stack */}
        <section className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-3">Tech Stack</h2>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="text-xs px-3 py-1.5 rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20">
                {t}
              </span>
            ))}
          </div>
        </section>

        {/* Challenges */}
        <section className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-sky-400" /> Challenges
          </h2>
          <ul className="space-y-2">
            {project.challenges.map((c, i) => (
              <li key={i} className="text-sm text-muted-foreground flex gap-2">
                <span className="text-sky-500/50 mt-0.5">▸</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Lessons Learned */}
        <section className="glass rounded-2xl p-6 lg:col-span-2">
          <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-sky-400" /> Lessons Learned
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {project.lessons.map((l, i) => (
              <div key={i} className="flex gap-2 text-sm text-muted-foreground">
                <CheckCircle className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>{l}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
