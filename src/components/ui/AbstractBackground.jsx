import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * AbstractBackground:
 * Enriches the entire document height with geometric engineering designs
 * using only the active theme's CSS custom properties (theme-1 .. theme-6).
 */
const AbstractBackground = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Only attach pointer parallax on devices with a fine mouse pointer and when reduced motion is not requested
    const hasFinePointer =
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!hasFinePointer || prefersReducedMotion) return undefined;

    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      className="absolute inset-0 pointer-events-none z-[1] overflow-hidden select-none w-full min-h-full"
      aria-hidden="true"
    >
      {/* 1. Full-Height Architectural Grid Pattern */}
      <div className="absolute inset-0 opacity-40 bg-web" />

      {/* Vertical Continuous Side Laser Guide Lines */}
      <div className="hidden sm:block absolute left-[4%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-theme-3/45 to-transparent">
        <motion.div
          animate={{ y: ['0%', '100%'] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          className="w-[2px] -left-[0.5px] relative h-64 bg-gradient-to-b from-transparent via-theme-4/85 to-transparent"
        />
      </div>

      <div className="hidden sm:block absolute right-[4%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-theme-3/45 to-transparent">
        <motion.div
          animate={{ y: ['100%', '0%'] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear', delay: 2 }}
          className="w-[2px] -left-[0.5px] relative h-64 bg-gradient-to-b from-transparent via-theme-5/85 to-transparent"
        />
      </div>

      {/* ============================================================ */}
      {/* 1. HERO REGION (~ 2% - 13%)                                  */}
      {/* ============================================================ */}
      <motion.div
        animate={{
          rotate: 360,
          x: mousePos.x * 15,
          y: mousePos.y * 15,
        }}
        transition={{
          rotate: { duration: 90, repeat: Infinity, ease: 'linear' },
          x: { type: 'spring', damping: 25 },
          y: { type: 'spring', damping: 25 },
        }}
        className="hidden md:block absolute top-[3%] left-[3%] sm:left-[5%] w-48 h-48 opacity-50 text-theme-4"
      >
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2">
          <circle cx="50" cy="50" r="46" strokeDasharray="4 6" />
          <circle cx="50" cy="50" r="30" strokeDasharray="3 4" strokeOpacity="0.8" />
          <circle cx="50" cy="50" r="14" strokeOpacity="0.6" />
          <line x1="50" y1="0" x2="50" y2="100" strokeDasharray="2 4" strokeOpacity="0.4" />
          <line x1="0" y1="50" x2="100" y2="50" strokeDasharray="2 4" strokeOpacity="0.4" />
          <circle cx="50" cy="50" r="3" fill="var(--theme-c5)" fillOpacity="0.9" stroke="none" />
        </svg>
      </motion.div>

      <div className="hidden md:block absolute top-[2%] right-[-5%] w-[45vw] h-[45vw] max-w-[650px] max-h-[650px] bg-theme-2/40 blur-[120px] rounded-full" />

      <motion.div
        animate={{
          rotate: [0, 90, 180, 270, 360],
          x: -mousePos.x * 20,
          y: -mousePos.y * 20,
        }}
        transition={{
          rotate: { duration: 40, repeat: Infinity, ease: 'linear' },
          x: { type: 'spring', damping: 25 },
          y: { type: 'spring', damping: 25 },
        }}
        className="hidden md:flex absolute top-[8%] right-[8%] w-14 h-14 border-2 border-theme-4 rounded-md items-center justify-center opacity-60"
      >
        <div className="w-3 h-3 bg-theme-5 rounded-sm" />
      </motion.div>

      {/* Hero Bottom Transition Indicator */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden md:flex absolute top-[12%] left-[48%] -translate-x-1/2 flex-col items-center gap-1.5 opacity-45 text-theme-4"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-theme-4 to-transparent" />
        <span className="text-[9px] font-mono tracking-widest text-theme-5">SYS.01</span>
      </motion.div>

      {/* ============================================================ */}
      {/* 2. TRANSITION & ABOUT REGION (~ 14% - 28%)                   */}
      {/* ============================================================ */}
      <div className="absolute top-[15%] left-[8%] w-16 h-16 border-t-2 border-l-2 border-theme-4/45" />

      <motion.div
        animate={{ rotate: 180 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="absolute top-[16%] right-[6%] w-24 h-24 opacity-45 text-theme-4"
      >
        <svg viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth="1">
          <polygon points="30,5 55,18 55,42 30,55 5,42 5,18" strokeDasharray="3 3" />
          <circle cx="30" cy="30" r="3" fill="var(--theme-c5)" stroke="none" />
        </svg>
      </motion.div>

      {/* Concentric Poly-Shield (About Left) */}
      <motion.div
        animate={{
          rotate: -360,
          x: mousePos.x * 20,
          y: mousePos.y * 20,
        }}
        transition={{
          rotate: { duration: 60, repeat: Infinity, ease: 'linear' },
          x: { type: 'spring', damping: 25 },
          y: { type: 'spring', damping: 25 },
        }}
        className="absolute top-[19%] left-[2%] sm:left-[4%] w-52 h-52 opacity-45 text-theme-5"
      >
        <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.2">
          <polygon points="60,10 105,35 105,85 60,110 15,85 15,35" strokeDasharray="5 5" />
          <polygon points="60,26 92,44 92,76 60,94 28,76 28,44" strokeOpacity="0.7" />
          <circle cx="60" cy="60" r="6" stroke="var(--theme-c4)" strokeWidth="1.5" />
          <line x1="60" y1="10" x2="60" y2="26" stroke="var(--theme-c4)" />
          <line x1="60" y1="94" x2="60" y2="110" stroke="var(--theme-c4)" />
        </svg>
      </motion.div>

      <div className="hidden md:block absolute top-[22%] left-[45%] w-[40vw] h-[40vw] max-w-[550px] max-h-[550px] bg-theme-2/35 blur-[130px] rounded-full" />

      {/* Micro Matrix Grid (About Right) */}
      <motion.div
        animate={{
          y: [0, -15, 0],
          x: -mousePos.x * 15,
        }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[25%] right-[5%] w-40 h-40 text-theme-4 opacity-50"
      >
        <svg viewBox="0 0 100 100" fill="currentColor">
          {[0, 25, 50, 75, 100].map((x) =>
            [0, 25, 50, 75, 100].map((y) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="1.8" />
            ))
          )}
        </svg>
      </motion.div>

      {/* About-to-Skills Empty Gap Geometric Sine Ticker */}
      <motion.div
        animate={{ x: [0, -30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[29%] left-[10%] w-64 h-12 opacity-40 text-theme-4"
      >
        <svg viewBox="0 0 160 30" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M 0 15 Q 20 0 40 15 T 80 15 T 120 15 T 160 15" strokeDasharray="3 3" />
          <circle cx="40" cy="15" r="2" fill="var(--theme-c4)" stroke="none" />
          <circle cx="120" cy="15" r="2" fill="var(--theme-c5)" stroke="none" />
        </svg>
      </motion.div>

      {/* ============================================================ */}
      {/* 3. SKILLS REGION (~ 31% - 47%)                               */}
      {/* ============================================================ */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
        className="absolute top-[32%] left-[4%] w-36 h-36 opacity-40 text-theme-4"
      >
        <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1">
          <ellipse cx="40" cy="40" rx="36" ry="14" strokeDasharray="4 4" />
          <ellipse cx="40" cy="40" rx="14" ry="36" strokeOpacity="0.6" />
          <circle cx="40" cy="40" r="3" fill="var(--theme-c5)" stroke="none" />
        </svg>
      </motion.div>

      {/* Harmonic Waveform / Data Spectrum (Skills Center) */}
      <motion.div
        animate={{
          x: [0, 20, -20, 0],
          scaleY: [1, 1.15, 1],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[36%] left-[50%] -translate-x-1/2 w-80 h-28 opacity-40 text-theme-4"
      >
        <svg viewBox="0 0 200 60" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M 10 30 Q 30 5 50 30 T 90 30 T 130 30 T 170 30 T 190 30" strokeDasharray="4 4" />
          <path d="M 10 30 Q 35 55 60 30 T 110 30 T 160 30 T 190 30" stroke="var(--theme-c5)" strokeOpacity="0.7" />
          <circle cx="50" cy="30" r="3" fill="var(--theme-c5)" stroke="none" />
          <circle cx="110" cy="30" r="3" fill="var(--theme-c4)" stroke="none" />
          <circle cx="160" cy="30" r="3" fill="var(--theme-c5)" stroke="none" />
        </svg>
      </motion.div>

      {/* Rotating Cyber Frame (Skills Right) */}
      <motion.div
        animate={{
          rotate: [0, 90, 180, 270, 360],
          x: mousePos.x * 20,
          y: mousePos.y * 20,
        }}
        transition={{
          rotate: { duration: 50, repeat: Infinity, ease: 'easeInOut' },
          x: { type: 'spring', damping: 25 },
          y: { type: 'spring', damping: 25 },
        }}
        className="absolute top-[41%] right-[3%] sm:right-[7%] w-48 h-48 opacity-50 text-theme-5"
      >
        <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.2">
          <rect x="20" y="20" width="80" height="80" rx="14" strokeDasharray="6 6" />
          <rect x="36" y="36" width="48" height="48" rx="8" strokeOpacity="0.7" />
          <circle cx="60" cy="60" r="4" fill="var(--theme-c4)" fillOpacity="0.85" stroke="none" />
          <line x1="60" y1="4" x2="60" y2="20" strokeOpacity="0.6" />
          <line x1="60" y1="100" x2="60" y2="116" strokeOpacity="0.6" />
          <line x1="4" y1="60" x2="20" y2="60" strokeOpacity="0.6" />
          <line x1="100" y1="60" x2="116" y2="60" strokeOpacity="0.6" />
        </svg>
      </motion.div>

      {/* Skills-to-Experience Gap Binary Pulse Grid */}
      <motion.div
        animate={{ opacity: [0.35, 0.7, 0.35] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[46%] left-[6%] flex items-center gap-2 opacity-50 text-theme-3"
      >
        <div className="w-3 h-3 border border-theme-4 rounded-sm" />
        <div className="w-12 h-[1px] bg-theme-3" />
        <div className="w-2 h-2 bg-theme-5 rounded-full" />
      </motion.div>

      {/* ============================================================ */}
      {/* 4. EXPERIENCE REGION (~ 49% - 63%)                           */}
      {/* ============================================================ */}
      <div className="hidden md:block absolute top-[51%] left-[-8%] w-[45vw] h-[45vw] max-w-[650px] max-h-[650px] bg-theme-2/40 blur-[120px] rounded-full" />

      {/* Nested Geometric Rotating Diamond (Experience Left) */}
      <motion.div
        animate={{
          rotate: [45, 135, 225, 315, 405],
          y: [0, -20, 0],
        }}
        transition={{
          rotate: { duration: 40, repeat: Infinity, ease: 'linear' },
          y: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute top-[52%] left-[4%] sm:left-[8%] w-20 h-20 border-2 border-theme-3 rounded-md flex items-center justify-center opacity-60"
      >
        <div className="w-10 h-10 border border-theme-5 flex items-center justify-center">
          <div className="w-2.5 h-2.5 bg-theme-4 rounded-full" />
        </div>
      </motion.div>

      {/* Experience Mid-Height Floating Caliper Bracket (Right) */}
      <div className="absolute top-[55%] right-[7%] w-14 h-24 border-r-2 border-y-2 border-theme-3 flex items-center justify-end pr-2 opacity-55">
        <div className="w-2 h-2 bg-theme-5 rounded-full" />
      </div>

      {/* Orbiting Satellite Disc (Experience Lower Right) */}
      <motion.div
        animate={{
          rotate: 360,
          x: -mousePos.x * 20,
        }}
        transition={{
          rotate: { duration: 55, repeat: Infinity, ease: 'linear' },
          x: { type: 'spring', damping: 25 },
        }}
        className="absolute top-[59%] right-[3%] sm:right-[7%] w-56 h-56 border border-theme-3/70 rounded-full flex items-center justify-start p-1.5 opacity-60"
      >
        <div className="w-3.5 h-3.5 rounded-full bg-theme-4" />
      </motion.div>

      {/* Experience-to-Projects Gap Dual Cross Target */}
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[64%] left-[10%] w-10 h-10 border border-theme-4/50 rounded-full flex items-center justify-center opacity-45"
      >
        <div className="w-4 h-[1px] bg-theme-4" />
      </motion.div>

      {/* ============================================================ */}
      {/* 5. PROJECTS REGION (~ 66% - 79%)                             */}
      {/* ============================================================ */}
      <div className="hidden md:block absolute top-[67%] right-[-5%] w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] bg-theme-2/35 blur-[130px] rounded-full" />

      {/* Large Rotating Telemetry Ring (Projects Left) */}
      <motion.div
        animate={{
          rotate: -360,
          scale: [1, 1.06, 1],
        }}
        transition={{
          rotate: { duration: 70, repeat: Infinity, ease: 'linear' },
          scale: { duration: 10, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute top-[68%] left-[3%] sm:left-[6%] w-52 h-52 opacity-45 text-theme-5"
      >
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2">
          <circle cx="50" cy="50" r="44" strokeDasharray="5 5" />
          <circle cx="50" cy="50" r="28" strokeOpacity="0.7" />
          <line x1="50" y1="6" x2="50" y2="20" />
          <line x1="50" y1="80" x2="50" y2="94" />
          <line x1="6" y1="50" x2="20" y2="50" />
          <line x1="80" y1="50" x2="94" y2="50" />
          <circle cx="50" cy="50" r="4" fill="var(--theme-c4)" stroke="none" />
        </svg>
      </motion.div>

      {/* Projects Center Floating Abstract Bracket Matrix */}
      <motion.div
        animate={{ y: [0, -16, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[71%] right-[14%] w-28 h-28 border border-theme-4/35 rounded-2xl p-2 opacity-45"
      >
        <div className="w-full h-full border border-dashed border-theme-5/45 rounded-xl flex items-center justify-center">
          <span className="text-[10px] font-mono text-theme-4">PRJ.SYS</span>
        </div>
      </motion.div>

      {/* Digital Dot Matrix Cluster (Projects Lower Right) */}
      <motion.div
        animate={{
          y: [0, 18, 0],
          x: mousePos.x * 20,
        }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[75%] right-[4%] sm:right-[7%] w-44 h-44 text-theme-4 opacity-50"
      >
        <svg viewBox="0 0 100 100" fill="currentColor">
          {[0, 25, 50, 75, 100].map((x) =>
            [0, 25, 50, 75, 100].map((y) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="1.8" />
            ))
          )}
        </svg>
      </motion.div>

      {/* Projects-to-Education Transition Caliper (Left) */}
      <div className="absolute top-[79%] left-[6%] w-20 h-10 border-b-2 border-l-2 border-theme-4/45 flex items-end pl-2 pb-1 opacity-50">
        <div className="w-1.5 h-1.5 bg-theme-5 rounded-full" />
      </div>

      {/* ============================================================ */}
      {/* 6. EDUCATION & CERTIFICATIONS REGION (~ 80% - 90%)           */}
      {/* ============================================================ */}
      {/* Geometric Prism Nodes (Education Left) */}
      <motion.div
        animate={{
          rotate: 360,
          y: [0, -15, 0],
        }}
        transition={{
          rotate: { duration: 60, repeat: Infinity, ease: 'linear' },
          y: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute top-[82%] left-[3%] sm:left-[6%] w-16 h-16 border-2 border-theme-4 rounded-lg opacity-50 flex items-center justify-center p-3"
      >
        <div className="w-8 h-8 border border-theme-5 rotate-45 flex items-center justify-center">
          <div className="w-2 h-2 bg-theme-4 rounded-full" />
        </div>
      </motion.div>

      {/* Center Gap Data Gauge */}
      <motion.div
        animate={{ scaleX: [0.8, 1.2, 0.8] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[84%] left-[45%] -translate-x-1/2 w-44 h-1 bg-gradient-to-r from-transparent via-theme-4/45 to-transparent opacity-50"
      />

      {/* Technical Axis Marker (Certifications Right) */}
      <motion.div
        animate={{
          rotate: [0, -90, -180, -270, -360],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
        className="absolute top-[87%] right-[4%] sm:right-[8%] w-36 h-36 opacity-45 text-theme-4"
      >
        <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1.2">
          <circle cx="40" cy="40" r="32" strokeDasharray="3 3" />
          <circle cx="40" cy="40" r="16" />
          <line x1="40" y1="6" x2="40" y2="74" strokeOpacity="0.5" />
          <line x1="6" y1="40" x2="74" y2="40" strokeOpacity="0.5" />
        </svg>
      </motion.div>

      {/* ============================================================ */}
      {/* 7. CONTACT & FOOTER REGION (~ 91% - 100%)                    */}
      {/* ============================================================ */}
      <div className="hidden md:block absolute bottom-[3%] left-[-5%] w-[45vw] h-[45vw] max-w-[650px] max-h-[650px] bg-theme-2/40 blur-[120px] rounded-full" />

      {/* Pre-Contact Target Scope (Left) */}
      <motion.div
        animate={{ rotate: 180 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        className="absolute top-[90%] left-[8%] w-16 h-16 opacity-40 text-theme-5"
      >
        <svg viewBox="0 0 50 50" fill="none" stroke="currentColor" strokeWidth="1">
          <circle cx="25" cy="25" r="20" strokeDasharray="2 4" />
          <circle cx="25" cy="25" r="4" fill="var(--theme-c4)" stroke="none" />
        </svg>
      </motion.div>

      {/* Contact Corner Constellation (Contact Left) */}
      <motion.div
        animate={{
          x: mousePos.x * 25,
          y: mousePos.y * 25,
        }}
        transition={{ type: 'spring', damping: 25 }}
        className="absolute top-[92%] left-[3%] sm:left-[6%] w-48 h-48 text-theme-4 opacity-50"
      >
        <svg viewBox="0 0 100 100" fill="currentColor">
          {[0, 25, 50, 75, 100].map((x) =>
            [0, 25, 50, 75, 100].map((y) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="1.8" />
            ))
          )}
        </svg>
      </motion.div>

      {/* Contact Telemetry Crosshair (Contact Right) */}
      <motion.div
        animate={{
          rotate: 360,
          scale: [1, 1.08, 1],
        }}
        transition={{
          rotate: { duration: 65, repeat: Infinity, ease: 'linear' },
          scale: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute top-[94%] right-[3%] sm:right-[6%] w-44 h-44 opacity-50 text-theme-5"
      >
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2">
          <circle cx="50" cy="50" r="42" strokeDasharray="4 4" />
          <circle cx="50" cy="50" r="24" strokeOpacity="0.7" />
          <circle cx="50" cy="50" r="4" fill="var(--theme-c4)" stroke="none" />
          <line x1="50" y1="2" x2="50" y2="18" />
          <line x1="50" y1="82" x2="50" y2="98" />
          <line x1="2" y1="50" x2="18" y2="50" />
          <line x1="82" y1="50" x2="98" y2="50" />
        </svg>
      </motion.div>

      {/* Footer Center Horizon Target Alignment Bar */}
      <motion.div
        animate={{
          scaleX: [0.95, 1.05, 0.95],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 text-theme-4 opacity-50"
      >
        <div className="w-28 h-[1px] bg-gradient-to-r from-transparent to-theme-4" />
        <div className="w-2.5 h-2.5 rounded-full border border-signature flex items-center justify-center">
          <div className="w-1 h-1 bg-signature rounded-full" />
        </div>
        <div className="w-28 h-[1px] bg-gradient-to-l from-transparent to-theme-4" />
      </motion.div>
    </div>
  );
};

export default AbstractBackground;
