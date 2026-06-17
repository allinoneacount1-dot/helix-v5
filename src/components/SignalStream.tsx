"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const signals = [
  { label: "AGENT_SYNC", value: "12,847", color: "accent" as const, barWidth: "78%" },
  { label: "ACTIVE_NODES", value: "2,341", color: "violet" as const, barWidth: "62%" },
  { label: "SIGNALS_PROCESSED", value: "1.2M", color: "accent" as const, barWidth: "91%" },
  { label: "UPTIME", value: "99.97%", color: "amber" as const, barWidth: "99%" },
];

export default function SignalStream() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0.97, 1, 1, 0.97]);

  return (
    <div ref={containerRef} className="relative py-16 md:py-20">
      {/* Gradient line separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      <motion.div style={{ opacity, scale }} className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {signals.map((signal, i) => (
            <motion.div
              key={signal.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="group relative"
            >
              <div className="p-5 md:p-6 rounded-xl border border-line bg-surface/50 backdrop-blur-sm card-hover-glow">
                <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-text-muted block mb-3">
                  {signal.label}
                </span>
                <div
                  className={`font-mono text-2xl md:text-3xl font-bold tracking-tight mb-3 ${
                    signal.color === "accent"
                      ? "text-accent"
                      : signal.color === "violet"
                      ? "text-violet"
                      : "text-amber"
                  }`}
                >
                  {signal.value}
                </div>
                {/* Mini bar chart */}
                <div className="h-1 rounded-full bg-line overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${
                      signal.color === "accent"
                        ? "bg-accent"
                        : signal.color === "violet"
                        ? "bg-violet"
                        : "bg-amber"
                    }`}
                    initial={{ width: 0 }}
                    whileInView={{ width: signal.barWidth }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    style={{ opacity: 0.6 }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Gradient line separator */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet/15 to-transparent" />
    </div>
  );
}
