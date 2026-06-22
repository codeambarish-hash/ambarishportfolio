'use client';

import { Sparkles, Award } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { certificates } from './data';
import { cn } from '@/lib/utils';

export function Certifications() {
  return (
    <section
      id="certificates"
      className="relative px-6 pt-32 pb-24 sm:px-10 sm:pt-40 sm:pb-32 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Certifications"
          title="Verified"
          highlight="achievements"
          description="Courses and certifications that mark milestones in my continuous learning journey."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, i) => {
            const { icon: Icon } = cert;
            return (
              <Reveal key={cert.title} delay={i * 0.05} direction="up">
                <div className="glass glass-hover glow-border group relative h-full overflow-hidden rounded-3xl p-6">
                  <div
                    className={cn(
                      'pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100',
                      cert.gradient
                    )}
                  />

                  <div className="relative flex items-start justify-between">
                    <div
                      className={cn(
                        'flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br glass',
                        cert.gradient
                      )}
                    >
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <span className="rounded-full glass px-3 py-1 text-[11px] font-semibold text-white/60">
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="relative mt-5 font-display text-lg font-semibold leading-snug text-white">
                    {cert.title}
                  </h3>
                  <p className="relative mt-1 flex items-center gap-1.5 text-sm text-white/50">
                    <Award className="h-3.5 w-3.5 text-amber-300/80" />
                    {cert.issuer}
                  </p>

                  <div className="relative mt-5 flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-emerald-300/80" />
                    <span className="text-xs text-white/40">
                      Verified certificate
                    </span>
                    <div className="ml-auto h-1 flex-1 max-w-16 rounded-full bg-gradient-to-r from-white/15 to-transparent" />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
