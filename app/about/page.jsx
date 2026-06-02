import { AboutHero } from "@/components/about/about-hero";
import { CompanyOverview } from "@/components/about/company-overview";
import { PageBanner } from "@/components/about/page-banner";
import { VisionMission } from "@/components/about/vision-mission";

export const metadata = {
  title: "About Strotix",
  description:
    "Learn about Strotix Industrial Solutions LLP and its industrial sourcing approach.",
};

export default function AboutPage() {
  return (
    <main>
      <PageBanner title="About Strotix" />
      <AboutHero />
      <CompanyOverview />
      <VisionMission />
    </main>
  );
}
