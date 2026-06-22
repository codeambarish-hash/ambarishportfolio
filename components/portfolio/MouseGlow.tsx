'use client';

import { useEffect, useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';

export function MouseGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [x, y]);

  const bg = useMotionTemplate`radial-gradient(450px circle at ${x}px ${y}px, rgba(56,189,248,0.06), transparent 70%)`;

  return (
    <motion.div
      ref={ref}
      style={{ background: bg }}
      className="pointer-events-none fixed inset-0 -z-[5]"
    />
  );
}
