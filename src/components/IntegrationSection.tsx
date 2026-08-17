import { Cloud, GitBranch } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { integrationCategories } from "@/data/platform";

export function IntegrationSection() {
  return (
    <section
      className="section-padding bg-navy text-white"
      aria-labelledby="integration-heading"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-teal-accent">
              <GitBranch className="h-6 w-6" aria-hidden="true" />
            </div>
            <SectionHeading
              light
              titleId="integration-heading"
              title="Built for connected healthcare ecosystems"
              description="Designed to connect cloud-hosted applications, APIs, healthcare systems, diagnostic equipment, communication channels and payment services — at a capability level, without locking you to a single presentation of vendors."
            />
          </div>

          <div>
            <ol className="space-y-0">
              {integrationCategories.map((category, index) => (
                <li key={category.label} className="relative flex gap-4 pb-6 last:pb-0">
                  {index < integrationCategories.length - 1 ? (
                    <span
                      className="absolute left-[15px] top-8 bottom-0 w-px bg-white/15"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-teal-accent/40 bg-navy text-teal-accent">
                    {index === 0 ? (
                      <Cloud className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-accent" />
                    )}
                  </span>
                  <div className="pt-0.5">
                    <p className="font-semibold text-white">{category.label}</p>
                    <p className="mt-0.5 text-sm text-white/65">
                      {category.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
