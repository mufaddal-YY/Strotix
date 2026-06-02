import {
  ClipboardCheckIcon,
  GaugeIcon,
  LayersIcon,
  ShieldCheckIcon,
  TruckIcon,
  UsersIcon,
} from "lucide-react";

const features = [
  {
    title: "Quality-Controlled Supply",
    description:
      "Products sourced through verified manufacturers, distributors, and category-specific supply partners.",
    icon: ShieldCheckIcon,
  },
  {
    title: "Compliance-Aware Selection",
    description:
      "Support for GMP-aligned, ISO-certified, CE-certified, cleanroom-compatible, and industry-relevant product ranges.",
    icon: ClipboardCheckIcon,
  },
  {
    title: "Application-Focused Sourcing",
    description:
      "Products recommended based on actual usage conditions, operating environments, and technical requirements.",
    icon: GaugeIcon,
  },
  {
    title: "Flexible Volumes",
    description:
      "Support for bulk orders, recurring requirements, and controlled MOQs depending on client needs.",
    icon: LayersIcon,
  },
  {
    title: "Reliable Logistics",
    description:
      "Deliveries aligned with production schedules, maintenance cycles, project timelines, and facility requirements.",
    icon: TruckIcon,
  },
  {
    title: "Procurement Coordination",
    description:
      "Direct communication with purchase, QA, engineering, facility, hospital, and manufacturing teams.",
    icon: UsersIcon,
  },
];

export function WhyStrotix() {
  return (
    <section className="bg-background px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.45fr)] lg:items-start lg:gap-14">
        <div data-reveal="left">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Why Strotix
          </p>
          <h2 className="mt-4 max-w-xl text-3xl font-semibold tracking-tight text-secondary sm:text-4xl lg:text-5xl">
            A dependable procurement partner for plant-level requirements.
          </h2>
          <div className="mt-6 max-w-xl space-y-4 text-base leading-7 text-secondary/75">
            <p>
              Industrial procurement is rarely just about price. The right
              supply partner must understand product usage, compliance
              requirements, material specifications, delivery timelines, and
              the pressure of uninterrupted operations.
            </p>
            <p>
              Strotix brings sourcing intelligence, category knowledge, and
              execution reliability into every requirement.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {features.map(({ title, description, icon: Icon }, index) => (
            <article
              key={title}
              data-reveal
              style={{ "--reveal-delay": `${index * 70}ms` }}
              className="rounded-2xl bg-secondary p-5 text-secondary-foreground shadow-lg shadow-secondary/10 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/15">
                <Icon
                  aria-hidden="true"
                  className="size-5 text-primary"
                  strokeWidth={1.8}
                />
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-white/70">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
