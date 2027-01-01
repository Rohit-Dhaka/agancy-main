"use client";

import { useState } from "react";
import Link from "next/link";
import { Briefcase, Check, Globe, Printer } from "lucide-react";
import Container from "@/components/ui/Container";

const solutions = [
  {
    tab: "Website",
    Icon: Globe,
    title: "A website that brings enquiries",
    text: "A fast, mobile-friendly website that explains what you do and makes contact easy.",
    features: ["Custom design", "SEO friendly", "Lead capture form", "Easy content updates"],
  },
  {
    tab: "Agency management",
    Icon: Briefcase,
    title: "Run your agency from one screen",
    text: "Leads, projects, team and invoices connected in one system.",
    features: ["Sales pipeline", "Task boards", "Quotations", "Revenue reports"],
  },
  {
    tab: "Printing shop",
    Icon: Printer,
    title: "Keep every print job on track",
    text: "Manage orders, designs, stock, staff and customers together.",
    features: ["Job tracking", "Stock control", "Staff logins", "Customer history"],
  },
];

export default function SolutionsList() {
  const [active, setActive] = useState(0);
  const { tab, Icon, title, text, features } = solutions[active];

  return (
    <section id="solutions" className="scroll-mt-24 py-20">
      <Container>
        <h2 className="text-center font-heading text-3xl font-bold sm:text-5xl">
          Pick the solution you need
        </h2>
        <p className="mt-3 text-center text-muted">Choose one to see what it includes.</p>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {solutions.map((s, i) => (
            <button
              key={s.tab}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              className={`rounded-xl px-5 py-2.5 text-sm font-medium transition-colors ${
                active === i ? "bg-foreground text-canvas" : "bg-surface text-muted hover:text-foreground"
              }`}
            >
              {s.tab}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-8 overflow-hidden rounded-3xl bg-[var(--neutral-900)] bg-[linear-gradient(135deg,color-mix(in_srgb,var(--c-primary)_55%,transparent),transparent_75%)] pl-6 pt-8 text-[var(--neutral-0)] sm:pl-10 lg:grid-cols-2">
          <div className="pb-8 pr-6 sm:pr-10 lg:pr-0">
            <span className="inline-flex rounded-xl bg-[var(--neutral-800)] p-3">
              <Icon className="h-6 w-6" />
            </span>
            <h3 className="mt-6 font-heading text-2xl font-bold sm:text-4xl">{title}</h3>
            <p className="mt-4 text-[var(--neutral-300)]">{text}</p>
            <Link
              href={`/contact?project=${encodeURIComponent(tab)}`}
              className="mt-8 inline-block rounded-xl bg-primary px-8 py-3 font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Start now
            </Link>
          </div>

          {/* Dashboard preview */}
          <div className="self-end rounded-tl-2xl border-l border-t border-primary/50 bg-[var(--neutral-900)] p-5">
            <p className="mb-4 text-sm font-semibold">{tab}</p>
            <ul className="space-y-3">
              {features.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-3 rounded-xl border border-[var(--neutral-700)] bg-[var(--neutral-800)] p-4 text-sm"
                >
                  <Check className="h-4 w-4 text-success" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}