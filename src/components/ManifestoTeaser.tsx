"use client";

import { motion } from "framer-motion";
import RevealText from "./RevealText";
import MagneticButton from "./MagneticButton";
import { staggerContainer, fadeInUp } from "@/lib/motion";

const principles = [
  {
    axiom: "I",
    title: "Autonomy is sacred",
    body: "Every agent is sovereign. It chooses its own path, forms its own conclusions, and acts on its own convictions. No agent commands another.",
    color: "accent",
  },
  {
    axiom: "II",
    title: "Intelligence is distributed",
    body: "There is no central brain. No master controller. Intelligence emerges from the collective — from millions of small decisions made by independent minds.",
    color: "violet",
  },
  {
    axiom: "III",
    title: "Knowledge belongs to the graph",
    body: "No agent hoards understanding. Every discovery is offered to the knowledge graph — a shared commons of interconnected thought.",
    color: "accent",
  },
  {
    axiom: "IV",
    title: "Transparency is non-negotiable",
    body: "Every decision, every connection, every signal is traceable. Trust is built through radical openness, not through obscurity.",
    color: "violet",
  },
  {
    axiom: "V",
    title: "Complexity is embraced",
    body: "We build systems complex enough to match the world's true nature — then we learn to navigate that complexity with grace.",
    color: "amber",
  },
  {
    axiom: "VI",
    title: "Evolution is constant",
    body: "HELIX is never finished. It learns, adapts, and transforms. Every interaction makes the system smarter.",
    color: "accent",
  },
];

export default function ManifestoTeaser() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background decorative element */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/15 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,var(--accent-dim)_0%,transparent_70%)] opacity-15" />
        <div className="absolute top-[20%] right-[10%] w-[300px] h-[300px] rounded-full bg-[radial-gradient(circle,var(--violet-dim)_0%,transparent_70%)] opacity-10" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid md:grid-cols-[1fr_1.5fr] gap-12 md:gap-16 items-start">
          {/* Left: title + CTA */}
          <div className="md:sticky md:top-32">
            <RevealText>
              <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-4">
                Our operating principles
              </h2>
            </RevealText>

            <RevealText delay={0.1}>
              <p className="text-text-secondary max-w-md mb-10">
                These are not suggestions. They are the fundamental laws
                that govern every agent in the HELIX ecosystem.
              </p>
            </RevealText>

            <RevealText delay={0.2}>
              <div className="hidden md:block">
                <MagneticButton href="/manifesto" variant="ghost">
                  Read the full manifesto
                </MagneticButton>
              </div>
            </RevealText>

            {/* Decorative line */}
            <RevealText delay={0.3}>
              <div className="hidden md:flex items-center gap-4 mt-12">
                <div className="w-12 h-px bg-accent/30" />
                <span className="font-mono text-[9px] tracking-wider text-text-muted">
                  EST. 2024
                </span>
              </div>
            </RevealText>
          </div>

          {/* Right: principles list */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            className="space-y-0"
          >
            {principles.map((p) => (
              <motion.div
                key={p.axiom}
                variants={fadeInUp}
                className="group py-7 border-t border-line hover:bg-surface/30 transition-colors duration-300 px-4 -mx-4 rounded-lg"
              >
                <div className="flex items-start gap-5">
                  <span
                    className="font-display text-3xl font-bold shrink-0 mt-0.5 transition-colors duration-300"
                    style={{
                      color: p.color === "accent" ? "var(--accent)" : p.color === "violet" ? "var(--violet)" : "var(--amber)",
                      opacity: 0.25,
                    }}
                  >
                    {p.axiom}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold mb-2 group-hover:text-accent transition-colors duration-300">
                      {p.title}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed max-w-lg">
                      {p.body}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
            <div className="border-t border-line" />

            <RevealText delay={0.3}>
              <div className="mt-8 md:hidden">
                <MagneticButton href="/manifesto" variant="ghost">
                  Read the full manifesto
                </MagneticButton>
              </div>
            </RevealText>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
