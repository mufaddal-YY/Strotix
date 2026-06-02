import { HiOutlineFlag, HiOutlineLightBulb } from "react-icons/hi2";

const statements = [
  {
    eyebrow: "Vision",
    title: "Our Vision",
    description:
      "To simplify industrial procurement by delivering quality-assured products, responsive service, and dependable supply chains that enable operational efficiency.",
    icon: HiOutlineLightBulb,
  },
  {
    eyebrow: "Mission",
    title: "Our Mission",
    description:
      "To become a trusted industrial solutions partner across India and global markets, recognized for reliability, compliance, and execution excellence.",
    icon: HiOutlineFlag,
  },
];

export function VisionMission() {
  return (
    <section className="bg-background px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div data-reveal className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Purpose & Direction
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-secondary sm:text-4xl">
            The principles guiding how we build long-term supply partnerships.
          </h2>
        </div>

        <div className="relative mt-12 grid gap-5 md:grid-cols-2 md:gap-10 lg:gap-16">
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-1/2 top-6 hidden w-px -translate-x-1/2 bg-primary/35 md:block"
          />
          {statements.map(({ eyebrow, title, description, icon: Icon }, index) => (
            <article
              key={title}
              data-reveal
              style={{ "--reveal-delay": `${index * 100}ms` }}
              className={`relative rounded-3xl border border-black/8 bg-white p-7 shadow-sm sm:p-8 ${
                index === 1 ? "md:ml-2 lg:ml-4" : "md:mr-2 lg:mr-4"
              }`}
            >
              <div className="flex size-14 items-center justify-center rounded-2xl border border-primary/45 bg-primary/8 text-primary">
                <Icon aria-hidden="true" className="size-7" strokeWidth={1.5} />
              </div>
              <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                {eyebrow}
              </p>
              <h3 className="mt-3 text-3xl font-semibold tracking-tight text-secondary">
                {title}
              </h3>
              <p className="mt-4 max-w-xl text-base leading-7 text-secondary/70">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
