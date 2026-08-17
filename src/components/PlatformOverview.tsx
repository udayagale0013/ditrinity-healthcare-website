import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { architectureStreams } from "@/data/platform";

export function PlatformOverview() {
  return (
    <section
      id="platform-overview"
      className="section-padding bg-surface"
      aria-labelledby="platform-overview-heading"
    >
      <Container>
        <SectionHeading
          eyebrow="Platform"
          title="Technology that understands healthcare workflows"
          titleId="platform-overview-heading"
          description="diTrinity Healthcare focuses on digitizing healthcare operations and connecting workflows across diagnostic and specialty-care domains on a shared platform."
          align="center"
          className="mb-12 lg:mb-16"
        />

        <div className="mx-auto max-w-3xl">
          {/* Desktop horizontal architecture */}
          <div className="hidden md:block" aria-hidden="true">
            <div className="flex justify-center">
              <div className="rounded-card border border-primary/15 bg-primary px-6 py-3 text-center text-sm font-semibold text-white shadow-card">
                diTrinity Healthcare
              </div>
            </div>
            <div className="mx-auto h-8 w-px bg-primary/25" />
            <div className="relative">
              <div className="absolute left-[12.5%] right-[12.5%] top-0 h-px bg-primary/20" />
              <div className="grid grid-cols-4 gap-3">
                {architectureStreams.map((stream) => (
                  <div key={stream} className="flex flex-col items-center">
                    <div className="h-4 w-px bg-primary/20" />
                    <div className="card w-full px-3 py-4 text-center text-sm font-semibold text-navy">
                      {stream}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mx-auto mt-2 flex h-8 justify-center">
              <div className="w-px bg-primary/25" />
            </div>
            <div className="flex justify-center">
              <div className="rounded-card border border-teal/30 bg-teal-light px-6 py-3 text-center text-sm font-semibold text-primary">
                Shared Platform
              </div>
            </div>
            <div className="mx-auto h-8 w-px bg-primary/25" />
            <div className="flex justify-center">
              <div className="rounded-card border border-navy/10 bg-white px-6 py-3 text-center text-sm font-medium text-text-muted shadow-card">
                Patients / Providers / Healthcare Operations
              </div>
            </div>
          </div>

          {/* Mobile vertical architecture */}
          <div className="flex flex-col items-center gap-0 md:hidden" aria-hidden="true">
            <div className="w-full rounded-card border border-primary/15 bg-primary px-4 py-3 text-center text-sm font-semibold text-white">
              diTrinity Healthcare
            </div>
            <div className="h-6 w-px bg-primary/25" />
            <div className="grid w-full gap-2">
              {architectureStreams.map((stream) => (
                <div
                  key={stream}
                  className="card px-4 py-3 text-center text-sm font-semibold text-navy"
                >
                  {stream}
                </div>
              ))}
            </div>
            <div className="h-6 w-px bg-primary/25" />
            <div className="w-full rounded-card border border-teal/30 bg-teal-light px-4 py-3 text-center text-sm font-semibold text-primary">
              Shared Platform
            </div>
            <div className="h-6 w-px bg-primary/25" />
            <div className="w-full rounded-card border border-navy/10 bg-white px-4 py-3 text-center text-sm font-medium text-text-muted">
              Patients / Providers / Healthcare Operations
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
