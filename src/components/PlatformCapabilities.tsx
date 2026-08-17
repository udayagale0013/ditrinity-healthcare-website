import {
  Layers3,
  Settings2,
  MessageSquare,
  ShieldCheck,
  ChartNoAxesCombined,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  platformCapabilityGroups,
  type PlatformCapabilityGroup,
} from "@/data/platform";

const iconMap: Record<PlatformCapabilityGroup["icon"], LucideIcon> = {
  Layers3,
  Settings2,
  MessageSquare,
  ShieldCheck,
  ChartNoAxesCombined,
};

export function PlatformCapabilities() {
  return (
    <section
      id="platform"
      className="section-padding bg-teal-light/60"
      aria-labelledby="platform-heading"
    >
      <Container>
        <SectionHeading
          eyebrow="Capabilities"
          title="One platform. Multiple healthcare workflows."
          titleId="platform-heading"
          description="Shared platform services that support accounts, operations, communication, security and analytics across healthcare streams."
          align="center"
          className="mb-10 lg:mb-14"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {platformCapabilityGroups.map((group) => {
            const Icon = iconMap[group.icon];
            return (
              <article key={group.id} className="card-hover p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-navy">{group.title}</h3>
                <ul className="mt-4 space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2 text-sm text-text-muted"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
