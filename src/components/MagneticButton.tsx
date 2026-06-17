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
          relative inline-flex items-center gap-2 px-6 py-3 rounded-full
          font-mono text-xs tracking-[0.12em] uppercase
          transition-all duration-300
          ${
            variant === "primary"
              ? "bg-accent/10 border border-accent/30 text-accent hover:bg-accent/15 hover:border-accent/50"
              : "bg-transparent border border-line text-text-secondary hover:text-text-primary hover:border-text-muted"
          }
          ${className}
        `}
      >
        {children}
      </Link>
    </motion.div>
  );
}
