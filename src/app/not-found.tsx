import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex items-center justify-center">
      <div className="text-center px-6">
        {/* Glitch-style 404 */}
        <div className="relative mb-8">
          <span className="font-mono text-[8rem] md:text-[12rem] font-bold text-white/[0.03] leading-none select-none">
            404
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-mono text-6xl md:text-8xl font-bold text-cyan-500/20">
              404
            </span>
          </div>
        </div>

        <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">
          Signal not found
        </h1>
        <p className="text-text-secondary max-w-md mx-auto mb-8">
          The node you are looking for does not exist in this graph.
          It may have been moved, or it was never connected.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-cyan-500 font-mono text-xs tracking-wider uppercase hover:bg-cyan-500/10 transition-all duration-300"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
          Return to origin
        </Link>
      </div>
    </div>
  );
}
