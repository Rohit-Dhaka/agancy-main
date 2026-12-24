"use client";
import { Suspense } from "react";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

/**
 * Colors come from the theme tokens:
 *  bg-foreground (background) | text-canvas (text) | primary / primary-foreground (accent)
 *
 * Each card has 2 images and 2 titles:
 *  - image / title            : normal state
 *  - hover / hoverTitle       : shown on hover (desktop) and as extra slides (mobile slider)
 * These are live placeholder images (800x450). Replace the URLs with your own project screenshots.
 */
const cards = [
  {
    title: "Web Development",
    hoverTitle: "E-commerce Platforms",
    image: "https://picsum.photos/seed/web-dev-a/800/450",
    hover: "https://picsum.photos/seed/web-dev-b/800/450",
    // On large screens: tilt + vertical offset
    pos: "lg:-rotate-6 lg:translate-y-6 z-10",
  },
  {
    title: "Mobile Apps",
    hoverTitle: "Android and iOS Apps",
    image: "https://picsum.photos/seed/mobile-app-a/800/450",
    hover: "https://picsum.photos/seed/mobile-app-b/800/450",
    pos: "lg:-rotate-2 lg:-translate-y-2 z-20",
  },
  {
    title: "UI / UX Design",
    hoverTitle: "Design Systems",
    image: "https://picsum.photos/seed/ui-ux-a/800/450",
    hover: "https://picsum.photos/seed/ui-ux-b/800/450",
    pos: "lg:rotate-3 lg:translate-y-2 z-30",
  },
  {
    title: "Custom Software",
    hoverTitle: "SaaS and Dashboards",
    image: "https://picsum.photos/seed/software-a/800/450",
    hover: "https://picsum.photos/seed/software-b/800/450",
    pos: "lg:rotate-6 lg:translate-y-8 z-40",
  },
];

// Mobile slider: every card gives 2 slides (normal + hover), so 8 in total
const slides = cards.flatMap((c) => [
  { title: c.title, image: c.image },
  { title: c.hoverTitle, image: c.hover },
]);

// Left and right edges fade out, so the slides merge into the background
const edgeFade =
  "[-webkit-mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)] [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)]";

export default function Hero() {
  return (
    // Full screen minus the 80px (h-20) navbar. Gradient goes from the bottom (soft purple) up into the dark top.
    <section className="relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden bg-gradient-to-t from-primary/35 via-foreground via-60% to-foreground py-8 text-canvas sm:py-10">
      <Container className="relative px-4 sm:px-6">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-heading text-3xl font-bold leading-tight sm:text-5xl lg:text-6xl [@media(max-height:760px)]:lg:text-5xl">
            We build digital products that{" "}
            <span className="bg-gradient-to-r from-primary via-primary to-canvas bg-clip-text text-transparent">
              move businesses.
            </span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-canvas/70 sm:mt-4 sm:text-base lg:text-lg [@media(max-height:760px)]:lg:text-base">
            Atmo Code helps businesses create high-performance websites, web applications, and digital products that
            look better, work faster, and scale with their needs.
          </p>
        </div>

        {/* Mobile and tablet: all 8 images in one slider that keeps moving smoothly. Edges fade out. */}
        <div className={`-mx-4 mt-8 sm:-mx-6 sm:mt-10 lg:hidden ${edgeFade}`}>
          <Suspense fallback={<div className="h-64" aria-hidden="true" />}>
          <Swiper
            modules={[Autoplay]}
            slidesPerView="auto"
            spaceBetween={12}
            loop
            grabCursor
            speed={6000}
            autoplay={{ delay: 0, disableOnInteraction: false, pauseOnMouseEnter: false }}
            className="[&_.swiper-wrapper]:!ease-linear"
          >
            {slides.map((slide, index) => (
              <SwiperSlide key={`${slide.title}-${index}`} className="!w-60 sm:!w-72">
                <article className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-foreground shadow-xl shadow-black/60 ring-1 ring-canvas/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={slide.image}
                    alt={slide.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent" />
                  <h3 className="absolute inset-x-0 bottom-0 p-3 text-sm font-semibold leading-snug text-canvas">
                    {slide.title}
                  </h3>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
          </Suspense>
        </div>

        {/* Large screens: 4 overlapping cards, the image and title change on hover */}
        <div className="relative mx-auto mt-12 hidden max-w-5xl lg:block">
          {/* Floating bubbles */}
          <span className="absolute -top-8 left-4 z-50 rounded-xl bg-primary px-3 py-1 text-xs font-medium text-primary-foreground shadow-lg shadow-primary/30">
            Fast Delivery
          </span>
          <span className="absolute -top-6 right-4 z-50 rounded-xl bg-canvas px-3 py-1 text-xs font-medium text-foreground shadow-lg shadow-black/30">
            Pixel Perfect
          </span>

          <div className="flex justify-center">
            {cards.map((c, i) => (
              <article
                key={c.title}
                className={`
                  group relative aspect-video w-72 overflow-hidden rounded-2xl bg-foreground xl:w-80
                  shadow-xl shadow-black/60 ring-1 ring-canvas/10
                  transition-all duration-500 ease-out
                  [@media(max-height:760px)]:w-60 [@media(max-height:760px)]:xl:w-64
                  ${i !== 0 ? "-ml-10" : ""}
                  ${c.pos}
                  hover:z-50 
                  
                `}
              >
                {/* Normal image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.image}
                  alt={c.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:opacity-0"
                />
                {/* Hover image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.hover}
                  alt={c.hoverTitle}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full scale-110 object-cover opacity-0 transition-all duration-700 group-hover:scale-100 group-hover:opacity-100"
                />

                {/* Theme gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent" />

                {/* Title: slides up and is replaced by the hover title */}
                <div className="absolute inset-x-0 bottom-0 p-4 text-canvas">
                  <div className="relative h-7 overflow-hidden">
                    <h3 className="absolute inset-x-0 text-lg font-semibold leading-7 transition-all duration-500 group-hover:-translate-y-full group-hover:opacity-0">
                      {c.title}
                    </h3>
                    <p
                      aria-hidden="true"
                      className="absolute inset-x-0 translate-y-full text-lg font-semibold leading-7 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                    >
                      {c.hoverTitle}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-10 sm:gap-4 lg:mt-12">
          <Button href="/contact">Get a Free Quote</Button>
          <Button href="/services" variant="light">
            Our Services
          </Button>
        </div>
      </Container>
    </section>
  );
}