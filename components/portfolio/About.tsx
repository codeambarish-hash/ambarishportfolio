'use client';

import { motion } from 'framer-motion';
import { Code2, Brain, Rocket, GraduationCap } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

const stats = [
  { icon: Code2, label: 'Languages', value: '5+', color: 'text-emerald-400' },
  { icon: Brain, label: 'AI/ML', value: 'Learning', color: 'text-cyan-400' },
  { icon: Rocket, label: 'Projects', value: '2', color: 'text-teal-400' },
  { icon: GraduationCap, label: 'Certifications', value: '6+', color: 'text-sky-400' },
];

export function About() {
  return (
    <section id="about" className="relative px-6 pt-32 pb-24 sm:px-10 sm:pt-40 sm:pb-32 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="About Me"
          title="Passionate about"
          highlight="code & intelligence"
          description="A developer who loves building creative digital experiences and exploring emerging technologies."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          <Reveal direction="right">
            <div className="glass glass-hover glow-border relative h-full overflow-hidden rounded-3xl p-8 sm:p-10">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-sky-500/15 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-fuchsia-500/10 blur-3xl" />

              <div className="relative">
                <span className="font-display text-6xl leading-none text-white/10">
                  &ldquo;
                </span>
                <p className="-mt-4 text-lg leading-relaxed text-white/75 sm:text-xl">
                  Passionate developer and technology enthusiast exploring{' '}
                  <span className="font-medium text-emerald-300">Web Development</span>,{' '}
                  <span className="font-medium text-cyan-300">Python</span>,{' '}
                  <span className="font-medium text-teal-300">Artificial Intelligence</span>, and modern software solutions. I enjoy building
                  creative digital experiences and continuously learning emerging
                  technologies.
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {[
                    'Web Development',
                    'Python',
                    'Artificial Intelligence',
                    'Problem Solving',
                    'Emerging Tech',
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full glass px-3 py-1.5 text-xs font-medium text-white/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1} direction="up">
                <div className="glass glass-hover glow-border flex h-full flex-col items-center justify-center rounded-2xl p-6 text-center">
                  <s.icon className={`mb-3 h-6 w-6 ${s.color}`} />
                  <div className="font-display text-2xl font-bold text-white">
                    {s.value}
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-wide text-white/45">
                    {s.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
