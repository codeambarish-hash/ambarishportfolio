'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Terminal } from 'lucide-react';
import { navLinks } from './data';
import { cn } from '@/lib/utils';

function scrollToSection(href: string) {
  if (href === '/#home') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const id = href.replace('/#', '');
  const el = document.getElementById(id);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy: highlight the section currently in view
  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace('/#', ''));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: '-80px 0px -55% 0px', threshold: [0, 0.2, 0.5, 1] }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    scrollToSection(href);
    setOpen(false);
  };

  const isActive = (href: string) => active === href.replace('/#', '');

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed left-1/2 top-4 z-50 -translate-x-1/2"
      >
        <nav
          className={cn(
            'flex items-center gap-1 rounded-full px-2 py-2 transition-all duration-500',
            scrolled
              ? 'glass-strong shadow-2xl'
              : 'border border-transparent bg-transparent'
          )}
        >
          <a
            href="/#home"
            onClick={(e) => handleClick(e, '/#home')}
            className="flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold tracking-tight text-white/90 transition hover:text-white"
          >
            <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 text-xs font-bold text-white shadow-lg shadow-emerald-500/30">
              <Terminal className="h-3.5 w-3.5" />
              <span className="absolute inset-0 rounded-full bg-emerald-400/40 blur-md" />
            </span>
            <span className="hidden font-mono text-sm sm:inline">
              ~/ambarish
            </span>
          </a>

          <div className="mx-1 hidden h-6 w-px bg-emerald-400/15 md:block" />

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  className={cn(
                    'relative rounded-full px-3.5 py-1.5 font-mono text-sm font-medium transition-colors',
                    isActive(link.href)
                      ? 'text-emerald-300'
                      : 'text-white/55 hover:text-white/90'
                  )}
                >
                  {isActive(link.href) && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-emerald-400/10 ring-1 ring-emerald-400/25"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="/#contact"
            onClick={(e) => handleClick(e, '/#contact')}
            className="ml-1 hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 py-1.5 font-mono text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:shadow-emerald-500/50 md:flex"
          >
            <Terminal className="h-3.5 w-3.5" />
            ./hire_me
          </a>

          <button
            onClick={() => setOpen((o) => !o)}
            className="ml-1 flex h-9 w-9 items-center justify-center rounded-full text-white/80 transition hover:bg-white/10 md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
              onClick={() => setOpen(false)}
            />
            <motion.nav
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="glass-strong absolute left-4 right-4 top-20 rounded-3xl p-2"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  className={cn(
                    'block rounded-2xl px-4 py-3 font-mono text-sm font-medium transition',
                    isActive(link.href)
                      ? 'bg-emerald-400/10 text-emerald-300'
                      : 'text-white/60 hover:bg-white/5 hover:text-white'
                  )}
                >
                  {isActive(link.href) ? '$ ' : ''}
                  {link.label}
                </a>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
