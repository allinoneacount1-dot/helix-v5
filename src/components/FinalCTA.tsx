"use client";

import { motion } from "framer-motion";
import RevealText from "./RevealText";
import MagneticButton from "./MagneticButton";

export default function FinalCTA() {
  return (
    <section className="relative py-32 md:py-48 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(0,240,212,0.06)_0%,transparent_70%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10 text-center">
        <RevealText>
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8">
            <span className="text-text-primary">The future is </span>
            <span className="bg-gradient-to-r from-cyan-500 to-violet-500 bg-clip-text text-transparent">
              alive
            </span>
          </h2>
        </RevealText>

        <RevealText delay={0.15}>
          <p className="text-lg md:text-xl text-text-secondary max-w-xl mx-auto mb-12">
            Enter the ecosystem. Deploy your first agent. Join a living
            network of interconnected intelligence.
          </p>
        </RevealText>

        <RevealText delay={0.3}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <MagneticButton href="/agents">Deploy an Agent</MagneticButton>
            <MagneticButton href="/knowledge" variant="ghost">
              Explore the Graph
            </MagneticButton>
          </div>
        </RevealText>

        {/* Floating DNA motif */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-20 flex items-center justify-center gap-2"
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -4, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut",
              }}
              className="w-1 h-1 rounded-full bg-cyan-500/30"
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
