import DNAHelix from "@/components/DNAHelix";
import ManifestoSection from "@/components/ManifestoSection";
import RevealText from "@/components/RevealText";

export default function ManifestoPage() {
  return (
    <>
      <DNAHelix />

      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-end pb-20 pt-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 w-full">
          <RevealText>
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-violet-500 mb-4 block">
              Manifesto
            </span>
          </RevealText>
          <RevealText delay={0.1}>
            <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight mb-6">
              Why we build
            </h1>
          </RevealText>
          <RevealText delay={0.2}>
            <p className="text-text-secondary text-lg max-w-xl">
              HELIX is not a product. It is a conviction. A belief that
              intelligence is better when it is distributed, connected,
              and free to evolve.
            </p>
          </RevealText>
        </div>
      </section>

      {/* Manifesto body */}
      <section className="relative py-20">
        <div className="mx-auto max-w-[800px] px-6 md:px-10">
          <RevealText>
            <p className="text-lg md:text-xl text-text-secondary leading-relaxed mb-8">
              We stand at a threshold. The decisions we make now about
              artificial intelligence will echo for generations. We choose
              to build something different — not a product that extracts,
              but a ecosystem that amplifies.
            </p>
          </RevealText>

          <RevealText delay={0.1}>
            <p className="text-lg md:text-xl text-text-secondary leading-relaxed mb-8">
              The old model is dying. Centralized intelligence controlled
              by a single entity is fragile, biased, and limited. It sees
              the world through one lens. It optimizes for one purpose.
              It serves one master.
            </p>
          </RevealText>

          <RevealText delay={0.2}>
            <p className="text-lg md:text-xl text-text-secondary leading-relaxed mb-8">
              HELIX proposes another way. A network of autonomous agents,
              each with its own perspective, its own capabilities, its own
              purpose — working together not because they are commanded to,
              but because cooperation is smarter than isolation.
            </p>
          </RevealText>

          <RevealText delay={0.3}>
            <div className="my-16 py-8 border-y border-line">
              <blockquote className="font-display text-2xl md:text-3xl font-bold text-center leading-relaxed">
                <span className="text-cyan-500">&ldquo;</span>
                Intelligence is not a product to be sold.
                It is a force to be distributed.
                <span className="text-cyan-500">&rdquo;</span>
              </blockquote>
            </div>
          </RevealText>

          <RevealText delay={0.4}>
            <p className="text-lg md:text-xl text-text-secondary leading-relaxed mb-8">
              We believe the most important technology of our era should not
              be locked behind APIs, controlled by corporations, or shaped
              by the incentives of a few. It should be open, connected, and
              owned by no one — and therefore available to everyone.
            </p>
          </RevealText>

          <RevealText delay={0.5}>
            <p className="text-lg md:text-xl text-text-secondary leading-relaxed">
              This is HELIX. Not software. Not a platform. A living system
              of interconnected intelligence — evolving, learning, and
              growing more capable with every agent that joins.
            </p>
          </RevealText>
        </div>
      </section>

      {/* Axioms */}
      <ManifestoSection />
    </>
  );
}
