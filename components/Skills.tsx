'use client';

import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { skillCategories } from '@/data/skills';

export default function Skills() {
  return (
    <section id="skills" className="py-20 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl sm:text-5xl font-bold mb-3">Tech <span className="gradient-text">Stack</span></h2>
        <p className="text-muted-foreground text-sm sm:text-base">Tools I use to build and ship</p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((cat, ci) => {
          const Icon = (Icons as any)[cat.icon] || Icons.Code2;
          return (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.08 }}
              className="glass rounded-2xl p-6 hover:glow-border transition-all"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 flex items-center justify-center border border-sky-500/20">
                  <Icon className="w-5 h-5 text-sky-400" />
                </div>
                <h3 className="font-bold text-lg">{cat.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((s) => (
                  <span
                    key={s.name}
                    className="text-xs px-3 py-1.5 rounded-lg bg-muted/50 border border-border/50 hover:border-sky-500/40 hover:text-sky-400 transition-all cursor-default"
                    title={`${s.level}% proficiency`}
                  >
                    {s.name}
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
