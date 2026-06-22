'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const BOOT_LINES = [
  '> initializing portfolio...',
  '> loading modules: [████████] 100%',
  '> decrypting developer profile...',
  '> welcome, ambarish sj',
];

export function LoadingScreen() {
  const [done, setDone] = useState(false);
  const [line, setLine] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 2400);
    const interval = setInterval(() => {
      setLine((l) => Math.min(l + 1, BOOT_LINES.length - 1));
    }, 550);
    return () => {
      clearTimeout(t);
      clearInterval(interval);
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#050707]"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          {/* Hacker cursor: terminal blinking block */}
          <div className="relative flex items-center justify-center">
            <motion.div
              className="absolute h-28 w-28 rounded-full border-2 border-emerald-400/30 border-t-emerald-400"
              animate={{ rotate: 360 }}
              transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute h-20 w-20 rounded-full border-2 border-cyan-400/30 border-b-cyan-400"
              animate={{ rotate: -360 }}
              transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
            />
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-400/5 backdrop-blur">
              <span className="font-mono text-2xl font-bold text-emerald-400">
                {'>'}
              </span>
              <motion.span
                className="ml-0.5 h-5 w-2 bg-emerald-400"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
              />
            </div>
          </div>

          <div className="mt-8 min-h-[5rem] text-center">
            <motion.p
              className="font-mono text-sm tracking-[0.3em] text-emerald-300/70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              AMBARISH SJ
            </motion.p>
            <motion.p
              key={line}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 font-mono text-xs text-emerald-400/60"
            >
              {BOOT_LINES[line]}
            </motion.p>
          </div>

          {/* Progress bar */}
          <div className="mt-4 h-1 w-48 overflow-hidden rounded-full bg-emerald-400/10">
            <motion.div
              className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 2.3, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
