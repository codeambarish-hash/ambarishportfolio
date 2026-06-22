'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { skills } from './data';
import { cn } from '@/lib/utils';

function SkillCard({
  skill,
  index,
}: {
  skill: (typeof skills)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const { icon: Icon } = skill;

  return (
    <Reveal delay={index * 0.05} direction="up">
      <div
        ref={ref}
        className="glass glass-hover glow-border group relative h-full overflow-hidden rounded-3xl p-6"
      >
        <div
          className={cn(
            'pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100',
            skill.gradient
          )}
        />

        <div className="relative flex items-center gap-4">
          <div
            className={cn(
              'flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br glass',
              skill.gradient,
              skill.color
            )}
          >
            <Icon className="h-6 w-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" />
          </div>
          <div>
            <h3 className="font-display text-base font-semibold text-white">
              {skill.name}
            </h3>
            <p className="text-xs text-white/40">Proficiency</p>
          </div>
          <span className="ml-auto font-display text-lg font-bold text-white/80">
            {skill.level}%
          </span>
        </div>

        <div className="relative mt-5">
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-cyan-300"
              initial={{ width: 0 }}
              animate={inView ? { width: `${skill.level}%` } : undefined}
              transition={{
                duration: 1.2,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative px-6 pt-32 pb-24 sm:px-10 sm:pt-40 sm:pb-32 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Skills"
          title="My technical"
          highlight="toolkit"
          description="Technologies and tools I work with, continuously expanding every day."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
