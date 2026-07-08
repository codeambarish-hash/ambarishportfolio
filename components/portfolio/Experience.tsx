'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Loader2, Sparkles, Target } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { timeline, type TimelineStatus } from './data';
import { cn } from '@/lib/utils';

const statusConfig: Record<
  TimelineStatus,
  { label: string; badge: string; dot: string; line: string; icon: typeof CheckCircle2 }
> = {
  completed: {
    label: 'Completed',
    badge: 'bg-emerald-500/15 text-emerald-300 ring-emerald-400/30',
    dot: 'bg-emerald-400 shadow-emerald-400/50',
    line: 'from-emerald-400/60 to-emerald-400/0',
    icon: CheckCircle2,
  },
  'in-progress': {
    label: 'In Progress',
    badge: 'bg-sky-500/15 text-sky-300 ring-sky-400/30',
    dot: 'bg-sky-400 shadow-sky-400/50',
    line: 'from-sky-400/60 to-sky-400/0',
    icon: Loader2,
  },
  future: {
    label: 'Future Goal',
    badge: 'bg-violet-500/15 text-violet-300 ring-violet-400/30',
    dot: 'bg-violet-400 shadow-violet-400/50',
    line: 'from-violet-400/60 to-violet-400/0',
    icon: Sparkles,
  },
  vision: {
    label: 'Vision',
    badge: 'bg-amber-500/15 text-amber-300 ring-amber-400/30',
    dot: 'bg-amber-400 shadow-amber-400/50',
    line: 'from-amber-400/60 to-amber-400/0',
    icon: Target,
  },
};

export function Experience() {
  return (
    <section
      id="journey"
      className="relative px-6 py-24 pt-32 sm:px-10 sm:py-32 sm:pt-40 lg:px-16"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Journey"
          title="My engineering"
          highlight="roadmap"
          description="A roadmap from foundation to vision — the stages of my engineering journey."
        />

        <div className="relative mt-16">
          {/* Vertical line */}
          <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-emerald-400/40 via-sky-400/30 to-amber-400/20 sm:left-1/2 sm:-translate-x-1/2" />

          <div className="space-y-12">
            {timeline.map((item, i) => {
              const cfg = statusConfig[item.status];
              const Icon = item.icon;
              const StatusIcon = cfg.icon;
              const isLeft = i % 2 === 0;
              return (
                <Reveal key={item.title} delay={i * 0.1} direction={isLeft ? 'left' : 'right'}>
                  <div
                    className={cn(
                      'relative flex items-start gap-6',
                      'sm:justify-center'
                    )}
                  >
                    {/* Dot */}
                    <div
                      className={cn(
                        'absolute left-4 top-2 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full ring-4 ring-[#050707] sm:left-1/2',
                        cfg.dot,
                        'shadow-lg'
                      )}
                    >
                      <Icon className="h-4 w-4 text-[#050707]" />
                    </div>

                    {/* Card */}
                    <div
                      className={cn(
                        'ml-12 w-full sm:ml-0 sm:w-[calc(50%-2rem)]',
                        isLeft ? 'sm:mr-auto sm:pr-8 sm:text-right' : 'sm:ml-auto sm:pl-8'
                      )}
                    >
                      <div className="glass glass-hover glow-border group relative overflow-hidden rounded-3xl p-6">
                        {/* Status badge */}
                        <div
                          className={cn(
                            'mb-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1',
                            cfg.badge,
                            isLeft && 'sm:flex-row-reverse'
                          )}
                        >
                          <StatusIcon
                            className={cn(
                              'h-3.5 w-3.5',
                              item.status === 'in-progress' && 'animate-spin'
                            )}
                          />
                          {cfg.label}
                        </div>

                        <p className="font-mono text-xs text-white/40">{item.year}</p>
                        <h3 className="mt-1 font-display text-lg font-bold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-white/55">
                          {item.description}
                        </p>

                        {/* Projects */}
                        {item.projects && (
                          <div className={cn('mt-4', isLeft && 'sm:text-left')}>
                            <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-300/60">
                              Projects
                            </p>
                            <ul className="mt-2 space-y-1">
                              {item.projects.map((p) => (
                                <li
                                  key={p}
                                  className="flex items-start gap-2 text-xs text-white/60"
                                >
                                  <span className="mt-1 h-1 w-1 flex-shrink-0 rounded-full bg-emerald-400/60" />
                                  {p}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Skills */}
                        {item.skills && (
                          <div className={cn('mt-4 flex flex-wrap gap-1.5', isLeft && 'sm:justify-end')}>
                            {item.skills.map((s) => (
                              <span
                                key={s}
                                className="rounded-full glass px-2 py-0.5 text-[10px] font-medium text-white/55"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Goals */}
                        {item.goals && (
                          <div className={cn('mt-4', isLeft && 'sm:text-left')}>
                            <p className="font-mono text-[11px] uppercase tracking-wider text-sky-300/60">
                              Goals
                            </p>
                            <ul className="mt-2 space-y-1">
                              {item.goals.map((g) => (
                                <li
                                  key={g}
                                  className="flex items-start gap-2 text-xs text-white/60"
                                >
                                  <span className="mt-1 h-1 w-1 flex-shrink-0 rounded-full bg-sky-400/60" />
                                  {g}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Vision glow */}
                        {item.status === 'vision' && (
                          <motion.div
                            className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-amber-400/20"
                            animate={{ opacity: [0.3, 0.7, 0.3] }}
                            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
