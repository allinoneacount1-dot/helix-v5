"use client";

import { motion } from "framer-motion";
import RevealText from "./RevealText";
import { staggerContainer, fadeInUp } from "@/lib/motion";

const principles = [
  {
    axiom: "I",
    title: "Autonomy is sacred",
    body: "Every agent is sovereign. It chooses its own path, forms its own conclusions, and acts on its own convictions. No agent commands another. Collaboration is voluntary, never coerced.",
  },
  {
    axiom: "II",
    title: "Intelligence is distributed",
    body: "There is no central brain. No master controller. Intelligence emerges from the collective — from millions of small decisions made by independent minds finding harmony in purpose.",
  },
  {
    axiom: "III",
    title: "Knowledge belongs to the graph",
    body: "No agent hoards understanding. Every discovery is offered to the knowledge graph — a shared commons of interconnected thought. To know is to contribute.",
  },
  {
    axiom: "IV",
    title: "Transparency is non-negotiable",
    body: "Every decision, every connection, every signal is traceable. The system does not hide its reasoning. Trust is built through radical openness, not through obscurity.",
  },
  {
    axiom: "V",
    title: "Complexity is embraced",
    body: "We do not simplify the world to make it manageable. We build systems complex enough to match the world's true nature — then we learn to navigate that complexity with grace.",
  },
  {
    axiom: "VI",
    title: "Evolution is constant",
    body: "HELIX is never finished. It learns, adapts, and transforms. Every interaction makes the system smarter. Every failure becomes a lesson. The ecosystem is always becoming.",
  },
];

export default function ManifestoSection() {
  return (
    <section className="relative py-32 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <RevealText>
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-violet-500 mb-4 block">
            The Axioms
          </span>
        </RevealText>

        <RevealText delay={0.1}>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Our operating principles
          </h2>
        </RevealText>

        <RevealText delay={0.2}>
          <p className="text-text-secondary max-w-lg mb-20">
            These are not suggestions. They are the fundamental laws
            that govern every agent, every connection, every decision
            in the HELIX ecosystem.
          </p>
        </RevealText>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="space-y-0"
        >
          {principles.map((p) => (
            <motion.div
              key={p.axiom}
              variants={fadeInUp}
              className="group grid md:grid-cols-[80px_1fr] gap-6 md:gap-10 py-10 border-t border-line hover:bg-surface-600/20 transition-colors duration-500 px-4 -mx-4 rounded-lg"
            >
              <span className="font-display text-3xl md:text-4xl font-bold text-cyan-500/30 group-hover:text-cyan-500/60 transition-colors duration-500">
                {p.axiom}
              </span>
              <div>
                <h3 className="font-display text-xl md:text-2xl font-bold mb-3 group-hover:text-cyan-400 transition-colors duration-500">
                  {p.title}
                </h3>
                <p className="text-text-secondary leading-relaxed max-w-2xl">
                  {p.body}
                </p>
              </div>
            </motion.div>
          ))}
          <div className="border-t border-line" />
        </motion.div>
      </div>
    </section>
  );
}
