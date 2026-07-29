'use client';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';
import { careerOffers } from '@/data/careerMilestones';

const accentMap: Record<string, { dot: string; border: string; hoverBorder: string; glow: string; chip: string }> = {
  cyan: {
    dot: 'bg-cyan-400',
    border: 'border-cyan-400/20',
    hoverBorder: 'hover:border-cyan-400/40',
    glow: 'hover:shadow-[0_0_40px_-12px_rgba(34,211,238,0.35)]',
    chip: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/30',
  },
  amber: {
    dot: 'bg-amber-400',
    border: 'border-amber-400/20',
    hoverBorder: 'hover:border-amber-400/40',
    glow: 'hover:shadow-[0_0_40px_-12px_rgba(251,191,36,0.35)]',
    chip: 'text-amber-400 bg-amber-400/10 border-amber-400/30',
  },
};

function OfferCard({ offer, index }: { offer: typeof careerOffers[0]; index: number }) {
  const a = accentMap[offer.accent] || accentMap.cyan;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`card-surface-hover rounded-2xl p-8 border-2 ${a.border} ${a.hoverBorder} ${a.glow} relative overflow-hidden group`}
    >
      {/* Accent line at top */}
      <div className={`absolute top-0 left-0 right-0 h-1 ${a.dot} opacity-70`} />

      <div className="flex items-start justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <div className={`w-3.5 h-3.5 rounded-full ${a.dot} shrink-0 shadow-lg shadow-${a.dot.split('-')[1]}-400/50`} />
          <div>
            <h3 className="text-xl font-bold text-[var(--text-primary)]">{offer.company}</h3>
            <p className="text-sm text-[var(--text-secondary)] mt-1 font-light">{offer.role}</p>
          </div>
        </div>
        <span className={`text-[12px] mono-text px-3 py-1.5 rounded-lg border-2 ${a.chip} flex items-center gap-2 shrink-0 font-semibold`}>
          <CheckCircle2 className="w-4 h-4" /> {offer.type}
        </span>
      </div>

      <p className="text-base text-[var(--text-secondary)] leading-relaxed mb-6 font-light">
        {offer.description}
      </p>

      <div className="flex items-center justify-between pt-5 border-t border-[var(--border-medium)]">
        <span className="text-[12px] mono-text text-[var(--text-tertiary)] font-medium">{offer.year}</span>
        <span className="text-[var(--text-tertiary)] group-hover:text-[var(--text-secondary)] transition-colors flex items-center gap-1.5 text-sm font-medium">
          Offer Accepted <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>
    </motion.div>
  );
}

export default function CareerMilestones() {
  return (
    <section id="milestones" className="py-32 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="mb-16"
      >
        <div className="flex items-center gap-6 mb-4">
          <div className="h-px w-16 bg-[var(--border-medium)]" />
          <p className="section-label">03 — Achievements</p>
        </div>
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">Career Milestones</h2>
        <p className="text-lg text-[var(--text-secondary)] mt-4 max-w-2xl font-light">
          Software engineering offers received before completing my degree.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {careerOffers.map((offer, i) => (
          <OfferCard key={offer.id} offer={offer} index={i} />
        ))}
      </div>
    </section>
  );
}
