'use client';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { skillCategories } from '@/data/skills';

export default function Skills() {
  return (
    <section id="skills" className="py-32 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="mb-16"
      >
        <div className="flex items-center gap-6 mb-4">
          <div className="h-px w-16 bg-[var(--border-medium)]" />
          <p className="section-label">04 — Toolkit</p>
        </div>
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">Tech Stack</h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-0.5 bg-[var(--border-medium)] rounded-2xl overflow-hidden">
        {skillCategories.map((cat, i) => {
          const Icon = (Icons as any)[cat.icon] || Icons.Circle;
          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: 'easeOut' }}
              className="bg-background p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <Icon className="w-5 h-5 text-[var(--text-secondary)]" strokeWidth={1.5} />
                <h3 className="text-base font-bold text-[var(--text-primary)]">{cat.name}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((s) => (
                  <span key={s} className="tag-mono text-[12px] px-3 py-1.5 rounded-lg font-medium">
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
