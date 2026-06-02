"use client";

import Link from "next/link";
import { MenuIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { industries } from "@/lib/industries";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Industries", href: "/industries" },
  { label: "Contact Us", href: "/contact" },
];

export function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button
            variant="outline"
            size="icon-lg"
            aria-label="Open navigation menu"
            className="border-secondary/20 text-secondary md:hidden"
          />
        }
      >
        <MenuIcon />
      </SheetTrigger>

      <SheetContent className="w-[88%] border-secondary/10 bg-background sm:max-w-sm">
        <SheetHeader className="border-b border-secondary/10 px-5 py-5">
          <SheetTitle className="text-lg font-semibold text-secondary">
            Navigation
          </SheetTitle>
          <SheetDescription>
            Explore Strotix industrial sourcing solutions.
          </SheetDescription>
        </SheetHeader>

        <nav aria-label="Mobile navigation" className="flex flex-col px-5 py-3">
          {navLinks.map((link) => (
            <SheetClose key={link.href} render={<Link href={link.href} />}>
              <span className="block border-b border-secondary/10 py-3.5 text-base font-semibold text-secondary transition-colors hover:text-primary">
                {link.label}
              </span>
            </SheetClose>
          ))}

          <p className="mt-7 text-xs font-bold uppercase tracking-[0.18em] text-primary">
            Industries
          </p>
          <div className="mt-2 flex flex-col">
            {industries.map((industry) => (
              <SheetClose
                key={industry.slug}
                render={<Link href={`/industries/${industry.slug}`} />}
              >
                <span className="block py-2.5 text-sm font-medium text-secondary/75 transition-colors hover:text-primary">
                  {industry.navLabel}
                </span>
              </SheetClose>
            ))}
          </div>
        </nav>

        <div className="mt-auto p-5">
          <SheetClose render={<Link href="/contact" />}>
            <span className="flex h-11 w-full items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85">
              Get in Touch
            </span>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}
