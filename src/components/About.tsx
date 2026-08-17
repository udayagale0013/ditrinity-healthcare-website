import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { company, formatAddressLines } from "@/data/company";

export function About() {
  const addressLines = formatAddressLines();

  return (
    <section
      id="about"
      className="section-padding bg-white"
      aria-labelledby="about-heading"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 lg:items-start">
          <SectionHeading
            eyebrow="About"
            title="Building digital infrastructure for modern healthcare"
            titleId="about-heading"
            description="diTrinity Healthcare is focused on healthcare technology solutions that help healthcare organizations digitize workflows, connect operational processes and manage information across diagnostic and specialty-care environments."
          />
          <div className="card p-6 sm:p-8">
            <p className="text-xl font-bold text-navy">
              {company.name}
            </p>
            <p className="mt-3 text-sm font-semibold tracking-wide text-primary">
              {company.legalName}
            </p>
            <p className="mt-2 text-sm text-text-muted">
              Formerly {company.formerName}
            </p>
            <div className="mt-6 border-t border-navy/5 pt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                Address
              </p>
              {addressLines.map((line) => (
                <p key={line} className="mt-1 text-[15px] text-text">
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
