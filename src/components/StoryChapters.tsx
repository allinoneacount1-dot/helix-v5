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
      "Every agent in HELIX is an autonomous intelligence. They perceive their environment, make decisions, and act — independently or in concert. No central control. No single point of failure.",
    details: [
      "Decentralized decision-making",
      "Inter-agent communication protocols",
      "Emergent behavior from simple rules",
      "Self-organizing task allocation",
    ],
    layout: "split" as const,
    accent: "accent",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=600&fit=crop&q=80",
  },
  {
    number: "02",
    title: "The Knowledge",
    subtitle: "A living graph of connected understanding.",
    description:
      "Knowledge in HELIX is not stored — it lives. Every insight, every relationship, every discovery becomes a node in an ever-growing graph. Agents navigate this space like explorers in an infinite library.",
    details: [
      "Graph-based knowledge representation",
      "Semantic relationship mapping",
      "Contextual memory retrieval",
      "Knowledge synthesis across domains",
    ],
    layout: "full" as const,
    accent: "violet",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&q=80",
  },
  {
    number: "03",
    title: "The Signal",
    subtitle: "Information flows like rivers through the system.",
    description:
      "Data enters HELIX as raw signal — unstructured, chaotic. Through layers of agent processing, it transforms: noise becomes pattern, pattern becomes insight, insight becomes action.",
    details: [
      "Real-time signal processing",
      "Pattern recognition at scale",
      "Noise-to-insight transformation",
      "Actionable intelligence delivery",
    ],
    layout: "split" as const,
    accent: "accent",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&h=600&fit=crop&q=80",
  },
  {
    number: "04",
    title: "The Mission",
    subtitle: "Intelligence in service of understanding.",
    description:
      "HELIX exists to amplify human cognition. Not to replace it — to extend it. Every agent, every connection, every signal serves a single purpose: helping humans see what they couldn't see before.",
    details: [
      "Human-AI collaborative intelligence",
      "Augmented decision-making",
      "Complexity reduction through synthesis",
      "Clarity from chaos",
    ],
    layout: "stacked" as const,
    accent: "amber",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&h=600&fit=crop&q=80",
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

  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.05]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 0.7, 0.7, 0]);

  const isEven = index % 2 === 0;
  const accentColor = chapter.accent === "violet" ? "var(--violet)" : chapter.accent === "amber" ? "var(--amber)" : "var(--accent)";

  // Full-width layout (chapter 02)
  if (chapter.layout === "full") {
    return (
      <div ref={ref} className="relative min-h-[90vh] flex items-center py-20 md:py-28 overflow-hidden">
        {/* Background image layer */}
        <motion.div
          style={{ scale: imageScale, opacity: imageOpacity }}
          className="absolute inset-0 pointer-events-none"
        >
          <img
            src={chapter.image}
            alt=""
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-transparent to-background/90" />
        </motion.div>

        <motion.div style={{ opacity }} className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10 w-full">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <RevealText>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] mb-4">
                {chapter.title}
              </h2>
            </RevealText>
            <RevealText delay={0.1}>
              <p className="font-mono text-sm mb-6" style={{ color: accentColor }}>
                {chapter.subtitle}
              </p>
            </RevealText>
            <RevealText delay={0.2}>
              <p className="text-text-secondary leading-relaxed mx-auto">
                {chapter.description}
              </p>
            </RevealText>
          </div>

          {/* Centered visual */}
          <RevealText delay={0.3}>
            <div className="flex justify-center">
              <KnowledgeGraphVis />
            </div>
          </RevealText>
        </motion.div>
      </div>
    );
  }

  // Stacked layout (chapter 04)
  if (chapter.layout === "stacked") {
    return (
      <div ref={ref} className="relative min-h-[90vh] flex items-center py-20 md:py-28 overflow-hidden">
        {/* Background image layer */}
        <motion.div
          style={{ scale: imageScale, opacity: imageOpacity }}
          className="absolute inset-0 pointer-events-none"
        >
          <img
            src={chapter.image}
            alt=""
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-transparent to-background" />
        </motion.div>

        <motion.div style={{ opacity }} className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10 w-full">
          <div className="grid md:grid-cols-[1fr_1.2fr] gap-12 md:gap-16 items-center">
            <div>
              <RevealText>
                <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight leading-[1.05] mb-4">
                  {chapter.title}
                </h2>
              </RevealText>
              <RevealText delay={0.1}>
                <p className="font-mono text-sm mb-6" style={{ color: accentColor }}>
                  {chapter.subtitle}
                </p>
              </RevealText>
              <RevealText delay={0.2}>
                <p className="text-text-secondary leading-relaxed mb-8">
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
                    <span className="w-1 h-1 rounded-full" style={{ background: accentColor }} />
                    <span className="font-mono text-xs text-text-muted">
                      {detail}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
            <div className="flex items-center justify-center">
              <MissionVis />
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // Split layout (chapters 01, 03)
  return (
    <div ref={ref} className="relative min-h-[90vh] flex items-center py-20 md:py-28 overflow-hidden">
      {/* Background image on opposite side */}
      <motion.div
        style={{ scale: imageScale, opacity: imageOpacity }}
        className="absolute inset-0 pointer-events-none"
      >
        <img
          src={chapter.image}
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className={`absolute inset-0 bg-gradient-to-${isEven ? 'l' : 'r'} from-transparent via-background/40 to-background`} />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background" />
      </motion.div>

      {/* Watermark number */}
      <motion.div
        style={{ y }}
        className={`absolute top-1/2 -translate-y-1/2 ${
          isEven ? "right-10 md:right-20" : "left-10 md:left-20"
        } pointer-events-none select-none`}
      >
        <span className="font-display text-[8rem] md:text-[14rem] font-bold leading-none" style={{ color: accentColor, opacity: 0.04 }}>
          {chapter.number}
        </span>
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10 w-full">
        <div className={`grid md:grid-cols-2 gap-12 md:gap-16 items-center`}>
          <div className={isEven ? "" : "md:order-2"}>
            <RevealText>
              <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight leading-[1.05] mb-4">
                {chapter.title}
              </h2>
            </RevealText>
            <RevealText delay={0.1}>
              <p className="font-mono text-sm mb-6" style={{ color: accentColor }}>
                {chapter.subtitle}
              </p>
            </RevealText>
            <RevealText delay={0.2}>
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
                  <span className="w-1 h-1 rounded-full" style={{ background: accentColor }} />
                  <span className="font-mono text-xs text-text-muted">
                    {detail}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
          <div className={`flex items-center justify-center ${isEven ? "" : "md:order-1"}`}>
            {index === 0 && <AgentConstellation size={380} />}
            {index === 2 && <SignalVis />}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function KnowledgeGraphVis() {
  return (
    <div className="relative w-[320px] h-[320px] md:w-[420px] md:h-[420px]">
      {/* Outer glow ring */}
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,var(--violet-dim)_0%,transparent_70%)] opacity-40" />
      <svg viewBox="0 0 380 380" className="w-full h-full relative z-10">
        {/* Connecting lines first (behind nodes) */}
        {[[0,1],[0,2],[0,3],[0,4],[1,5],[2,5],[3,6],[4,7],[1,3],[2,4],[5,8],[6,8]].map(([from, to], i) => {
          const nodes = [{cx:190,cy:190},{cx:100,cy:120},{cx:280,cy:100},{cx:80,cy:260},{cx:300,cy:280},{cx:190,cy:60},{cx:60,cy:190},{cx:320,cy:190},{cx:190,cy:320}];
          return (
            <motion.line
              key={i}
              x1={nodes[from].cx} y1={nodes[from].cy}
              x2={nodes[to].cx} y2={nodes[to].cy}
              stroke="var(--violet)"
              strokeWidth="0.8"
              opacity={0.15}
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + i * 0.08, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            />
          );
        })}
        {/* Nodes */}
        {[
          { cx: 190, cy: 190, r: 16, color: "var(--accent)", label: "CORE", glow: true },
          { cx: 100, cy: 120, r: 9, color: "var(--violet)", label: "Concepts", glow: true },
          { cx: 280, cy: 100, r: 9, color: "var(--violet)", label: "Patterns", glow: true },
          { cx: 80, cy: 260, r: 9, color: "var(--violet)", label: "Memory", glow: true },
          { cx: 300, cy: 280, r: 9, color: "var(--violet)", label: "Insight", glow: true },
          { cx: 190, cy: 60, r: 5, color: "var(--amber)", label: "", glow: false },
          { cx: 60, cy: 190, r: 5, color: "var(--amber)", label: "", glow: false },
          { cx: 320, cy: 190, r: 5, color: "var(--amber)", label: "", glow: false },
          { cx: 190, cy: 320, r: 5, color: "var(--amber)", label: "", glow: false },
        ].map((node, i) => (
          <motion.g
            key={i}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {node.glow && (
              <circle cx={node.cx} cy={node.cy} r={node.r * 3} fill={node.color} opacity={0.08}>
                <animate attributeName="r" values={`${node.r * 2.5};${node.r * 3.5};${node.r * 2.5}`} dur="4s" repeatCount="indefinite" />
              </circle>
            )}
            <circle cx={node.cx} cy={node.cy} r={node.r} fill={node.color} opacity={0.8} />
            {node.label && (
              <text x={node.cx} y={node.cy + node.r + 14} textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono), monospace">
                {node.label}
              </text>
            )}
          </motion.g>
        ))}
      </svg>
    </div>
  );
}

