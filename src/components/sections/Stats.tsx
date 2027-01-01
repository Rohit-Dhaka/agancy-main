"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperClass } from "swiper";
import "swiper/css";

import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils";

// Check every number against your real records before publishing.
const stats = [
  { title: "Trusted by businesses", value: 150, decimals: 0, suffix: "+", text: "Happy clients" },
  { title: "Client rating", value: 5, decimals: 1, suffix: "★", text: "For our web development work" },
  { title: "Years of experience", value: 5, decimals: 0, suffix: "+", text: "Building websites and web apps" },
  { title: "Our team", value: 15, decimals: 0, suffix: "+", text: "Developers and designers" },
];

type Stat = (typeof stats)[number];

// Soft purple light from the top, fading into deep navy at the bottom
const background =
  "bg-[#1f1148] bg-[radial-gradient(60%_90%_at_60%_0%,#7b66e8_0%,transparent_70%),radial-gradient(45%_80%_at_32%_20%,#5a32c2_0%,transparent_70%),radial-gradient(70%_80%_at_75%_100%,#140c2e_0%,transparent_75%),radial-gradient(30%_70%_at_100%_70%,#3a1d80_0%,transparent_70%)]";

// Counts from 0 up to the target once `run` becomes true
function CountUp({ target, decimals, run }: { target: number; decimals: number; run: boolean }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!run) return;

    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = instant ? 1 : Math.min(1, Math.max(0, (now - start) / 1200));
      setValue(target * (1 - Math.pow(1 - progress, 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [run, target]);

  return <>{value.toFixed(decimals)}</>;
}

function StatItem({ stat, run }: { stat: Stat; run: boolean }) {
  return (
    <div className="px-4 py-6 text-center md:py-12">
      <h3 className="text-lg font-medium text-white lg:text-xl">{stat.title}</h3>
      <p className="mt-8 font-heading text-5xl font-normal leading-none tracking-wider tabular-nums text-[#a5a0ff] md:mt-12 lg:text-6xl">
        <span aria-hidden="true">
          <CountUp target={stat.value} decimals={stat.decimals} run={run} />
          {stat.suffix}
        </span>
        <span className="sr-only">
          {stat.value.toFixed(stat.decimals)}
          {stat.suffix}
        </span>
      </p>
      <p className="mt-3 text-base text-white/75">{stat.text}</p>
    </div>
  );
}

export default function Stats() {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  const [swiper, setSwiper] = useState<SwiperClass | null>(null);
  const [active, setActive] = useState(0);

  // Start counting when the section is on the screen (only once)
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
      { threshold: 0.2 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className={cn("py-8 md:py-12", background)}>
      <Container className="px-4 sm:px-6">
        {/* Tablet and desktop: one row with thin lines between */}
        <div className="hidden divide-x divide-white/15 md:grid md:grid-cols-4">
          {stats.map((stat) => (
            <StatItem key={stat.title} stat={stat} run={seen} />
          ))}
        </div>

        {/* Mobile: slider */}
        <div className="md:hidden">
          {/* Swiper reads the current time while rendering, so it needs Suspense */}
          <Suspense fallback={<StatItem stat={stats[0]} run={seen} />}>
            <Swiper
              modules={[Autoplay]}
              slidesPerView={1}
              loop
              grabCursor
              speed={500}
              autoplay={{ delay: 2500, disableOnInteraction: false }}
              onSwiper={setSwiper}
              onSlideChange={(s) => setActive(s.realIndex)}
            >
              {stats.map((stat) => (
                <SwiperSlide key={stat.title}>
                  <StatItem stat={stat} run={seen} />
                </SwiperSlide>
              ))}
            </Swiper>
          </Suspense>

          {/* Dots at the bottom */}
          <div className="mt-8 flex justify-center gap-4 pb-4" role="group" aria-label="Choose a number">
            {stats.map((stat, index) => (
              <button
                key={stat.title}
                type="button"
                aria-label={`Show ${stat.title}`}
                aria-current={active === index}
                onClick={() => swiper?.slideToLoop(index)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  active === index ? "w-5 bg-white" : "w-2 bg-white/25"
                )}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}