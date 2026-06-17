"use client";

import RevealText from "./RevealText";
import MagneticButton from "./MagneticButton";

export default function FinalCTA() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[radial-gradient(ellipse_at_center,var(--accent-glow)_0%,transparent_70%)] opacity-20" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10 text-center">
        <RevealText>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
            <span className="text-text-primary">The future is </span>
            <span className="bg-gradient-to-r from-accent to-violet bg-clip-text text-transparent">
              alive
            </span>
          </h2>
        </RevealText>

        <RevealText delay={0.15}>
          <p className="text-lg md:text-xl text-text-secondary max-w-xl mx-auto mb-10">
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
      </div>
    </section>
  );
}
