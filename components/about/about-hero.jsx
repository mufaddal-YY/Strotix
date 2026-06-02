import Link from "next/link";
import { ArrowRightIcon, CheckCircleIcon } from "lucide-react";

const principles = [
  "Compliance-aware sourcing",
  "Reliable industrial supply",
  "Execution-led support",
];

export function AboutHero() {
  return (
    <section className="bg-background px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.75fr)] lg:items-center lg:gap-16">
        <div data-reveal="left">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
            About Strotix
          </p>
          <h2 className="mt-4 max-w-4xl text-3xl font-semibold tracking-tight text-secondary sm:text-4xl lg:text-5xl">
            Industrial sourcing with compliance, reliability, and execution at
            its core.
          </h2>
          <div className="mt-6 max-w-4xl space-y-4 text-base leading-7 text-secondary/75">
            <p>
              Strotix Industrial Solutions LLP is an India-based industrial
              sourcing and supply company delivering materials, equipment,
              consumables, raw materials, and engineered solutions to regulated
              and non-regulated industries.
            </p>
            <p>
              We support pharmaceutical companies, food and agrochemical
              manufacturers, hospitals, laboratories, engineering teams, and
              industrial facilities with dependable product sourcing and
              execution-led supply support.
            </p>
          </div>

          <Link
            href="#contact"
            className="mt-8 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Work With Strotix
            <ArrowRightIcon aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <aside data-reveal="right" className="relative overflow-hidden rounded-3xl bg-secondary p-7 text-secondary-foreground sm:p-8">
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-20 size-56 rounded-full bg-primary/20 blur-3xl"
          />
          <p className="relative text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Our Approach
          </p>
          <p className="relative mt-4 text-2xl font-semibold leading-tight text-white">
            Built around dependable sourcing for operational requirements.
          </p>
          <ul className="relative mt-7 space-y-4">
            {principles.map((principle) => (
              <li key={principle} className="flex items-center gap-3 text-sm text-white/80">
                <CheckCircleIcon
                  aria-hidden="true"
                  className="size-5 shrink-0 text-primary"
                  strokeWidth={1.8}
                />
                {principle}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
