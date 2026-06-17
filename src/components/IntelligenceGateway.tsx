"use client";

import { motion } from "framer-motion";
import RevealText from "./RevealText";
import MagneticButton from "./MagneticButton";

export default function IntelligenceGateway() {
  return (
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden">
      {/* Radial gradient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[radial-gradient(circle,var(--accent-glow)_0%,transparent_70%)] opacity-30" />
      </div>

      {/* DNA Helix lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg className="absolute w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <motion.path
            d="M0 400 C200 300, 400 500, 600 400 C800 300, 1000 500, 1200 400"
            stroke="var(--accent)"
            strokeWidth="1"
            fill="none"
            opacity="0.08"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
          />
          <motion.path
            d="M0 400 C200 500, 400 300, 600 400 C800 500, 1000 300, 1200 400"
            stroke="var(--violet)"
            strokeWidth="1"
            fill="none"
            opacity="0.06"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, ease: [0.22, 1, 0.36, 1], delay: 0.7 }}
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10 pt-24 pb-16 w-full">
        <div className="max-w-3xl">
          {/* Headline */}
          <div className="space-y-1 mb-6">
            <RevealText delay={0.2}>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
                <span className="text-text-primary">The operating system</span>
              </h1>
            </RevealText>
            <RevealText delay={0.35}>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
                <span className="text-text-primary">of a </span>
                <span className="bg-gradient-to-r from-accent to-violet bg-clip-text text-transparent">
                  digital civilization
                </span>
              </h1>
            </RevealText>
          </div>

          {/* Sub */}
          <RevealText delay={0.5}>
            <p className="text-lg md:text-xl text-text-secondary max-w-xl leading-relaxed mb-10">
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
        </div>
      </div>
    </section>
  );
}
