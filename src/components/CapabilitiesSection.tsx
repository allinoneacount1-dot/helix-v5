"use client";

import { motion } from "framer-motion";
import RevealText from "./RevealText";
import { staggerContainer, fadeInUp } from "@/lib/motion";

const capabilities = [
  {
    title: "Perceive",
    description: "Agents observe their environment through multiple data streams, building a rich contextual model of the world.",
    color: "accent" as const,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop&q=80",
    phase: "PHASE 01",
  },
  {
    title: "Reason",
    description: "Pattern recognition and inference engines process observations into meaningful insights and hypotheses.",
    color: "violet" as const,
    image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&h=400&fit=crop&q=80",
    phase: "PHASE 02",
  },
  {
    title: "Connect",
    description: "Agents share knowledge and coordinate actions through encrypted peer-to-peer communication channels.",
    color: "accent" as const,
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=500&fit=crop&q=80",
    phase: "PHASE 03",
  },
  {
    title: "Act",
    description: "Insights become actions. Agents execute tasks, trigger workflows, and produce tangible outcomes autonomously.",
    color: "violet" as const,
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=500&fit=crop&q=80",
    phase: "PHASE 04",
  },
];

export default function CapabilitiesSection() {
  return (
    <section className="relative py-24 md:py-32">
      {/* Section background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/15 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-background-alt/50 via-transparent to-background-alt/50" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-6 md:px-10">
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

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="space-y-6"
        >
          {/* Row 1: large + small side-by-side */}
          <div className="grid md:grid-cols-[1.5fr_1fr] gap-6">
            <motion.div
              variants={fadeInUp}
              className="group relative rounded-2xl border border-line overflow-hidden bg-surface card-hover-glow"
            >
              <div className="relative h-48 md:h-64 overflow-hidden">
                <img
                  src={capabilities[0].image}
                  alt="Perception and data streams"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent" />
              </div>
              <div className="relative p-8 md:p-10">
                <span className="font-mono text-[10px] tracking-wider text-accent block mb-3">
                  {capabilities[0].phase}
                </span>
                <h3 className="font-display text-2xl md:text-3xl font-bold mb-3">
                  {capabilities[0].title}
                </h3>
                <p className="text-text-secondary leading-relaxed max-w-md">
                  {capabilities[0].description}
                </p>
              </div>
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-[radial-gradient(ellipse_at_center,var(--accent-dim)_0%,transparent_70%)]" />
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="group relative rounded-2xl border border-line overflow-hidden bg-surface card-hover-glow flex flex-col"
            >
              <div className="relative h-48 md:h-64 overflow-hidden">
                <img
                  src={capabilities[1].image}
                  alt="Reasoning and pattern recognition"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-violet/5 to-transparent" />
              </div>
              <div className="relative p-8 md:p-10 flex flex-col justify-between flex-1">
                <div>
                  <span className="font-mono text-[10px] tracking-wider text-violet block mb-3">
                    {capabilities[1].phase}
                  </span>
                  <h3 className="font-display text-2xl font-bold mb-3">
                    {capabilities[1].title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    {capabilities[1].description}
                  </p>
                </div>
              </div>
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-[radial-gradient(ellipse_at_center,var(--violet-dim)_0%,transparent_70%)]" />
            </motion.div>
          </div>

          {/* Row 2: full-width with image */}
          <motion.div
            variants={fadeInUp}
            className="group relative rounded-2xl border border-line overflow-hidden bg-surface card-hover-glow"
          >
            <div className="grid md:grid-cols-2">
              <div className="relative h-48 md:h-auto min-h-[250px] overflow-hidden">
                <img
                  src={capabilities[2].image}
                  alt="Agent communication network"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-surface" />
                <div className="absolute inset-0 bg-gradient-to-t from-surface/60 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-surface" />
              </div>
              <div className="p-8 md:p-10 flex flex-col justify-center">
                <span className="font-mono text-[10px] tracking-wider text-accent block mb-3">
                  {capabilities[2].phase}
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

          {/* Row 3: reversed asymmetric */}
          <div className="grid md:grid-cols-[1fr_1.5fr] gap-6">
            <motion.div
              variants={fadeInUp}
              className="group relative rounded-2xl border border-line overflow-hidden bg-surface card-hover-glow order-2 md:order-1"
            >
              <div className="relative h-48 md:h-64 overflow-hidden">
                <img
                  src={capabilities[3].image}
                  alt="Agent execution and automation"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-violet/5 to-transparent" />
              </div>
              <div className="relative p-8 md:p-10">
                <span className="font-mono text-[10px] tracking-wider text-violet block mb-3">
                  {capabilities[3].phase}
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

            <motion.div
              variants={fadeInUp}
              className="group relative rounded-2xl border border-line overflow-hidden order-1 md:order-2"
            >
              <div className="relative h-64 md:h-full min-h-[250px]">
                <img
                  src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800&h=600&fit=crop&q=80"
                  alt="Neural network visualization"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-transparent to-surface" />
                <div className="absolute inset-0 bg-gradient-to-t from-surface/40 via-transparent to-transparent" />
                {/* Floating data overlay */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                    <span className="font-mono text-[9px] tracking-wider text-white/60">ACTIVE CONNECTIONS</span>
                  </div>
                  <div className="flex gap-4">
                    <span className="font-mono text-xs text-white/80">2,341 nodes</span>
                    <span className="font-mono text-xs text-white/50">latency: 12ms</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
