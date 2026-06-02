import { IndustryGrid } from "@/components/industries/industry-grid";
import { IndustriesPageBanner } from "@/components/industries/page-banner";

export const metadata = {
  title: "Industries | Strotix",
  description:
    "Explore industry-specific industrial sourcing and supply solutions from Strotix.",
};

export default function IndustriesPage() {
  return (
    <main>
      <IndustriesPageBanner title="Industries We Serve" />
      <IndustryGrid />
    </main>
  );
}
