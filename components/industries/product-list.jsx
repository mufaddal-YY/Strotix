import Image from "next/image";
import Link from "next/link";
import { CheckCircleIcon, DownloadIcon } from "lucide-react";
import {
  FaBed,
  FaBottleDroplet,
  FaBoxOpen,
  FaBoxesStacked,
  FaBroom,
  FaDroplet,
  FaFillDrip,
  FaFlask,
  FaFlaskVial,
  FaGear,
  FaIndustry,
  FaKitMedical,
  FaLayerGroup,
  FaMicroscope,
  FaPills,
  FaPumpSoap,
  FaSeedling,
  FaShieldHalved,
  FaScrewdriverWrench,
  FaTable,
  FaUtensils,
  FaVial,
} from "react-icons/fa6";

import { CatalogDownloadButton } from "@/components/common/catalog-download";

const categoryIcons = {
  "Cleanroom Consumables": FaPumpSoap,
  "Stainless Steel Pharma Furniture": FaTable,
  "Laboratory Consumables": FaFlaskVial,
  "Packaging & Material Handling": FaBoxesStacked,
  Chemicals: FaFlask,
  Reagents: FaVial,
  Excipients: FaPills,
  "Medical Consumables": FaKitMedical,
  "Stainless Steel Hospital Furniture": FaBed,
  "Diagnostics & Lab Supplies": FaMicroscope,
  "Cleaning & Sanitation": FaPumpSoap,
  "Hygienic Cleaning Tools": FaBroom,
  "Stainless Steel Equipment": FaUtensils,
  "PPE & Safety": FaShieldHalved,
  "Packaging & Storage": FaBoxOpen,
  "Industrial Consumables": FaGear,
  "Stainless Steel Fabrication": FaIndustry,
  "Maintenance & Safety": FaScrewdriverWrench,
  "Technical Active Ingredients": FaSeedling,
  "Formulation Additives": FaFillDrip,
  "Solvents and Carriers": FaBottleDroplet,
  "Binders and Granulation Aids": FaLayerGroup,
  "Fillers and Diluents": FaBoxesStacked,
  "Stabilizers and Preservatives": FaShieldHalved,
  Adjuvants: FaDroplet,
  "Antifoaming Agents": FaFlask,
};

export function ProductList({ industry }) {
  return (
    <>
      <section className="bg-background px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.65fr)] lg:items-center lg:gap-16">
          <div data-reveal="left">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
              Product Catalogue
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-secondary sm:text-4xl">
              Sourcing support for {industry.title.toLowerCase()}.
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-7 text-secondary/70">
              {industry.intro}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {industry.highlights.map((highlight) => (
                <span
                  key={highlight}
                  className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-2 text-xs font-semibold text-secondary"
                >
                  <CheckCircleIcon
                    aria-hidden="true"
                    className="size-4 text-primary"
                  />
                  {highlight}
                </span>
              ))}
            </div>
            <CatalogDownloadButton
              className="mt-8 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85"
            >
              <DownloadIcon aria-hidden="true" className="size-4" />
              Download Full Catalogue
            </CatalogDownloadButton>
          </div>
          <div data-reveal="scale" className="relative min-h-96 overflow-hidden rounded-3xl bg-secondary/10">
            <Image
              src={industry.image}
              alt={industry.title}
              fill
              sizes="(max-width: 1024px) 100vw, 360px"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>
      </section>

      <section className="bg-secondary/5 px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div data-reveal>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
              Available Products
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-secondary sm:text-4xl">
              Explore product categories.
            </h2>
          </div>

          <div className="mt-9 grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
            {industry.categories.map((category, index) => {
              const Icon = categoryIcons[category.title] ?? FaBoxOpen;

              return (
                <article
                  key={category.title}
                  data-reveal
                  style={{ "--reveal-delay": `${index * 70}ms` }}
                  className="group overflow-hidden rounded-2xl border border-secondary/15 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl hover:shadow-secondary/10"
                >
                  <div className="relative aspect-video overflow-hidden bg-secondary/10">
                    <Image
                      src={category.image}
                      alt={category.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-linear-to-t from-secondary/35 via-transparent to-transparent"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-secondary text-white shadow-md shadow-secondary/15 transition-colors duration-300 group-hover:bg-primary">
                        <Icon aria-hidden="true" className="size-6" />
                      </div>
                      <h3 className="text-lg font-semibold tracking-tight text-secondary">
                        {category.title}
                      </h3>
                    </div>
                    <ul className="mt-6 space-y-3">
                      {category.products.map((product) => (
                        <li
                          key={product}
                          className="flex gap-3 text-sm leading-6 text-secondary/75"
                        >
                          <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
                          {product}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>

          <Link
            href="/industries"
            className="mt-9 inline-flex text-sm font-semibold text-secondary transition-colors hover:text-primary"
          >
            Back to all industries
          </Link>
        </div>
      </section>
    </>
  );
}
