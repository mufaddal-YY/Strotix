"use client";

import { useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, DownloadIcon, MoveRightIcon } from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { CatalogDownloadButton } from "@/components/common/catalog-download";

const industries = [
  {
    title: "Pharmaceutical",
    image: "/pharmaceutical.png",
    href: "/industries/pharmaceutical-cleanroom",
  },
  {
    title: "Healthcare",
    image: "/healthcare.png",
    href: "/industries/healthcare-hospitals",
  },
  {
    title: "Food Processing",
    image: "/food-processing.png",
    href: "/industries/food-processing-packaging",
  },
  {
    title: "Industrial Manufacturing",
    image: "/manufacturing.png",
    href: "/industries/engineering-manufacturing",
  },
  {
    title: "Agrochemicals",
    image: "/agrochem.png",
    href: "/industries/agrochemical-raw-materials",
  },
];

export function HeroBanner() {
  const [autoplayPlugin] = useState(() =>
    Autoplay({ delay: 5000, stopOnInteraction: false })
  );

  return (
    <section data-hero-banner className="relative h-screen min-h-[640px] overflow-hidden bg-[#111d3d] text-secondary-foreground">
      <Carousel
        opts={{ align: "start", loop: true }}
        plugins={[autoplayPlugin]}
        className="h-full [&_[data-slot=carousel-content]]:h-full [&_[data-slot=carousel-content]>div]:h-full"
      >
        <CarouselContent className="ml-0 h-full">
          {industries.map((industry) => (
            <CarouselItem
              key={industry.title}
              className="relative h-full basis-full pl-0"
            >
              <Image
                src={industry.image}
                alt={industry.title}
                fill
                priority={industry.title === "Pharmaceutical"}
                sizes="100vw"
                className="hero-slide-image object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-r from-[#111d3d]/95 via-[#111d3d]/75 to-[#111d3d]/35"
              />
              <Link
                href={industry.href}
                className="absolute bottom-8 right-5 z-20 inline-flex items-center gap-3 text-right text-base font-semibold text-primary transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:bottom-10 sm:right-8 sm:text-lg lg:right-10"
              >
                {industry.title}
                <ArrowRightIcon aria-hidden="true" className="size-5" />
              </Link>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious
          size="icon-lg"
          className="bottom-8 left-5 top-auto z-30 translate-y-0 border-white/25 bg-white/10 text-white hover:bg-primary hover:text-white disabled:opacity-30 sm:bottom-10 sm:left-8 lg:left-10"
        />
        <CarouselNext
          size="icon-lg"
          className="bottom-8 left-17 right-auto top-auto z-30 translate-y-0 border-white/25 bg-white/10 text-white hover:bg-primary hover:text-white disabled:opacity-30 sm:bottom-10 sm:left-20 lg:left-22"
        />
      </Carousel>

      <div className="pointer-events-none absolute inset-0 z-10 flex items-center px-5 sm:px-8 lg:px-10">
        <div className="mx-auto w-full max-w-7xl">
          <div data-hero-content className="max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-primary">
              Industries We Serve
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-7xl">
              Delivering performance, ensuring reliability
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-white/75 sm:text-lg">
              Serving Pharmaceutical <span className="text-primary">•</span>{" "}
              Healthcare <span className="text-primary">•</span> Food Processing{" "}
              <span className="text-primary">•</span> Industrial Manufacturing{" "}
              <span className="text-primary">•</span> Agrochemicals
            </p>

            <div className="pointer-events-auto mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/#contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Enquire Now
                <MoveRightIcon aria-hidden="true" className="size-4" />
              </Link>
              <CatalogDownloadButton
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 text-base font-semibold text-white transition-colors hover:border-primary/70 hover:bg-primary/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <DownloadIcon aria-hidden="true" className="size-4" />
                Download Catalog
              </CatalogDownloadButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
