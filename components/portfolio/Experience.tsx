'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { SectionHeading } from './SectionHeading';
import { timeline } from './data';
import { cn } from '@/lib/utils';

function TimelineRow({
  item,
  index,
}: {
  item: (typeof timeline)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const isLast = index === timeline.length - 1;
  const { icon: Icon } = item;
  const isFuture = item.year === 'Future';

  return (
    <div
      ref={ref}
      className="relative flex gap-6"
    >
      {/* Line + node */}
      <div className="relative flex flex-col items-center">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : undefined}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            'relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl glass-strong',
            isFuture && 'glow-border'
          )}
        >
          <div
            className={cn(
              'absolute inset-0 rounded-2xl bg-gradient-to-br opacity-50 blur-md',
              isFuture ? 'from-sky-500/30 to-fuchsia-500/20' : 'from-sky-500/20 to-indigo-500/10'
            )}
          />
          <Icon className="relative h-6 w-6 text-white" />
        </motion.div>
        {!isLast && (
          <div className="absolute top-14 h-full w-px bg-gradient-to-b from-white/20 to-transparent" />
        )}
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={inView ? { opacity: 1, x: 0 } : undefined}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="glass glass-hover glow-border mb-8 flex-1 rounded-3xl p-6"
      >
        <div className="flex items-center gap-3">
          <span
            className={cn(
              'rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide',
              isFuture
                ? 'bg-gradient-to-r from-sky-500 to-fuchsia-500 text-white'
                : 'glass text-sky-300'
            )}
          >
            {item.year}
          </span>
          {isFuture && (
            <span className="text-xs text-white/40">— The goal ahead</span>
          )}
        </div>
        <h3 className="mt-3 font-display text-lg font-semibold text-white">
          {item.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-white/55">
          {item.description}
        </p>
      </motion.div>
    </div>
  );
}

export function Experience() {
  return (
    <section id="journey" className="relative px-6 py-24 pt-32 sm:py-32 sm:px-10 sm:pt-40 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Experience & Learning"
          title="My"
          highlight="journey"
          description="B.E. at PSNA College of Engineering & Technology (2025 — 2029). A timeline of how I grew from writing my first lines of code to building real-world projects."
        />

        <div className="mx-auto max-w-3xl">
          {timeline.map((item, i) => (
            <TimelineRow key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
