import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Container } from "@/components/ui/Container";
import { company, formatAddressLines } from "@/data/company";
import { footerLinks } from "@/data/site";

export function Footer() {
  const addressLines = formatAddressLines();

  return (
    <footer className="border-t border-white/10 bg-navy text-white">
      <Container className="section-padding !py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <Logo variant="dark" />
            <p className="mt-4 text-sm font-semibold tracking-wide text-white/90">
              {company.legalName}
            </p>
            <p className="mt-2 text-sm text-white/55">
              Formerly {company.formerName}
            </p>
            <div className="mt-4 space-y-1 text-sm text-white/65">
              {addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white/45">
              Explore
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.slice(0, 4).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-teal-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white/45">
              Legal
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.slice(4).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-teal-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-12 border-t border-white/10 pt-6 text-sm text-white/45">
          © 2026 {company.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
