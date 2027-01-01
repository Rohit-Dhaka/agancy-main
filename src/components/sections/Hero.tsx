"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperClass } from "swiper";
import "swiper/css";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils";

/**
 * Each card has 2 images and 2 titles:
 *  - image / title       : normal state
 *  - hover / hoverTitle  : shown on hover (desktop) and as extra slides (mobile slider)
 * Replace the placeholder URLs with your own project screenshots.
 */
const cards = [
  {
    title: "Web Development",
    hoverTitle: "E-commerce Platforms",
    image: "https://picsum.photos/seed/web-dev-a/800/450",
    hover: "https://picsum.photos/seed/web-dev-b/800/450",
    pos: "lg:-rotate-6 lg:translate-y-6",
  },
  {
    title: "Mobile Apps",
    hoverTitle: "Android and iOS Apps",
    image: "https://picsum.photos/seed/mobile-app-a/800/450",
    hover: "https://picsum.photos/seed/mobile-app-b/800/450",
    pos: "lg:-rotate-2 lg:-translate-y-2",
  },
  {
    title: "UI / UX Design",
    hoverTitle: "Design Systems",
    image: "https://picsum.photos/seed/ui-ux-a/800/450",
    hover: "https://picsum.photos/seed/ui-ux-b/800/450",
    pos: "lg:rotate-3 lg:translate-y-2",
  },
  {
    title: "Custom Software",
    hoverTitle: "SaaS and Dashboards",
    image: "https://picsum.photos/seed/software-a/800/450",
    hover: "https://picsum.photos/seed/software-b/800/450",
    pos: "lg:rotate-6 lg:translate-y-8",
  },
];

// Mobile image slider: 2 slides for every card
const slides = cards.flatMap((c) => [
  { title: c.title, image: c.image },
  { title: c.hoverTitle, image: c.hover },
]);

// `count` numbers animate from 0. `display` values are shown as they are.
const stats: { label: string; count?: number; pad?: number; suffix?: string; display?: string }[] = [
  { label: "Services offered", count: 6, pad: 2, suffix: "+" },
  { label: "Custom development", count: 100, suffix: "%" },
  { label: "Personal attention", display: "1:1" },
  { label: "Digital accessibility", display: "24/7" },
];

type Stat = (typeof stats)[number];

// Left and right edges fade out, so the slides merge into the background
const edgeFade =
  "[-webkit-mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)] [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)]";

// Counts from 0 up to the target once `run` becomes true
function CountUp({ target, pad = 1, run }: { target: number; pad?: number; run: boolean }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!run) return;

    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = instant ? 1 : Math.min(1, Math.max(0, (now - start) / 1200));
      setValue(Math.round(target * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [run, target]);

  return <>{String(value).padStart(pad, "0")}</>;
}

function StatItem({ stat, run }: { stat: Stat; run: boolean }) {
  const finalValue = stat.display ?? `${String(stat.count).padStart(stat.pad ?? 1, "0")}${stat.suffix ?? ""}`;

  return (
    <div className="px-3 py-2 text-center">
      <p className="font-heading text-4xl leading-none tracking-wide tabular-nums text-[#a5a0ff] lg:text-5xl">
        <span aria-hidden="true">
          {stat.count === undefined ? (
            stat.display
          ) : (
            <>
              <CountUp target={stat.count} pad={stat.pad} run={run} />
              {stat.suffix}
            </>
          )}
        </span>
        <span className="sr-only">{finalValue}</span>
      </p>
      <p className="mt-2 text-sm text-canvas/75 lg:text-base">{stat.label}</p>
    </div>
  );
}

