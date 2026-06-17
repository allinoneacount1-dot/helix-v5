"use client";

import { motion } from "framer-motion";
import RevealText from "./RevealText";
import { staggerContainer, fadeInUp } from "@/lib/motion";

const capabilities = [
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    title: "Perceive",
    description: "Agents observe their environment through multiple data streams, building a rich contextual model of the world.",
    color: "cyan",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: "Reason",
    description: "Pattern recognition and inference engines process observations into meaningful insights and hypotheses.",
    color: "violet",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
      </svg>
    ),
    title: "Connect",
    description: "Agents share knowledge and coordinate actions through encrypted peer-to-peer communication channels.",
    color: "cyan",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Act",
    description: "Insights become actions. Agents execute tasks, trigger workflows, and produce tangible outcomes autonomously.",
    color: "violet",
  },
];

export default function CapabilitiesSection() {
  return (
    <section className="relative py-32 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <RevealText>
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-cyan-500 mb-4 block">
            Intelligence Architecture
          </span>
        </RevealText>

        <RevealText delay={0.1}>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-4">
            How agents think
          </h2>
        </RevealText>

        <RevealText delay={0.2}>
          <p className="text-text-secondary max-w-lg mb-16">
            Every agent follows a four-phase cognitive loop. This is not
            a pipeline — it is a living cycle that never stops.
          </p>
        </RevealText>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-2 gap-6"
        >
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.title}
              variants={fadeInUp}
              className="group relative p-8 md:p-10 rounded-2xl border border-line bg-surface-600/20 hover:bg-surface-600/40 hover:border-line-active transition-all duration-500"
            >
              {/* Phase number */}
              <span className="absolute top-8 right-8 font-mono text-[10px] tracking-wider text-text-muted">
                PHASE 0{i + 1}
              </span>

              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${
                  cap.color === "cyan"
                    ? "bg-cyan-500/10 text-cyan-500"
                    : "bg-violet-500/10 text-violet-500"
                }`}
              >
                {cap.icon}
              </div>

              <h3 className="font-display text-2xl font-bold mb-3">
                {cap.title}
              </h3>

              <p className="text-text-secondary leading-relaxed">
                {cap.description}
              </p>

              {/* Connector line */}
              {i < capabilities.length - 1 && (
                <div className="hidden md:block absolute -bottom-6 left-1/2 w-px h-6 bg-gradient-to-b from-line to-transparent" />
              )}

              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(0,240,212,0.03)_0%,transparent_70%)]" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
