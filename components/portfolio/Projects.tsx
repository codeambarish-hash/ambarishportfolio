'use client';

import { motion } from 'framer-motion';
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { projects } from './data';
import { cn } from '@/lib/utils';

export function Projects() {
  return (
    <section id="projects" className="relative px-6 pt-32 pb-24 sm:px-10 sm:pt-40 sm:pb-32 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've"
          highlight="built"
          description="Real-world projects I've designed and built — from intelligent billing systems to full vendor management platforms."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 0.1} direction="up">
              <article className="glass glass-hover glow-border group relative h-full overflow-hidden rounded-3xl">
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <div
                    className={cn(
                      'pointer-events-none absolute inset-0 z-10 bg-gradient-to-br opacity-60 mix-blend-overlay',
                      project.accent
                    )}
                  />
                  <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0b0c18] via-transparent to-transparent" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full glass text-white/80 opacity-0 transition-all duration-500 group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>

                {/* Body */}
                <div className="relative p-6">
                  <h3 className="font-display text-xl font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full glass px-2.5 py-1 text-[11px] font-medium text-white/60"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full glass glass-hover px-4 py-2 text-xs font-semibold text-white/80"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                    <a
                      href={project.demo}
                      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:brightness-110"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Demo
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
