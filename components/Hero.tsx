'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const headlines = ['AI/ML Engineer', 'Full Stack Developer', 'Competitive Programmer', 'Open Source Enthusiast'];

export default function Hero() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % headlines.length), 3500);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute top-[15%] left-[10%] w-[400px] h-[400px] bg-sky-500/8 rounded-full blur-[140px]"
          animate={{ x: [0, 40, 0], y: [0, -30, 0], opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-[15%] right-[10%] w-[350px] h-[350px] bg-cyan-500/6 rounded-full blur-[120px]"
          animate={{ x: [0, -30, 0], y: [0, 20, 0], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
        <motion.div
          className="absolute top-[40%] right-[20%] w-[250px] h-[250px] bg-sky-600/5 rounded-full blur-[100px]"
          animate={{ x: [0, -20, 0], y: [0, 30, 0], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
        />
      </div>

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(14,165,233,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(14,165,233,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Profile photo with glowing border */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative mb-8"
      >
        {/* Rotating gradient ring */}
        <motion.div
          className="absolute -inset-3 rounded-full"
          style={{
            background: 'conic-gradient(from 0deg, transparent, rgba(14,165,233,0.4), transparent, rgba(34,211,238,0.3), transparent)',
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        />
        <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-sky-500/40 via-cyan-400/20 to-sky-600/40 blur-md" />
          <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-sky-500/40">
            <Image
              src="/assets/images/profile_img.jpeg"
              alt="Sajan Bisht"
              fill
              priority
              className="object-cover"
              sizes="176px"
            />
          </div>
        </div>
      </motion.div>

      {/* Name */}
      <motion.h1
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-center"
      >
        Sajan <span className="gradient-text">Bisht</span>
      </motion.h1>

      {/* Rotating headline */}
      <div className="h-10 mt-4 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.p
            key={idx}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -30, opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="text-lg sm:text-2xl text-sky-400 font-medium tracking-wide"
          >
            {headlines[idx]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="mt-6 text-sm sm:text-base text-muted-foreground text-center max-w-md section-padding"
      >
        Building scalable systems at the intersection of AI and full-stack engineering.
      </motion.p>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1.3, y: { repeat: Infinity, duration: 1.8, ease: 'easeInOut' } }}
        className="absolute bottom-8 flex flex-col items-center gap-2 text-muted-foreground"
      >
        <span className="text-xs tracking-widest uppercase">Scroll to explore</span>
        <ChevronDown className="w-5 h-5 text-sky-400" />
      </motion.div>
    </section>
  );
}
