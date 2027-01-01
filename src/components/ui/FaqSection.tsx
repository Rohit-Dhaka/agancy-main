"use client";

import { useId, useState } from "react";
import { CircleHelp, Minus, Plus } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { cn } from "@/lib/utils";

type FaqSectionProps = {
  items: { q: string; a: string }[];
  badge?: string;
  title?: string;
  description?: string;
};

export default function FaqSection({
  items,
  badge = "Faq",
  title = "Frequently Asked Questions",
  description = "Here are some common questions about our services, process and everything you need to know.",
}: FaqSectionProps) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section className="bg-canvas py-16 sm:py-20 lg:py-24">
      <Container className="px-4 sm:px-6">
        {/* Heading */}
        <div className="mx-auto mb-12 max-w-4xl text-center sm:mb-20">
          <span className="inline-block rounded-full bg-primary px-5 py-2 text-sm font-bold tracking-wide text-primary-foreground">
            {badge}
          </span>
          <h2 className="mx-auto mt-7 max-w-2xl font-heading text-4xl font-bold leading-none tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            {title}
          </h2>
          <p className="mt-7 text-base text-foreground sm:text-lg">
            {description}
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left (4 of 12 columns): compact card with a rotating gradient border */}
    <aside className="relative overflow-hidden rounded-3xl border border-primary/15 bg-gradient-to-br from-primary/20 via-primary/5 to-primary/25 p-6 text-foreground lg:sticky lg:top-28 lg:col-span-4">
  {/* Soft colour glows */}
  <span
    aria-hidden="true"
    className="pointer-events-none absolute -right-12 -top-12 size-44 rounded-full bg-primary/35 blur-3xl"
  />
  <span
    aria-hidden="true"
    className="pointer-events-none absolute -bottom-16 -left-10 size-44 rounded-full bg-primary/25 blur-3xl"
  />
  {/* Large faded question mark */}
  <span
    aria-hidden="true"
    className="pointer-events-none absolute -bottom-10 right-2 rotate-12 font-heading text-[10rem] font-bold leading-none text-primary/10"
  >
    ?
  </span>

  <div className="relative">
    <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-primary to-primary/60 text-primary-foreground shadow-lg shadow-primary/30">
      <CircleHelp className="size-7" aria-hidden="true" />
    </span>

    <h3 className="mt-4 font-heading text-2xl font-bold leading-tight">
      Still have questions?
    </h3>
    <p className="mt-2 max-w-xs text-sm leading-6">
      Can&apos;t find your answer? Get in touch and let&apos;s discuss your
      project.
    </p>

    <Button href="/contact" variant="dark" className="mt-5">
      Contact Us
    </Button>
  </div>
</aside>

          {/* Right: accordion */}
          <div className="space-y-4 lg:col-span-8">
            {items.map((item, index) => {
              const isOpen = open === index;
              const buttonId = `${baseId}-q-${index}`;
              const panelId = `${baseId}-a-${index}`;

              return (
                <div
                  key={item.q}
                  className={cn(
                    "rounded-lg border bg-canvas bg-gradient-to-r to-transparent transition-colors duration-300 border-primary/15 from-transparent",
                  )}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-heading text-base font-bold text-foreground sm:px-6 sm:text-lg"
                    >
                      <span className="flex items-center gap-4">{item.q}</span>
                      {isOpen ? (
                        <Minus className="size-5 shrink-0" aria-hidden="true" />
                      ) : (
                        <Plus className="size-5 shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={cn(
                      "grid transition-all duration-300 ease-out",
                      isOpen
                        ? "visible grid-rows-[1fr] opacity-100"
                        : "invisible grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-base leading-relaxed text-foreground  sm:pr-6">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
