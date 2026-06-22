'use client';

import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const ORBS = [
  {
    color: 'rgba(52,211,153,0.45)',
    size: 520,
    top: '-8%',
    left: '-6%',
    duration: 14,
    drift: { x: 80, y: 60 },
  },
  {
    color: 'rgba(34,211,238,0.4)',
    size: 460,
    top: '30%',
    right: '-8%',
    duration: 16,
    drift: { x: -70, y: 50 },
  },
  {
    color: 'rgba(16,185,129,0.35)',
    size: 380,
    bottom: '4%',
    left: '15%',
    duration: 12,
    drift: { x: 60, y: -50 },
  },
];

export function BackgroundOrbs() {
  const reduce = useReducedMotion();

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base radial wash */}
      <div className="absolute inset-0 bg-[#050707]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(52,211,153,0.08),transparent_45%),radial-gradient(circle_at_85%_30%,rgba(34,211,238,0.07),transparent_50%),radial-gradient(circle_at_50%_90%,rgba(16,185,129,0.05),transparent_55%)]" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(52,211,153,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(52,211,153,0.5) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage:
            'radial-gradient(circle at 50% 50%, black, transparent 80%)',
          WebkitMaskImage:
            'radial-gradient(circle at 50% 50%, black, transparent 80%)',
        }}
      />

      {ORBS.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl"
          style={{
            width: orb.size,
            height: orb.size,
            background: orb.color,
            top: orb.top,
            left: orb.left,
            right: orb.right,
            bottom: orb.bottom,
            willChange: 'transform',
          }}
          animate={
            reduce
              ? undefined
              : {
                  x: [0, orb.drift.x, 0],
                  y: [0, orb.drift.y, 0],
                  scale: [1, 1.12, 1],
                }
          }
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      <ParticleField />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050707]" />
    </div>
  );
}

function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);

    let w = window.innerWidth;
    let h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.scale(dpr, dpr);

    // Cap particle count modestly — connections loop is O(n²)
    const COUNT = Math.min(
      isMobile ? 24 : 50,
      Math.floor((w * h) / (isMobile ? 40000 : 26000))
    );
    const colors = [
      'rgba(52,211,153,',
      'rgba(34,211,238,',
      'rgba(16,185,129,',
    ];
    const particles = Array.from({ length: COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      r: Math.random() * 1.6 + 0.4,
      a: Math.random() * 0.5 + 0.2,
      c: colors[Math.floor(Math.random() * colors.length)],
      // pre-compute squared connection threshold
    }));

    const LINK_DIST = 130;
    const LINK_DIST_SQ = LINK_DIST * LINK_DIST;

    let raf = 0;
    let running = true;

    const onVisibility = () => {
      running = !document.hidden;
      if (running) raf = requestAnimationFrame(draw);
      else cancelAnimationFrame(raf);
    };
    const onResize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.scale(dpr, dpr);
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', onResize);

    const draw = () => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);

      // Update + draw particles
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        else if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        else if (p.y > h) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `${p.c}${p.a})`;
        ctx.fill();
      }

      // Connection links — using squared distance to skip sqrt
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          // Early-out: skip if x-distance alone exceeds threshold
          if (dx > LINK_DIST || dx < -LINK_DIST) continue;
          const dy = p1.y - p2.y;
          if (dy > LINK_DIST || dy < -LINK_DIST) continue;
          const distSq = dx * dx + dy * dy;
          if (distSq < LINK_DIST_SQ) {
            const alpha = 0.09 * (1 - Math.sqrt(distSq) / LINK_DIST);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(52,211,153,${alpha})`;
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
    };
  }, [reduce]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full opacity-70"
    />
  );
}
