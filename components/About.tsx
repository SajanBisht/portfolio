'use client';

import { motion } from 'framer-motion';

export default function About() {
  return (
    <section
      id="about"
      className="py-32 section-padding"
    >
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="mx-auto max-w-4xl"
      >
        <div className="mb-12 flex items-center gap-6">
          <div className="h-px w-16 bg-[var(--border-medium)]" />
          <p className="section-label">01 — About Me</p>
        </div>

        <div className="space-y-8">
          <p className="text-2xl sm:text-3xl leading-[1.8] font-light text-[var(--text-primary)]">
            I'm a software engineer who enjoys building systems where algorithms,
            backend engineering, and AI come together. I love solving challenging
            problems that require both thoughtful architecture and practical execution.
          </p>

          <p className="text-lg leading-[1.8] text-[var(--text-secondary)] font-light">
            From distributed systems and recommendation engines to real-time
            applications and machine learning, I'm driven by creating software that
            is fast, reliable, and genuinely useful. My goal is to build products
            that scale well—not just in traffic, but in maintainability and user
            experience.
          </p>
        </div>
      </motion.div>
    </section>
  );
}