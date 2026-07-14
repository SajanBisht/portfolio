'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, ShieldCheck } from 'lucide-react';

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
const SUDO_CMD = 'sudo hire sajan';

export default function EasterEgg() {
  const [triggered, setTriggered] = useState(false);
  const [mode, setMode] = useState<'konami' | 'sudo' | null>(null);
  const konamiRef = useRef<string[]>([]);
  const typedRef = useRef<string>('');

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // Konami code detection
      konamiRef.current = [...konamiRef.current, e.key].slice(-KONAMI.length);
      if (konamiRef.current.join(',') === KONAMI.join(',')) {
        setMode('konami');
        setTriggered(true);
        setTimeout(() => setTriggered(false), 5000);
        konamiRef.current = [];
        return;
      }

      // sudo hire sajan typed detection (only in input fields)
      const target = e.target as HTMLElement;
      const isTyping = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA';
      if (isTyping) {
        typedRef.current = (typedRef.current + e.key).slice(-SUDO_CMD.length);
        if (typedRef.current === SUDO_CMD) {
          setMode('sudo');
          setTriggered(true);
          setTimeout(() => setTriggered(false), 5000);
          typedRef.current = '';
        }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <AnimatePresence>
      {triggered && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          className="fixed inset-0 z-[120] flex items-center justify-center pointer-events-none"
        >
          <div className="glass rounded-3xl px-12 py-10 text-center max-w-md mx-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="mb-4 flex justify-center"
            >
              {mode === 'konami' ? (
                <Gamepad2 className="w-14 h-14 text-sky-400" />
              ) : (
                <ShieldCheck className="w-14 h-14 text-sky-400" />
              )}
            </motion.div>
            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-2xl font-bold gradient-text mb-2"
            >
              {mode === 'konami' ? 'Konami Code Activated!' : 'Permission granted.'}
            </motion.h3>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-sm text-muted-foreground"
            >
              {mode === 'konami' ? 'You found the secret! Downloading candidate...' : 'Downloading candidate...'}
            </motion.p>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 3, delay: 0.5 }}
              className="h-1 bg-gradient-to-r from-sky-500 to-cyan-400 rounded-full mt-6"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
