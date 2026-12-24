"use client";

import { Suspense } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

// Apni images lagani hon to public/images/gallery/ mein rakhein aur yahan path badlein
const img = (id: string) => `https://images.unsplash.com/${id}?w=900&q=80`;

// 1 image = bara column, 2 images = chhota column
const columns = [
  [img("photo-1517048676732-d65bc937f952")],
  [img("photo-1497366754035-f200968a6e72"), img("photo-1522202176988-66273c2fd55f")],
  [img("photo-1552664730-d307ca884978")],
  [img("photo-1516321318423-f06f85e504b3"), img("photo-1521737604893-d14cc237f11d")],
  [img("photo-1551434678-e076c223a692")],
  [img("photo-1504384308090-c894fdcc538d"), img("photo-1497366412874-3415097a27e7")],
  [img("photo-1497366811353-6870744d04b2")],
];

export default function Gallery() {
  return (
    <section className="overflow-hidden bg-canvas py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Workflow"
          title="Inside Our Team Workspace"
          subtitle="A glimpse into the websites and digital experiences we've crafted for startups, businesses, and growing brands."
        />
      </Container>

      {/* Swiper render ke time current time padhta hai, isliye Suspense zaroori hai.
          Fallback ki height slider jitni hai taaki layout na hile */}
      <Suspense fallback={<div className="mt-10 h-64 sm:mt-14 sm:h-[456px]" />}>
        <Swiper
          modules={[Autoplay]}
          loop
          speed={5000}
          spaceBetween={16}
          slidesPerView="auto"
          autoplay={{ delay: 0, disableOnInteraction: false }}
          onAfterInit={(swiper) => {
            // Jin logon ne device par animations band ki hain, unke liye auto scroll band
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) swiper.autoplay.stop();
          }}
          // ease-linear se speed ek jaisi rehti hai, beech mein rukta nahi
          className="mt-10 sm:mt-14 [&_.swiper-wrapper]:!ease-linear"
        >
          {/* Loop ke liye list do baar */}
          {[...columns, ...columns].map((images, index) => {
            const large = images.length === 1;

            return (
              <SwiperSlide key={index} className="!w-auto">
                <div className="flex flex-col gap-4">
                  {images.map((src) => (
                    <div
                      key={src}
                      className={cn(
                        "group overflow-hidden rounded-2xl bg-primary/5",
                        large ? "h-64 w-64 sm:h-[456px] sm:w-80" : "h-[120px] w-44 sm:h-[220px] sm:w-56"
                      )}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={src}
                        alt="Team workspace"
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                  ))}
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </Suspense>
    </section>
  );
}