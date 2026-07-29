'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowDown } from 'lucide-react';

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const, delay },
});

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center pt-14 overflow-hidden">
      <div className="section-padding w-full">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center min-h-[calc(100vh-56px)] py-20 lg:py-0">

          {/* Left — text */}
          <div className="flex flex-col justify-center order-2 lg:order-1">
            <motion.div {...fade(0)} className="inline-flex items-center gap-2.5 mb-12 self-start">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/50" />
              <span className="text-[12px] mono-text text-[var(--text-tertiary)] tracking-wider font-medium">Available for opportunities</span>
            </motion.div>

            <motion.h1 {...fade(0.08)} className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.02] tracking-tight text-[var(--text-primary)] mb-8">
              Sajan<br />Bisht
            </motion.h1>

            <motion.p {...fade(0.15)} className="text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed max-w-xl mb-12 font-light">
              AI/ML Engineer & Full Stack Developer building scalable systems at the intersection of intelligence and infrastructure.
            </motion.p>

            <motion.div {...fade(0.22)} className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary px-7 py-3 rounded-lg text-sm font-semibold"
              >
                View My Work
              </button>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline px-7 py-3 rounded-lg text-sm font-semibold"
              >
                Let's Connect
              </button>
            </motion.div>

            <motion.div {...fade(0.4)} className="flex items-center gap-2.5 mt-20 text-[var(--text-tertiary)]">
              <ArrowDown className="w-4 h-4 animate-bounce" />
              <span className="text-[12px] mono-text tracking-widest uppercase font-medium">Scroll to explore</span>
            </motion.div>
          </div>

          {/* Right — portrait with floating tags */}
          <div className="flex items-center justify-center order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
              className="relative"
              style={{ width: 'fit-content' }}
            >

              {/* Circle portrait with premium shadow */}
              <div
                className="rounded-full overflow-hidden border-2 border-[var(--border-strong)] shadow-premium"
                style={{ width: 320, height: 320 }}
              >
                <Image
                  src="/assets/images/profile_img1.jpeg"
                  alt="Sajan Bisht"
                  width={320}
                  height={320}
                  priority
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* TOP-RIGHT: Current Status */}
              <motion.div
                initial={{ opacity: 0, y: -12, x: 12 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                transition={{ delay: 0.4, duration: 0.5, ease: 'easeOut' }}
                className="absolute card-surface-hover px-5 py-3 text-right shadow-premium-sm"
                style={{ top: 20, right: -80 }}
              >
                <p className="text-[11px] text-[var(--text-tertiary)] mono-text font-medium uppercase">Current Status</p>
                <p className="text-[16px] font-bold text-[var(--text-primary)] mt-1">2027 Graduate</p>
              </motion.div>

              {/* BOTTOM-LEFT: Based in */}
              <motion.div
                initial={{ opacity: 0, y: 12, x: -12 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                transition={{ delay: 0.3, duration: 0.5, ease: 'easeOut' }}
                className="absolute card-surface-hover px-5 py-3 shadow-premium-sm"
                style={{ bottom: 20, left: -80 }}
              >
                <p className="text-[11px] text-[var(--text-tertiary)] mono-text font-medium uppercase">Based in</p>
                <p className="text-[16px] font-bold text-[var(--text-primary)] mt-1">Dehradun, India</p>
              </motion.div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
