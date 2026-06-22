'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Lighter springs for smoother, less jittery performance
  const dotX = useSpring(cursorX, { damping: 40, stiffness: 700, mass: 0.2 });
  const dotY = useSpring(cursorY, { damping: 40, stiffness: 700, mass: 0.2 });
  const ringX = useSpring(cursorX, { damping: 26, stiffness: 350, mass: 0.4 });
  const ringY = useSpring(cursorY, { damping: 26, stiffness: 350, mass: 0.4 });

  useEffect(() => {
    // Only enable on devices with a fine pointer (mouse) — mobile/tablet skips this entirely
    const mq = window.matchMedia('(pointer: fine)');
    if (!mq.matches) return;
    setEnabled(true);
    document.documentElement.classList.add('no-cursor');

    let pendingX = -100;
    let pendingY = -100;
    let raf = 0;

    const apply = () => {
      raf = 0;
      cursorX.set(pendingX);
      cursorY.set(pendingY);
    };

    const move = (e: MouseEvent) => {
      pendingX = e.clientX;
      pendingY = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);

      const target = e.target as HTMLElement;
      const interactive = target.closest(
        'a, button, input, textarea, [role="button"], [data-cursor="pointer"]'
      );
      if (isPointer !== Boolean(interactive)) setIsPointer(Boolean(interactive));
    };

    const down = () => setIsClicking(true);
    const up = () => setIsClicking(false);

    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      document.documentElement.classList.remove('no-cursor');
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
    };
  }, [cursorX, cursorY, isPointer]);

  if (!enabled) return null;

  return (
    <>
      {/* Outer ring */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[100] rounded-full"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          willChange: 'transform',
        }}
        animate={{
          width: isPointer ? 56 : 32,
          height: isPointer ? 56 : 32,
          borderColor: isPointer
            ? 'rgba(34,211,238,0.9)'
            : 'rgba(52,211,153,0.6)',
          backgroundColor: isPointer
            ? 'rgba(34,211,238,0.08)'
            : 'rgba(255,255,255,0)',
          scale: isClicking ? 0.85 : 1,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <div className="h-full w-full rounded-full border-2" />
      </motion.div>

      {/* Inner dot */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[100] h-1.5 w-1.5 rounded-full bg-white"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
          willChange: 'transform',
        }}
        animate={{
          scale: isPointer ? 0 : 1,
        }}
      />
    </>
  );
}
