'use client';

import { motion } from 'framer-motion';
import {
  Code2,
  Brain,
  Terminal,
  Github,
  Cpu,
  Sparkles,
} from 'lucide-react';

const ICONS = [
  { Icon: Code2, color: 'text-emerald-400', bg: 'from-emerald-500/30 to-teal-500/5', pos: '-top-6 -left-6', delay: 0, dur: 6 },
  { Icon: Brain, color: 'text-cyan-400', bg: 'from-cyan-500/30 to-sky-500/5', pos: '-top-4 right-8', delay: 0.4, dur: 7 },
  { Icon: Terminal, color: 'text-teal-400', bg: 'from-teal-500/30 to-emerald-500/5', pos: 'top-1/2 -right-8', delay: 0.2, dur: 5.5 },
  { Icon: Github, color: 'text-emerald-300', bg: 'from-emerald-500/30 to-green-500/5', pos: '-bottom-5 -right-5', delay: 0.6, dur: 8 },
  { Icon: Cpu, color: 'text-cyan-300', bg: 'from-cyan-500/30 to-sky-500/5', pos: 'bottom-12 -left-8', delay: 0.3, dur: 6.5 },
  { Icon: Sparkles, color: 'text-amber-300', bg: 'from-amber-500/30 to-yellow-500/5', pos: '-bottom-2 left-16', delay: 0.5, dur: 7.5 },
];

export function FloatingIcons() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      {ICONS.map(({ Icon, color, bg, pos, delay, dur }, i) => (
        <motion.div
          key={i}
          className={`absolute ${pos}`}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 + i * 0.12, duration: 0.5 }}
        >
          <motion.div
            animate={{
              y: [0, -14, 0],
              rotate: [0, 8, -8, 0],
            }}
            transition={{
              duration: dur,
              repeat: Infinity,
              delay,
              ease: 'easeInOut',
            }}
            className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${bg} glass ${color} shadow-lg`}
          >
            <Icon className="h-5 w-5" />
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
