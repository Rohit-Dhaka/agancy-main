import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

// Film grain made with SVG noise, so no image file is needed
const grain = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

// Mixes --c-primary with another colour from globals.css
const mix = (amount: number, base: string) => `color-mix(in oklab, var(--c-primary) ${amount}%, var(${base}))`;

// U-shaped gradient: page colour in the top middle, a --c-primary curve around it, black outside
// The first layer fades the top into the page colour, so no edge shows there
const fade = (amount: number) => `color-mix(in srgb, var(--c-canvas) ${amount}%, transparent)`;

const gradient = {
  background: `linear-gradient(to bottom,
    var(--c-canvas) 0%,
    ${fade(90)} 8%,
    ${fade(68)} 17%,
    ${fade(40)} 27%,
    ${fade(16)} 37%,
    transparent 48%),
  radial-gradient(ellipse 90% 100% at 50% 0%,
    var(--c-canvas) 0%,
    var(--c-canvas) 20%,
    ${mix(20, "--c-canvas")} 35%,
    ${mix(45, "--c-canvas")} 50%,
    ${mix(75, "--c-canvas")} 62%,
    var(--c-primary) 71%,
    ${mix(68, "--neutral-950")} 81%,
    ${mix(34, "--neutral-950")} 90%,
    ${mix(10, "--neutral-950")} 98%,
    var(--neutral-950) 106%)`,
};

export default function StartProject() {
  return (
    <section
      className="relative isolate flex min-h-[100svh] w-full flex-col items-center justify-end overflow-hidden px-6 pb-[14svh] text-center text-(--neutral-0)"
      style={gradient}
    >
      {/* Grain over the whole section */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-50 mix-blend-overlay" style={{ backgroundImage: grain }} />

      {/* Title: --c-primary on top, white at the bottom. The shadow keeps it readable. */}
      <h2 className="max-w-5xl bg-gradient-to-b from-primary from-30% to-(--neutral-0) to-85% bg-clip-text pb-3 font-heading text-5xl font-bold leading-[1.05] tracking-tight text-transparent drop-shadow-[0_4px_24px_color-mix(in_srgb,var(--neutral-950)_35%,transparent)] sm:text-7xl lg:text-8xl">
        <span className="block">Have an idea?</span>
        <span className="block">Let&apos;s build it.</span>
      </h2>
      <p className="mt-4 max-w-xl text-base opacity-85 sm:text-lg">
        Tell us what you have in mind. We&apos;ll help you plan it, design it and turn it into a website or web app that people enjoy using.
      </p>

      <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row">
        <Link
          href="/contact"
          className="group inline-flex items-center gap-4 rounded-full bg-(--neutral-0) py-2 pl-6 pr-2 text-sm font-bold text-(--neutral-950) transition-transform hover:scale-105"
        >
          Start a Project
          <span className="grid size-10 place-items-center rounded-full bg-(--neutral-950) text-(--neutral-0)">
            <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
          </span>
        </Link>
        <Link href="/portfolio" className="rounded-full px-6 py-3 text-sm font-bold opacity-80 transition-opacity hover:opacity-100">
          View our work
        </Link>
      </div>
    </section>
  );
}