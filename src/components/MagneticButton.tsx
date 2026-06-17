"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function MagneticButton({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href={href}
        className={`
          relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full
          font-mono text-xs tracking-[0.15em] uppercase
          transition-all duration-500 overflow-hidden group
          ${
            variant === "primary"
              ? "bg-cyan-500/10 border border-cyan-500/30 text-cyan-500 hover:bg-cyan-500/15 hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(0,240,212,0.15)]"
              : "bg-transparent border border-line text-text-secondary hover:text-text-primary hover:border-text-muted"
          }
          ${className}
        `}
      >
        {/* Shimmer effect */}
        <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        <span className="relative z-10">{children}</span>
      </Link>
    </motion.div>
  );
}
