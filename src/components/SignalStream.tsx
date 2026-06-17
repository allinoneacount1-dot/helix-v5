"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { staggerContainer, fadeInUp } from "@/lib/motion";

const signals = [
  { label: "AGENT_SYNC", value: "12,847", color: "accent" },
  { label: "ACTIVE_NODES", value: "2,341", color: "violet" },
  { label: "SIGNALS_PROCESSED", value: "1.2M", color: "accent" },
  { label: "UPTIME", value: "99.97%", color: "amber" },
] as const;

export default function SignalStream() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <div ref={containerRef} className="relative py-24">
      <motion.div style={{ opacity }} className="mx-auto max-w-[1400px] px-6 md:px-10">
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
              className="p-6 rounded-xl border border-line bg-surface hover:bg-surface-elevated transition-all duration-500"
            >
              <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-text-muted block mb-3">
                {signal.label}
              </span>
              <div
                className={`font-mono text-2xl md:text-3xl font-bold tracking-tight ${
                  signal.color === "accent"
                    ? "text-accent"
                    : signal.color === "violet"
                    ? "text-violet"
                    : "text-amber"
                }`}
              >
                {signal.value}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
