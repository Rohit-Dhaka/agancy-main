"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { CalendarCheck, HeartHandshake, Star, Users } from "lucide-react";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperClass } from "swiper";
import "swiper/css";
import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils";

// Check every number against your real records before publishing.
const stats = [
  {
    icon: HeartHandshake,
    value: 150,
    decimals: 0,
    suffix: "+",
    label: "Happy clients",
    text: "Startups and businesses that trust AtmoCode.",
  },
  {
    icon: Star,
    value: 5,
    decimals: 1,
    suffix: "★",
    label: "Client rating",
    text: "How clients rate our web development work.",
  },
  {
    icon: CalendarCheck,
    value: 5,
    decimals: 0,
    suffix: "+",
    label: "Years of experience",
    text: "Building websites and web applications.",
  },
  {
    icon: Users,
    value: 15,
    decimals: 0,
    suffix: "+",
    label: "Team members",
    text: "Developers and designers working as one team.",
  },
];

type Stat = (typeof stats)[number];

// Counts from 0 up to the target once `run` becomes true
function useCountUp(target: number, decimals: number, run: boolean, duration = 700) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!run) return;

    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = instant ? 1 : Math.min(1, Math.max(0, (now - start) / duration));
      setValue(target * (1 - Math.pow(1 - progress, 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [run, target, duration]);

  return value.toFixed(decimals);
}

function StatCard({ stat }: { stat: Stat }) {
  const Icon = stat.icon;
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  const count = useCountUp(stat.value, stat.decimals, seen);

  // Start counting when the card is on the screen (only once)
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className="group h-full rounded-2xl border border-default bg-canvas p-6 transition duration-200 hover:-translate-y-1 hover:border-primary hover:shadow-xl hover:shadow-primary/10"
    >
      <span className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
        <Icon className="size-6" aria-hidden="true" />
      </span>

      <p className="mt-5 font-heading text-5xl font-bold leading-none tabular-nums text-foreground">
        <span aria-hidden="true">
          {count}
          <span className="text-primary">{stat.suffix}</span>
        </span>
        <span className="sr-only">
          {stat.value.toFixed(stat.decimals)}
          {stat.suffix}
        </span>
      </p>

      <h3 className="mt-3 font-heading text-base font-bold text-foreground">{stat.label}</h3>
      <p className="mt-1 text-sm leading-relaxed text-muted">{stat.text}</p>
    </article>
  );
}

export default function Stats() {
  const [swiper, setSwiper] = useState<SwiperClass | null>(null);
  const [active, setActive] = useState(0);

  return (
    <section className="bg-canvas py-12 sm:py-16">
      <Container>
        {/* Tablet and desktop: grid */}
        <div className="hidden gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </div>

        {/* Mobile: one card at a time, changes every 1.8 seconds */}
        <div className="sm:hidden">
          {/* Swiper reads the current time while rendering, so it needs Suspense */}
          <Suspense
            fallback={
              <div className="py-2">
                <StatCard stat={stats[0]} />
              </div>
            }
          >
            <Swiper
              modules={[Autoplay]}
              slidesPerView={1}
              spaceBetween={16}
              loop
              grabCursor
              speed={350}
              autoplay={{ delay: 1800, disableOnInteraction: false }}
              onSwiper={setSwiper}
              onSlideChange={(s) => setActive(s.realIndex)}
            >
              {stats.map((stat) => (
                <SwiperSlide key={stat.label} className="!h-auto py-2">
                  <StatCard stat={stat} />
                </SwiperSlide>
              ))}
            </Swiper>
          </Suspense>

          {/* Dots */}
          <div className="mt-4 flex justify-center gap-2" role="group" aria-label="Choose a card">
            {stats.map((stat, index) => (
              <button
                key={stat.label}
                type="button"
                aria-label={`Show ${stat.label}`}
                aria-current={active === index}
                onClick={() => swiper?.slideToLoop(index)}
                className={cn(
                  "h-2 rounded-full transition-all duration-200",
                  active === index ? "w-6 bg-primary" : "w-2 bg-primary/25"
                )}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}