"use client";

import { useId, useState } from "react";
import { CircleHelp, Minus, Plus } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

// Draft answers. Please check them and edit anything that is not true for your agency.
const faqs = [
  {
    q: "What services does AtmoCode provide?",
    a: "We specialize in UI/UX design, website development, web applications, e-commerce solutions, SaaS products, branding, and ongoing maintenance.",
  },
  {
    q: "How long does it take to complete a project?",
    a: "It depends on the size of the project. A simple website usually takes a few weeks, while larger web apps and custom software take longer. We share a clear timeline before we start.",
  },
  {
    q: "How much does a website cost?",
    a: "The cost depends on the number of pages, the features you need and the amount of design work. Tell us about your idea and we will send you a clear quote within 24 hours.",
  },
  {
    q: "Do you create custom website designs?",
    a: "Yes. Every design is made from scratch around your brand and your customers. We do not use ready-made templates.",
  },
  {
    q: "Will my website be mobile-friendly?",
    a: "Yes. Every website we build is fully responsive and tested on phones, tablets and desktops.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Yes. We offer maintenance and support plans that cover updates, backups, security checks and small changes.",
  },
  {
    q: "How do I get started?",
    a: "Send us a message through the contact page. We will talk about your idea, suggest the best plan and share a quote. Once you approve it, we start working.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section className="bg-canvas py-16 sm:py-20 lg:py-24">
      <Container className="px-4 sm:px-6">
        {/* Heading */}
        <div className="mx-auto mb-12 max-w-4xl text-center sm:mb-20">
          <span className="inline-block rounded-full bg-primary px-5 py-2 text-sm font-bold tracking-wide text-primary-foreground">
            Faq
          </span>
          <h2 className="mx-auto mt-7 max-w-2xl font-heading text-4xl font-bold leading-none tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-7 text-base text-foreground sm:text-lg">
            Here are some common questions about our services, process and everything you need to know.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,28rem)_1fr] lg:gap-8">
          {/* Left: purple card, sticky on desktop */}
          <aside className="flex min-h-[22rem] flex-col justify-end rounded-2xl bg-gradient-to-b from-primary to-primary/70 p-8 text-primary-foreground sm:p-12 lg:sticky lg:top-28 lg:min-h-[30rem]">
            <span className="grid size-24 place-items-center rounded-full bg-foreground text-canvas sm:size-28">
              <CircleHelp className="size-12 sm:size-14" aria-hidden="true" />
            </span>

            <h3 className="mt-10 max-w-[10ch] font-heading text-4xl font-bold leading-tight">
              Have a question?
            </h3>
            <p className="mt-3 max-w-xs text-base">
              Can&apos;t find the answer you&apos;re looking for? We&apos;re here to help.
            </p>

            <div className="mt-6">
              <Button href="/contact" variant="light">
                Contact us
              </Button>
            </div>
          </aside>

          {/* Right: accordion */}
          <div className="space-y-5">
            {faqs.map((item, index) => {
              const isOpen = open === index;
              const buttonId = `${baseId}-q-${index}`;
              const panelId = `${baseId}-a-${index}`;

              return (
                <div key={item.q} className="rounded-xl border border-primary/15 bg-canvas">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-6 text-left font-heading text-base font-bold text-foreground sm:px-6 sm:py-7 sm:text-xl"
                    >
                      {item.q}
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
                      isOpen ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-6 text-base leading-relaxed text-foreground sm:px-6 sm:text-lg">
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