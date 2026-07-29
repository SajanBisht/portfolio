'use client';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import * as Icons from 'lucide-react';
import { socialLinks } from '@/data/social';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="py-20 section-padding border-t border-[var(--border-subtle)]">
      <div className="flex flex-col items-center gap-10">
        {/* Social links */}
        <div className="flex flex-wrap justify-center gap-3">
          {socialLinks.map((s) => {
            const Icon = (Icons as any)[s.icon] || Icons.Link;
            return (
              <a
                key={s.id}
                href={s.url}
                target={s.newTab ? '_blank' : undefined}
                rel={s.newTab ? 'noopener noreferrer' : undefined}
                aria-label={s.label}
                className="group relative w-11 h-11 rounded-lg border-2 border-[var(--border-medium)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--text-primary)] hover:bg-[var(--surface)] transition-all duration-300 shadow-premium-sm hover:shadow-premium"
              >
                <Icon className="w-5 h-5" strokeWidth={1.5} />
                <span className="footer-tooltip">
                  {s.label}
                </span>
              </a>
            );
          })}
        </div>

        <div className="text-center space-y-3">
          <p className="text-sm text-[var(--text-secondary)] font-light">Built with Next.js, TypeScript, Tailwind CSS & Framer Motion</p>
          <p className="text-[12px] mono-text text-[var(--text-tertiary)] font-medium">© {new Date().getFullYear()} Sajan Bisht</p>
        </div>

        <motion.button
          onClick={scrollTop}
          whileHover={{ y: -3, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          className="w-11 h-11 rounded-lg border-2 border-[var(--border-medium)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--text-primary)] hover:bg-[var(--surface)] transition-all duration-300 shadow-premium-sm hover:shadow-premium"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      </div>
    </footer>
  );
}
