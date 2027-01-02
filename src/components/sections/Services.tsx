

"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Globe,
  LayoutDashboard,
  Palette,
  ShoppingCart,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

// Replace each `image` with your own picture, for example "/services/web.png" (inside /public)
const services = [
  {
    icon: Globe,
    title: "Web Development",
    text: "Fast, secure and scalable websites and web apps, built with modern frameworks.",
    points: ["Websites and web apps", "Built with Next.js and React", "Node.js on the server"],
    image: "https://picsum.photos/seed/web/640/400",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    text: "Smooth Android and iOS apps that your customers love to use.",
    points: ["Android apps", "iOS apps", "Cross-platform builds"],
    image: "https://picsum.photos/seed/mobile/640/400",
  },
  {
    icon: Palette,
    title: "UI / UX Design",
    text: "Clean, easy-to-use interfaces backed by research and real user feedback.",
    points: ["Wireframes", "Clickable prototypes", "Design systems"],
    image: "https://picsum.photos/seed/design/640/400",
  },
  {
    icon: LayoutDashboard,
    title: "Custom Software",
    text: "CRMs, dashboards and internal tools designed around the way your business works.",
    points: ["CRM systems", "Business dashboards", "Task automation"],
    image: "https://picsum.photos/seed/software/640/400",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce",
    text: "Online stores with secure payments, an easy catalog and a smooth checkout.",
    points: ["Secure payments", "Easy product catalog", "Smooth checkout"],
    image: "https://picsum.photos/seed/store/640/400",
  },
  {
    icon: TrendingUp,
    title: "SEO and Marketing",
    text: "Technical SEO, speed optimization and campaigns that bring in the right customers.",
    points: ["Technical SEO", "Speed optimization", "Marketing campaigns"],
    image: "https://picsum.photos/seed/seo/640/400",
  },
];

const motionCss = `
@keyframes svc-rise { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }
.svc-rise { animation: svc-rise .6s .2s cubic-bezier(.22,1,.36,1) both; }
@media (prefers-reduced-motion: reduce) { .svc-rise { animation: none; } }
`;

// The small curved piece that joins one card to the next
function Joint({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 40"
      preserveAspectRatio="none"
      className={cn("pointer-events-none absolute fill-current text-canvas", className)}
    >
      <path d="M0 0C3 11 13 11 16 0V40C13 29 3 29 0 40Z" />
    </svg>
  );
}

export default function Services({ showButton = true }: { showButton?: boolean }) {
  const [active, setActive] = useState(0); // first card is open by default

  return (
    <section className="bg-surface py-16 sm:py-20 lg:py-28">
      <style>{motionCss}</style>

      <Container className="px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-heading text-base font-bold text-primary">Services</p>
          <h2 className="mt-3 font-heading text-4xl font-bold leading-tight text-foreground sm:text-5xl">
            Everything you need, from idea to launch
          </h2>
          <p className="mt-5 text-base text-muted sm:text-lg">
            Strategy, design, development and growth, all under one roof.
          </p>
        </div>

        {/* Connected cards: stacked on small screens, one row on extra large screens */}
        <div className="mt-12 flex flex-col gap-3 xl:h-[36rem] xl:flex-row">
          {services.map(({ icon: Icon, title, text, points, image }, index) => {
            const open = active === index;
            const last = index === services.length - 1;

            return (
              <article
                key={title}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(index)}
                className={cn(
                  "group relative min-w-0 rounded-3xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none xl:basis-0",
                  open ? "xl:grow-[2.3]" : "xl:grow"
                )}
              >
                {/* Card body */}
                <div
                  className={cn(
                    "h-full rounded-3xl p-[3px] transition-colors duration-500",
                    open
                      ? "bg-gradient-to-tr from-primary via-[#a5a0ff] to-primary/20 shadow-2xl shadow-primary/25"
                      : "bg-canvas"
                  )}
                >
                  <div className="relative flex h-full flex-col overflow-hidden rounded-[1.35rem] bg-canvas">
                    <div className="p-5 xl:p-4">
                      <h3 className="font-heading text-xl font-bold leading-snug text-foreground xl:min-h-[3.5rem] xl:text-lg">
                        <button
                          type="button"
                          aria-expanded={open}
                          onClick={() => setActive(index)}
                          onFocus={() => setActive(index)}
                          className="text-left outline-none after:absolute after:inset-0 after:rounded-[1.35rem] focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-primary"
                        >
                          {title}
                        </button>
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
                    </div>

                    {open ? (
                      // Open card: details and image
                      <div className="svc-rise flex min-h-0 flex-1 flex-col px-5 pb-5 xl:px-4 xl:pb-4">
                        <ul className="space-y-2.5">
                          {points.map((point) => (
                            <li key={point} className="flex items-center gap-2.5 text-sm text-foreground">
                              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                                <Check className="size-3" aria-hidden="true" />
                              </span>
                              {point}
                            </li>
                          ))}
                        </ul>

                        <div className="relative mt-5 h-52 overflow-hidden rounded-2xl bg-primary/10 xl:h-auto xl:flex-1">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
                          <Link
                            href="/services"
                            className="absolute inset-x-3 bottom-3 z-10 flex items-center justify-between gap-2 rounded-xl bg-canvas/95 px-3 py-2.5 text-sm font-bold text-foreground shadow-lg"
                          >
                            <span className="flex min-w-0 items-center gap-2">
                              <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                              <span className="truncate">Explore {title}</span>
                            </span>
                            <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    ) : (
                      // Closed card: large icon rising from the bottom
                      <div aria-hidden="true" className="relative hidden flex-1 overflow-hidden xl:block">
                        <span className="absolute -bottom-20 left-1/2 size-56 -translate-x-1/2 rounded-full bg-gradient-to-t from-primary/20 to-transparent transition-transform duration-700 group-hover:-translate-y-4" />
                        <Icon
                          strokeWidth={0.8}
                          className="absolute -bottom-6 -right-6 size-40 -rotate-12 text-primary/30"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Joints to the next card */}
                {!last && (
                  <>
                    {/* Large screens: two joints on the right side */}
                    <Joint className="-right-[14px] top-8 hidden h-10 w-4 xl:block" />
                    <Joint className="-right-[14px] bottom-8 hidden h-10 w-4 xl:block" />
                    {/* Small screens: two joints below the card */}
                    <Joint className="-bottom-[26px] left-14 h-10 w-4 rotate-90 xl:hidden" />
                    <Joint className="-bottom-[26px] right-14 h-10 w-4 rotate-90 xl:hidden" />
                  </>
                )}
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/contact">
            Talk to us
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
          {showButton && (
            <Button href="/services" variant="outline">
              View all services
            </Button>
          )}
        </div>
      </Container>
    </section>
  );
}