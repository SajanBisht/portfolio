'use client';
import { useEffect, useState } from 'react';

export default function SpotlightCursor() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || reducedMotion) return;
    setEnabled(true);
  }, []);
  if (!enabled) return null;
  return null;
}
