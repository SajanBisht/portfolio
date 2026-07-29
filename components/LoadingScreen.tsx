'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
            className="rounded-full w-32 h-32 flex items-center justify-center shadow-premium-lg"
            style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))' }}
          >
            <motion.div
              animate={{ rotate: [0, 6, -6, 0], scale: [1, 1.06, 1.04, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, repeatType: 'loop', ease: 'easeInOut' }}
              className="flex flex-col items-center justify-center"
            >
              <div className="text-[var(--text-primary)] font-bold mono-text text-4xl tracking-wider">SB</div>
              <motion.div
                className="mt-2 w-16 h-1 rounded-full"
                animate={{ scaleX: [0.8, 1, 0.8] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                style={{ background: 'linear-gradient(90deg, rgba(16,185,129,0.9), rgba(139,90,43,0.55))' }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
