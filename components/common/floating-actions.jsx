import { FaDownload, FaWhatsapp } from "react-icons/fa6";

import { CatalogDownloadButton } from "@/components/common/catalog-download";
import { whatsappHref } from "@/lib/contact";

export function FloatingActions() {
  return (
    <div
      aria-label="Quick actions"
      className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-7 sm:right-6"
    >
      <a
        href={whatsappHref}
        aria-label="Share your requirement on WhatsApp"
        title="Share your requirement on WhatsApp"
        target="_blank"
        rel="noopener noreferrer"
        style={{ "--motion-delay": "300ms" }}
        className="floating-action group flex h-12 max-w-12 items-center justify-end overflow-hidden rounded-full bg-[#25d366] text-white shadow-lg shadow-black/15 transition-[max-width,background-color,transform] duration-300 hover:max-w-80 hover:-translate-y-0.5 hover:bg-[#20bd5a] focus-visible:max-w-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <span className="pointer-events-none whitespace-nowrap pl-4 text-sm font-semibold opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
          Share your requirement on WhatsApp
        </span>
        <span className="flex size-12 shrink-0 items-center justify-center">
          <FaWhatsapp aria-hidden="true" className="size-5" />
        </span>
      </a>
      <CatalogDownloadButton
        aria-label="Download Product Catalogue"
        title="Download Product Catalogue"
        style={{ "--motion-delay": "400ms" }}
        className="floating-action group flex h-12 max-w-12 items-center justify-end overflow-hidden rounded-full bg-primary text-primary-foreground shadow-lg shadow-black/15 transition-[max-width,background-color,transform] duration-300 hover:max-w-80 hover:-translate-y-0.5 hover:bg-primary/85 focus-visible:max-w-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <span className="pointer-events-none whitespace-nowrap pl-4 text-sm font-semibold opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
          Download Product Catalogue
        </span>
        <span className="flex size-12 shrink-0 items-center justify-center">
          <FaDownload aria-hidden="true" className="size-5" />
        </span>
      </CatalogDownloadButton>
    </div>
  );
}
