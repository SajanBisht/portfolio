'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function SpotlightCursor() {
  const [enabled, setEnabled] = useState(false);
  const x = useMotionValue(-300);
  const y = useMotionValue(-300);
  const sx = useSpring(x, { stiffness: 200, damping: 25, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 200, damping: 25, mass: 0.5 });

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || reducedMotion) return;
    setEnabled(true);

    let raf = 0;
    let mx = -300, my = -300;
    const move = (e: MouseEvent) => {
      mx = e.clientX - 200;
      my = e.clientY - 200;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          x.set(mx);
          y.set(my);
          raf = 0;
        });
      }
    };
    window.addEventListener('mousemove', move, { passive: true });
    return () => {
      window.removeEventListener('mousemove', move);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      className="pointer-events-none fixed z-[1] hidden md:block"
      style={{
        x: sx,
        y: sy,
        width: 400,
        height: 400,
        background: 'radial-gradient(circle, rgba(14,165,233,0.06) 0%, transparent 70%)',
      }}
    />
  );
}
