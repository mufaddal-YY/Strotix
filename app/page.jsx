import { HeroBanner } from "@/components/homepage/herobanner";
import { IndustriesWeServe } from "@/components/homepage/industries-we-serve";
import { TrustStrip } from "@/components/homepage/trust-strip";
import { WhatWeDo } from "@/components/homepage/what-we-do";
import { WhyStrotix } from "@/components/homepage/why-strotix";

export default function Home() {
  return (
    <main>
      <HeroBanner />
      <TrustStrip />
      <WhatWeDo />
      <IndustriesWeServe />
      <WhyStrotix />
    </main>
  );
}
