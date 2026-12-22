"use client";
import { useEffect, useState } from "react";
import { getActiveLogos, type ActiveLogos } from "@/lib/api";

export type { ActiveLogos, LogoImage } from "@/lib/api";

// Ek hi request, Navbar dobara render ho to nayi request nahi jaati
let cache: Promise<ActiveLogos | null> | null = null;

function load(): Promise<ActiveLogos | null> {
  if (!cache) {
    cache = getActiveLogos().then((data) => {
      if (!data) cache = null; // fail hua to agli baar dobara try karega
      return data;
    });
  }
  return cache;
}

export function useActiveLogos(): ActiveLogos | null {
  const [logos, setLogos] = useState<ActiveLogos | null>(null);

  useEffect(() => {
    let alive = true;
    load().then((data) => {
      if (alive) setLogos(data);
    });
    return () => {
      alive = false;
    };
  }, []);

  return logos;
}