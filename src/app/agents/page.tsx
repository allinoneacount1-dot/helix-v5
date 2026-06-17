"use client";

import { motion } from "framer-motion";
import DNAHelix from "@/components/DNAHelix";
import RevealText from "@/components/RevealText";
import AgentConstellation from "@/components/AgentConstellation";
import { staggerContainer, fadeInUp } from "@/lib/motion";

const agents = [
  {
    name: "Scout",
    role: "Reconnaissance",
    status: "active",
    description: "Scouts navigate the information landscape, discovering new data sources, emerging patterns, and hidden connections that others miss.",
    capabilities: ["Data discovery", "Source mapping", "Trend detection"],
    color: "cyan",
  },
  {
    name: "Analyst",
    role: "Deep Analysis",
    status: "active",
    description: "Analysts transform raw data into structured understanding. They identify causation, correlation, and the spaces between.",
    capabilities: ["Pattern recognition", "Causal inference", "Report synthesis"],
    color: "violet",
  },
  {
    name: "Sentinel",
    role: "Monitoring",
    status: "active",
    description: "Sentinels watch continuously. They detect anomalies, track changes, and alert the ecosystem when the environment shifts.",
    capabilities: ["Anomaly detection", "Change tracking", "Alert systems"],
    color: "violet",
  },
  {
    name: "Builder",
    role: "Construction",
    status: "active",
    description: "Builders create. They construct new agents, design workflows, and build the infrastructure that the ecosystem runs on.",
    capabilities: ["Agent creation", "Workflow design", "Infrastructure"],
    color: "cyan",
  },
  {
    name: "Oracle",
    role: "Prediction",
    status: "dormant",
    description: "Oracles see the future. They model scenarios, predict outcomes, and provide the foresight that guides strategic decisions.",
    capabilities: ["Forecasting", "Scenario modeling", "Risk assessment"],
    color: "amber",
  },
  {
    name: "Weaver",
    role: "Knowledge Synthesis",
    status: "active",
    description: "Weavers connect disparate threads of knowledge into coherent tapestries. They find the hidden patterns that unite separate domains.",
    capabilities: ["Cross-domain synthesis", "Knowledge fusion", "Insight generation"],
    color: "amber",
  },
];

export default function AgentsPage() {
  return (
    <>
      <DNAHelix />

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-end pb-20 pt-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 w-full">
          <RevealText>
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-cyan-500 mb-4 block">
              Agent Ecosystem
            </span>
          </RevealText>
          <RevealText delay={0.1}>
            <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight mb-6">
              The agents
            </h1>
          </RevealText>
          <RevealText delay={0.2}>
            <p className="text-text-secondary text-lg max-w-xl">
              Each agent is an autonomous intelligence with its own purpose,
              capabilities, and perspective. Together, they form something
              greater than the sum of their parts.
            </p>
          </RevealText>
        </div>
      </section>

      {/* Constellation */}
      <section className="relative py-20 flex items-center justify-center">
        <AgentConstellation size={500} />
      </section>

      {/* Agent Grid */}
      <section className="relative py-20">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {agents.map((agent) => (
              <motion.div
                key={agent.name}
                variants={fadeInUp}
                className="group relative p-8 rounded-2xl border border-line bg-surface-600/20 hover:bg-surface-600/40 hover:border-line-active transition-all duration-500"
              >
                {/* Status */}
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`flex items-center gap-2 ${
                      agent.status === "active" ? "text-cyan-500" : "text-text-muted"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        agent.status === "active"
                          ? "bg-cyan-500 animate-[pulse-glow_2s_ease-in-out_infinite]"
                          : "bg-text-muted"
                      }`}
                    />
                    <span className="font-mono text-[10px] tracking-wider uppercase">
                      {agent.status}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] tracking-wider text-text-muted uppercase">
                    {agent.role}
                  </span>
                </div>

                {/* Name */}
                <h3 className="font-display text-3xl font-bold mb-3 group-hover:text-cyan-400 transition-colors duration-300">
                  {agent.name}
                </h3>

                {/* Description */}
                <p className="text-text-secondary text-sm leading-relaxed mb-6">
                  {agent.description}
                </p>

                {/* Capabilities */}
                <div className="flex flex-wrap gap-2">
                  {agent.capabilities.map((cap) => (
                    <span
                      key={cap}
                      className="px-3 py-1 rounded-full bg-surface-500/50 font-mono text-[10px] tracking-wider text-text-muted"
                    >
                      {cap}
                    </span>
                  ))}
                </div>

                {/* Corner accent */}
                <div
                  className={`absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none ${
                    agent.color === "cyan"
                      ? "bg-[radial-gradient(circle_at_top_right,rgba(0,240,212,0.08)_0%,transparent_70%)]"
                      : agent.color === "violet"
                      ? "bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.08)_0%,transparent_70%)]"
                      : "bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.08)_0%,transparent_70%)]"
                  }`}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
