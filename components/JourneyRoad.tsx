'use client';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { useRef } from 'react';
import * as Icons from 'lucide-react';
import { milestones } from '@/data/timeline';

function MilestoneCard({ m, index }: { m: typeof milestones[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const Icon = (Icons as any)[m.icon] || Icons.Circle;

  return (
    <div ref={ref} className="relative flex gap-6 mb-14 last:mb-0">
      {/* Dot */}
      <div className="relative shrink-0 flex flex-col items-center pt-1">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: 0.15, duration: 0.3, ease: 'easeOut' }}
          className="w-2.5 h-2.5 rounded-full bg-[var(--text-primary)] z-10"
        />
      </div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="flex-1 pb-2"
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[11px] mono-text text-[var(--text-tertiary)]">{m.year}</span>
          <span className="text-[10px] text-[var(--text-tertiary)]">·</span>
          <span className="text-[10px] text-[var(--text-tertiary)] capitalize">{m.type}</span>
        </div>
        <div className="flex items-center gap-2 mb-1.5">
          <Icon className="w-3.5 h-3.5 text-[var(--text-secondary)]" strokeWidth={1.5} />
          <h3 className="text-base font-semibold text-[var(--text-primary)]">{m.title}</h3>
        </div>
        <p className="text-[13px] text-[var(--text-tertiary)] mb-2">{m.subtitle}</p>
        <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed max-w-md">{m.description}</p>
      </motion.div>
    </div>
  );
}

export default function JourneyRoad() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start 80%', 'end 20%'] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="journey" ref={containerRef} className="py-24 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="mb-14"
      >
        <p className="section-label mb-3">03 — Timeline</p>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">The Journey</h2>
      </motion.div>

      <div className="relative max-w-2xl mx-auto pl-2">
        {/* Vertical line — thin, grey, no glow */}
        <div className="absolute left-[5px] top-2 bottom-2 w-px bg-[var(--border-subtle)]" />
        {/* Animated progress line */}
        <motion.div
          style={{ scaleY: lineScale }}
          className="absolute left-[5px] top-2 bottom-2 w-px origin-top bg-[var(--text-primary)]"
        />

        <div className="relative">
          {milestones.map((m, i) => (
            <MilestoneCard key={m.id} m={m} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
