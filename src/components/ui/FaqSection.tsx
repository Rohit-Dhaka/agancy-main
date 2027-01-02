"use client";

import { useId, useState } from "react";
import { CircleHelp, Minus, Plus, ArrowUpRight } from "lucide-react";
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
  title = "Got Questions?",
  description = "Everything you need to know about our services.",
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
       <aside className="relative isolate flex min-h-[28rem] flex-col justify-between overflow-hidden rounded-lg bg-gradient-to-br from-info via-primary to-(--neutral-950) p-8 text-(--neutral-0) sm:p-10 lg:sticky lg:top-28 lg:col-span-4">
  {/* Soft colour glows */}
  <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 -z-10 size-64 rounded-full bg-(--neutral-0)/30 blur-3xl" />
  <span aria-hidden="true" className="pointer-events-none absolute -left-20 top-1/3 -z-10 size-60 rounded-full bg-primary blur-3xl" />
  <span aria-hidden="true" className="pointer-events-none absolute -bottom-20 right-0 -z-10 size-64 rounded-full bg-info/40 blur-3xl" />

  {/* Rings in the corner */}
  <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -right-24 -z-10">
    <span className="block size-80 rounded-full border border-(--neutral-0)/15" />
    <span className="absolute inset-10 rounded-full border border-(--neutral-0)/15" />
    <span className="absolute inset-20 rounded-full border border-(--neutral-0)/15" />
  </div>

  <span className="grid size-20 place-items-center rounded-full border border-(--neutral-0)/30 bg-(--neutral-0)/15 backdrop-blur">
    <CircleHelp className="size-10" aria-hidden="true" />
  </span>

  <div className="mt-16">
    <h3 className="font-heading text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
      Still have questions?
    </h3>
    <span aria-hidden="true" className="mt-6 block h-1 w-14 rounded-full bg-(--neutral-0)/70" />
    <p className="mt-6 max-w-xs text-base leading-7 opacity-85">
      Can&apos;t find your answer? Get in touch and let&apos;s discuss your project.
    </p>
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
