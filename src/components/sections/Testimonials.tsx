"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import Container from "@/components/ui/Container";
import { testimonials } from "@/lib/site";
import { cn } from "@/lib/utils";

// How the cards behind the top card are placed
const layers = [
  "translateY(0) rotate(0deg)",
  "translate(14px, 18px) rotate(4deg)",
  "translate(-14px, 34px) rotate(-5deg)",
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const total = testimonials.length;

  if (total === 0) return null;

  const move = (step: number) => setActive((current) => (current + step + total) % total);

  return (
    <section className="overflow-hidden bg-canvas py-16 sm:py-20 lg:py-28">
      <Container className="grid items-center gap-12 px-6 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        {/* Heading, names and arrows */}
        <div>
          <p className="font-heading text-base font-bold text-primary">Testimonials</p>
          <h2 className="mt-3 font-heading text-4xl font-bold leading-tight text-foreground sm:text-5xl">
            What our clients say
          </h2>

          <div className="mt-8 flex flex-wrap gap-2">
            {testimonials.map((item, index) => (
              <button
                key={item.name}
                type="button"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-bold transition-colors",
                  active === index
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-primary/20 text-foreground hover:border-primary"
                )}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous review"
              onClick={() => move(-1)}
              className="grid size-12 place-items-center rounded-full border border-primary text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <ArrowLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next review"
              onClick={() => move(1)}
              className="grid size-12 place-items-center rounded-full border border-primary text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <ArrowRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Card deck: every card sits in the same grid cell */}
        <div className="grid pb-10" aria-live="polite">
          {testimonials.map((item, index) => {
            const position = (index - active + total) % total;
            const isTop = position === 0;

            return (
              <figure
                key={item.name}
                aria-hidden={!isTop}
                style={{
                  transform: layers[Math.min(position, layers.length - 1)],
                  zIndex: total - position,
                  opacity: position < layers.length ? 1 : 0,
                }}
                className={cn(
                  "flex min-h-[22rem] flex-col rounded-[2rem] border p-7 shadow-2xl shadow-primary/15 transition-all duration-500 [grid-area:1/1] sm:p-10",
                  isTop ? "border-primary bg-primary text-primary-foreground" : "border-primary/20 bg-canvas text-foreground"
                )}
              >
                <Quote className="size-12" aria-hidden="true" />

                {/* Text is shown only on the top card */}
                <div className={cn("flex flex-1 flex-col transition-opacity duration-300", !isTop && "opacity-0")}>
                  <blockquote className="mt-6 font-heading text-xl font-bold leading-relaxed sm:text-2xl">
                    {item.text}
                  </blockquote>
                  <figcaption className="mt-auto flex items-center gap-4 pt-8">
                    <span className="grid size-14 shrink-0 place-items-center rounded-full bg-canvas font-heading text-xl font-bold text-primary">
                      {item.name.charAt(0)}
                    </span>
                    <span>
                      <span className="block font-bold">{item.name}</span>
                      <span className="block text-sm">{item.role}</span>
                    </span>
                  </figcaption>
                </div>
              </figure>
            );
          })}
        </div>
      </Container>
    </section>
  );
}