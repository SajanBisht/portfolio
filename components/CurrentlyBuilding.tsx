'use client';

import { motion } from 'framer-motion';
import { Rocket } from 'lucide-react';

const building = [
  { name: 'Anime Streaming Platform', progress: 60, desc: 'Full-stack streaming service with ML-powered recommendations' },
  { name: 'Dealify v2', progress: 35, desc: 'Expanding to 15+ e-commerce sites with real-time price alerts' },
];

export default function CurrentlyBuilding() {
  return (
    <section className="py-20 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl sm:text-5xl font-bold mb-3">Currently <span className="gradient-text">Building</span></h2>
        <p className="text-muted-foreground text-sm sm:text-base">What's on my workbench right now</p>
      </motion.div>

      <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {building.map((b, i) => (
          <motion.div
            key={b.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl p-6 hover:glow-border transition-all"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 flex items-center justify-center border border-sky-500/20">
                <Rocket className="w-5 h-5 text-sky-400 animate-float" />
              </div>
              <h3 className="font-bold">{b.name}</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">{b.desc}</p>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-sky-500 to-cyan-400 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${b.progress}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 }}
                />
              </div>
              <span className="text-sm font-bold text-sky-400">{b.progress}%</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
