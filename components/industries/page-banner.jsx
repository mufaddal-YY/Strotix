import Link from "next/link";
import { ChevronRightIcon } from "lucide-react";

export function IndustriesPageBanner({ title, current }) {
  return (
    <section className="bg-secondary px-5 py-12 text-secondary-foreground sm:px-8 sm:py-14 lg:px-10">
      <div data-reveal className="mx-auto max-w-7xl">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-white/65">
            <li>
              <Link href="/" className="transition-colors hover:text-primary">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRightIcon className="size-4 text-primary" />
            </li>
            {current ? (
              <>
                <li>
                  <Link
                    href="/industries"
                    className="transition-colors hover:text-primary"
                  >
                    Industries
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRightIcon className="size-4 text-primary" />
                </li>
              </>
            ) : null}
            <li aria-current="page" className="font-medium text-white">
              {current || "Industries"}
            </li>
          </ol>
        </nav>
        <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
      </div>
    </section>
  );
}
