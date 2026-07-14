'use client';

import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { useRef } from 'react';
import * as Icons from 'lucide-react';
import { milestones } from '@/data/timeline';

function MilestoneCard({ m, index }: { m: typeof milestones[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const isLeft = index % 2 === 0;
  const Icon = (Icons as any)[m.icon] || Icons.Circle;

  return (
    <div ref={ref} className={`relative flex ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-4 sm:gap-6 mb-12 sm:mb-16`}>
      {/* Card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="flex-1 glass rounded-2xl p-4 sm:p-5 hover:glow-border transition-all"
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-mono text-sky-400">{m.year}</span>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-400/80 capitalize">{m.type}</span>
        </div>
        <div className="flex items-center gap-2 mb-1">
          <Icon className="w-4 h-4 text-sky-400 shrink-0" />
          <h3 className="font-bold text-sm sm:text-base">{m.title}</h3>
        </div>
        <p className="text-xs text-sky-400/70 mb-2">{m.subtitle}</p>
        <p className="text-sm text-muted-foreground">{m.description}</p>
      </motion.div>

      {/* Node */}
      <div className="relative z-10 shrink-0">
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ delay: 0.15, type: 'spring', stiffness: 200, damping: 15 }}
          className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 border-sky-500 bg-background ${inView ? 'animate-glow-pulse' : ''}`}
        />
      </div>

      {/* Spacer for alignment */}
      <div className="flex-1 hidden md:block" />
    </div>
  );
}

export default function JourneyRoad() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 20%'],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const travelerY = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="journey" ref={containerRef} className="py-16 sm:py-20 section-padding relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-10 sm:mb-12"
      >
        <h2 className="text-3xl sm:text-5xl font-bold mb-3">The <span className="gradient-text">Journey</span></h2>
        <p className="text-muted-foreground text-sm sm:text-base">Milestones along the way</p>
      </motion.div>

      <div className="relative max-w-4xl mx-auto">
        {/* Desktop scroll-linked SVG path */}
        <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 hidden md:block">
          <svg width="4" height="100%" viewBox="0 0 4 1000" preserveAspectRatio="none" className="h-full overflow-visible">
            <line x1="2" y1="0" x2="2" y2="1000" stroke="rgba(14,165,233,0.08)" strokeWidth="2" />
            <motion.line
              x1="2" y1="0" x2="2" y2="1000"
              stroke="#0ea5e9"
              strokeWidth="2"
              style={{ pathLength }}
              strokeLinecap="round"
            />
          </svg>
          {/* Traveler dot */}
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-sky-400 shadow-[0_0_20px_rgba(14,165,233,0.8)]"
            style={{ top: travelerY }}
          />
        </div>

        {/* Mobile vertical line */}
        <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-sky-500/30 via-sky-500/15 to-transparent md:hidden" />

        {/* Milestones */}
        <div className="relative">
          {milestones.map((m, i) => (
            <MilestoneCard key={m.id} m={m} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
