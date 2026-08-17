import {
  UserRound,
  Stethoscope,
  Syringe,
  ChartNoAxesCombined,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { userRoles } from "@/data/user-roles";

const iconMap: Record<(typeof userRoles)[number]["icon"], LucideIcon> = {
  UserRound,
  Stethoscope,
  Syringe,
  ChartNoAxesCombined,
};

export function UserExperience() {
  return (
    <section
      className="section-padding bg-white"
      aria-labelledby="experience-heading"
    >
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title="Built for the people in healthcare workflows"
          titleId="experience-heading"
          description="The platform supports patients, clinicians, collection teams and administrators with role-appropriate access and workflows. Capabilities vary by healthcare stream."
          align="center"
          className="mb-10 lg:mb-14"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {userRoles.map((role) => {
            const Icon = iconMap[role.icon];
            return (
              <article key={role.id} className="card-hover p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-teal-light text-teal">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-navy">{role.title}</h3>
                <ul className="mt-4 space-y-2">
                  {role.items.map((item) => (
                    <li key={item} className="text-sm text-text-muted">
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
