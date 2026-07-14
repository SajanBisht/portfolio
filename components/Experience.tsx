'use client';

import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { experiences } from '@/data/experience';

const typeIcons: Record<string, string> = {
  work: 'Briefcase',
  education: 'GraduationCap',
  achievement: 'Trophy',
};

export default function Experience() {
  return (
    <section id="experience" className="py-20 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl sm:text-5xl font-bold mb-3">Experience & <span className="gradient-text">Education</span></h2>
        <p className="text-muted-foreground text-sm sm:text-base">Where I've been and what I've done</p>
      </motion.div>

      <div className="max-w-3xl mx-auto relative">
        {/* Vertical line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-sky-500/40 via-sky-500/20 to-transparent" />

        <div className="space-y-8">
          {experiences.map((exp, i) => {
            const Icon = (Icons as any)[typeIcons[exp.type]] || Icons.Circle;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative pl-16"
              >
                {/* Node */}
                <div className="absolute left-0 w-12 h-12 rounded-xl glass flex items-center justify-center border border-sky-500/30">
                  <Icon className="w-5 h-5 text-sky-400" />
                </div>

                <div className="glass rounded-2xl p-5 hover:glow-border transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="font-bold text-lg">{exp.role}</h3>
                    <span className="text-xs font-mono text-sky-400">{exp.period}</span>
                  </div>
                  <p className="text-sm text-sky-400/80 mb-3">{exp.organization}</p>
                  <ul className="space-y-1.5 mb-3">
                    {exp.description.map((d, j) => (
                      <li key={j} className="text-sm text-muted-foreground flex gap-2">
                        <span className="text-sky-500/50 mt-0.5">▸</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.tags.map((t) => (
                      <span key={t} className="text-[10px] px-2 py-1 rounded-md bg-sky-500/10 text-sky-400/80 border border-sky-500/20">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
