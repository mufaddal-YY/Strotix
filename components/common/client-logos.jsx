import Image from "next/image";

const clientLogos = [
  {
    name: "Medspire",
    src: "/clientele/logo.jpeg",
    width: 1182,
    height: 662,
    className: "max-h-20",
  },
  {
    name: "AfriPhar",
    src: "/clientele/1763480199200.jpeg",
    width: 200,
    height: 200,
    className: "max-h-24",
  },
  {
    name: "Procuris",
    src: "/clientele/procurislogo.png.webp",
    width: 560,
    height: 465,
    className: "max-h-24",
  },
  {
    name: "IZZ Pharma",
    src: "/clientele/images-2.png",
    width: 402,
    height: 125,
    className: "max-h-14",
  },
  {
    name: "LIFEPharma",
    src: "/clientele/logo.png",
    width: 628,
    height: 147,
    className: "max-h-14",
  },
];

export function ClientLogos() {
  return (
    <section className="bg-white px-5 py-14 sm:px-8 sm:py-16 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div
          data-reveal
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Clientele
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-secondary sm:text-4xl">
            Trusted by teams that cannot afford supply uncertainty.
          </h2>
          <p className="mt-5 text-base leading-7 text-secondary/70">
            Strotix supports procurement teams with dependable sourcing,
            responsive coordination, and industry-aware execution.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {clientLogos.map((logo, index) => (
            <div
              key={logo.name}
              data-reveal="scale"
              style={{ "--reveal-delay": `${index * 70}ms` }}
              className="flex h-32 items-center justify-center rounded-2xl border border-secondary/10 bg-white px-5 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-lg hover:shadow-secondary/8"
            >
              <Image
                src={logo.src}
                alt={`${logo.name} logo`}
                width={logo.width}
                height={logo.height}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                className={`${logo.className} w-full object-contain`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
