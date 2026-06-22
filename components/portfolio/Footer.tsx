'use client';

import { Github, Linkedin, Mail, ArrowUp, Terminal } from 'lucide-react';
import { navLinks, contact } from './data';

function scrollToId(id: string) {
  if (id === 'home') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const el = document.getElementById(id);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

export function Footer() {
  return (
    <footer className="relative px-6 pb-10 pt-8 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="glass-strong relative overflow-hidden rounded-3xl p-8 sm:p-10">
          <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="relative flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
            <div className="text-center md:text-left">
              <button
                onClick={() => scrollToId('home')}
                className="inline-flex items-center gap-2 font-display text-lg font-bold text-white"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 text-xs font-bold text-white">
                  <Terminal className="h-3.5 w-3.5" />
                </span>
                Ambarish SJ
              </button>
              <p className="mt-2 max-w-xs text-sm text-white/45">
                Aspiring AI &amp; Full Stack Developer turning ideas into
                intelligent digital experiences.
              </p>
            </div>

            <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              {navLinks.map((link) => {
                const id = link.href.replace('/#', '');
                return (
                  <button
                    key={link.href}
                    onClick={() => scrollToId(id)}
                    className="font-mono text-xs text-white/50 transition hover:text-emerald-300"
                  >
                    {link.label}
                  </button>
                );
              })}
            </nav>

            <div className="flex gap-3">
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="glass glass-hover flex h-10 w-10 items-center justify-center rounded-xl text-emerald-300/70 transition hover:text-emerald-300"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="glass glass-hover flex h-10 w-10 items-center justify-center rounded-xl text-cyan-300/70 transition hover:text-cyan-300"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${contact.email}`}
                aria-label="Email"
                className="glass glass-hover flex h-10 w-10 items-center justify-center rounded-xl text-white/70 transition hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="relative mt-8 flex flex-col items-center justify-between gap-4 border-t border-emerald-400/10 pt-6 sm:flex-row">
            <p className="text-center text-sm text-white/45">
              © 2026 Ambarish SJ. Built with passion and code.
            </p>
            <button
              onClick={() => scrollToId('home')}
              className="glass glass-hover inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs font-medium text-emerald-300/70 transition hover:text-emerald-300"
            >
              ~/home
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
