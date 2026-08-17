import { Container } from "@/components/ui/Container";
import { trustStripItems } from "@/data/platform";

export function TrustStrip() {
  return (
    <section
      className="border-y border-navy/5 bg-white"
      aria-label="Platform characteristics"
    >
      <Container className="py-8 sm:py-10">
        <ul className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {trustStripItems.map((item) => (
            <li key={item.label} className="text-center lg:text-left">
              <p className="text-sm font-semibold text-navy sm:text-[15px]">
                {item.label}
              </p>
              <p className="mt-1 text-xs text-text-muted sm:text-sm">
                {item.detail}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
