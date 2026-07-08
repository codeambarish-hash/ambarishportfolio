'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Mail, Github, Linkedin, Phone, Terminal, FileText } from 'lucide-react';
import { AnimeBoy3D } from './AnimeBoy3D';
import { contact } from './data';

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-32 sm:px-10 lg:px-16"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left: copy */}
        <div className="flex flex-col items-start text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 font-mono text-xs font-medium text-emerald-300/80"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-white/70">$ ./available_for_hire</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            <span className="text-gradient">Ambarish SJ</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 text-xl font-medium text-white/80 sm:text-2xl"
          >
            Aspiring <span className="text-gradient-purple">AI &amp; Full Stack Developer</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-4 max-w-xl font-mono text-base text-white/55 sm:text-lg"
          >
            <span className="text-emerald-400">&gt;</span> Turning ideas into intelligent digital experiences.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-3 max-w-xl font-mono text-sm text-emerald-300/50"
          >
            <span className="text-emerald-400/60">&gt;</span> B.E. @ PSNA College of Engineering &amp; Technology (2025 — 2029)
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById('projects');
                if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
              }}
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 px-7 py-3 text-sm font-semibold text-white shadow-xl shadow-emerald-500/30 transition-all duration-300 hover:shadow-emerald-500/60 hover:brightness-110"
            >
              <span className="relative z-10">View Projects</span>
              <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById('contact');
                if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
              }}
              className="glow-border group inline-flex items-center justify-center gap-2 rounded-full glass glass-hover px-7 py-3 text-sm font-semibold text-white/90"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-8 flex items-center gap-4"
          >
            <span className="font-mono text-xs uppercase tracking-widest text-white/35">
              Connect
            </span>
            <div className="h-px flex-1 max-w-16 bg-gradient-to-r from-emerald-400/30 to-transparent" />
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full glass text-emerald-300/70 transition hover:scale-110 hover:text-emerald-300"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full glass text-cyan-300/70 transition hover:scale-110 hover:text-cyan-300"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${contact.email}?subject=Portfolio Contact`}
              className="flex h-9 w-9 items-center justify-center rounded-full glass text-white/70 transition hover:scale-110 hover:text-white"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={contact.resume}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('open-resume')); }}
              className="flex h-9 w-9 items-center justify-center rounded-full glass text-amber-300/70 transition hover:scale-110 hover:text-amber-300"
              aria-label="Resume"
            >
              <FileText className="h-4 w-4" />
            </a>
            <a
              href={`tel:${contact.mobile}`}
              className="flex h-9 w-9 items-center justify-center rounded-full glass text-white/70 transition hover:scale-110 hover:text-white"
              aria-label="Phone"
            >
              <Phone className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        {/* Right: 3D anime boy character */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="glass-strong glow-border relative overflow-hidden rounded-[2rem] p-2">
            <div className="relative rounded-[1.75rem] bg-gradient-to-br from-emerald-500/5 via-transparent to-cyan-500/5 p-4">
              {/* Terminal header */}
              <div className="mb-2 flex items-center gap-1.5 px-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
                <span className="ml-2 font-mono text-[10px] text-white/40">
                  ~/ambarish — zsh — coding...
                </span>
              </div>
              <AnimeBoy3D />
              <div className="mt-1 text-center font-mono text-[10px] text-emerald-300/40">
                <Terminal className="mr-1 inline h-3 w-3" />
                building the future, one commit at a time
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <ScrollHint />
    </section>
  );
}

function ScrollHint() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.4 }}
      className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
    >
      <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/35">
        scroll
      </span>
      <div className="flex h-9 w-5 items-start justify-center rounded-full border border-emerald-400/20 p-1">
        <motion.div
          className="h-2 w-1.5 rounded-full bg-emerald-400/70"
          animate={{ y: [0, 14, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  );
}
