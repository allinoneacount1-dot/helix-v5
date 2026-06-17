"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Origin" },
  { href: "/agents", label: "Agents" },
  { href: "/knowledge", label: "Knowledge" },
  { href: "/manifesto", label: "Manifesto" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-void-900/80 backdrop-blur-xl border-b border-line"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="relative w-8 h-8">
                <svg viewBox="0 0 32 32" className="w-full h-full">
                  <path
                    d="M16 2 L16 30"
                    stroke="var(--cyan-500)"
                    strokeWidth="2"
                    className="transition-all duration-300 group-hover:stroke-[var(--cyan-400)]"
                  />
                  <path
                    d="M8 8 C8 8, 16 12, 16 16 C16 20, 24 24, 24 24"
                    stroke="var(--violet-500)"
                    strokeWidth="1.5"
                    fill="none"
                    className="transition-all duration-300 group-hover:stroke-[var(--violet-400)]"
                  />
                  <path
                    d="M24 8 C24 8, 16 12, 16 16 C16 20, 8 24, 8 24"
                    stroke="var(--cyan-500)"
                    strokeWidth="1.5"
                    fill="none"
                    className="transition-all duration-300 group-hover:stroke-[var(--cyan-400)]"
                  />
                  <circle cx="16" cy="16" r="2" fill="var(--cyan-500)" />
                </svg>
              </div>
              <span className="font-mono text-sm tracking-[0.2em] uppercase text-text-primary">
                Helix
              </span>
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-4 py-2 font-mono text-xs tracking-[0.15em] uppercase transition-colors duration-300",
                    pathname === link.href
                      ? "text-cyan-500"
                      : "text-text-secondary hover:text-text-primary"
                  )}
                >
                  {link.label}
                  {pathname === link.href && (
                    <motion.div
                      layoutId="nav-active"
                      className="absolute bottom-0 left-4 right-4 h-px bg-cyan-500"
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-4">
              <Link
                href="/agents"
                className="hidden md:flex items-center gap-2 px-5 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-cyan-500 font-mono text-xs tracking-wider uppercase hover:bg-cyan-500/10 hover:border-cyan-500/50 transition-all duration-300"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-[pulse-glow_2s_ease-in-out_infinite]" />
                Enter System
              </Link>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden relative w-8 h-8 flex items-center justify-center"
                aria-label="Toggle menu"
              >
                <div className="flex flex-col gap-1.5">
                  <span
                    className={cn(
                      "w-5 h-px bg-text-primary transition-all duration-300",
                      mobileOpen && "rotate-45 translate-y-[3.5px]"
                    )}
                  />
                  <span
                    className={cn(
                      "w-5 h-px bg-text-primary transition-all duration-300",
                      mobileOpen && "-rotate-45 -translate-y-[3.5px]"
                    )}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-void-900/95 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col items-center justify-center h-full gap-8">
              {links.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    onClick={handleNavClick}
                    className={cn(
                      "font-display text-3xl tracking-tight transition-colors",
                      pathname === link.href
                        ? "text-cyan-500"
                        : "text-text-secondary hover:text-text-primary"
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: links.length * 0.08, duration: 0.4 }}
              >
                <Link
                  href="/agents"
                  onClick={handleNavClick}
                  className="mt-4 px-8 py-3 rounded-full border border-cyan-500/30 text-cyan-500 font-mono text-sm tracking-wider uppercase"
                >
                  Enter System
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
