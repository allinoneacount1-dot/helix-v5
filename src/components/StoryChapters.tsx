"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import RevealText from "./RevealText";
import AgentConstellation from "./AgentConstellation";
import { staggerContainer, fadeInUp } from "@/lib/motion";

const chapters = [
  {
    number: "01",
    title: "The Ecosystem",
    subtitle: "Agents that think, connect, and evolve.",
    description:
      "Every agent in HELIX is an autonomous intelligence. They perceive their environment, make decisions, and act — independently or in concert. No central control. No single point of failure. emergent intelligence from distributed minds.",
    details: [
      "Decentralized decision-making",
      "Inter-agent communication protocols",
      "Emergent behavior from simple rules",
      "Self-organizing task allocation",
    ],
  },
  {
    number: "02",
    title: "The Knowledge",
    subtitle: "A living graph of connected understanding.",
    description:
      "Knowledge in HELIX is not stored — it lives. Every insight, every relationship, every discovery becomes a node in an ever-growing graph. Agents navigate this space like explorers in an infinite library, finding connections that no human could see.",
    details: [
      "Graph-based knowledge representation",
      "Semantic relationship mapping",
      "Contextual memory retrieval",
      "Knowledge synthesis across domains",
    ],
  },
  {
    number: "03",
    title: "The Signal",
    subtitle: "Information flows like rivers through the system.",
    description:
      "Data enters HELIX as raw signal — unstructured, chaotic. Through layers of agent processing, it transforms: noise becomes pattern, pattern becomes insight, insight becomes action. The system doesn't just process data. It understands it.",
    details: [
      "Real-time signal processing",
      "Pattern recognition at scale",
      "Noise-to-insight transformation",
      "Actionable intelligence delivery",
    ],
  },
  {
    number: "04",
    title: "The Mission",
    subtitle: "Intelligence in service of understanding.",
    description:
      "HELIX exists to amplify human cognition. Not to replace it — to extend it. Every agent, every connection, every signal serves a single purpose: helping humans see what they couldn't see before, understand what was hidden, and act with clarity in a complex world.",
    details: [
      "Human-AI collaborative intelligence",
      "Augmented decision-making",
      "Complexity reduction through synthesis",
      "Clarity from chaos",
    ],
  },
];

export default function StoryChapters() {
  return (
    <div className="relative">
      {chapters.map((chapter, index) => (
        <ChapterSection key={chapter.number} chapter={chapter} index={index} />
      ))}
    </div>
  );
}

