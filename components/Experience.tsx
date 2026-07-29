'use client';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { experiences } from '@/data/experience';

const typeIcons: Record<string, string> = { work: 'Briefcase', education: 'GraduationCap', achievement: 'Trophy' };

export default function Experience() {
  return (
    <section id="experience" className="py-32 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="mb-16"
      >
        <div className="flex items-center gap-6 mb-4">
          <div className="h-px w-16 bg-[var(--border-medium)]" />
          <p className="section-label">05 — Background</p>
        </div>
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">Experience & Education</h2>
      </motion.div>

      <div className="max-w-3xl mx-auto">
        <div className="space-y-4">
          {experiences.map((exp, i) => {
            const Icon = (Icons as any)[typeIcons[exp.type]] || Icons.Circle;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: 'easeOut' }}
                className="card-surface-hover rounded-2xl p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[var(--surface-secondary)] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[var(--text-secondary)]" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-[var(--text-primary)]">{exp.role}</h3>
                      <p className="text-sm text-[var(--text-secondary)]">{exp.organization}</p>
                    </div>
                  </div>
                  <span className="text-[12px] mono-text text-[var(--text-tertiary)] font-medium bg-[var(--surface-secondary)] px-3 py-1 rounded-lg">{exp.period}</span>
                </div>
                <ul className="space-y-2 mb-5 ml-1">
                  {exp.description.map((d, j) => (
                    <li key={j} className="text-sm text-[var(--text-secondary)] flex gap-3 leading-relaxed font-light">
                      <span className="text-[var(--text-tertiary)] mt-0.5 flex-shrink-0">→</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((t) => (
                    <span key={t} className="tag-mono text-[12px] px-3 py-1 rounded-lg font-medium">{t}</span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
