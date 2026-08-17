import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/ContactForm";
import { company, formatAddressLines, hasEmail, hasPhone } from "@/data/company";

export function Contact() {
  const addressLines = formatAddressLines();

  return (
    <section
      id="contact"
      className="section-padding bg-teal-light/50"
      aria-labelledby="contact-heading"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Let's build better healthcare workflows."
              titleId="contact-heading"
              description="Tell us about your organization and the healthcare area you would like to discuss. We will follow up with a conversation."
            />
            <div className="mt-8 space-y-3 text-[15px] text-text-muted">
              <p className="font-semibold text-navy">{company.name}</p>
              <p>{company.legalName}</p>
              {addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
              {hasEmail() ? (
                <p>
                  <a
                    href={`mailto:${company.email}`}
                    className="font-medium text-primary hover:underline"
                  >
                    {company.email}
                  </a>
                </p>
              ) : null}
              {hasPhone() ? (
                <p>
                  <a
                    href={`tel:${company.phone}`}
                    className="font-medium text-primary hover:underline"
                  >
                    {company.phone}
                  </a>
                </p>
              ) : null}
            </div>
          </div>
          <div className="card p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
