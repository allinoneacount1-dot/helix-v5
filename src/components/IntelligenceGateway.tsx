"use client";

import { motion } from "framer-motion";
import RevealText from "./RevealText";
import MagneticButton from "./MagneticButton";

export default function IntelligenceGateway() {
  return (
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden">
      {/* Layered aurora background */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Base gradient mesh */}
        <div className="absolute inset-0 gradient-mesh opacity-20" />

        {/* Animated orbs */}
        <motion.div
          className="absolute top-[15%] right-[10%] w-[500px] h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.2, 0.35, 0.2],
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[10%] left-[5%] w-[400px] h-[400px] rounded-full"
          style={{
            background: "radial-gradient(circle, var(--violet-dim) 0%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.3, 0.15],
            x: [0, -20, 0],
            y: [0, 25, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div
          className="absolute top-[40%] left-[30%] w-[300px] h-[300px] rounded-full"
          style={{
            background: "radial-gradient(circle, var(--amber-dim) 0%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />

        {/* Decorative grid lines */}
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="grid-fade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
              <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.03" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[...Array(8)].map((_, i) => (
            <motion.line
              key={`v-${i}`}
              x1={`${12.5 * (i + 1)}%`}
              y1="0"
              x2={`${12.5 * (i + 1)}%`}
              y2="100%"
              stroke="url(#grid-fade)"
              strokeWidth="0.5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
            />
          ))}
          {[...Array(4)].map((_, i) => (
            <motion.line
              key={`h-${i}`}
              x1="0"
              y1={`${25 * (i + 1)}%`}
              x2="100%"
              y2={`${25 * (i + 1)}%`}
              stroke="url(#grid-fade)"
              strokeWidth="0.5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2, delay: 0.2 + 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
            />
          ))}
        </svg>

        {/* Floating geometric shapes */}
        <motion.div
          className="absolute top-[20%] right-[15%] w-24 h-24 border border-accent/10 rounded-lg"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-[25%] right-[25%] w-16 h-16 border border-violet/10 rounded-full"
          animate={{ rotate: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute top-[60%] left-[8%] w-20 h-20 border border-amber/8 rounded-lg"
          style={{ borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%" }}
          animate={{ rotate: 180, scale: [1, 1.1, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10 pt-24 pb-16 w-full">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <RevealText delay={0.1}>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-px bg-accent" />
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-accent">
                HELIX v5
              </span>
            </div>
          </RevealText>

          {/* Headline */}
          <div className="space-y-1 mb-8">
            <RevealText delay={0.2}>
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.02]">
                <span className="text-text-primary">The operating system</span>
              </h1>
            </RevealText>
            <RevealText delay={0.35}>
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.02]">
                <span className="text-text-primary">of a </span>
                <span className="text-gradient-accent">
                  digital civilization
                </span>
              </h1>
            </RevealText>
          </div>

          {/* Sub */}
          <RevealText delay={0.5}>
            <p className="text-lg md:text-xl text-text-secondary max-w-xl leading-relaxed mb-12">
              An interconnected intelligence of autonomous agents. Not
              software. Not a platform. A living system that thinks, connects,
              and evolves.
            </p>
          </RevealText>

          {/* CTAs */}
          <RevealText delay={0.65}>
            <div className="flex flex-wrap items-center gap-4">
              <MagneticButton href="/agents">Enter the Ecosystem</MagneticButton>
              <MagneticButton href="/manifesto" variant="ghost">
                Read the Manifesto
              </MagneticButton>
            </div>
          </RevealText>

          {/* Floating data strip */}
          <RevealText delay={0.8}>
            <div className="mt-16 flex items-center gap-8 text-text-muted">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                <span className="font-mono text-[10px] tracking-wider">SYSTEMS ONLINE</span>
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-violet" />
                <span className="font-mono text-[10px] tracking-wider">12,847 AGENTS</span>
              </div>
              <div className="hidden md:flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-amber" />
                <span className="font-mono text-[10px] tracking-wider">99.97% UPTIME</span>
              </div>
            </div>
          </RevealText>
        </div>
      </div>
    </section>
  );
}
