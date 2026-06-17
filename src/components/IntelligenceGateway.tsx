"use client";

import { motion } from "framer-motion";
import RevealText from "./RevealText";
import MagneticButton from "./MagneticButton";

export default function IntelligenceGateway() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Radial gradient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[radial-gradient(circle,rgba(0,240,212,0.06)_0%,transparent_70%)]" />
        <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.04)_0%,transparent_70%)]" />
      </div>

      {/* DNA Helix lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg className="absolute w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          {/* Double helix strands */}
          <motion.path
            d="M0 400 C200 300, 400 500, 600 400 C800 300, 1000 500, 1200 400"
            stroke="var(--cyan-500)"
            strokeWidth="1"
            fill="none"
            opacity="0.1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
          />
          <motion.path
            d="M0 400 C200 500, 400 300, 600 400 C800 500, 1000 300, 1200 400"
            stroke="var(--violet-500)"
            strokeWidth="1"
            fill="none"
            opacity="0.1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, ease: [0.22, 1, 0.36, 1], delay: 0.7 }}
          />
          {/* Cross connections */}
          {[200, 400, 600, 800, 1000].map((x, i) => (
            <motion.line
              key={x}
              x1={x}
              y1={380 + (i % 2) * 40}
              x2={x}
              y2={420 - (i % 2) * 40}
              stroke="var(--cyan-500)"
              strokeWidth="0.5"
              opacity="0.08"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.08 }}
              transition={{ delay: 1.5 + i * 0.2, duration: 0.5 }}
            />
          ))}
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10 py-32 md:py-40">
        <div className="max-w-4xl">
          {/* System status line */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-[pulse-glow_2s_ease-in-out_infinite]" />
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-text-muted">
              System Active — Intelligence Gateway Online
            </span>
          </motion.div>

          {/* Main headline */}
          <div className="space-y-2 mb-8">
            <RevealText delay={0.3}>
              <h1 className="font-display text-5xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight leading-[0.95]">
                <span className="text-text-primary">The operating system</span>
              </h1>
            </RevealText>
            <RevealText delay={0.45}>
              <h1 className="font-display text-5xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight leading-[0.95]">
                <span className="text-text-primary">of a </span>
                <span className="bg-gradient-to-r from-cyan-500 to-violet-500 bg-clip-text text-transparent">
                  digital civilization
                </span>
              </h1>
            </RevealText>
          </div>

          {/* Sub */}
          <RevealText delay={0.6}>
            <p className="text-lg md:text-xl text-text-secondary max-w-xl leading-relaxed mb-12">
              An interconnected intelligence of autonomous agents. Not
              software. Not a platform. A living system that thinks, connects,
              and evolves.
            </p>
          </RevealText>

          {/* CTAs */}
          <RevealText delay={0.75}>
            <div className="flex flex-wrap items-center gap-4">
              <MagneticButton href="/agents">Enter the Ecosystem</MagneticButton>
              <MagneticButton href="/manifesto" variant="ghost">
                Read the Manifesto
              </MagneticButton>
            </div>
          </RevealText>

          {/* Stats strip */}
          <RevealText delay={0.9}>
            <div className="mt-16 pt-8 border-t border-line flex flex-wrap items-center gap-8 md:gap-12">
              {[
                { label: "Active Agents", value: "2,341" },
                { label: "Signals / sec", value: "12.8K" },
                { label: "Uptime", value: "99.97%" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-mono text-xl md:text-2xl font-bold text-cyan-500">
                    {stat.value}
                  </div>
                  <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-text-muted mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </RevealText>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-text-muted">
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-cyan-500/50 to-transparent"
        />
      </motion.div>
    </section>
  );
}
