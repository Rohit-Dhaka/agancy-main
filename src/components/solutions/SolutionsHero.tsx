"use client";

import { useEffect, useState } from "react";
import { Briefcase, Check, Globe, Headset, MousePointer2, Printer, ShieldCheck } from "lucide-react";
import Container from "@/components/ui/Container";

const points = [
  "Designed around your daily workflow",
  "Role-based access for your whole team",
  "Fast, mobile-friendly screens",
  "Support after launch",
];

const items = [
  { name: "Business website", note: "Get more enquiries", Icon: Globe },
  { name: "Agency management", note: "Leads to invoices", Icon: Briefcase },
  { name: "Printing shop", note: "Track every job", Icon: Printer },
];

// Always dark, in both light and dark mode
const panel = "border border-primary/50 bg-[var(--neutral-800)]";

export default function SolutionsHero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % items.length), 2800);
    return () => clearTimeout(id);
  }, [active]);

  return (
    <section className="overflow-hidden bg-[var(--neutral-900)] pb-20 pt-32 text-[var(--neutral-0)]">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        {/* Left: text */}
        <div>
          <p className="font-medium text-primary">Websites and software for growing businesses</p>
          <h1 className="mt-4 font-heading text-4xl font-bold leading-tight sm:text-5xl">
            Professional solutions built for your business
          </h1>
          <ul className="mt-7 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[var(--neutral-200)]">
                <Check className="h-4 w-4 shrink-0 text-success" />
                {p}
              </li>
            ))}
          </ul>
          <a
            href="#solutions"
            className="mt-8 inline-block rounded-2xl bg-primary px-12 py-4 font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Start now
          </a>
          <p className="mt-5 flex items-center gap-2 text-sm text-[var(--neutral-300)]">
            <ShieldCheck className="h-4 w-4" /> Free first consultation
          </p>
        </div>

        {/* Right: dashboard visual */}
        <div className="relative mx-auto w-full max-w-xl pt-20">
          <div className="absolute -inset-8 bg-[linear-gradient(var(--neutral-800)_1px,transparent_1px),linear-gradient(90deg,var(--neutral-800)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(closest-side,var(--neutral-1000),transparent)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary to-transparent opacity-70 [clip-path:polygon(45%_0,100%_0,100%_65%,0_100%,0_55%)]" />

          <div className={`absolute left-0 top-6 z-10 rounded-xl p-4 ${panel}`}>
            <Headset className="h-7 w-7" />
          </div>

          <div className={`absolute right-2 top-0 z-20 w-60 rounded-2xl p-4 shadow-2xl ${panel}`}>
            <p className="text-xs text-[var(--neutral-400)]">Selected solution</p>
            <p className="mt-1 text-sm font-semibold">{items[active].name}</p>
            <span className="mt-3 inline-block rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground">
              Get a demo
            </span>
            <MousePointer2 className="absolute -bottom-4 left-24 h-8 w-8 fill-[var(--neutral-900)]" />
          </div>

          <div className="relative ml-4 space-y-3 rounded-3xl border border-primary/40 bg-[var(--neutral-900)] p-4 pt-14 sm:ml-10 sm:p-6 sm:pt-14">
            {items.map(({ name, note, Icon }, i) => (
              <button
                key={name}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={active === i}
                className={`flex w-full items-center gap-4 rounded-xl border p-3 text-left transition-all duration-500 ${
                  active === i
                    ? "-translate-x-2 border-primary bg-[var(--neutral-800)]"
                    : "border-[var(--neutral-700)] opacity-50"
                }`}
              >
                <span className="rounded-lg bg-primary/30 p-3">
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold">{name}</span>
                  <span className="block text-xs text-[var(--neutral-400)]">{note}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}