function SignalVis() {
  return (
    <div className="relative w-[320px] h-[320px] md:w-[400px] md:h-[400px] flex items-center justify-center">
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,var(--accent-dim)_0%,transparent_70%)] opacity-30" />
      <svg viewBox="0 0 380 380" className="w-full h-full relative z-10">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <circle key={i} cx="190" cy="190" r={40 + i * 28} fill="none" stroke="var(--accent)" strokeWidth="0.6" opacity={0.15 - i * 0.02}>
            <animate attributeName="r" values={`${40 + i * 28};${50 + i * 28};${40 + i * 28}`} dur={`${3 + i * 0.5}s`} repeatCount="indefinite" />
          </circle>
        ))}
        <circle cx="190" cy="190" r="12" fill="var(--accent)" opacity="0.7">
          <animate attributeName="r" values="10;14;10" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="190" cy="190" r="24" fill="none" stroke="var(--accent)" strokeWidth="0.5" opacity="0.3">
          <animate attributeName="r" values="22;28;22" dur="2.5s" repeatCount="indefinite" />
        </circle>
        {[0, 1, 2, 3].map((i) => {
          const angle = (i * Math.PI) / 2;
          return (
            <line key={i} x1={190 + Math.cos(angle) * 28} y1={190 + Math.sin(angle) * 28} x2={190 + Math.cos(angle) * 160} y2={190 + Math.sin(angle) * 160} stroke="var(--violet)" strokeWidth="0.5" opacity="0.1" />
          );
        })}
        {/* Traveling dots */}
        {[0, 1, 2, 3].map((i) => (
          <circle key={`dot-${i}`} r="2" fill="var(--accent)" opacity="0.5">
            <animateMotion dur={`${3 + i * 0.7}s`} repeatCount="indefinite">
              <mpath href={`#radial-path-${i}`} />
            </animateMotion>
          </circle>
        ))}
      </svg>
    </div>
  );
}

