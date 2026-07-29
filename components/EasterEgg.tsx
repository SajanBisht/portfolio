'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Gamepad2, ShieldCheck } from 'lucide-react';

const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
const SUDO_CMD = 'sudo hire sajan';

export default function EasterEgg() {
  const [show, setShow] = useState(false);
  const [mode, setMode] = useState<'konami' | 'sudo'>('konami');

  useEffect(() => {
    let konamiIdx = 0;
    let buffer = '';
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === KONAMI[konamiIdx]) {
        konamiIdx++;
        if (konamiIdx === KONAMI.length) { setMode('konami'); setShow(true); konamiIdx = 0; setTimeout(() => setShow(false), 3500); }
      } else { konamiIdx = key === KONAMI[0] ? 1 : 0; }
      if (e.key.length === 1) {
        buffer += e.key.toLowerCase();
        if (buffer.length > 20) buffer = buffer.slice(-20);
        if (buffer.endsWith(SUDO_CMD)) { setMode('sudo'); setShow(true); buffer = ''; setTimeout(() => setShow(false), 3500); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="card-surface rounded-xl px-8 py-6 text-center"
          >
            <div className="mb-3 flex justify-center">
              {mode === 'konami' ? <Gamepad2 className="w-10 h-10 text-[var(--text-primary)]" strokeWidth={1.5} /> : <ShieldCheck className="w-10 h-10 text-[var(--text-primary)]" strokeWidth={1.5} />}
            </div>
            <h3 className="text-base font-semibold text-[var(--text-primary)] mb-1">
              {mode === 'konami' ? 'Konami Code Unlocked' : 'Access Granted'}
            </h3>
            <p className="text-[13px] text-[var(--text-secondary)]">
              {mode === 'konami' ? 'You found the secret code.' : 'Welcome, root user.'}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
