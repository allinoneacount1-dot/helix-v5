import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex items-center justify-center">
      <div className="text-center px-6">
        <span className="font-mono text-6xl md:text-8xl font-bold text-accent/20 block mb-8">
          404
        </span>
        <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">
          Signal not found
        </h1>
        <p className="text-text-secondary max-w-md mx-auto mb-8">
          The node you are looking for does not exist in this graph.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-accent/30 bg-accent/5 text-accent font-mono text-xs tracking-wider uppercase hover:bg-accent/10 transition-all duration-300"
        >
          Return to origin
        </Link>
      </div>
    </div>
  );
}
