import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SolutionCard } from "@/components/SolutionCard";
import { solutions } from "@/data/solutions";

export function Solutions() {
  return (
    <section
      id="solutions"
      className="section-padding bg-white"
      aria-labelledby="solutions-heading"
    >
      <Container>
        <SectionHeading
          eyebrow="Solutions"
          title="Healthcare streams built for real operations"
          titleId="solutions-heading"
          description="Four specialty-focused solutions sharing a common platform for laboratories, diagnostic centres, hospitals and specialty care networks."
          className="mb-10 lg:mb-14"
        />
        <div className="grid gap-6 sm:grid-cols-2">
          {solutions.map((solution) => (
            <SolutionCard key={solution.id} solution={solution} />
          ))}
        </div>
      </Container>
    </section>
  );
}
