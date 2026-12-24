"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";

const words = ["website", "mobile app", "online store", "dashboard", "software"];
const marqueeText = "WEBSITES • APPS • SOFTWARE • DESIGN • ";

// The circle of light that follows the mouse (position comes from --x and --y)
const torch =
  "radial-gradient(240px_circle_at_var(--x,-999px)_var(--y,-999px),black,transparent)";

function Marquee({ className }: { className: string }) {
  return (
    <div
      className={`cta-marquee flex w-max whitespace-nowrap font-heading text-[7rem] font-bold leading-none sm:text-[11rem] ${className}`}
      style={{ animation: "cta-marquee 50s linear infinite" }}
    >
      <span>{marqueeText.repeat(4)}</span>
      <span>{marqueeText.repeat(4)}</span>
    </div>
  );
}

export default function StartProject() {
  const sectionRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const [wordIndex, setWordIndex] = useState(0);

  // Change the word every 2.4 seconds (not for people who asked for less motion)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setWordIndex((index) => (index + 1) % words.length), 2400);
    return () => window.clearInterval(timer);
  }, []);

  const onMove = (event: React.MouseEvent<HTMLElement>) => {
    const section = sectionRef.current;
    if (!section) return;

    // Torch and glow follow the mouse
    const box = section.getBoundingClientRect();
    section.style.setProperty("--x", `${event.clientX - box.left}px`);
    section.style.setProperty("--y", `${event.clientY - box.top}px`);

    // The round button is pulled a little towards the mouse when it is close
    const button = buttonRef.current;
    if (!button) return;
    const rect = button.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    button.style.transform = Math.hypot(dx, dy) < 220 ? `translate(${dx * 0.25}px, ${dy * 0.25}px)` : "";
  };

  const onLeave = () => {
    const section = sectionRef.current;
    if (section) {
      section.style.setProperty("--x", "-999px");
      section.style.setProperty("--y", "-999px");
    }
    if (buttonRef.current) buttonRef.current.style.transform = "";
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative overflow-hidden bg-gradient-to-br from-primary to-foreground py-20 text-primary-foreground sm:py-28 lg:py-32"
    >
      {/* Animations for this section only */}
      <style>{`
        @keyframes cta-marquee { to { transform: translateX(-50%); } }
        @keyframes cta-spin { to { transform: rotate(360deg); } }
        @keyframes cta-word {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .cta-marquee, .cta-spin, .cta-word { animation: none !important; }
        }
      `}</style>

      {/* Layer 1: big outline words, always visible but faint */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex select-none items-center overflow-hidden opacity-15">
        <Marquee className="text-transparent [-webkit-text-stroke:1.5px_var(--c-primary-foreground)]" />
      </div>

      {/* Layer 2: the same words filled in, shown only inside the light of the mouse */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden select-none items-center overflow-hidden lg:flex"
        style={{ WebkitMaskImage: torch.replaceAll("_", " "), maskImage: torch.replaceAll("_", " ") }}
      >
        <Marquee className="text-primary-foreground/30" />
      </div>

      {/* Soft glow that follows the mouse */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            "radial-gradient(500px circle at var(--x, -999px) var(--y, -999px), color-mix(in srgb, var(--c-canvas) 12%, transparent), transparent 60%)",
        }}
      />

      <Container className="relative px-4 sm:px-6">
        <div className="relative lg:pr-56">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-primary-foreground/70">
            Free consultation. Quote within 24 hours.
          </p>

          <h2 className="mt-5 font-heading text-5xl font-bold leading-[1.02] sm:text-7xl lg:text-8xl">
            <span className="sr-only">Got an idea? Let&apos;s build it.</span>

            <span aria-hidden="true">
              <span className="block text-transparent [-webkit-text-stroke:2px_var(--c-primary-foreground)]">
                Got an idea?
              </span>
              <span className="block">Let&apos;s build your</span>
              <span className="mt-2 inline-block overflow-hidden rounded-2xl bg-canvas px-4 pb-1 align-bottom text-primary sm:px-6">
                <span
                  key={wordIndex}
                  className="cta-word block"
                  style={{ animation: "cta-word 0.6s ease-out" }}
                >
                  {words[wordIndex]}
                </span>
              </span>
            </span>
          </h2>

          {/* Round button with rotating text */}
          <a
            ref={buttonRef}
            href="/contact"
            aria-label="Start your project"
            className="group relative mt-12 grid size-36 place-items-center rounded-full bg-canvas text-foreground shadow-2xl shadow-black/30 transition-[transform,scale] duration-300 hover:scale-110 sm:size-40 lg:absolute lg:bottom-0 lg:right-0 lg:mt-0"
          >
            <svg
              viewBox="0 0 120 120"
              aria-hidden="true"
              className="cta-spin absolute inset-0 size-full"
              style={{ animation: "cta-spin 16s linear infinite" }}
            >
              <defs>
                <path id="cta-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
              </defs>
              <text fill="currentColor" fontSize="10.5" fontWeight="700" letterSpacing="2">
                <textPath href="#cta-circle" textLength="270" lengthAdjust="spacing">
                  START A PROJECT • START A PROJECT •
                </textPath>
              </text>
            </svg>

            <span className="grid size-14 place-items-center rounded-full bg-primary text-primary-foreground sm:size-16">
              <ArrowUpRight
                className="size-7 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 sm:size-8"
                aria-hidden="true"
              />
            </span>
          </a>
        </div>
      </Container>
    </section>
  );
}

