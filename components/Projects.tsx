'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Github, ExternalLink, ArrowRight } from 'lucide-react';
import { projects, type ProjectCategory } from '@/data/projects';

const categories: ProjectCategory[] = ['Full Stack', 'AI/ML', 'App Dev'];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    const x = ((cy / rect.height) - 0.5) * -6;
    const y = ((cx / rect.width) - 0.5) * 6;
    setTilt({ x, y });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{ transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      className="glass rounded-2xl overflow-hidden group hover:glow-border transition-all duration-300"
    >
      {/* Project image */}
      <div className="h-40 relative overflow-hidden bg-gradient-to-br from-sky-500/20 via-cyan-500/10 to-transparent">
        <Image
          src={project.image}
          alt={`${project.title} thumbnail`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Gradient overlay at bottom for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-500/50 to-transparent" />
        <span className="absolute top-4 right-4 text-xs font-mono text-sky-400/80 z-10">{project.year}</span>
      </div>

      <div className="p-5 sm:p-6">
        <h3 className="text-xl font-bold mb-1 group-hover:text-sky-400 transition-colors">{project.title}</h3>
        <p className="text-xs text-muted-foreground mb-3">{project.subtitle}</p>
        <p className="text-sm text-muted-foreground/80 line-clamp-3 mb-4">{project.description}</p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.slice(0, 4).map((t) => (
            <span key={t} className="text-[10px] px-2 py-1 rounded-md bg-sky-500/10 text-sky-400/90 border border-sky-500/20">
              {t}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="text-[10px] px-2 py-1 rounded-md bg-muted text-muted-foreground">
              +{project.tech.length - 4}
            </span>
          )}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3">
          <Link
            href={`/projects/${project.id}`}
            className="flex items-center gap-1.5 text-sm text-sky-400 hover:text-sky-300 transition-colors font-medium"
          >
            Case study <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <div className="flex-1" />
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub repo" className="text-muted-foreground hover:text-sky-400 transition-colors">
              <Github className="w-4 h-4" />
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label="Live demo" className="text-muted-foreground hover:text-sky-400 transition-colors">
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [active, setActive] = useState<ProjectCategory>('Full Stack');
  const filtered = projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="py-16 sm:py-20 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-10 sm:mb-12"
      >
        <h2 className="text-3xl sm:text-5xl font-bold mb-3">Featured <span className="gradient-text">Projects</span></h2>
        <p className="text-muted-foreground text-sm sm:text-base">A selection of things I've built — filter by category</p>
      </motion.div>

      {/* Filter tabs */}
      <div className="flex justify-center gap-2 mb-8 sm:mb-10 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`relative px-4 sm:px-5 py-2 rounded-full text-sm font-medium transition-colors ${
              active === cat ? 'text-white' : 'text-muted-foreground hover:text-sky-400'
            }`}
          >
            {active === cat && (
              <motion.div
                layoutId="tab-bg"
                className="absolute inset-0 rounded-full bg-sky-500/20 border border-sky-500/40"
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              />
            )}
            <span className="relative z-10">{cat}</span>
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="text-center text-muted-foreground py-12 text-sm">No projects in this category yet.</p>
      )}
    </section>
  );
}
