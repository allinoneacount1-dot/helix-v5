"use client";

import Link from "next/link";

const footerLinks = [
  {
    title: "System",
    links: [
      { label: "Agents", href: "/agents" },
      { label: "Knowledge", href: "/knowledge" },
      { label: "Manifesto", href: "/manifesto" },
    ],
  },
  {
    title: "Protocol",
    links: [
      { label: "Documentation", href: "#" },
      { label: "Whitepaper", href: "#" },
      { label: "GitHub", href: "#" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Twitter / X", href: "#" },
      { label: "Discord", href: "#" },
      { label: "Blog", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line bg-void-900">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <svg viewBox="0 0 32 32" className="w-6 h-6">
                <path d="M16 2 L16 30" stroke="var(--cyan-500)" strokeWidth="2" />
                <path
                  d="M8 8 C8 8, 16 12, 16 16 C16 20, 24 24, 24 24"
                  stroke="var(--violet-500)"
                  strokeWidth="1.5"
                  fill="none"
                />
                <path
                  d="M24 8 C24 8, 16 12, 16 16 C16 20, 8 24, 8 24"
                  stroke="var(--cyan-500)"
                  strokeWidth="1.5"
                  fill="none"
                />
                <circle cx="16" cy="16" r="2" fill="var(--cyan-500)" />
              </svg>
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-text-secondary">
                Helix
              </span>
            </Link>
            <p className="text-sm text-text-muted leading-relaxed max-w-[240px]">
              The operating system of a digital civilization. An agent
              ecosystem that thinks, connects, and evolves.
            </p>
          </div>

          {/* Link Columns */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="font-mono text-[10px] tracking-[0.2em] uppercase text-text-muted mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-secondary hover:text-cyan-500 transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-6 border-t border-line flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[10px] tracking-wider text-text-muted uppercase">
            &copy; {new Date().getFullYear()} Helix Protocol. All rights
            reserved.
          </p>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-[pulse-glow_2s_ease-in-out_infinite]" />
            <span className="font-mono text-[10px] tracking-wider text-text-muted uppercase">
              System Operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
