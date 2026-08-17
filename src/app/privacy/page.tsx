import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { privacyContent } from "@/data/legal/privacy";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for the diTrinity Healthcare corporate website.",
};

export default function PrivacyPage() {
  return (
    <div className="bg-surface pt-24 pb-16 sm:pt-28">
      <Container className="max-w-3xl">
        <p className="text-sm text-text-muted">
          <Link href="/" className="text-primary hover:underline">
            Home
          </Link>{" "}
          / Privacy Policy
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          {privacyContent.title}
        </h1>
        <p className="mt-2 text-sm text-text-muted">
          Last updated: {privacyContent.lastUpdated}
        </p>
        <div className="mt-10 space-y-8">
          {privacyContent.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-bold text-navy">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 40)}
                  className="mt-3 text-[15px] leading-relaxed text-text-muted"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </Container>
    </div>
  );
}
