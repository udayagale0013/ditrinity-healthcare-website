import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { PlatformOverview } from "@/components/PlatformOverview";
import { Solutions } from "@/components/Solutions";
import { PlatformCapabilities } from "@/components/PlatformCapabilities";
import { UserExperience } from "@/components/UserExperience";
import { IntegrationSection } from "@/components/IntegrationSection";
import { WhyDiTrinity } from "@/components/WhyDiTrinity";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <PlatformOverview />
      <Solutions />
      <PlatformCapabilities />
      <UserExperience />
      <IntegrationSection />
      <WhyDiTrinity />
      <About />
      <Contact />
    </>
  );
}
