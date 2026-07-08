'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { Achievements } from './Achievements';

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

          <div className="mt-10">
            <Reveal direction="up">
              <Achievements />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
