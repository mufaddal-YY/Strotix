import { notFound } from "next/navigation";

import { IndustriesPageBanner } from "@/components/industries/page-banner";
import { ProductList } from "@/components/industries/product-list";
import { getIndustry, industries } from "@/lib/industries";

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const industry = getIndustry(slug);

  if (!industry) {
    return {};
  }

  return {
    title: `${industry.title} | Strotix`,
    description: industry.description,
  };
}

export default async function IndustryProductsPage({ params }) {
  const { slug } = await params;
  const industry = getIndustry(slug);

  if (!industry) {
    notFound();
  }

  return (
    <main>
      <IndustriesPageBanner title={industry.title} current={industry.title} />
      <ProductList industry={industry} />
    </main>
  );
}
