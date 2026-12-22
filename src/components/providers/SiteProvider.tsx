"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { apiData } from "@/lib/api";
import { site as fallback } from "@/lib/site";
import type { CurrentLogo, SiteInfo } from "@/types";

type Ctx = { info: SiteInfo; logo: CurrentLogo | null };

const defaultInfo: SiteInfo = {
  siteName: fallback.name,
  tagline: fallback.tagline,
  email: fallback.email,
  phone: fallback.phone,
  address: fallback.address,
};

const SiteContext = createContext<Ctx>({ info: defaultInfo, logo: null });

export const useSite = () => useContext(SiteContext);

export default function SiteProvider({ children }: { children: React.ReactNode }) {
  const [info, setInfo] = useState<SiteInfo>(defaultInfo);
  const [logo, setLogo] = useState<CurrentLogo | null>(null);

  useEffect(() => {
    apiData<SiteInfo>("/public/site-info").then((d) => {
      if (d) setInfo({ ...defaultInfo, ...d });
    });
    apiData<CurrentLogo>("/public/logo").then((d) => {
      if (d) setLogo(d);
    });
  }, []);

  // favicon admin se
  useEffect(() => {
    if (!info.favicon) return;
    let link = document.querySelector<HTMLLinkElement>("link[rel~='icon']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = info.favicon;
  }, [info.favicon]);

  return <SiteContext.Provider value={{ info, logo }}>{children}</SiteContext.Provider>;
}