// import { ArrowUpRight } from "lucide-react";
// import Container from "@/components/ui/Container";

// const marqueeText = "WEBSITES • APPS • SOFTWARE • DESIGN • ";

// export default function StartProject() {
//   return (
//     <section className="relative overflow-hidden bg-gradient-to-br from-primary to-foreground py-20 text-primary-foreground sm:py-28 lg:py-32">
//       {/* Animations for this section only */}
//       <style>{`
//         @keyframes cta-marquee { to { transform: translateX(-50%); } }
//         @keyframes cta-spin { to { transform: rotate(360deg); } }
//         @media (prefers-reduced-motion: reduce) {
//           .cta-marquee, .cta-spin { animation: none !important; }
//         }
//       `}</style>

//       {/* Big outline words slowly moving behind the text */}
//       <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none opacity-15">
//         <div
//           className="cta-marquee flex w-max whitespace-nowrap font-heading text-[7rem] font-bold leading-none text-transparent [-webkit-text-stroke:1.5px_var(--c-primary-foreground)] sm:text-[11rem]"
//           style={{ animation: "cta-marquee 50s linear infinite" }}
//         >
//           <span>{marqueeText.repeat(4)}</span>
//           <span>{marqueeText.repeat(4)}</span>
//         </div>
//       </div>

//       <Container className="relative px-4 sm:px-6">
//         <div className="relative lg:pr-56">
//           <p className="text-sm font-medium uppercase tracking-[0.25em] text-primary-foreground/70">
//             Free consultation. Quote within 24 hours.
//           </p>

//           <h2 className="mt-5 font-heading text-5xl font-bold leading-[0.95] sm:text-7xl lg:text-8xl">
//             <span className="block text-transparent [-webkit-text-stroke:2px_var(--c-primary-foreground)]">
//               Got an idea?
//             </span>
//             <span className="block">Let&apos;s build it.</span>
//           </h2>

//           {/* Round button with rotating text */}
//           <a
//             href="/contact"
//             aria-label="Start your project"
//             className="group relative mt-12 grid size-36 place-items-center rounded-full bg-canvas text-foreground shadow-2xl shadow-black/30 transition-transform duration-500 hover:scale-110 sm:size-40 lg:absolute lg:bottom-0 lg:right-0 lg:mt-0"
//           >
//             <svg
//               viewBox="0 0 120 120"
//               aria-hidden="true"
//               className="cta-spin absolute inset-0 size-full"
//               style={{ animation: "cta-spin 16s linear infinite" }}
//             >
//               <defs>
//                 <path id="cta-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
//               </defs>
//               <text fill="currentColor" fontSize="10.5" fontWeight="700" letterSpacing="2">
//                 <textPath href="#cta-circle" textLength="270" lengthAdjust="spacing">
//                   START A PROJECT • START A PROJECT •
//                 </textPath>
//               </text>
//             </svg>

//             <span className="grid size-14 place-items-center rounded-full bg-primary text-primary-foreground sm:size-16">
//               <ArrowUpRight
//                 className="size-7 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 sm:size-8"
//                 aria-hidden="true"
//               />
//             </span>
//           </a>
//         </div>
//       </Container>
//     </section>
//   );
// }