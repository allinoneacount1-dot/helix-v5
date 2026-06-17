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
          "fixed top-0 left-0 right-0 z-20 transition-all duration-500",
          scrolled
            ? "bg-background/80 backdrop-blur-xl border-b border-line"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5 group">
              <svg viewBox="0 0 32 32" className="w-7 h-7">
                <path d="M16 2 L16 30" stroke="var(--accent)" strokeWidth="2" />
                <path d="M8 8 C8 8, 16 12, 16 16 C16 20, 24 24, 24 24" stroke="var(--violet)" strokeWidth="1.5" fill="none" />
                <path d="M24 8 C24 8, 16 12, 16 16 C16 20, 8 24, 8 24" stroke="var(--accent)" strokeWidth="1.5" fill="none" />
                <circle cx="16" cy="16" r="2" fill="var(--accent)" />
              </svg>
              <span className="font-mono text-sm tracking-[0.2em] uppercase text-text-primary">
                Helix
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-4 py-2 font-mono text-xs tracking-[0.15em] uppercase transition-colors duration-300",
                    pathname === link.href
                      ? "text-accent"
                      : "text-text-secondary hover:text-text-primary"
                  )}
                >
                  {link.label}
                  {pathname === link.href && (
                    <motion.div
                      layoutId="nav-active"
                      className="absolute bottom-0 left-4 right-4 h-px bg-accent"
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <Link
                href="/agents"
                className="hidden md:flex items-center gap-2 px-5 py-2 rounded-full border border-accent/30 bg-accent/5 text-accent font-mono text-xs tracking-wider uppercase hover:bg-accent/10 hover:border-accent/50 transition-all duration-300"
              >
                Enter
              </Link>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden relative w-8 h-8 flex items-center justify-center"
                aria-label="Toggle menu"
              >
                <div className="flex flex-col gap-1.5">
                  <span className={cn("w-5 h-px bg-text-primary transition-all duration-300", mobileOpen && "rotate-45 translate-y-[3.5px]")} />
                  <span className={cn("w-5 h-px bg-text-primary transition-all duration-300", mobileOpen && "-rotate-45 -translate-y-[3.5px]")} />
                </div>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-background/95 backdrop-blur-2xl md:hidden"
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
                      pathname === link.href ? "text-accent" : "text-text-secondary hover:text-text-primary"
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
                  className="mt-4 px-8 py-3 rounded-full border border-accent/30 text-accent font-mono text-sm tracking-wider uppercase"
                >
                  Enter
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