function HeroStats() {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const [swiper, setSwiper] = useState<SwiperClass | null>(null);
  const [active, setActive] = useState(0);

  // Start counting when the numbers are on the screen (only once)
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
    <div ref={ref} className="border-t border-canvas/10 pt-6">
      {/* Tablet and desktop: one row with thin lines between */}
      <div className="hidden divide-x divide-canvas/15 md:grid md:grid-cols-4">
        {stats.map((stat) => (
          <StatItem key={stat.label} stat={stat} run={seen} />
        ))}
      </div>

      {/* Mobile: slider with dots */}
      <div className="md:hidden">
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
              <SwiperSlide key={stat.label}>
                <StatItem stat={stat} run={seen} />
              </SwiperSlide>
            ))}
          </Swiper>
        </Suspense>

        <div className="mt-4 flex justify-center gap-3" role="group" aria-label="Choose a number">
          {stats.map((stat, index) => (
            <button
              key={stat.label}
              type="button"
              aria-label={`Show ${stat.label}`}
              aria-current={active === index}
              onClick={() => swiper?.slideToLoop(index)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                active === index ? "w-5 bg-canvas" : "w-2 bg-canvas/25"
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    // Full screen minus the 80px navbar. Content sits in the middle, stats at the bottom.
    <section className="relative flex min-h-[calc(100svh-5rem)] flex-col overflow-hidden bg-foreground py-8 text-canvas sm:py-10">
      {/* Background gradient layers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-primary/30 via-primary/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary/20 via-primary/5 to-transparent" />
        <div className="absolute left-1/2 top-1/2 h-80 w-full max-w-5xl -translate-x-1/2 -translate-y-1/4 rounded-full bg-primary/20 blur-3xl" />
      </div>

      <Container className="relative flex flex-1 flex-col justify-center px-4 sm:px-6">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-heading text-3xl font-bold leading-tight sm:text-5xl lg:text-6xl [@media(max-height:900px)]:lg:text-5xl">
            We build digital products that{" "}
            <span className="bg-gradient-to-r from-primary via-primary to-canvas bg-clip-text text-transparent">
              move businesses.
            </span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-canvas/70 sm:mt-4 sm:text-base lg:text-lg [@media(max-height:900px)]:lg:text-base">
            Atmo Code helps businesses create high-performance websites, web applications, and digital products that
            look better, work faster, and scale with their needs.
          </p>
        </div>

        {/* Mobile and tablet: moving image slider */}
        <div className={`-mx-4 mt-8 sm:-mx-6 lg:hidden ${edgeFade}`}>
          <Suspense fallback={<div className="h-28 sm:h-40" aria-hidden="true" />}>
            <Swiper
              modules={[Autoplay]}
              slidesPerView="auto"
              spaceBetween={10}
              loop
              grabCursor
              speed={6000}
              autoplay={{ delay: 0, disableOnInteraction: false, pauseOnMouseEnter: false }}
              className="[&_.swiper-wrapper]:!ease-linear"
            >
              {slides.map((slide) => (
                <SwiperSlide key={slide.title} className="!w-36 sm:!w-52">
                  <article className="relative aspect-[4/3] overflow-hidden rounded-xl bg-foreground shadow-lg shadow-black/60 ring-1 ring-canvas/10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={slide.image}
                      alt={slide.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent" />
                    <h3 className="absolute inset-x-0 bottom-0 p-2 text-xs font-semibold leading-snug text-canvas">
                      {slide.title}
                    </h3>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>
          </Suspense>
        </div>

        {/* Large screens: 4 overlapping cards */}
        <div className="relative mx-auto mt-12 hidden w-full max-w-5xl pb-8 lg:block [@media(max-height:900px)]:mt-10 [@media(max-height:900px)]:pb-6">
          <div className="flex justify-center">
            {cards.map((c, i) => (
              <article
                key={c.title}
                className={cn(
                  "group relative aspect-video w-72 overflow-hidden rounded-2xl bg-foreground shadow-xl shadow-black/60 ring-1 ring-canvas/10 transition-all duration-500 ease-out hover:z-10 xl:w-80",
                  "[@media(max-height:900px)]:w-56 [@media(max-height:900px)]:xl:w-60",
                  i !== 0 && "-ml-10",
                  c.pos
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.image}
                  alt={c.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:opacity-0"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.hover}
                  alt={c.hoverTitle}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full scale-110 object-cover opacity-0 transition-all duration-700 group-hover:scale-100 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent" />

                {/* Title changes on hover */}
                <div className="absolute inset-x-0 bottom-0 p-4 text-canvas">
                  <div className="relative h-7 overflow-hidden">
                    <h3 className="absolute inset-x-0 truncate text-base font-semibold leading-7 transition-all duration-500 group-hover:-translate-y-full group-hover:opacity-0 xl:text-lg">
                      {c.title}
                    </h3>
                    <p
                      aria-hidden="true"
                      className="absolute inset-x-0 translate-y-full truncate text-base font-semibold leading-7 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 xl:text-lg"
                    >
                      {c.hoverTitle}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Floating tips */}
          <span className="absolute -top-8 left-4 rounded-xl bg-primary px-3 py-1 text-xs font-medium text-primary-foreground shadow-lg shadow-primary/30">
            Fast Delivery
          </span>
          <span className="absolute -top-6 right-4 rounded-xl bg-canvas px-3 py-1 text-xs font-medium text-foreground shadow-lg shadow-black/30">
            Pixel Perfect
          </span>
        </div>

        {/* CTA */}
        <div className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-4 lg:mt-4">
          <Button href="/contact">Get a Free Quote</Button>
          <Button href="/services" variant="light">
            Our Services
          </Button>
        </div>
      </Container>

      {/* Stats at the bottom of the hero */}
      <Container className="relative mt-8 px-4 sm:px-6">
        <HeroStats />
      </Container>
    </section>
  );
}







// "use client";
// import { Suspense } from "react";
// import { Autoplay } from "swiper/modules";
// import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";
// import Container from "@/components/ui/Container";
// import Button from "@/components/ui/Button";

// /**
//  * Colors come from the theme tokens:
//  *  bg-foreground (background) | text-canvas (text) | primary / primary-foreground (accent)
//  *
//  * Each card has 2 images and 2 titles:
//  *  - image / title            : normal state
//  *  - hover / hoverTitle       : shown on hover (desktop) and as extra slides (mobile slider)
//  * These are live placeholder images (800x450). Replace the URLs with your own project screenshots.
//  */
// const cards = [
//   {
//     title: "Web Development",
//     hoverTitle: "E-commerce Platforms",
//     image: "https://picsum.photos/seed/web-dev-a/800/450",
//     hover: "https://picsum.photos/seed/web-dev-b/800/450",
//     // On large screens: tilt + vertical offset
//     pos: "lg:-rotate-6 lg:translate-y-6",
//   },
//   {
//     title: "Mobile Apps",
//     hoverTitle: "Android and iOS Apps",
//     image: "https://picsum.photos/seed/mobile-app-a/800/450",
//     hover: "https://picsum.photos/seed/mobile-app-b/800/450",
//     pos: "lg:-rotate-2 lg:-translate-y-2",
//   },
//   {
//     title: "UI / UX Design",
//     hoverTitle: "Design Systems",
//     image: "https://picsum.photos/seed/ui-ux-a/800/450",
//     hover: "https://picsum.photos/seed/ui-ux-b/800/450",
//     pos: "lg:rotate-3 lg:translate-y-2",
//   },
//   {
//     title: "Custom Software",
//     hoverTitle: "SaaS and Dashboards",
//     image: "https://picsum.photos/seed/software-a/800/450",
//     hover: "https://picsum.photos/seed/software-b/800/450",
//     pos: "lg:rotate-6 lg:translate-y-8",
//   },
// ];

// // Mobile slider: every card gives 2 slides (normal + hover), so 8 in total
// const slides = cards.flatMap((c) => [
//   { title: c.title, image: c.image },
//   { title: c.hoverTitle, image: c.hover },
// ]);

// // Left and right edges fade out, so the slides merge into the background
// const edgeFade =
//   "[-webkit-mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)] [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)]";

// export default function Hero() {
//   return (
//     // Full screen minus the 80px (h-20) navbar. Layered gradients blend the purple bottom into the dark top.
//     <section className="relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden bg-foreground py-8 text-canvas sm:py-10">
//       {/* Background gradient layers */}
//       <div aria-hidden="true" className="pointer-events-none absolute inset-0">
//         {/* Base: soft purple rising from the bottom */}
//         <div className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-primary/30 via-primary/10 to-transparent" />
//         {/* Extra depth near the bottom */}
//         <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary/20 via-primary/5 to-transparent" />
//         {/* Wide glow in the middle, so there is no visible break */}
//         <div className="absolute left-1/2 top-1/2 h-80 w-full max-w-5xl -translate-x-1/2 -translate-y-1/4 rounded-full bg-primary/20 blur-3xl" />
//       </div>

//       <Container className="relative px-4 sm:px-6">
//         {/* Heading */}
//         <div className="mx-auto max-w-3xl text-center">
//           <h1 className="font-heading text-3xl font-bold leading-tight sm:text-5xl lg:text-6xl [@media(max-height:760px)]:lg:text-5xl">
//             We build digital products that{" "}
//             <span className="bg-gradient-to-r from-primary via-primary to-canvas bg-clip-text text-transparent">
//               move businesses.
//             </span>
//           </h1>
//           <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-canvas/70 sm:mt-4 sm:text-base lg:text-lg [@media(max-height:760px)]:lg:text-base">
//             Atmo Code helps businesses create high-performance websites, web applications, and digital products that
//             look better, work faster, and scale with their needs.
//           </p>
//         </div>

//         {/* Mobile and tablet: all 8 images in one slider that keeps moving smoothly. Edges fade out. */}
//         <div className={`-mx-4 mt-8 sm:-mx-6 sm:mt-10 lg:hidden ${edgeFade}`}>
//           <Suspense fallback={<div className="h-64" aria-hidden="true" />}>
//             <Swiper
//               modules={[Autoplay]}
//               slidesPerView="auto"
//               spaceBetween={12}
//               loop
//               grabCursor
//               speed={6000}
//               autoplay={{ delay: 0, disableOnInteraction: false, pauseOnMouseEnter: false }}
//               className="[&_.swiper-wrapper]:!ease-linear"
//             >
//               {slides.map((slide, index) => (
//                 <SwiperSlide key={`${slide.title}-${index}`} className="!w-60 sm:!w-72">
//                   <article className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-foreground shadow-xl shadow-black/60 ring-1 ring-canvas/10">
//                     {/* eslint-disable-next-line @next/next/no-img-element */}
//                     <img
//                       src={slide.image}
//                       alt={slide.title}
//                       loading="lazy"
//                       className="absolute inset-0 h-full w-full object-cover"
//                     />
//                     <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent" />
//                     <h3 className="absolute inset-x-0 bottom-0 p-3 text-sm font-semibold leading-snug text-canvas">
//                       {slide.title}
//                     </h3>
//                   </article>
//                 </SwiperSlide>
//               ))}
//             </Swiper>
//           </Suspense>
//         </div>

//         {/* Large screens: 4 overlapping cards, the image and title change on hover */}
//         <div className="relative mx-auto mt-12 hidden max-w-5xl lg:block">
//           <div className="flex justify-center">
//             {cards.map((c, i) => (
//               <article
//                 key={c.title}
//                 className={`
//                   group relative aspect-video w-72 overflow-hidden rounded-2xl bg-foreground xl:w-80
//                   shadow-xl shadow-black/60 ring-1 ring-canvas/10
//                   transition-all duration-500 ease-out hover:z-10
//                   [@media(max-height:760px)]:w-60 [@media(max-height:760px)]:xl:w-64
//                   ${i !== 0 ? "-ml-10" : ""}
//                   ${c.pos}
//                 `}
//               >
//                 {/* Normal image */}
//                 {/* eslint-disable-next-line @next/next/no-img-element */}
//                 <img
//                   src={c.image}
//                   alt={c.title}
//                   loading="lazy"
//                   className="absolute inset-0 h-full w-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:opacity-0"
//                 />
//                 {/* Hover image */}
//                 {/* eslint-disable-next-line @next/next/no-img-element */}
//                 <img
//                   src={c.hover}
//                   alt={c.hoverTitle}
//                   loading="lazy"
//                   className="absolute inset-0 h-full w-full scale-110 object-cover opacity-0 transition-all duration-700 group-hover:scale-100 group-hover:opacity-100"
//                 />

//                 {/* Theme gradient */}
//                 <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent" />

//                 {/* Title: slides up and is replaced by the hover title */}
//                 <div className="absolute inset-x-0 bottom-0 p-4 text-canvas">
//                   <div className="relative h-7 overflow-hidden">
//                     <h3 className="absolute inset-x-0 text-lg font-semibold leading-7 transition-all duration-500 group-hover:-translate-y-full group-hover:opacity-0">
//                       {c.title}
//                     </h3>
//                     <p
//                       aria-hidden="true"
//                       className="absolute inset-x-0 translate-y-full text-lg font-semibold leading-7 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
//                     >
//                       {c.hoverTitle}
//                     </p>
//                   </div>
//                 </div>
//               </article>
//             ))}
//           </div>

//           {/* Floating tips: placed after the cards, so they need no z-index */}
//           <span className="absolute -top-8 left-4 rounded-xl bg-primary px-3 py-1 text-xs font-medium text-primary-foreground shadow-lg shadow-primary/30">
//             Fast Delivery
//           </span>
//           <span className="absolute -top-6 right-4 rounded-xl bg-canvas px-3 py-1 text-xs font-medium text-foreground shadow-lg shadow-black/30">
//             Pixel Perfect
//           </span>
//         </div>

//         {/* CTA */}
//         <div className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-10 sm:gap-4 lg:mt-12">
//           <Button href="/contact">Get a Free Quote</Button>
//           <Button href="/services" variant="light">
//             Our Services
//           </Button>
//         </div>
//       </Container>
//     </section>
//   );
// }





// "use client";
// import { Suspense } from "react";
// import { Autoplay } from "swiper/modules";
// import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";
// import Container from "@/components/ui/Container";
// import Button from "@/components/ui/Button";

// /**
//  * Colors come from the theme tokens:
//  *  bg-foreground (background) | text-canvas (text) | primary / primary-foreground (accent)
//  *
//  * Each card has 2 images and 2 titles:
//  *  - image / title            : normal state
//  *  - hover / hoverTitle       : shown on hover (desktop) and as extra slides (mobile slider)
//  * These are live placeholder images (800x450). Replace the URLs with your own project screenshots.
//  */
// const cards = [
//   {
//     title: "Web Development",
//     hoverTitle: "E-commerce Platforms",
//     image: "https://picsum.photos/seed/web-dev-a/800/450",
//     hover: "https://picsum.photos/seed/web-dev-b/800/450",
//     // On large screens: tilt + vertical offset
//     pos: "lg:-rotate-6 lg:translate-y-6",
//   },
//   {
//     title: "Mobile Apps",
//     hoverTitle: "Android and iOS Apps",
//     image: "https://picsum.photos/seed/mobile-app-a/800/450",
//     hover: "https://picsum.photos/seed/mobile-app-b/800/450",
//     pos: "lg:-rotate-2 lg:-translate-y-2",
//   },
//   {
//     title: "UI / UX Design",
//     hoverTitle: "Design Systems",
//     image: "https://picsum.photos/seed/ui-ux-a/800/450",
//     hover: "https://picsum.photos/seed/ui-ux-b/800/450",
//     pos: "lg:rotate-3 lg:translate-y-2",
//   },
//   {
//     title: "Custom Software",
//     hoverTitle: "SaaS and Dashboards",
//     image: "https://picsum.photos/seed/software-a/800/450",
//     hover: "https://picsum.photos/seed/software-b/800/450",
//     pos: "lg:rotate-6 lg:translate-y-8",
//   },
// ];

// // Mobile slider: every card gives 2 slides (normal + hover), so 8 in total
// const slides = cards.flatMap((c) => [
//   { title: c.title, image: c.image },
//   { title: c.hoverTitle, image: c.hover },
// ]);

// // Left and right edges fade out, so the slides merge into the background
// const edgeFade =
//   "[-webkit-mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)] [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)]";

// export default function Hero() {
//   return (
//     // Full screen minus the 80px (h-20) navbar. Layered gradients blend the purple bottom into the dark top.
//     <section className="relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden bg-foreground py-8 text-canvas sm:py-10">
//       {/* Background gradient layers */}
//       <div aria-hidden="true" className="pointer-events-none absolute inset-0">
//         {/* Base: soft purple rising from the bottom */}
//         <div className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-primary/30 via-primary/10 to-transparent" />
//         {/* Extra depth near the bottom */}
//         <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary/20 via-primary/5 to-transparent" />
//         {/* Wide glow in the middle, so there is no visible break */}
//         <div className="absolute left-1/2 top-1/2 h-80 w-full max-w-5xl -translate-x-1/2 -translate-y-1/4 rounded-full bg-primary/20 blur-3xl" />
//       </div>

//       <Container className="relative px-4 sm:px-6">
//         {/* Heading */}
//         <div className="mx-auto max-w-3xl text-center">
//           <h1 className="font-heading text-3xl font-bold leading-tight sm:text-5xl lg:text-6xl [@media(max-height:760px)]:lg:text-5xl">
//             We build digital products that{" "}
//             <span className="bg-gradient-to-r from-primary via-primary to-canvas bg-clip-text text-transparent">
//               move businesses.
//             </span>
//           </h1>
//           <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-canvas/70 sm:mt-4 sm:text-base lg:text-lg [@media(max-height:760px)]:lg:text-base">
//             Atmo Code helps businesses create high-performance websites, web applications, and digital products that
//             look better, work faster, and scale with their needs.
//           </p>
//         </div>

//         {/* Mobile and tablet: all 8 images in one slider that keeps moving smoothly. Edges fade out. */}
//         <div className={`-mx-4 mt-8 sm:-mx-6 sm:mt-10 lg:hidden ${edgeFade}`}>
//           <Suspense fallback={<div className="h-64" aria-hidden="true" />}>
//             <Swiper
//               modules={[Autoplay]}
//               slidesPerView="auto"
//               spaceBetween={12}
//               loop
//               grabCursor
//               speed={6000}
//               autoplay={{ delay: 0, disableOnInteraction: false, pauseOnMouseEnter: false }}
//               className="[&_.swiper-wrapper]:!ease-linear"
//             >
//               {slides.map((slide, index) => (
//                 <SwiperSlide key={`${slide.title}-${index}`} className="!w-60 sm:!w-72">
//                   <article className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-foreground shadow-xl shadow-black/60 ring-1 ring-canvas/10">
//                     {/* eslint-disable-next-line @next/next/no-img-element */}
//                     <img
//                       src={slide.image}
//                       alt={slide.title}
//                       loading="lazy"
//                       className="absolute inset-0 h-full w-full object-cover"
//                     />
//                     <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent" />
//                     <h3 className="absolute inset-x-0 bottom-0 p-3 text-sm font-semibold leading-snug text-canvas">
//                       {slide.title}
//                     </h3>
//                   </article>
//                 </SwiperSlide>
//               ))}
//             </Swiper>
//           </Suspense>
//         </div>

//         {/* Large screens: 4 overlapping cards, the image and title change on hover */}
//         <div className="relative mx-auto mt-12 hidden max-w-5xl lg:block">
//           <div className="flex justify-center">
//             {cards.map((c, i) => (
//               <article
//                 key={c.title}
//                 className={`
//                   group relative aspect-video w-72 overflow-hidden rounded-2xl bg-foreground xl:w-80
//                   shadow-xl shadow-black/60 ring-1 ring-canvas/10
//                   transition-all duration-500 ease-out hover:z-10
//                   [@media(max-height:760px)]:w-60 [@media(max-height:760px)]:xl:w-64
//                   ${i !== 0 ? "-ml-10" : ""}
//                   ${c.pos}
//                 `}
//               >
//                 {/* Normal image */}
//                 {/* eslint-disable-next-line @next/next/no-img-element */}
//                 <img
//                   src={c.image}
//                   alt={c.title}
//                   loading="lazy"
//                   className="absolute inset-0 h-full w-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:opacity-0"
//                 />
//                 {/* Hover image */}
//                 {/* eslint-disable-next-line @next/next/no-img-element */}
//                 <img
//                   src={c.hover}
//                   alt={c.hoverTitle}
//                   loading="lazy"
//                   className="absolute inset-0 h-full w-full scale-110 object-cover opacity-0 transition-all duration-700 group-hover:scale-100 group-hover:opacity-100"
//                 />

//                 {/* Theme gradient */}
//                 <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent" />

//                 {/* Title: slides up and is replaced by the hover title */}
//                 <div className="absolute inset-x-0 bottom-0 p-4 text-canvas">
//                   <div className="relative h-7 overflow-hidden">
//                     <h3 className="absolute inset-x-0 text-lg font-semibold leading-7 transition-all duration-500 group-hover:-translate-y-full group-hover:opacity-0">
//                       {c.title}
//                     </h3>
//                     <p
//                       aria-hidden="true"
//                       className="absolute inset-x-0 translate-y-full text-lg font-semibold leading-7 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
//                     >
//                       {c.hoverTitle}
//                     </p>
//                   </div>
//                 </div>
//               </article>
//             ))}
//           </div>

//           {/* Floating tips: placed after the cards, so they need no z-index */}
//           <span className="absolute -top-8 left-4 rounded-xl bg-primary px-3 py-1 text-xs font-medium text-primary-foreground shadow-lg shadow-primary/30">
//             Fast Delivery
//           </span>
//           <span className="absolute -top-6 right-4 rounded-xl bg-canvas px-3 py-1 text-xs font-medium text-foreground shadow-lg shadow-black/30">
//             Pixel Perfect
//           </span>
//         </div>

//         {/* CTA */}
//         <div className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-10 sm:gap-4 lg:mt-12">
//           <Button href="/contact">Get a Free Quote</Button>
//           <Button href="/services" variant="light">
//             Our Services
//           </Button>
//         </div>
//       </Container>
//     </section>
//   );
// }