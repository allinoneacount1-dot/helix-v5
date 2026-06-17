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
  },
  {
    axiom: "II",
    title: "Intelligence is distributed",
    body: "There is no central brain. No master controller. Intelligence emerges from the collective — from millions of small decisions made by independent minds.",
  },
  {
    axiom: "III",
    title: "Knowledge belongs to the graph",
    body: "No agent hoards understanding. Every discovery is offered to the knowledge graph — a shared commons of interconnected thought.",
  },
  {
    axiom: "IV",
    title: "Transparency is non-negotiable",
    body: "Every decision, every connection, every signal is traceable. Trust is built through radical openness, not through obscurity.",
  },
  {
    axiom: "V",
    title: "Complexity is embraced",
    body: "We build systems complex enough to match the world's true nature — then we learn to navigate that complexity with grace.",
  },
  {
    axiom: "VI",
    title: "Evolution is constant",
    body: "HELIX is never finished. It learns, adapts, and transforms. Every interaction makes the system smarter.",
  },
];

export default function ManifestoTeaser() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <RevealText>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Our operating principles
          </h2>
        </RevealText>

        <RevealText delay={0.1}>
          <p className="text-text-secondary max-w-lg mb-16">
            These are not suggestions. They are the fundamental laws
            that govern every agent in the HELIX ecosystem.
          </p>
        </RevealText>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid md:grid-cols-2 gap-x-12 gap-y-0"
        >
          {principles.map((p) => (
            <motion.div
              key={p.axiom}
              variants={fadeInUp}
              className="group py-8 border-t border-line"
            >
              <div className="flex items-start gap-4">
                <span className="font-display text-2xl font-bold text-accent/30 group-hover:text-accent/60 transition-colors shrink-0 mt-1">
                  {p.axiom}
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold mb-2 group-hover:text-accent transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {p.body}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
          <div className="border-t border-line" />
        </motion.div>

        <RevealText delay={0.3}>
          <div className="mt-12">
            <MagneticButton href="/manifesto" variant="ghost">
              Read the full manifesto
            </MagneticButton>
          </div>
        </RevealText>
      </div>
    </section>
  );
}
