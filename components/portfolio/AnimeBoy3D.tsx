'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

/**
 * AnimeBoy3D — stylized "hacker anime boy" character.
 * Performance-minded: heavy 3D ring / orbiting dot / floating particles
 * only render on larger screens; motion reduces on prefers-reduced-motion.
 */
export function AnimeBoy3D() {
  const reduce = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 140);
    }, 3400);
    return () => clearInterval(t);
  }, [reduce]);

  const heavyAnimation = reduce || isMobile;

  return (
    <div
      className="relative flex h-[22rem] w-full items-center justify-center sm:h-[28rem]"
      style={{ perspective: '900px' }}
    >
      {/* Floor reflection disk */}
      <motion.div
        className="absolute bottom-6 h-24 w-48 rounded-full bg-emerald-500/20 blur-2xl"
        animate={heavyAnimation ? undefined : { opacity: [0.4, 0.7, 0.4], scale: [0.95, 1.05, 0.95] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Rotating holo ring — desktop only */}
      {!heavyAnimation && (
        <motion.div
          className="absolute h-72 w-72 sm:h-80 sm:w-80"
          animate={{ rotateY: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div
            className="h-full w-full rounded-full border border-emerald-400/30"
            style={{ transform: 'rotateX(75deg) translateZ(0)' }}
          />
          <div
            className="absolute inset-4 rounded-full border border-cyan-400/25"
            style={{ transform: 'rotateX(75deg) translateZ(20px)' }}
          />
          {/* Orbiting dot */}
          <div className="absolute inset-0" style={{ transform: 'rotateX(70deg)' }}>
            <motion.div
              className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/60"
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '50% 144px' }}
            />
          </div>
        </motion.div>
      )}

      {/* The character — floating + gentle 3D tilt (simplified on mobile) */}
      <motion.div
        className="relative"
        animate={
          heavyAnimation
            ? undefined
            : {
                y: [0, -18, 0],
                rotateY: [0, 8, 0, -8, 0],
                rotateX: [0, 4, 0, -2, 0],
              }
        }
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
      >
        {/* Typing hands glow */}
        <motion.div
          className="absolute -bottom-2 left-1/2 h-6 w-32 -translate-x-1/2 rounded-full bg-emerald-400/30 blur-xl"
          animate={heavyAnimation ? undefined : { opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
        />

        <svg
          width="220"
          height="280"
          viewBox="0 0 220 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ filter: 'drop-shadow(0 20px 40px rgba(16,185,129,0.25))' }}
        >
          <defs>
            <linearGradient id="hairGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id="hoodieGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f766e" />
              <stop offset="100%" stopColor="#134e4a" />
            </linearGradient>
            <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fde4cf" />
              <stop offset="100%" stopColor="#f5c9a6" />
            </linearGradient>
            <radialGradient id="screenGlow" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor="#34d399" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Body / hoodie */}
          <path
            d="M55 280 C55 220, 70 200, 110 200 C150 200, 165 220, 165 280 Z"
            fill="url(#hoodieGrad)"
          />
          <path d="M80 220 L110 250 L140 220" stroke="#0f766e" strokeWidth="3" fill="none" />
          {/* Hood */}
          <path
            d="M65 150 C50 130, 60 95, 110 90 C160 95, 170 130, 155 150 C150 140, 130 130, 110 130 C90 130, 70 140, 65 150 Z"
            fill="url(#hoodieGrad)"
          />

          {/* Head */}
          <ellipse cx="110" cy="135" rx="42" ry="48" fill="url(#skinGrad)" />

          {/* Hair (anime-style) */}
          <path
            d="M70 120 C60 95, 75 75, 95 72 C90 80, 92 88, 98 92 C88 92, 80 98, 76 110 C82 104, 90 100, 98 102 C92 95, 96 85, 105 84 L110 78 L118 84 C128 80, 138 88, 142 95 C150 92, 155 100, 152 110 C148 100, 142 96, 135 98 C140 88, 135 80, 128 78 C140 76, 150 85, 150 100 C156 92, 160 100, 158 112 C162 104, 168 110, 164 120 C168 116, 170 124, 166 130 C160 110, 145 95, 110 95 C80 95, 70 110, 66 128 C62 122, 64 116, 70 120 Z"
            fill="url(#hairGrad)"
          />
          {/* Front bangs */}
          <path
            d="M78 112 C90 100, 105 98, 110 108 C100 104, 90 110, 88 120 L78 112 Z M142 112 C132 100, 118 100, 112 108 C124 104, 132 112, 132 122 L142 112 Z"
            fill="#1e293b"
          />

          {/* Eyes (anime) */}
          <g>
            {/* Left eye */}
            <ellipse cx="95" cy="138" rx="7" ry={blink ? 1 : 8} fill="#0f172a" />
            {!blink && <circle cx="97" cy="135" r="2.5" fill="#34d399" />}
            {!blink && <circle cx="96" cy="140" r="1" fill="#fff" />}
            {/* Right eye */}
            <ellipse cx="125" cy="138" rx="7" ry={blink ? 1 : 8} fill="#0f172a" />
            {!blink && <circle cx="127" cy="135" r="2.5" fill="#34d399" />}
            {!blink && <circle cx="126" cy="140" r="1" fill="#fff" />}
          </g>

          {/* Eyebrows (determined) */}
          <path d="M86 126 L104 124" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M134 124 L116 126" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />

          {/* Mouth (subtle smile) */}
          <path
            d="M102 158 C110 162, 118 162, 122 158"
            stroke="#9a4a3a"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />

          {/* Headphones */}
          <path d="M68 135 C66 110, 80 95, 100 92" stroke="#1e293b" strokeWidth="3" fill="none" />
          <rect x="62" y="130" width="10" height="18" rx="4" fill="#0f172a" />
          <rect x="62" y="130" width="10" height="18" rx="4" fill="#34d399" opacity="0.2" />
          <rect x="148" y="130" width="10" height="18" rx="4" fill="#0f172a" />
          <rect x="148" y="130" width="10" height="18" rx="4" fill="#34d399" opacity="0.2" />

          {/* Laptop / typing scene */}
          <g transform="translate(60, 215)">
            <rect x="0" y="0" width="100" height="55" rx="4" fill="#0a0f0e" />
            <rect x="0" y="0" width="100" height="55" rx="4" fill="url(#screenGlow)" opacity="0.5" />
            {/* Code lines */}
            <motion.g
              animate={reduce ? undefined : { opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <rect x="10" y="10" width="40" height="3" rx="1.5" fill="#34d399" />
              <rect x="10" y="18" width="60" height="3" rx="1.5" fill="#22d3ee" />
              <rect x="20" y="26" width="50" height="3" rx="1.5" fill="#10b981" />
              <rect x="10" y="34" width="30" height="3" rx="1.5" fill="#34d399" />
              <rect x="20" y="42" width="45" height="3" rx="1.5" fill="#22d3ee" />
            </motion.g>
            {/* Typing cursor blink */}
            <motion.rect
              x="70"
              y="10"
              width="3"
              height="3"
              fill="#34d399"
              animate={reduce ? undefined : { opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
            />
          </g>

          {/* Hands typing */}
          <motion.g
            animate={
              reduce
                ? undefined
                : { y: [0, -2, 0] }
            }
            transition={{ duration: 0.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ellipse cx="78" cy="220" rx="12" ry="8" fill="url(#skinGrad)" />
            <ellipse cx="142" cy="220" rx="12" ry="8" fill="url(#skinGrad)" />
          </motion.g>
        </svg>

        {/* Floating code particles — desktop only */}
        {!heavyAnimation &&
          ['{ }', '</>', '()', '01', '#'].map((sym, i) => (
            <motion.span
              key={sym}
              className="absolute font-mono text-xs text-emerald-400/60"
              style={{
                left: `${20 + i * 15}%`,
                top: `${10 + (i % 3) * 25}%`,
                willChange: 'transform',
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0, 0.8, 0],
                rotate: [0, 15, 0],
              }}
              transition={{
                duration: 4 + i,
                repeat: Infinity,
                delay: i * 0.6,
                ease: 'easeInOut',
              }}
            >
              {sym}
            </motion.span>
          ))}
      </motion.div>
    </div>
  );
}
