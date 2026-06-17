"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { staggerContainer, fadeInUp } from "@/lib/motion";

export default function SignalStream() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  const signals = [
    { label: "AGENT_SYNC", value: "12,847", color: "cyan" },
    { label: "ACTIVE_NODES", value: "2,341", color: "violet" },
    { label: "SIGNALS_PROCESSED", value: "1.2M", color: "cyan" },
    { label: "UPTIME", value: "99.97%", color: "amber" },
  ] as const;

  return (
    <div ref={containerRef} className="relative py-32 overflow-hidden">
      {/* Flowing lines background */}
      <div className="absolute inset-0 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 1200 400" preserveAspectRatio="none">
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.path
              key={i}
              d={`M0 ${80 + i * 60} C300 ${40 + i * 60}, 600 ${120 + i * 60}, 900 ${60 + i * 60} T1200 ${90 + i * 60}`}
              stroke="var(--cyan-500)"
              strokeWidth="0.5"
              fill="none"
              opacity={0.06 + i * 0.02}
              style={{ y: i % 2 === 0 ? y1 : y2 }}
            />
          ))}
        </svg>
      </div>

      <motion.div style={{ opacity }} className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {signals.map((signal) => (
            <motion.div
              key={signal.label}
              variants={fadeInUp}
              className="relative group p-6 rounded-xl border border-line bg-surface-600/30 backdrop-blur-sm hover:border-line-active transition-all duration-500"
            >
              {/* Pulse indicator */}
              <div className="flex items-center gap-2 mb-3">
                <span
                  className={`w-1.5 h-1.5 rounded-full animate-[pulse-glow_2s_ease-in-out_infinite] ${
                    signal.color === "cyan"
                      ? "bg-cyan-500"
                      : signal.color === "violet"
                      ? "bg-violet-500"
                      : "bg-amber-500"
                  }`}
                />
                <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-text-muted">
                  {signal.label}
                </span>
              </div>

              {/* Value */}
              <div
                className={`font-mono text-2xl md:text-3xl font-bold tracking-tight ${
                  signal.color === "cyan"
                    ? "text-cyan-500"
                    : signal.color === "violet"
                    ? "text-violet-500"
                    : "text-amber-500"
                }`}
              >
                {signal.value}
              </div>

              {/* Hover glow */}
              <div
                className={`absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none ${
                  signal.color === "cyan"
                    ? "shadow-[inset_0_0_30px_rgba(0,240,212,0.05)]"
                    : signal.color === "violet"
                    ? "shadow-[inset_0_0_30px_rgba(139,92,246,0.05)]"
                    : "shadow-[inset_0_0_30px_rgba(245,158,11,0.05)]"
                }`}
              />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