function MissionVis() {
  return (
    <div className="relative w-[320px] h-[320px] md:w-[400px] md:h-[400px] flex items-center justify-center">
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,var(--amber-dim)_0%,transparent_70%)] opacity-25" />
      <svg viewBox="0 0 380 380" className="w-full h-full relative z-10">
        {[[190,140],[150,170],[230,170],[150,230],[230,230],[190,260],[190,100],[110,150],[270,150],[110,250],[270,250],[190,300]].map(([cx, cy], i) => (
          <motion.g
            key={i}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.06, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <polygon points={hexPoints(cx, cy, i < 6 ? 28 : 18)} fill="none" stroke={i < 6 ? "var(--amber)" : "var(--violet)"} strokeWidth="0.6" opacity={i < 6 ? 0.2 : 0.1} />
            {i < 6 && <circle cx={cx} cy={cy} r="3" fill={i % 2 === 0 ? "var(--amber)" : "var(--violet)"} opacity="0.6" />}
          </motion.g>
        ))}
        <motion.polygon
          points={hexPoints(190, 200, 45)}
          fill="none"
          stroke="var(--amber)"
          strokeWidth="1"
          opacity={0.2}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        />
        <text x="190" y="204" textAnchor="middle" fill="var(--amber)" fontSize="10" fontFamily="var(--font-mono), monospace" opacity="0.5">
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