function ChapterSection({
  chapter,
  index,
}: {
  chapter: (typeof chapters)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const isEven = index % 2 === 0;

  return (
    <div ref={ref} className="relative min-h-screen flex items-center py-20 md:py-32">
      {/* Background chapter number */}
      <motion.div
        style={{ y }}
        className={`absolute top-1/2 -translate-y-1/2 ${
          isEven ? "right-10 md:right-20" : "left-10 md:left-20"
        } pointer-events-none select-none`}
      >
        <span className="font-display text-[8rem] md:text-[14rem] font-bold text-white/[0.02] leading-none">
          {chapter.number}
        </span>
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10 w-full">
        <div
          className={`grid md:grid-cols-2 gap-12 md:gap-20 items-center ${
            isEven ? "" : "md:direction-rtl"
          }`}
        >
          {/* Content */}
          <div className={isEven ? "" : "md:order-2"}>
            <RevealText>
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-cyan-500 mb-4 block">
                Chapter {chapter.number}
              </span>
            </RevealText>

            <RevealText delay={0.1}>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] mb-4">
                {chapter.title}
              </h2>
            </RevealText>

            <RevealText delay={0.2}>
              <p className="font-mono text-sm text-violet-400 mb-6">
                {chapter.subtitle}
              </p>
            </RevealText>

            <RevealText delay={0.3}>
              <p className="text-text-secondary leading-relaxed max-w-lg mb-8">
                {chapter.description}
              </p>
            </RevealText>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-3"
            >
              {chapter.details.map((detail) => (
                <motion.div
                  key={detail}
                  variants={fadeInUp}
                  className="flex items-center gap-3"
                >
                  <span className="w-1 h-1 rounded-full bg-cyan-500" />
                  <span className="font-mono text-xs text-text-muted">
                    {detail}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Visual */}
          <div className={`flex items-center justify-center ${isEven ? "" : "md:order-1"}`}>
            {index === 0 && <AgentConstellation size={380} />}
            {index === 1 && <KnowledgeGraphVis />}
            {index === 2 && <SignalVis />}
            {index === 3 && <MissionVis />}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function KnowledgeGraphVis() {
  return (
    <div className="relative w-[380px] h-[380px]">
      <svg viewBox="0 0 380 380" className="w-full h-full">
        {/* Nodes */}
        {[
          { cx: 190, cy: 190, r: 16, color: "#00F0D4", label: "CORE" },
          { cx: 100, cy: 120, r: 8, color: "#8B5CF6", label: "Concepts" },
          { cx: 280, cy: 100, r: 8, color: "#8B5CF6", label: "Patterns" },
          { cx: 80, cy: 260, r: 8, color: "#A78BFA", label: "Memory" },
          { cx: 300, cy: 280, r: 8, color: "#A78BFA", label: "Insight" },
          { cx: 190, cy: 60, r: 6, color: "#F59E0B", label: "" },
          { cx: 60, cy: 190, r: 6, color: "#F59E0B", label: "" },
          { cx: 320, cy: 190, r: 6, color: "#F59E0B", label: "" },
          { cx: 190, cy: 320, r: 6, color: "#F59E0B", label: "" },
        ].map((node, i) => (
          <g key={i}>
            <circle cx={node.cx} cy={node.cy} r={node.r * 2.5} fill={`${node.color}10`} />
            <circle cx={node.cx} cy={node.cy} r={node.r} fill={node.color} opacity={0.8} />
            {node.label && (
              <text
                x={node.cx}
                y={node.cy + node.r + 14}
                textAnchor="middle"
                fill="#8B89A6"
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
              >
                {node.label}
              </text>
            )}
          </g>
        ))}
        {/* Edges */}
        {[
          [0, 1], [0, 2], [0, 3], [0, 4],
          [1, 5], [2, 5], [3, 6], [4, 7],
          [1, 3], [2, 4], [5, 8], [6, 8],
        ].map(([from, to], i) => {
          const nodes = [
            { cx: 190, cy: 190 }, { cx: 100, cy: 120 }, { cx: 280, cy: 100 },
            { cx: 80, cy: 260 }, { cx: 300, cy: 280 }, { cx: 190, cy: 60 },
            { cx: 60, cy: 190 }, { cx: 320, cy: 190 }, { cx: 190, cy: 320 },
          ];
          return (
            <line
              key={i}
              x1={nodes[from].cx} y1={nodes[from].cy}
              x2={nodes[to].cx} y2={nodes[to].cy}
              stroke="var(--cyan-500)"
              strokeWidth="0.5"
              opacity={0.15}
            />
          );
        })}
      </svg>
    </div>
  );
}

function SignalVis() {
  return (
    <div className="relative w-[380px] h-[380px] flex items-center justify-center">
      <svg viewBox="0 0 380 380" className="w-full h-full">
        {/* Signal waves */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <circle
            key={i}
            cx="190"
            cy="190"
            r={40 + i * 28}
            fill="none"
            stroke="var(--cyan-500)"
            strokeWidth="0.5"
            opacity={0.15 - i * 0.02}
          >
            <animate
              attributeName="r"
              values={`${40 + i * 28};${50 + i * 28};${40 + i * 28}`}
              dur={`${3 + i * 0.5}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values={`${0.15 - i * 0.02};${0.08};${0.15 - i * 0.02}`}
              dur={`${3 + i * 0.5}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}
        {/* Center */}
        <circle cx="190" cy="190" r="12" fill="var(--cyan-500)" opacity="0.8">
          <animate attributeName="r" values="12;14;12" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="190" cy="190" r="20" fill="none" stroke="var(--cyan-500)" strokeWidth="1" opacity="0.3">
          <animate attributeName="r" values="20;24;20" dur="2s" repeatCount="indefinite" />
        </circle>
        {/* Flowing lines */}
        {[0, 1, 2, 3].map((i) => {
          const angle = (i * Math.PI) / 2;
          const x1 = 190 + Math.cos(angle) * 30;
          const y1 = 190 + Math.sin(angle) * 30;
          const x2 = 190 + Math.cos(angle) * 170;
          const y2 = 190 + Math.sin(angle) * 170;
          return (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--violet-500)" strokeWidth="0.5" opacity="0.1" />
          );
        })}
      </svg>
    </div>
  );
}

function MissionVis() {
  return (
    <div className="relative w-[380px] h-[380px] flex items-center justify-center">
      <svg viewBox="0 0 380 380" className="w-full h-full">
        {/* Hexagonal grid */}
        {[
          [190, 140], [150, 170], [230, 170], [150, 230], [230, 230], [190, 260],
          [190, 100], [110, 150], [270, 150], [110, 250], [270, 250], [190, 300],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <polygon
              points={hexPoints(cx, cy, i < 6 ? 28 : 18)}
              fill="none"
              stroke={i < 6 ? "var(--cyan-500)" : "var(--violet-500)"}
              strokeWidth="0.5"
              opacity={i < 6 ? 0.2 : 0.1}
            />
            {i < 6 && (
              <circle cx={cx} cy={cy} r="3" fill={i % 2 === 0 ? "var(--cyan-500)" : "var(--violet-500)"} opacity="0.6" />
            )}
          </g>
        ))}
        {/* Central hex */}
        <polygon
          points={hexPoints(190, 200, 50)}
          fill="none"
          stroke="var(--cyan-500)"
          strokeWidth="1"
          opacity="0.15"
        />
        <text x="190" y="204" textAnchor="middle" fill="var(--cyan-500)" fontSize="10" fontFamily="JetBrains Mono, monospace" opacity="0.6">
          PURPOSE
        </text>
      </svg>
    </div>
  );
}

function hexPoints(cx: number, cy: number, r: number) {
  return Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 3) * i - Math.PI / 6;
    return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
  }).join(" ");
}
