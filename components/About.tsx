'use client';

import { motion } from 'framer-motion';

export default function About() {
  return (
    <section className="py-12 sm:py-16 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl mx-auto text-center"
      >
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          {/* TODO: Replace this placeholder with your actual About text */}
          I'm a software engineer who loves solving hard problems at the intersection of
          distributed systems and machine learning. Whether it's training neural retrieval
          models that serve millions of recommendations or building real-time backends that
          handle thousands of concurrent connections, I care about systems that are fast,
          reliable, and genuinely useful to the people who use them.
        </p>
      </motion.div>
    </section>
  );
}
