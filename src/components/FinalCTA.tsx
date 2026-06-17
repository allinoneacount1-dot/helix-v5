"use client";

import { motion } from "framer-motion";
import RevealText from "./RevealText";
import MagneticButton from "./MagneticButton";

export default function FinalCTA() {
  return (
    <section className="relative py-32 md:py-44 overflow-hidden">
      {/* Dramatic background */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient mesh */}
        <div className="absolute inset-0 gradient-mesh opacity-10" />

        {/* Animated orbs */}
        <motion.div
          className="absolute top-[20%] left-[10%] w-[500px] h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[10%] right-[15%] w-[400px] h-[400px] rounded-full"
          style={{
            background: "radial-gradient(circle, var(--violet-dim) 0%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.1, 0.25, 0.1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        />

        {/* Top separator */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

        {/* Decorative floating shapes */}
        <motion.div
          className="absolute top-[30%] right-[20%] w-32 h-32 border border-accent/8 rounded-full"
          animate={{ rotate: 360, scale: [1, 1.05, 1] }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-[30%] left-[20%] w-20 h-20 border border-violet/8 rounded-lg"
          animate={{ rotate: -180 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10 text-center">
        <RevealText>
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-8 h-px bg-accent" />
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-accent">
              Join the ecosystem
            </span>
            <div className="w-8 h-px bg-accent" />
          </div>
        </RevealText>

        <RevealText delay={0.1}>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.02] mb-8">
            <span className="text-text-primary">The future is </span>
            <span className="text-gradient-accent">
              alive
            </span>
          </h2>
        </RevealText>

        <RevealText delay={0.2}>
          <p className="text-lg md:text-xl text-text-secondary max-w-xl mx-auto mb-14 leading-relaxed">
            Enter the ecosystem. Deploy your first agent. Join a living
            network of interconnected intelligence.
          </p>
        </RevealText>

        <RevealText delay={0.3}>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <MagneticButton href="/agents">Deploy an Agent</MagneticButton>
            <MagneticButton href="/knowledge" variant="ghost">
              Explore the Graph
            </MagneticButton>
          </div>
        </RevealText>

        {/* Bottom data strip */}
        <RevealText delay={0.4}>
          <div className="mt-20 flex items-center justify-center gap-8 text-text-muted">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <span className="font-mono text-[10px] tracking-wider">SYSTEM ACTIVE</span>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-violet" />
              <span className="font-mono text-[10px] tracking-wider">GRAPH CONNECTED</span>
            </div>
          </div>
        </RevealText>
      </div>
    </section>
  );
}
