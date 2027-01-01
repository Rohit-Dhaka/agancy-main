"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface GalleryItem {
  url: string;
  alt?: string;
  caption?: string;
}

// Grid of images. Clicking one opens a full-screen lightbox.
export default function Gallery({ images }: { images: GalleryItem[] }) {
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const prev = useCallback(
    () => setActive((i) => (i === null ? i : (i - 1 + images.length) % images.length)),
    [images.length],
  );
  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % images.length)),
    [images.length],
  );
  const COLS: Record<number, string> = {
  1: "md:grid-cols-1",
  2: "md:grid-cols-2",
  3: "md:grid-cols-[560fr_323fr_442fr]",
  4: "md:grid-cols-[560fr_323fr_442fr]",
};

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, close, prev, next]);

  if (images.length === 0) return null;

  const current = active === null ? null : images[active];

  return (
    <>
    <div className="space-y-4 md:space-y-6">
  {Array.from({ length: Math.ceil(images.length / 4) }, (_, g) => {
    const group = images.slice(g * 4, g * 4 + 4);
    return (
      <div
        key={g}
        className={`grid grid-cols-2 gap-4 md:aspect-[1385/625] md:grid-rows-2 md:gap-6 ${COLS[group.length]}`}
      >
        {group.map((img, j) => {
          const i = g * 4 + j;
          const tall = j < 2 || group.length === 3;
          return (
            <button
              key={`${img.url}-${i}`}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Open image ${i + 1} of ${images.length}`}
              className={`group relative min-h-0 overflow-hidden rounded-2xl bg-surface md:aspect-auto ${
                j === 0 ? "col-span-2 aspect-square md:col-span-1" : "aspect-[3/4]"
              } ${tall ? "md:row-span-2" : ""}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.url}
                alt={img.alt || `Project image ${i + 1}`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </button>
          );
        })}
      </div>
    );
  })}
</div>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/90 p-4"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 rounded-full bg-surface p-2 text-foreground"
          >
            <X className="h-5 w-5" />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                aria-label="Previous image"
                className="absolute left-4 rounded-full bg-surface p-2 text-foreground"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                aria-label="Next image"
                className="absolute right-4 rounded-full bg-surface p-2 text-foreground"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <figure className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.url}
              alt={current.alt || `Project image ${(active ?? 0) + 1}`}
              className="max-h-[80vh] w-auto rounded-xl object-contain"
            />
            {current.caption && (
              <figcaption className="mt-3 text-center text-sm text-canvas">
                {current.caption}
              </figcaption>
            )}
          </figure>
        </div>
      )}
    </>
  );
}