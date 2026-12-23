"use client";

import { useEffect } from "react";
import { trackProjectView } from "@/lib/portfolio";

// Counts one view per browser session for each project.
export default function ViewTracker({ slug }: { slug: string }) {
  useEffect(() => {
    const key = `portfolio-viewed:${slug}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {
      // Storage can be blocked; counting the view anyway is fine.
    }
    trackProjectView(slug).catch(() => {
      // View counting must never break the page.
    });
  }, [slug]);

  return null;
}