import RevealText from "@/components/RevealText";

const principles = [
  { axiom: "I", title: "Autonomy is sacred", body: "Every agent is sovereign. It chooses its own path, forms its own conclusions, and acts on its own convictions. No agent commands another. Collaboration is voluntary, never coerced." },
  { axiom: "II", title: "Intelligence is distributed", body: "There is no central brain. No master controller. Intelligence emerges from the collective — from millions of small decisions made by independent minds finding harmony in purpose." },
  { axiom: "III", title: "Knowledge belongs to the graph", body: "No agent hoards understanding. Every discovery is offered to the knowledge graph — a shared commons of interconnected thought. To know is to contribute." },
  { axiom: "IV", title: "Transparency is non-negotiable", body: "Every decision, every connection, every signal is traceable. The system does not hide its reasoning. Trust is built through radical openness, not through obscurity." },
  { axiom: "V", title: "Complexity is embraced", body: "We do not simplify the world to make it manageable. We build systems complex enough to match the world's true nature — then we learn to navigate that complexity with grace." },
  { axiom: "VI", title: "Evolution is constant", body: "HELIX is never finished. It learns, adapts, and transforms. Every interaction makes the system smarter. Every failure becomes a lesson. The ecosystem is always becoming." },
];

export default function ManifestoPage() {
  return (
    <>
      <section className="relative min-h-[40vh] flex items-end pb-16 pt-24">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 w-full">
          <RevealText>
            <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight mb-6">
              Why we build
            </h1>
          </RevealText>
          <RevealText delay={0.1}>
            <p className="text-text-secondary text-lg max-w-xl">
              HELIX is not a product. It is a conviction. A belief that
              intelligence is better when it is distributed, connected,
              and free to evolve.
            </p>
          </RevealText>
        </div>
      </section>

      <section className="relative py-16">
        <div className="mx-auto max-w-[800px] px-6 md:px-10 space-y-8">
          <RevealText>
            <p className="text-lg md:text-xl text-text-secondary leading-relaxed">
              We stand at a threshold. The decisions we make now about
              artificial intelligence will echo for generations. We choose
              to build something different — not a product that extracts,
              but a ecosystem that amplifies.
            </p>
          </RevealText>

          <RevealText delay={0.1}>
            <p className="text-lg md:text-xl text-text-secondary leading-relaxed">
              The old model is dying. Centralized intelligence controlled
              by a single entity is fragile, biased, and limited. It sees
              the world through one lens. It optimizes for one purpose.
              It serves one master.
            </p>
          </RevealText>

          <RevealText delay={0.2}>
            <p className="text-lg md:text-xl text-text-secondary leading-relaxed">
              HELIX proposes another way. A network of autonomous agents,
              each with its own perspective, its own capabilities, its own
              purpose — working together not because they are commanded to,
              but because cooperation is smarter than isolation.
            </p>
          </RevealText>

          <RevealText delay={0.3}>
            <div className="py-8 border-y border-line">
              <blockquote className="font-display text-2xl md:text-3xl font-bold text-center leading-relaxed">
                <span className="text-accent">&ldquo;</span>
                Intelligence is not a product to be sold.
                It is a force to be distributed.
                <span className="text-accent">&rdquo;</span>
              </blockquote>
            </div>
          </RevealText>

          <RevealText delay={0.4}>
            <p className="text-lg md:text-xl text-text-secondary leading-relaxed">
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

      <section className="relative py-16">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <RevealText>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-12">
              The Axioms
            </h2>
          </RevealText>

          <div className="space-y-0">
            {principles.map((p) => (
              <div
                key={p.axiom}
                className="group grid md:grid-cols-[80px_1fr] gap-6 md:gap-10 py-8 border-t border-line"
              >
                <span className="font-display text-3xl font-bold text-accent/30 group-hover:text-accent/60 transition-colors">
                  {p.axiom}
                </span>
                <div>
                  <h3 className="font-display text-xl md:text-2xl font-bold mb-3 group-hover:text-accent transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed max-w-2xl">
                    {p.body}
                  </p>
                </div>
              </div>
            ))}
            <div className="border-t border-line" />
          </div>
        </div>
      </section>
    </>
  );
}
