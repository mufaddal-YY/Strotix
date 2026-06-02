import {
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "lucide-react";

import { PageBanner } from "@/components/about/page-banner";
import { LeadForm } from "@/components/common/lead-form";
import { contactDetails } from "@/lib/contact";

export const metadata = {
  title: "Contact Strotix",
  description:
    "Contact Strotix Industrial Solutions LLP for industrial sourcing requirements.",
};

const actions = [
  {
    label: "Call Us",
    value: contactDetails.phoneDisplay,
    href: contactDetails.phoneHref,
    icon: PhoneIcon,
  },
  {
    label: "Email Us",
    value: contactDetails.email,
    href: contactDetails.emailHref,
    icon: MailIcon,
  },
];

export default function ContactPage() {
  return (
    <main>
      <PageBanner title="Contact Us" />
      <section className="bg-background px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(420px,0.8fr)] lg:gap-16">
          <div data-reveal="left">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
              Let&apos;s Talk
            </p>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-secondary sm:text-4xl">
              Share your industrial sourcing requirement.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-secondary/70">
              Connect with Strotix for pharmaceutical, healthcare, food
              processing, manufacturing, and agrochemical product enquiries.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {actions.map(({ label, value, href, icon: Icon, external }, index) => (
                <a
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  data-reveal
                  style={{ "--reveal-delay": `${index * 70}ms` }}
                  className="rounded-2xl border border-secondary/12 bg-secondary/[0.035] p-4 transition-all hover:-translate-y-0.5 hover:border-primary/55 hover:bg-primary/5"
                >
                  <Icon className="size-5 text-primary" />
                  <span className="mt-4 block text-xs font-bold uppercase tracking-[0.16em] text-primary">
                    {label}
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-secondary">
                    {value}
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-8 flex gap-3 rounded-2xl bg-secondary p-5 text-white">
              <MapPinIcon className="mt-0.5 size-5 shrink-0 text-primary" />
              <address className="not-italic">
                <p className="font-semibold">{contactDetails.company}</p>
                {contactDetails.address.map((line) => (
                  <p key={line} className="mt-1 text-sm text-white/70">{line}</p>
                ))}
              </address>
            </div>
          </div>

          <LeadForm className="border border-secondary/10" />
        </div>
      </section>
    </main>
  );
}
