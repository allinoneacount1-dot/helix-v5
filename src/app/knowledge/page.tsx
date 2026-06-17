"use client";

import { motion } from "framer-motion";
import RevealText from "@/components/RevealText";
import KnowledgeGraph from "@/components/KnowledgeGraph";
import { staggerContainer, fadeInUp } from "@/lib/motion";

const concepts = [
  { label: "Perception", count: 1247, connections: 89 },
  { label: "Reasoning", count: 983, connections: 156 },
  { label: "Memory", count: 2104, connections: 234 },
  { label: "Action", count: 756, connections: 112 },
  { label: "Communication", count: 1567, connections: 198 },
  { label: "Learning", count: 432, connections: 67 },
];

export default function KnowledgePage() {
  return (
    <>
      <section className="relative min-h-[50vh] flex items-end pb-16 pt-24">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 w-full">
          <RevealText>
            <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight mb-6">
              The living graph
            </h1>
          </RevealText>
          <RevealText delay={0.1}>
            <p className="text-text-secondary text-lg max-w-xl">
              Knowledge in HELIX is not stored in databases. It exists as a
              living network of interconnected concepts — a graph that grows,
              evolves, and reveals new patterns with every agent discovery.
            </p>
          </RevealText>
        </div>
      </section>

      <section className="relative py-16 flex items-center justify-center overflow-hidden">
        <div className="w-full max-w-[900px] mx-auto px-6">
          <KnowledgeGraph width={800} height={550} />
        </div>
      </section>

      <section className="relative py-16">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <RevealText>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-12">
              Graph dimensions
            </h2>
          </RevealText>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-3 gap-6"
          >
            {concepts.map((concept) => (
              <motion.div
                key={concept.label}
                variants={fadeInUp}
                className="group p-6 rounded-xl border border-line bg-surface hover:bg-surface-elevated hover:border-line-active transition-all duration-500"
              >
                <h3 className="font-display text-lg font-bold mb-4 group-hover:text-accent transition-colors">
                  {concept.label}
                </h3>
                <div className="flex items-end justify-between">
                  <div>
                    <div className="font-mono text-2xl font-bold text-accent">
                      {concept.count.toLocaleString()}
                    </div>
                    <div className="font-mono text-[10px] tracking-wider text-text-muted uppercase mt-1">
                      nodes
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-lg text-violet">
                      {concept.connections}
                    </div>
                    <div className="font-mono text-[10px] tracking-wider text-text-muted uppercase mt-1">
                      connections
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
