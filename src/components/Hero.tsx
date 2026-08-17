import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { architectureStreams } from "@/data/platform";

function HeroNetworkVisual() {
  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-md lg:max-w-lg"
      aria-hidden="true"
    >
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-teal-light via-white to-primary/5" />
      <svg
        viewBox="0 0 400 400"
        className="relative h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2BAE9B" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#176B87" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        {/* Connection lines */}
        <g className="motion-safe:animate-pulse" style={{ animationDuration: "4s" }}>
          <line x1="200" y1="200" x2="200" y2="70" stroke="url(#lineGrad)" strokeWidth="2" />
          <line x1="200" y1="200" x2="330" y2="200" stroke="url(#lineGrad)" strokeWidth="2" />
          <line x1="200" y1="200" x2="200" y2="330" stroke="url(#lineGrad)" strokeWidth="2" />
          <line x1="200" y1="200" x2="70" y2="200" stroke="url(#lineGrad)" strokeWidth="2" />
          <line x1="200" y1="200" x2="292" y2="108" stroke="#5CC8C1" strokeWidth="1.5" opacity="0.4" />
          <line x1="200" y1="200" x2="292" y2="292" stroke="#5CC8C1" strokeWidth="1.5" opacity="0.4" />
          <line x1="200" y1="200" x2="108" y2="292" stroke="#5CC8C1" strokeWidth="1.5" opacity="0.4" />
          <line x1="200" y1="200" x2="108" y2="108" stroke="#5CC8C1" strokeWidth="1.5" opacity="0.4" />
        </g>

        {/* Center platform node */}
        <circle cx="200" cy="200" r="42" fill="#176B87" />
        <circle cx="200" cy="200" r="42" fill="none" stroke="#5CC8C1" strokeWidth="2" opacity="0.5" />
        <text
          x="200"
          y="196"
          textAnchor="middle"
          fill="white"
          fontSize="11"
          fontWeight="600"
          fontFamily="system-ui, sans-serif"
        >
          Shared
        </text>
        <text
          x="200"
          y="212"
          textAnchor="middle"
          fill="white"
          fontSize="11"
          fontWeight="600"
          fontFamily="system-ui, sans-serif"
        >
          Platform
        </text>

        {/* Four module nodes */}
        {[
          { x: 200, y: 70, label: "Pathology" },
          { x: 330, y: 200, label: "Radiology" },
          { x: 200, y: 330, label: "Oncology" },
          { x: 70, y: 200, label: "Cardiology" },
        ].map((node) => (
          <g key={node.label}>
            <rect
              x={node.x - 52}
              y={node.y - 22}
              width="104"
              height="44"
              rx="10"
              fill="white"
              stroke="#176B87"
              strokeWidth="1.5"
              strokeOpacity="0.2"
              filter="drop-shadow(0 2px 8px rgba(18,48,71,0.08))"
            />
            <circle cx={node.x - 34} cy={node.y} r="6" fill="#2BAE9B" />
            <text
              x={node.x + 4}
              y={node.y + 4}
              textAnchor="middle"
              fill="#123047"
              fontSize="11"
              fontWeight="600"
              fontFamily="system-ui, sans-serif"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
      <p className="sr-only">
        Abstract diagram showing a shared healthcare platform connected to{" "}
        {architectureStreams.join(", ")}.
      </p>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-surface pt-24 sm:pt-28 lg:pt-32"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(43,174,155,0.12),_transparent_50%),radial-gradient(ellipse_at_bottom_left,_rgba(23,107,135,0.08),_transparent_55%)]"
        aria-hidden="true"
      />
      <Container className="relative grid items-center gap-12 pb-16 lg:grid-cols-2 lg:gap-16 lg:pb-20">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/10 bg-white px-3 py-1 text-sm font-medium text-primary shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />
            Healthcare technology
          </p>
          <h1
            id="hero-heading"
            className="text-balance text-4xl font-extrabold tracking-tight text-navy sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
          >
            Digital Healthcare. Connected Workflows. Better Outcomes.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-text-muted">
            Healthcare technology solutions designed to connect clinical
            workflows, operational processes and patient experiences across
            diagnostic and specialty care.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="#solutions">Explore Solutions</Button>
            <Button href="#contact" variant="secondary">
              Talk to Us
            </Button>
          </div>
        </div>
        <HeroNetworkVisual />
      </Container>
    </section>
  );
}
