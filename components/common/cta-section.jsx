import {
  DownloadIcon,
  MessageCircleIcon,
} from "lucide-react";

import { CatalogDownloadButton } from "@/components/common/catalog-download";
import { LeadForm } from "@/components/common/lead-form";
import { whatsappHref } from "@/lib/contact";

export function CtaSection() {
  return (
    <section
      id="contact"
      className="bg-secondary px-5 py-16 text-secondary-foreground sm:px-8 sm:py-20 lg:px-10 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(420px,0.85fr)] lg:items-center lg:gap-16">
        <div data-reveal="left">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Start a Conversation
          </p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Looking for a reliable industrial sourcing partner?
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/70">
            Share your requirement with Strotix and get sourcing support for
            pharmaceutical, healthcare, food processing, manufacturing, and
            agrochemical products.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <CatalogDownloadButton
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-4 text-sm font-semibold text-white transition-colors hover:border-primary/70 hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <DownloadIcon aria-hidden="true" className="size-4" />
              Download Catalogue
            </CatalogDownloadButton>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-4 text-sm font-semibold text-white transition-colors hover:border-primary/70 hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <MessageCircleIcon aria-hidden="true" className="size-4" />
              WhatsApp Requirement
            </a>
          </div>
        </div>

        <LeadForm />
      </div>
    </section>
  );
}
