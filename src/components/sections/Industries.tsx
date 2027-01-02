"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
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

// Replace each `image` with your own photo, for example "/industries/healthcare.jpg" (inside /public)

const industries = [
  {
    icon: HeartPulse,
    title: "Healthcare",
    image: "https://picsum.photos/seed/health/900/1100",
    text: "Booking systems, patient portals and clinic management tools.",
  },
  {
    icon: GraduationCap,
    title: "Education",
    image: "https://picsum.photos/seed/school/900/1100",
    text: "Learning platforms, student portals and school management apps.",
  },
  {
    icon: ShoppingBag,
    title: "Retail and E-commerce",
    image: "https://picsum.photos/seed/retail/900/1100",
    text: "Online stores, inventory tools and fast, secure checkouts.",
  },
  {
    icon: Building2,
    title: "Real Estate",
    image: "https://picsum.photos/seed/estate/900/1100",
    text: "Property listings, lead tracking and virtual tour experiences.",
  },
  {
    icon: Landmark,
    title: "Finance and Fintech",
    image: "https://picsum.photos/seed/finance/900/1100",
    text: "Secure dashboards, payments and reporting for money-related products.",
  },
  {
    icon: Plane,
    title: "Travel and Hospitality",
    image: "https://picsum.photos/seed/travel/900/1100",
    text: "Booking engines and websites that turn visitors into guests.",
  },
  {
    icon: Truck,
    title: "Logistics",
    image: "https://picsum.photos/seed/logistics/900/1100",
    text: "Fleet, order and delivery tracking that keeps teams in sync.",
  },
  {
    icon: UtensilsCrossed,
    title: "Food and Restaurants",
    image: "https://picsum.photos/seed/food/900/1100",
    text: "Online ordering, menus and table booking for growing restaurants.",
  },
];

// Film grain made with SVG noise, so no image file is needed
const grain = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export default function Industries() {
  // The first card on screen is the active (big) card
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef<number | null>(null);
  const total = industries.length;

  const go = (step: number) =>
    setActive((current) => (current + step + total) % total);

  // Autoplay: the timer restarts after every change and stops on hover or keyboard focus
  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(
      () => setActive((current) => (current + 1) % total),
      3500,
    );
    return () => clearTimeout(timer);
  }, [active, paused, total]);

  // Drag or swipe to move
  const onPointerUp = (e: PointerEvent) => {
    if (startX.current === null) return;
    const moved = e.clientX - startX.current;
    startX.current = null;
    if (moved < -50) setActive((current) => Math.min(current + 1, total - 1));
    if (moved > 50) setActive((current) => Math.max(current - 1, 0));
  };

  const arrow =
    "grid size-12 place-items-center rounded-full border border-(--neutral-700) transition hover:border-primary hover:bg-primary hover:text-primary-foreground";

  return (
    <section className="overflow-clip bg-(--neutral-950) py-16 text-(--neutral-0) sm:py-20 lg:py-24">
      <Container className="px-4 sm:px-6">
        <h2 className="mx-auto max-w-3xl text-center font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
          Solutions for every industry
        </h2>
        <p className="mt-4 text-center text-base opacity-70 sm:text-lg">
          See what we can build for yours.
        </p>

        {/* clip-path hides cards on the left only, so the row overflows just on the right.
            --w is the normal card width, --aw is the active card width */}
        <div
          className="mt-10 cursor-grab touch-pan-y select-none [--aw:85%] [--w:70%] [clip-path:inset(0_-100vw_0_0)] active:cursor-grabbing sm:mt-12 sm:[--aw:58%] sm:[--w:38%] lg:[--aw:42%] lg:[--w:25%]"
          onPointerDown={(e) => (startX.current = e.clientX)}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (startX.current = null)}
          onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
          onPointerLeave={() => {
            startX.current = null;
            setPaused(false);
          }}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {/* All cards before the active one have width --w, so this offset is always exact */}
          <div
            className="flex gap-4 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translateX(calc(${-active} * (var(--w) + 1rem)))`,
            }}
          >
            {industries.map(({ icon: Icon, title, text, image }, index) => {
              const open = index === active;

              return (
                <div
                  key={title}
                  inert={index < active}
                  onClick={() => setActive(index)}
                  className={cn(
                    "shrink-0 transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    open ? "w-(--aw)" : "w-(--w)",
                  )}
                >
                  <article className="group relative h-[28rem] overflow-hidden rounded-3xl bg-gradient-to-br from-primary/40 to-primary/10 lg:h-[32rem]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={image}
                      alt=""
                      draggable={false}
                      className={cn(
                        "absolute inset-0 size-full object-cover transition-transform duration-1000",
                        open && "scale-110",
                      )}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-(--neutral-950) via-(--neutral-950)/40 to-transparent" />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-30 mix-blend-overlay"
                      style={{ backgroundImage: grain }}
                    />

                    <div className="absolute inset-x-0 bottom-0 flex items-start gap-3 p-5">
                      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground">
                        <Icon className="size-6" aria-hidden="true" />
                      </span>

                      <div className="min-w-0">
                        <h3 className="font-heading text-lg font-bold leading-tight lg:text-xl">
                          {title}
                        </h3>
                        <p className="mt-1 line-clamp-3 max-w-sm text-sm leading-relaxed opacity-80">
                          {text}
                        </p>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex justify-end gap-3">
          <button
            type="button"
            aria-label="Previous industry"
            onClick={() => go(-1)}
            className={arrow}
          >
            <ArrowLeft className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next industry"
            onClick={() => go(1)}
            className={arrow}
          >
            <ArrowRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </Container>
    </section>
  );
}
