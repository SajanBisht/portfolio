'use client';

import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import * as Icons from 'lucide-react';
import { socialLinks } from '@/data/social';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="py-12 section-padding border-t border-border/30 mt-10">
      <div className="flex flex-col items-center gap-6">
        {/* Social links with tooltips */}
        <TooltipProvider delayDuration={200}>
          <div className="flex flex-wrap justify-center gap-3">
            {socialLinks.map((s) => {
              const Icon = (Icons as any)[s.icon] || Icons.Link;
              return (
                <Tooltip key={s.id}>
                  <TooltipTrigger asChild>
                    <a
                      href={s.url}
                      target={s.newTab ? '_blank' : undefined}
                      rel={s.newTab ? 'noopener noreferrer' : undefined}
                      aria-label={s.label}
                      className="w-10 h-10 rounded-lg glass flex items-center justify-center hover:glow-border hover:text-sky-400 transition-all"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{s.label}</p>
                  </TooltipContent>
                </Tooltip>
              );
            })}
          </div>
        </TooltipProvider>

        <p className="text-sm text-muted-foreground text-center">
          Built with Next.js, TypeScript, Tailwind CSS & Framer Motion
        </p>

        <p className="text-xs text-muted-foreground/60">
          © {new Date().getFullYear()} Sajan Bisht. All rights reserved.
        </p>

        <motion.button
          onClick={scrollTop}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.95 }}
          className="w-12 h-12 rounded-full glass flex items-center justify-center hover:glow-border transition-all"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5 text-sky-400" />
        </motion.button>
      </div>
    </footer>
  );
}
