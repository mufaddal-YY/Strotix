import Image from "next/image";
import {
  ClipboardCheckIcon,
  GlobeCheckIcon,
  PackageCheckIcon,
} from "lucide-react";

const services = [
  {
    title: "Product Supply",
    description:
      "Materials, equipment, consumables, raw materials, and operational products for multiple industrial sectors.",
    icon: PackageCheckIcon,
  },
  {
    title: "Global Sourcing",
    description:
      "Reliable sourcing support through verified manufacturers, distributors, and supply networks across India and export markets.",
    icon: GlobeCheckIcon,
  },
  {
    title: "Execution Support",
    description:
      "Coordination from requirement understanding to product identification, quotation, logistics, and delivery.",
    icon: ClipboardCheckIcon,
  },
];

export function WhatWeDo() {
  return (
    <section id="about" className="bg-background px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-3 lg:items-stretch lg:gap-14">
        <div data-reveal="left" className="lg:col-span-2">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Industrial Procurement. Built for Continuity.
          </p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-secondary sm:text-4xl lg:text-5xl">
            Sourcing support that keeps your operations moving.
          </h2>

          <div className="mt-6 max-w-4xl space-y-4 text-base leading-7 text-secondary/75">
            <p>
              Strotix operates at the intersection of procurement, compliance,
              and operational reliability. We do more than supply products. We
              help purchase teams, QA departments, engineering teams, hospitals,
              laboratories, and manufacturing units identify, source, and
              receive the right materials for their operational requirements.
            </p>
            <p>
              From cleanroom consumables and stainless steel pharma furniture
              to laboratory supplies, agrochemical raw materials, packaging
              products, safety equipment, and industrial consumables, Strotix
              brings product access and execution discipline into one dependable
              sourcing framework.
            </p>
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {services.map(({ title, description, icon: Icon }, index) => (
              <article
                key={title}
                data-reveal
                style={{ "--reveal-delay": `${index * 90}ms` }}
                className="rounded-2xl border border-secondary/10 bg-secondary/[0.035] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/45 hover:shadow-lg hover:shadow-secondary/8"
              >
                <Icon
                  aria-hidden="true"
                  className="size-6 text-primary"
                  strokeWidth={1.8}
                />
                <h3 className="mt-4 text-lg font-semibold text-secondary">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-secondary/70">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div data-reveal="scale" className="relative min-h-96 overflow-hidden rounded-3xl bg-secondary/10 lg:min-h-full">
          <Image
            src="/what we do.png"
            alt="Industrial procurement and sourcing support"
            fill
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-secondary/30 via-transparent to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
