import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import {
  FaFlaskVial,
  FaHospital,
  FaIndustry,
  FaSeedling,
  FaUtensils,
} from "react-icons/fa6";

const industries = [
  {
    id: "pharmaceutical",
    title: "Pharmaceutical & Cleanroom",
    description:
      "GMP-aligned consumables, SS304 and SS316 fabrication, cleanroom-compatible materials, lab supplies, packaging, chemicals, reagents, and excipients.",
    cta: "Explore Pharma Solutions",
    image: "/pharmaceutical.png",
    href: "/industries/pharmaceutical-cleanroom",
    icon: FaFlaskVial,
  },
  {
    id: "healthcare",
    title: "Healthcare & Hospitals",
    description:
      "Medical consumables, stainless steel hospital furniture, diagnostics supplies, cleaning products, and sanitation materials for patient-facing and operational environments.",
    cta: "Explore Healthcare Supplies",
    image: "/healthcare.png",
    href: "/industries/healthcare-hospitals",
    icon: FaHospital,
  },
  {
    id: "food-processing",
    title: "Food Processing & Packaging",
    description:
      "Hygienic cleaning tools, stainless steel equipment, PPE, safety products, food-grade containers, HDPE bottles, crates, and sealing consumables.",
    cta: "Explore Food Processing Supplies",
    image: "/food-processing.png",
    href: "/industries/food-processing-packaging",
    icon: FaUtensils,
  },
  {
    id: "manufacturing",
    title: "Engineering & Industrial Manufacturing",
    description:
      "Industrial consumables, stainless steel fabrication, maintenance products, safety supplies, spill control kits, containers, crates, and storage products.",
    cta: "Explore Industrial Supplies",
    image: "/manufacturing.png",
    href: "/industries/engineering-manufacturing",
    icon: FaIndustry,
  },
  {
    id: "agrochemical",
    title: "Agrochemical Raw Materials",
    description:
      "Technical active ingredients, formulation additives, solvents, binders, fillers, stabilizers, adjuvants, and antifoaming agents for crop protection and formulation manufacturing.",
    cta: "Explore Agrochemical Materials",
    image: "/agrochem.png",
    href: "/industries/agrochemical-raw-materials",
    icon: FaSeedling,
  },
];

export function IndustriesWeServe() {
  return (
    <section className="relative isolate overflow-clip bg-secondary bg-fixed px-5 py-16 text-secondary-foreground sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div data-reveal className="mx-auto flex w-full flex-col items-center text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Industries We Serve
          </p>
          <h2 className="mt-4 w-full text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Supplying industries where quality, timing, and reliability matter.
          </h2>
          <div className="mt-6 w-full max-w-5xl space-y-4 text-base leading-7 text-white/70">
            <p>
              Every industry has a different operating environment.
              Pharmaceutical plants need traceability and cleanroom
              compatibility. Hospitals need sanitation and durability. Food
              processing units need hygiene-focused materials. Manufacturing
              facilities need long-service industrial products. Agrochemical
              companies need consistent raw material supply.
            </p>
            <p>
              Strotix adapts its sourcing approach to the realities of each
              sector.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-8 lg:mt-20 lg:gap-24 lg:pb-24">
          {industries.map((industry) => {
            const Icon = industry.icon;

            return (
              <article
                id={industry.id}
                key={industry.id}
                data-reveal="scale"
                className="group grid w-full overflow-hidden rounded-2xl border border-white/15 bg-white text-secondary shadow-2xl shadow-black/15 transition-transform duration-500 hover:-translate-y-1 sm:grid-cols-[minmax(180px,0.9fr)_minmax(0,1.6fr)] lg:h-[420px] lg:w-[75vw] lg:max-w-[1440px]"
              >
                <div className="relative min-h-56 sm:min-h-full">
                  <Image
                    src={industry.image}
                    alt={industry.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 35vw, 240px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-between p-6">
                  <div>
                    <div className="flex size-12 items-center justify-center rounded-md border border-secondary bg-white text-secondary">
                      <Icon aria-hidden="true" className="size-5" />
                    </div>
                    <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-primary">
                      Industry
                    </p>
                    <h3 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
                      {industry.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-secondary/70">
                      {industry.description}
                    </p>
                  </div>
                  <Link
                    href={industry.href}
                    className="mt-6 inline-flex h-11 w-fit items-center gap-2 rounded-lg border border-secondary px-4 text-sm font-semibold text-secondary transition-colors hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                  >
                    {industry.cta}
                    <ArrowUpRightIcon aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
