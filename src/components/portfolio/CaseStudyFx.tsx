"use client";

import { useEffect, useRef, useState } from "react";

// true once the element has scrolled into view
function useSeen<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, seen };
}

export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, seen } = useSeen<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        seen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function ScoreRing({ label, value }: { label: string; value: number }) {
  const { ref, seen } = useSeen<HTMLDivElement>();
  const score = Math.min(100, Math.max(0, value));
  const length = 2 * Math.PI * 52;
  return (
    <div ref={ref} className="flex flex-col items-center rounded-2xl border border-default bg-surface p-6">
      <div className="relative h-32 w-32">
        <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="10" className="text-muted opacity-20" />
          <circle
            cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round"
            strokeDasharray={length}
            strokeDashoffset={seen ? length * (1 - score / 100) : length}
            className="text-primary transition-[stroke-dashoffset] duration-1000 ease-out motion-reduce:transition-none"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-heading text-3xl font-bold text-foreground">
          {value}
        </span>
      </div>
      <p className="mt-3 text-center text-sm text-muted">{label}</p>
    </div>
  );
}

// Hides the whole section if the video cannot be loaded
export function DemoVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    // the error can happen before React attaches onError
    if (ref.current?.error) setFailed(true);
  }, []);

  if (failed) return null;

  return (
    <section className="mt-14">
      <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">Demo</h2>
      <video
        ref={ref}
        src={src}
        controls
        preload="metadata"
        onError={() => setFailed(true)}
        className="mt-5 aspect-video w-full rounded-2xl border border-default"
      />
    </section>
  );
}