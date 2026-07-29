'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { projects, type ProjectCategory } from '@/data/projects';

const categories: ProjectCategory[] = ['Full Stack', 'AI/ML', 'App Dev'];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: index * 0.06 }}
      className="card-surface-hover rounded-2xl overflow-hidden group"
    >
      {/* Image */}
      <div className="h-52 relative overflow-hidden bg-[var(--surface-secondary)]">
        <Image
          src={project.image}
          alt={`${project.title} thumbnail`}
          fill
          className="object-cover grayscale-[25%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
        <span className="absolute top-4 right-4 text-[11px] mono-text text-[var(--text-tertiary)] bg-background/70 backdrop-blur-md px-3 py-1 rounded-lg font-medium">
          {project.year}
        </span>
      </div>

      {/* Body */}
      <div className="p-7">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-1">{project.title}</h3>
            <p className="text-[13px] text-[var(--text-tertiary)] font-medium">{project.subtitle}</p>
          </div>
          <Link
            href={`/projects/${project.id}`}
            className="shrink-0 w-9 h-9 rounded-full border-2 border-[var(--border-medium)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--text-primary)] hover:bg-[var(--surface)] transition-all duration-300"
            aria-label="View case study"
          >
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <p className="text-[14px] text-[var(--text-secondary)] leading-relaxed line-clamp-2 mb-5 font-light">{project.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tech.slice(0, 4).map((t) => (
            <span key={t} className="tag-mono text-[12px] px-3 py-1 rounded-lg font-medium">{t}</span>
          ))}
          {project.tech.length > 4 && (
            <span className="text-[12px] px-3 py-1 text-[var(--text-tertiary)] font-medium">+{project.tech.length - 4}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function Carousel({ items }: { items: typeof projects }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [cardWidth, setCardWidth] = useState(360);
  const [visibleCount, setVisibleCount] = useState(3);
  const [index, setIndex] = useState(0);
  const gap = 24; // px

  const updateSizes = useCallback(() => {
    const w = window.innerWidth;
    const newVisible = w >= 1024 ? 3 : w >= 640 ? 2 : 1;
    setVisibleCount(newVisible);
    if (cardRef.current) {
      const cw = cardRef.current.getBoundingClientRect().width;
      setCardWidth(Math.round(cw));
    } else {
      // estimate card width based on container
      const containerW = containerRef.current?.getBoundingClientRect().width || Math.min(1200, w - 48);
      const est = Math.floor((containerW - gap * (newVisible - 1)) / newVisible);
      setCardWidth(est);
    }
    setIndex(0);
  }, []);

  useEffect(() => {
    updateSizes();
    window.addEventListener('resize', updateSizes);
    return () => window.removeEventListener('resize', updateSizes);
  }, [updateSizes]);

  useEffect(() => setIndex(0), [items]);

  const maxIndex = Math.max(0, items.length - visibleCount);
  const translate = index * (cardWidth + gap);

  const prev = () => setIndex((i) => Math.max(0, i - 1));
  const next = () => setIndex((i) => Math.min(maxIndex, i + 1));

  return (
    <div className="relative" ref={containerRef}>
      {/* left/right buttons */}
      {items.length > visibleCount && (
        <>
          <button
            onClick={prev}
            aria-label="Previous"
            className={`absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full flex items-center justify-center bg-[var(--surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-opacity ${index === 0 ? 'opacity-40 pointer-events-none' : ''}`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            aria-label="Next"
            className={`absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full flex items-center justify-center bg-[var(--surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-opacity ${index === maxIndex ? 'opacity-40 pointer-events-none' : ''}`}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      <div className="overflow-hidden">
        <motion.div
          animate={{ x: -translate }}
          transition={{ type: 'spring', stiffness: 220, damping: 26 }}
          className="flex items-stretch gap-6 py-2"
          style={{ paddingLeft: items.length > visibleCount ? 48 : 0, paddingRight: items.length > visibleCount ? 48 : 0 }}
        >
          {items.map((p, i) => (
            <div
              key={p.id}
              ref={i === 0 ? cardRef : null}
              className="flex-shrink-0"
              style={{ minWidth: cardWidth, maxWidth: cardWidth }}
            >
              <ProjectCard project={p} index={i} />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState<ProjectCategory>('Full Stack');
  const filtered = projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="py-32 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="mb-16"
      >
        <div className="flex items-center gap-6 mb-4">
          <div className="h-px w-16 bg-[var(--border-medium)]" />
          <p className="section-label">02 — Selected Work</p>
        </div>
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">Featured Projects</h2>
      </motion.div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`relative px-5 py-2.5 text-sm rounded-lg transition-all duration-300 font-semibold ${
              active === cat
                ? 'text-[var(--text-primary)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {active === cat && (
              <motion.div
                layoutId="tab-bg"
                className="absolute inset-0 rounded-lg bg-[var(--surface)] border border-[var(--border-medium)]"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{cat}</span>
          </button>
        ))}
      </div>

      {/* Horizontal sliding carousel */}
      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <Carousel items={filtered} />
          </motion.div>
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-[var(--text-tertiary)] py-20 text-sm font-light">No projects in this category yet.</p>
      )}
    </section>
  );
}
