'use client';

import { motion, useInView, useMotionValue, animate } from 'framer-motion';
import { useEffect, useRef } from 'react';

interface Stat {
  label: string;
  value: number;
  suffix?: string;
}

const stats: Stat[] = [
  { label: 'Problems Solved', value: 600, suffix: '+' },
  { label: 'Projects Shipped', value: 10, suffix: '+' },
  { label: 'Contest Rating', value: 1500 },
  { label: 'GitHub Contributions', value: 500, suffix: '+' },
];

function Counter({ value, suffix }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const count = useMotionValue(0);

  useEffect(() => {
    if (inView) {
      const controls = animate(count, value, { duration: 2, ease: 'easeOut' });
      const unsub = count.on('change', (v) => {
        if (ref.current) ref.current.textContent = Math.round(v) + (suffix || '');
      });
      return () => { controls.stop(); unsub(); };
    }
  }, [inView, value, count, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

export default function QuickStats() {
  return (
    <section className="py-16 section-padding">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl p-6 text-center hover:glow-border transition-all"
          >
            <div className="text-3xl sm:text-4xl font-bold gradient-text">
              <Counter value={s.value} suffix={s.suffix} />
            </div>
            <div className="text-xs sm:text-sm text-muted-foreground mt-2">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
