import Image from "next/image";
import {
  PackageSearchIcon,
  ShieldCheckIcon,
  WorkflowIcon,
} from "lucide-react";

const overviewPoints = [
  {
    title: "Understand",
    description: "Requirements, usage, and specifications.",
    icon: PackageSearchIcon,
  },
  {
    title: "Coordinate",
    description: "Suitable supply partners and timelines.",
    icon: WorkflowIcon,
  },
  {
    title: "Deliver",
    description: "Usable materials with execution discipline.",
    icon: ShieldCheckIcon,
  },
];

export function CompanyOverview() {
  return (
    <section className="bg-secondary px-5 py-16 text-secondary-foreground sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(300px,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-14">
        <div data-reveal="scale" className="relative min-h-[640px] overflow-hidden rounded-3xl border border-white/15 bg-white/10">
          <div className="absolute inset-0">
            <Image
              src="/about us.jpg"
              alt="Professional partnership discussion in a healthcare setting"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-secondary/80 via-secondary/10 to-transparent"
            />
          </div>

          <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-primary/35 bg-secondary/95 p-5 shadow-2xl shadow-black/20 backdrop-blur sm:inset-x-8 sm:bottom-8 sm:p-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Sourcing Framework
            </p>
            <p className="mt-3 max-w-md text-xl font-semibold leading-snug text-white">
              Product access backed by specification clarity and disciplined
              execution.
            </p>
          </div>
        </div>

        <div data-reveal="right">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Company Overview
          </p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            We go beyond supplying products.
          </h2>
          <div className="mt-6 space-y-4 text-base leading-7 text-white/72">
            <p>
              Strotix was built to simplify industrial procurement for
              businesses that cannot afford delays, mismatched products,
              unreliable supply, or repeated vendor follow-ups.
            </p>
            <p>
              Our role begins with understanding the requirement. We help
              clients identify the right product, confirm the right
              specification, coordinate with suitable supply partners, and
              ensure that the material reaches the facility on time and in
              usable condition.
            </p>
            <p>
              For pharmaceutical and cleanroom environments, this may mean
              GMP-aligned consumables, SS304 and SS316 furniture, validated lab
              supplies, and cleanroom-compatible materials. For hospitals, it
              may mean durable stainless steel furniture, medical consumables,
              diagnostics supplies, and sanitation products. For food
              processing and manufacturing units, it may mean hygiene-focused
              tools, storage systems, safety products, packaging supplies, and
              maintenance consumables.
            </p>
            <p>
              For agrochemical businesses, Strotix supplies raw materials that
              support formulation manufacturing, repacking, and crop protection
              applications across India and export markets.
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {overviewPoints.map(({ title, description, icon: Icon }, index) => (
              <div
                key={title}
                data-reveal
                style={{ "--reveal-delay": `${index * 90}ms` }}
                className="border-l-2 border-primary bg-white/5 px-4 py-4 transition-colors duration-300 hover:bg-white/10"
              >
                <Icon
                  aria-hidden="true"
                  className="size-5 text-primary"
                  strokeWidth={1.8}
                />
                <h3 className="mt-3 text-sm font-semibold text-white">{title}</h3>
                <p className="mt-1 text-xs leading-5 text-white/60">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
