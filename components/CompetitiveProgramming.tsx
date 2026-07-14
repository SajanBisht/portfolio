'use client';

import { motion } from 'framer-motion';
import { ExternalLink, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cpPlatforms } from '@/data/competitiveProgramming';

function StatRow({ s }: { s: { label: string; value: string | number; highlight?: boolean } }) {
  return (
    <div className="flex items-center justify-between text-sm py-1.5">
      <span className="text-muted-foreground">{s.label}</span>
      <span className={`font-bold tabular-nums ${s.highlight ? 'text-sky-400' : 'text-foreground'}`}>{s.value}</span>
    </div>
  );
}

export default function CompetitiveProgramming() {
  return (
    <section id="cp" className="py-16 sm:py-20 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-10 sm:mb-12"
      >
        <h2 className="text-3xl sm:text-5xl font-bold mb-3">Competitive <span className="gradient-text">Programming</span></h2>
        <p className="text-muted-foreground text-sm sm:text-base">Where algorithms meet the clock</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5">
        {cpPlatforms.map((p, i) => {
          const ratingStat = p.stats.find((s) => s.label.includes('Rating') || s.label === 'Current Rating');
          const maxRating = p.stats.find((s) => s.label === 'Max Rating' || s.label === 'Highest Rating');
          const trend = maxRating && ratingStat && typeof ratingStat.value === 'number' && typeof maxRating.value === 'number'
            ? ratingStat.value < maxRating.value ? 'up' : 'flat'
            : 'flat';

          return (
            <motion.a
              key={p.id}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="glass rounded-2xl p-5 hover:glow-border transition-all group relative overflow-hidden flex flex-col"
              style={{ borderTopColor: p.color, borderTopWidth: 2 }}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: p.color, boxShadow: `0 0 8px ${p.color}` }}
                  />
                  <h3 className="font-bold text-base" style={{ color: p.color }}>{p.name}</h3>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-sky-400 transition-colors" />
              </div>

              {/* Featured rating display */}
              {ratingStat && (
                <div className="mb-4 pb-4 border-b border-border/30">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold tabular-nums" style={{ color: p.color }}>
                      {ratingStat.value}
                    </span>
                    {trend === 'up' && <TrendingUp className="w-4 h-4 text-emerald-400" />}
                    {trend === 'flat' && <Minus className="w-4 h-4 text-muted-foreground" />}
                  </div>
                  <span className="text-xs text-muted-foreground mt-1 block">{ratingStat.label}</span>
                </div>
              )}

              {/* Stats */}
              <div className="flex-1 space-y-0.5">
                {p.stats.filter((s) => s !== ratingStat).map((s) => (
                  <StatRow key={s.label} s={s} />
                ))}
              </div>

              {/* Handle */}
              <div className="mt-4 pt-3 border-t border-border/30">
                <span className="text-xs text-muted-foreground font-mono">@{p.handle}</span>
              </div>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}
