import {
  BadgeCheckIcon,
  FactoryIcon,
  GlobeIcon,
  MapPinIcon,
} from "lucide-react";

const trustPoints = [
  {
    label: "India-Based Industrial Sourcing Partner",
    icon: MapPinIcon,
  },
  {
    label: "Dubai Office for Global Business",
    icon: GlobeIcon,
  },
  {
    label: "ISO-Certified Supply Approach",
    icon: BadgeCheckIcon,
  },
  {
    label: "Serving Regulated & Non-Regulated Industries",
    icon: FactoryIcon,
  },
];

export function TrustStrip() {
  return (
    <section
      aria-label="Strotix business strengths"
      className="border-t border-white/10 bg-secondary px-5 py-6 text-secondary-foreground sm:px-8 lg:px-10"
    >
      <div className="mx-auto grid max-w-7xl gap-y-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-0">
        {trustPoints.map(({ label, icon: Icon }, index) => (
          <div
            key={label}
            data-reveal
            style={{ "--reveal-delay": `${index * 80}ms` }}
            className={`flex items-center gap-3 px-3 py-1 lg:px-5 ${
              index > 0 ? "lg:border-l lg:border-white/15" : ""
            }`}
          >
            <Icon
              aria-hidden="true"
              className="size-5 shrink-0 text-primary"
              strokeWidth={1.8}
            />
            <p className="text-sm font-medium leading-5 text-white/90">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
