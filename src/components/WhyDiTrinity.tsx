import {
  HeartPulse,
  Layers3,
  Workflow,
  GitBranch,
  Building2,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { differentiators } from "@/data/differentiators";

const iconMap: Record<(typeof differentiators)[number]["icon"], LucideIcon> = {
  HeartPulse,
  Layers3,
  Workflow,
  GitBranch,
  Building2,
};

export function WhyDiTrinity() {
  return (
    <section
      className="section-padding bg-surface"
      aria-labelledby="why-heading"
    >
      <Container>
        <SectionHeading
          eyebrow="Why diTrinity Healthcare"
          title="Software shaped by healthcare operations"
          titleId="why-heading"
          description="Designed for laboratories, diagnostic centres, hospitals, specialists and healthcare networks that need reliable digital workflows."
          align="center"
          className="mb-10 lg:mb-14"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {differentiators.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <article
                key={item.id}
                className="card-hover p-6 lg:last:col-span-1 sm:last:col-span-2 lg:[&:nth-child(4)]:col-span-1"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-teal-light text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-text-muted">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
