'use client';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { currentlyItems } from '@/data/currently';

export default function CurrentlyBuilding() {
  return (
    <section className="py-24 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="max-w-3xl mx-auto"
      >
        <p className="section-label mb-3 text-center">10 — Now</p>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-10 text-center">Currently Exploring</h2>

        <div className="space-y-3">
          {currentlyItems.map((item, i) => {
            const Icon = (Icons as any)[item.icon] || Icons.Circle;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4, ease: 'easeOut' }}
                className="card-surface card-hover rounded-xl p-5 flex items-start gap-4"
              >
                <Icon className="w-4 h-4 text-[var(--text-secondary)] mt-0.5 shrink-0" strokeWidth={1.5} />
                <div>
                  <h3 className="font-semibold text-[14px] text-[var(--text-primary)] mb-1">{item.title}</h3>
                  <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
