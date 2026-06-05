"use client";

import { createContext, useContext, useState } from "react";
import { DownloadIcon } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const CatalogDialogContext = createContext(null);

export function CatalogDialogProvider({ children }) {
  const [open, setOpen] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    window.open("/catalogue.pdf", "_blank", "noopener,noreferrer");
    event.currentTarget.reset();
    setOpen(false);
  }

  return (
    <CatalogDialogContext.Provider value={{ openDialog: () => setOpen(true) }}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="gap-0 overflow-hidden p-0 sm:max-w-lg [&_[data-slot=dialog-close]]:text-white [&_[data-slot=dialog-close]]:hover:bg-white/10 [&_[data-slot=dialog-close]]:hover:text-white">
          <div className="bg-secondary px-6 py-5 text-white">
            <DialogHeader>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                Product Catalogue
              </p>
              <DialogTitle className="text-2xl font-semibold text-white">
                Download the Strotix catalogue
              </DialogTitle>
              <DialogDescription className="text-white/70">
                Share your details and the catalogue will open after submission.
              </DialogDescription>
            </DialogHeader>
          </div>
          <form onSubmit={handleSubmit} className="grid gap-4 bg-white p-6">
            <label className="grid gap-2 text-sm font-medium text-secondary">
              Name
              <input
                type="text"
                name="name"
                autoComplete="name"
                required
                placeholder="Your name"
                className="h-11 rounded-lg border border-secondary/15 px-3 text-sm outline-none transition focus:border-primary focus:ring-3 focus:ring-primary/20"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-secondary">
              Company
              <input
                type="text"
                name="company"
                autoComplete="organization"
                placeholder="Company name"
                className="h-11 rounded-lg border border-secondary/15 px-3 text-sm outline-none transition focus:border-primary focus:ring-3 focus:ring-primary/20"
              />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium text-secondary">
                Email
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  placeholder="name@company.com"
                  className="h-11 rounded-lg border border-secondary/15 px-3 text-sm outline-none transition focus:border-primary focus:ring-3 focus:ring-primary/20"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-secondary">
                Phone
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  required
                  placeholder="+91"
                  className="h-11 rounded-lg border border-secondary/15 px-3 text-sm outline-none transition focus:border-primary focus:ring-3 focus:ring-primary/20"
                />
              </label>
            </div>
            <button
              type="submit"
              className="mt-1 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <DownloadIcon aria-hidden="true" className="size-4" />
              Submit & Open Catalogue
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </CatalogDialogContext.Provider>
  );
}

export function CatalogDownloadButton({ children, className, ...props }) {
  const context = useContext(CatalogDialogContext);

  if (!context) {
    throw new Error(
      "CatalogDownloadButton must be used inside CatalogDialogProvider"
    );
  }

  return (
    <button
      type="button"
      onClick={context.openDialog}
      className={className}
      {...props}
    >
      {children}
    </button>
  );
}
