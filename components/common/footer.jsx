import Image from "next/image";
import Link from "next/link";
import {
  ExternalLinkIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

import { CatalogDownloadButton } from "@/components/common/catalog-download";
import { contactDetails, whatsappHref } from "@/lib/contact";

const companyLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Industries", href: "/industries" },
  { label: "Contact Us", href: "/contact" },
];

const industryLinks = [
  { label: "Pharmaceutical", href: "/industries/pharmaceutical-cleanroom" },
  { label: "Healthcare", href: "/industries/healthcare-hospitals" },
  { label: "Food Processing", href: "/industries/food-processing-packaging" },
  { label: "Manufacturing", href: "/industries/engineering-manufacturing" },
  { label: "Agrochemical", href: "/industries/agrochemical-raw-materials" },
];

const certifications = {
  fssaiLicenseNumber: "11526996000394",
};

export function Footer() {
  return (
    <footer className="bg-[#111d3d] px-5 pb-6 pt-14 text-white sm:px-8 lg:px-10">
      <div data-reveal className="mx-auto grid max-w-7xl gap-10 border-b border-white/12 pb-10 md:grid-cols-2 lg:grid-cols-[1.2fr_0.65fr_0.85fr_1.3fr]">
        <div>
          <Link href="/" aria-label="Strotix home" className="inline-flex">
            <Image
              src="/logo_secondary_white.png"
              alt="Strotix"
              width={210}
              height={64}
              className="h-auto w-48"
            />
          </Link>
          <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">
            ISO 9001:2015
          </p>
          <div className="mt-4 flex max-w-xs items-center gap-3 rounded-lg border border-white/12 bg-white p-3 text-secondary">
            <Image
              src="/certifications/fssai-logo.jpg"
              alt="FSSAI"
              width={115}
              height={105}
              className="h-11 w-auto shrink-0 object-contain"
            />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em]">
                FSSAI Licensed
              </p>
              <p className="mt-1 text-xs font-semibold">
                Licence No. {certifications.fssaiLicenseNumber}
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/65">
            {contactDetails.tagline} Industrial sourcing support for regulated
            and non-regulated industries across India and global markets.
          </p>
          <CatalogDownloadButton className="mt-6 inline-flex rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary/85">
            Download Catalogue
          </CatalogDownloadButton>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-primary">
            Company
          </h2>
          <nav className="mt-4 flex flex-col gap-3" aria-label="Footer company links">
            {companyLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-white/70 transition-colors hover:text-primary">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-primary">
            Industries
          </h2>
          <nav className="mt-4 flex flex-col gap-3" aria-label="Footer industry links">
            {industryLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-white/70 transition-colors hover:text-primary">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-primary">
            Contact
          </h2>
          <div className="mt-4 space-y-4 text-sm text-white/70">
            <div className="flex gap-3">
              <MapPinIcon className="mt-0.5 size-4 shrink-0 text-primary" />
              <address className="not-italic leading-6">
                {contactDetails.address.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </address>
            </div>
            <a href={contactDetails.phoneHref} className="flex items-center gap-3 transition-colors hover:text-primary">
              <PhoneIcon className="size-4 text-primary" />
              {contactDetails.phoneDisplay}
            </a>
            <a href={contactDetails.emailHref} className="flex items-center gap-3 transition-colors hover:text-primary">
              <MailIcon className="size-4 text-primary" />
              {contactDetails.email}
            </a>
            <a href={contactDetails.websiteHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition-colors hover:text-primary">
              <ExternalLinkIcon className="size-4 text-primary" />
              {contactDetails.website}
            </a>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition-colors hover:text-primary">
              <FaWhatsapp className="size-4 text-primary" />
              WhatsApp Requirement
            </a>
          </div>
        </div>
      </div>
      <p className="mx-auto max-w-7xl pt-6 text-xs text-white/45">
        © {new Date().getFullYear()} {contactDetails.company}. All rights reserved.
      </p>
    </footer>
  );
}
