'use client';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { cpPlatforms } from '@/data/competitiveProgramming';

export default function CompetitiveProgramming() {
  return (
    <section id="cp" className="py-24 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="mb-14"
      >
        <p className="section-label mb-3">06 — Competitive</p>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Competitive Programming</h2>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {cpPlatforms.map((p, i) => {
          const ratingStat = p.stats.find((s) => s.label.includes('Rating') || s.label === 'Current Rating');
          return (
            <motion.a
              key={p.id}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4, ease: 'easeOut' }}
              className="card-surface card-hover rounded-xl p-6 group flex flex-col"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">{p.name}</h3>
                <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-tertiary)] group-hover:text-[var(--text-primary)] transition-colors" />
              </div>

              {ratingStat && (
                <div className="mb-5 pb-5 border-b border-[var(--border-subtle)]">
                  <div className="text-3xl font-bold tabular-nums text-[var(--text-primary)]">{ratingStat.value}</div>
                  <span className="text-[11px] text-[var(--text-tertiary)] mt-1 block">{ratingStat.label}</span>
                </div>
              )}

              <div className="flex-1 space-y-2">
                {p.stats.filter((s) => s !== ratingStat).map((s) => (
                  <div key={s.label} className="flex items-center justify-between text-[13px]">
                    <span className="text-[var(--text-secondary)]">{s.label}</span>
                    <span className="font-semibold tabular-nums text-[var(--text-primary)]">{s.value}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-[var(--border-subtle)]">
                <span className="text-[11px] mono-text text-[var(--text-tertiary)]">@{p.handle}</span>
              </div>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}
