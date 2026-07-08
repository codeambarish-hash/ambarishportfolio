'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, animate } from 'framer-motion';
import { achievements } from './data';
import { cn } from '@/lib/utils';

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const count = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, value, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.floor(v)),
    });
    return () => controls.stop();
  }, [inView, value, count]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function Achievements() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {achievements.map((item, i) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{ y: -6 }}
            className={cn(
              'glass glass-hover glow-border group relative overflow-hidden rounded-2xl p-5 text-center',
              'bg-gradient-to-br',
              item.gradient
            )}
          >
            <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-emerald-400/5 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
            <div className="relative flex flex-col items-center gap-2">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10">
                <Icon className="h-5 w-5 text-emerald-300" />
              </div>
              <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                <Counter value={item.value} suffix={item.suffix} />
              </div>
              <p className="text-xs font-medium text-white/50">{item.label}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
