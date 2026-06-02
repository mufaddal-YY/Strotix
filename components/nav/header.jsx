"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDownIcon } from "lucide-react";

import { MobileNav } from "@/components/nav/mobile-nav";
import { industries } from "@/lib/industries";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

const navLinkClassName =
  "relative py-2 text-base font-medium text-secondary transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform hover:text-primary hover:after:scale-x-100 focus-visible:text-primary focus-visible:outline-none focus-visible:after:scale-x-100";

export function Header() {
  const pathname = usePathname();
  const [isFloating, setIsFloating] = useState(false);
  const showFloatingHeader = pathname === "/" && isFloating;

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    function updateHeader() {
      const hero = document.querySelector("[data-hero-banner]");
      setIsFloating(hero ? window.scrollY >= hero.offsetHeight : false);
    }

    const frame = window.requestAnimationFrame(updateHeader);
    window.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("resize", updateHeader);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateHeader);
      window.removeEventListener("resize", updateHeader);
    };
  }, [pathname]);

  return (
    <header
      className={`site-header z-40 border-b border-secondary/10 bg-background transition-[top,left,right,border-radius,box-shadow] duration-300 ${
        showFloatingHeader
          ? "fixed inset-x-3 top-3 rounded-2xl shadow-xl shadow-secondary/15 sm:inset-x-5"
          : "relative"
      }`}
    >
      <div
        className={`mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-x-5 px-5 transition-[min-height,padding] duration-300 sm:px-8 md:grid-cols-[1fr_auto_1fr] lg:px-10 ${
          showFloatingHeader ? "min-h-16 py-2" : "min-h-20 py-4"
        }`}
      >
        <Link href="/" className="flex w-fit flex-col items-center" aria-label="Strotix home">
          <Image
            src="/logo_secondary.png"
            alt="Strotix"
            width={168}
            height={51}
            priority
            className={`h-auto transition-[width] duration-300 ${
              showFloatingHeader ? "w-24 sm:w-28" : "w-36 sm:w-42"
            }`}
          />
          <span
            className={`block text-center font-bold uppercase tracking-[0.12em] text-secondary/65 transition-[font-size,margin] duration-300 ${
              showFloatingHeader ? "mt-0.5 text-[9px]" : "mt-1.5 text-lg"
            }`}
          >
            ISO 9001:2015
            {/*  */}
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center justify-center gap-8 md:flex"
        >
          {navLinks.slice(0, 2).map((link) => (
            <Link key={link.href} href={link.href} className={navLinkClassName}>
              {link.label}
            </Link>
          ))}

          <div className="group relative">
            <Link
              href="/industries"
              className={`${navLinkClassName} flex items-center gap-1`}
            >
              Industries
              <ChevronDownIcon
                aria-hidden="true"
                className="size-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180"
              />
            </Link>
            <div className="invisible absolute left-1/2 top-full z-50 w-52 -translate-x-1/2 pt-3 opacity-0 transition-[opacity,visibility] duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="rounded-xl border border-secondary/10 bg-background p-2 shadow-lg shadow-secondary/10">
                <Link
                  href="/industries"
                  className="block rounded-lg px-3 py-2 text-base font-semibold text-primary transition-colors hover:bg-primary/10 focus-visible:bg-primary/10 focus-visible:outline-none"
                >
                  View All Industries
                </Link>
                {industries.map((industry) => (
                  <Link
                    key={industry.slug}
                    href={`/industries/${industry.slug}`}
                    className="block rounded-lg px-3 py-2 text-base font-medium text-secondary transition-colors hover:bg-primary/10 hover:text-primary focus-visible:bg-primary/10 focus-visible:text-primary focus-visible:outline-none"
                  >
                    {industry.navLabel}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link href={navLinks[2].href} className={navLinkClassName}>
            {navLinks[2].label}
          </Link>
        </nav>

        <Link
          href="/contact"
          className="hidden justify-self-end rounded-lg bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:inline-flex"
        >
          Get in Touch
        </Link>
        <div className="justify-self-end md:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
