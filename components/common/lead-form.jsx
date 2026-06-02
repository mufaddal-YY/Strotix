"use client";

import { SendIcon } from "lucide-react";

import { contactDetails } from "@/lib/contact";

export function LeadForm({ className = "" }) {
  function handleSubmit(event) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent("Industrial sourcing requirement");
    const body = encodeURIComponent(
      [
        `Name: ${form.get("name")}`,
        `Company: ${form.get("company") || "-"}`,
        `Email: ${form.get("email")}`,
        `Phone: ${form.get("phone") || "-"}`,
        "",
        "Requirement:",
        form.get("requirement"),
      ].join("\n")
    );

    window.location.href = `${contactDetails.emailHref}?subject=${subject}&body=${body}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      data-reveal="right"
      className={`rounded-3xl bg-white p-5 text-secondary shadow-2xl shadow-black/15 sm:p-7 ${className}`}
    >
      <h3 className="text-xl font-semibold tracking-tight">
        Tell us what you need.
      </h3>
      <p className="mt-2 text-sm leading-6 text-secondary/65">
        Share a few details and our sourcing team will get back to you.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          Name
          <input
            type="text"
            name="name"
            autoComplete="name"
            required
            placeholder="Your name"
            className="h-11 rounded-lg border border-secondary/15 bg-white px-3 text-sm outline-none transition focus:border-primary focus:ring-3 focus:ring-primary/20"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Company
          <input
            type="text"
            name="company"
            autoComplete="organization"
            placeholder="Company name"
            className="h-11 rounded-lg border border-secondary/15 bg-white px-3 text-sm outline-none transition focus:border-primary focus:ring-3 focus:ring-primary/20"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Email
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            placeholder="name@company.com"
            className="h-11 rounded-lg border border-secondary/15 bg-white px-3 text-sm outline-none transition focus:border-primary focus:ring-3 focus:ring-primary/20"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Phone
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            placeholder="Contact number"
            className="h-11 rounded-lg border border-secondary/15 bg-white px-3 text-sm outline-none transition focus:border-primary focus:ring-3 focus:ring-primary/20"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium sm:col-span-2">
          Requirement
          <textarea
            name="requirement"
            required
            rows={4}
            placeholder="Tell us about the products, quantities, or specifications you need."
            className="resize-y rounded-lg border border-secondary/15 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-3 focus:ring-primary/20"
          />
        </label>
      </div>

      <button
        type="submit"
        className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Request a Quote
        <SendIcon aria-hidden="true" className="size-4" />
      </button>
    </form>
  );
}
