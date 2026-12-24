"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  GraduationCap,
  HeartPulse,
  Landmark,
  Plane,
  ShoppingBag,
  Truck,
  UtensilsCrossed,
} from "lucide-react";
import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils";

const industries = [
  { icon: HeartPulse, title: "Healthcare", text: "Booking systems, patient portals and clinic management tools." },
  { icon: GraduationCap, title: "Education", text: "Learning platforms, student portals and school management apps." },
  { icon: ShoppingBag, title: "Retail and E-commerce", text: "Online stores, inventory tools and fast, secure checkouts." },
  { icon: Building2, title: "Real Estate", text: "Property listings, lead tracking and virtual tour experiences." },
  { icon: Landmark, title: "Finance and Fintech", text: "Secure dashboards, payments and reporting for money-related products." },
  { icon: Plane, title: "Travel and Hospitality", text: "Booking engines and websites that turn visitors into guests." },
  { icon: Truck, title: "Logistics", text: "Fleet, order and delivery tracking that keeps teams in sync." },
  { icon: UtensilsCrossed, title: "Food and Restaurants", text: "Online ordering, menus and table booking for growing restaurants." },
];

// This section stays dark, even when the rest of the site is in light mode
const darkColors = {
  "--c-canvas": "#000000",
  "--c-foreground": "#ffffff",
  "--c-primary": "#a78bfa",
  "--c-primary-foreground": "#000000",
} as CSSProperties;

export default function Industries() {
  const [active, setActive] = useState(0);

  return (
    <section style={darkColors} className="overflow-hidden bg-canvas py-16 text-foreground sm:py-20 lg:py-24">
      <Container className="px-4 sm:px-6">
        <h2 className="max-w-2xl font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
          Solutions for every industry
        </h2>
        <p className="mt-4 text-base text-foreground/80 sm:text-lg">Choose yours to see what we can build for it.</p>

        {/* Phones: stacked rows. Desktop: panels that open sideways */}
        <div className="mt-10 flex flex-col gap-2 sm:mt-12 lg:h-[30rem] lg:flex-row">
          {industries.map(({ icon: Icon, title, text }, index) => {
            const isActive = active === index;

            return (
              <div
                key={title}
                onMouseEnter={() => setActive(index)}
                className={cn(
                  "relative overflow-hidden rounded-3xl border transition-all duration-500 ease-out lg:basis-0",
                  isActive
                    ? "border-primary bg-gradient-to-t from-primary/35 to-primary/5 lg:grow-[5]"
                    : "border-foreground/15 bg-foreground/5 hover:border-primary/60 lg:grow"
                )}
              >
                {/* Large faded icon behind the open panel */}
                <Icon
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute -right-8 -top-8 size-56 text-primary transition-all duration-700",
                    isActive ? "rotate-0 opacity-20" : "rotate-45 opacity-0"
                  )}
                />

                <button
                  type="button"
                  aria-expanded={isActive}
                  onClick={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  className="flex w-full items-center gap-4 p-4 text-left lg:absolute lg:inset-0 lg:flex-col lg:justify-between lg:px-0 lg:py-5"
                >
                  <span
                    className={cn(
                      "grid size-12 shrink-0 place-items-center rounded-2xl transition-colors",
                      isActive ? "bg-primary text-primary-foreground" : "bg-foreground/10 text-primary"
                    )}
                  >
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <span
                    className={cn(
                      "font-heading text-lg font-bold lg:rotate-180 lg:whitespace-nowrap lg:[writing-mode:vertical-rl]",
                      isActive && "lg:sr-only"
                    )}
                  >
                    {title}
                  </span>
                </button>

                {isActive && (
                  <div className="relative px-5 pb-5 lg:absolute lg:bottom-0 lg:left-0 lg:w-[20rem] lg:p-7">
                    <h3 className="hidden font-heading text-3xl font-bold leading-tight lg:block">{title}</h3>
                    <p className="text-base leading-relaxed text-foreground/90 lg:mt-3">{text}</p>
                    <Link
                      href="/solutions"
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-bold text-canvas transition hover:bg-primary"
                    >
                      View solutions
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}