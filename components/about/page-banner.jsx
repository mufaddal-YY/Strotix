import Link from "next/link";
import { ChevronRightIcon } from "lucide-react";

export function PageBanner({ title }) {
  return (
    <section className="bg-secondary px-5 py-12 text-secondary-foreground sm:px-8 sm:py-14 lg:px-10">
      <div data-reveal className="mx-auto max-w-7xl">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm text-white/65">
            <li>
              <Link
                href="/"
                className="transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-none"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRightIcon className="size-4 text-primary" />
            </li>
            <li aria-current="page" className="font-medium text-white">
              {title}
            </li>
          </ol>
        </nav>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
      </div>
    </section>
  );
}
