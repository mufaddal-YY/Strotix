import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { industries } from "@/lib/industries";

export function IndustryGrid() {
  return (
    <section className="bg-background px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div data-reveal>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Industrial Verticals
          </p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-secondary sm:text-4xl lg:text-5xl">
            Products and sourcing support built around each operating environment.
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-7 text-secondary/70">
            Browse our industry-specific product ranges and find the materials,
            equipment, consumables, and raw materials relevant to your facility.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {industries.map((industry, index) => (
            <article
              key={industry.slug}
              data-reveal
              style={{ "--reveal-delay": `${index * 80}ms` }}
              className="group grid min-h-72 overflow-hidden rounded-3xl border border-secondary/10 bg-white shadow-sm transition-shadow hover:shadow-xl hover:shadow-secondary/10 sm:grid-cols-[minmax(150px,0.75fr)_minmax(0,1.25fr)]"
            >
              <div className="relative min-h-56 overflow-hidden sm:min-h-full">
                <Image
                  src={industry.image}
                  alt={industry.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 280px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                    Industry
                  </p>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-secondary">
                    {industry.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-secondary/65">
                    {industry.description}
                  </p>
                </div>
                <Link
                  href={`/industries/${industry.slug}`}
                  className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-secondary"
                >
                  See All Products
                  <ArrowRightIcon aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
