"use client";

import { motion } from "framer-motion";
import RevealText from "./RevealText";
import { staggerContainer, fadeInUp } from "@/lib/motion";

const capabilities = [
  {
    title: "Perceive",
    description: "Agents observe their environment through multiple data streams, building a rich contextual model of the world.",
    color: "accent" as const,
  },
  {
    title: "Reason",
    description: "Pattern recognition and inference engines process observations into meaningful insights and hypotheses.",
    color: "violet" as const,
  },
  {
    title: "Connect",
    description: "Agents share knowledge and coordinate actions through encrypted peer-to-peer communication channels.",
    color: "accent" as const,
  },
  {
    title: "Act",
    description: "Insights become actions. Agents execute tasks, trigger workflows, and produce tangible outcomes autonomously.",
    color: "violet" as const,
  },
];

export default function CapabilitiesSection() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <RevealText>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-4">
            How agents think
          </h2>
        </RevealText>

        <RevealText delay={0.1}>
          <p className="text-text-secondary max-w-lg mb-16">
            Every agent follows a four-phase cognitive loop. This is not
            a pipeline — it is a living cycle that never stops.
          </p>
        </RevealText>

        {/* Varied layout: 2-col asymmetric + full-width + stacked */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="space-y-6"
        >
          {/* Row 1: large + small side-by-side */}
          <div className="grid md:grid-cols-[1.5fr_1fr] gap-6">
            <motion.div
              variants={fadeInUp}
              className="group relative p-8 md:p-10 rounded-2xl border border-line bg-surface hover:bg-surface-elevated transition-all duration-500"
            >
              <span className="font-mono text-[10px] tracking-wider text-text-muted block mb-4">
                PHASE 01
              </span>
              <h3 className="font-display text-2xl md:text-3xl font-bold mb-3">
                {capabilities[0].title}
              </h3>
              <p className="text-text-secondary leading-relaxed max-w-md">
                {capabilities[0].description}
              </p>
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-[radial-gradient(ellipse_at_center,var(--accent-dim)_0%,transparent_70%)]" />
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="group relative p-8 md:p-10 rounded-2xl border border-line bg-surface hover:bg-surface-elevated transition-all duration-500 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-[10px] tracking-wider text-text-muted block mb-4">
                  PHASE 02
                </span>
                <h3 className="font-display text-2xl font-bold mb-3">
                  {capabilities[1].title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {capabilities[1].description}
                </p>
              </div>
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-[radial-gradient(ellipse_at_center,var(--violet-dim)_0%,transparent_70%)]" />
            </motion.div>
          </div>

          {/* Row 2: full-width with image placeholder */}
          <motion.div
            variants={fadeInUp}
            className="group relative rounded-2xl border border-line bg-surface overflow-hidden"
          >
            <div className="grid md:grid-cols-2">
              {/* Image placeholder */}
              <div className="relative h-48 md:h-auto bg-background-alt flex items-center justify-center">
                <img
                  src="https://picsum.photos/seed/helix-connect/800/600"
                  alt="Agent communication network visualization"
                  className="absolute inset-0 w-full h-full object-cover opacity-60"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-surface" />
              </div>
              <div className="p-8 md:p-10 flex flex-col justify-center">
                <span className="font-mono text-[10px] tracking-wider text-text-muted block mb-4">
                  PHASE 03
                </span>
                <h3 className="font-display text-2xl md:text-3xl font-bold mb-3">
                  {capabilities[2].title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {capabilities[2].description}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Row 3: small card right-aligned */}
          <div className="grid md:grid-cols-[1fr_1.5fr] gap-6">
            <motion.div
              variants={fadeInUp}
              className="group relative p-8 md:p-10 rounded-2xl border border-line bg-surface hover:bg-surface-elevated transition-all duration-500 flex flex-col justify-between order-2 md:order-1"
            >
              <div>
                <span className="font-mono text-[10px] tracking-wider text-text-muted block mb-4">
                  PHASE 04
                </span>
                <h3 className="font-display text-2xl font-bold mb-3">
                  {capabilities[3].title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {capabilities[3].description}
                </p>
              </div>
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-[radial-gradient(ellipse_at_center,var(--violet-dim)_0%,transparent_70%)]" />
            </motion.div>

            {/* Image placeholder */}
            <motion.div
              variants={fadeInUp}
              className="relative rounded-2xl border border-line overflow-hidden min-h-[200px] order-1 md:order-2"
            >
              <img
                src="https://picsum.photos/seed/helix-act/800/500"
                alt="Agent execution and task automation"
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent to-surface" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
