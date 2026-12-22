"use client";
import Link from "next/link";
import { useSite } from "@/components/providers/SiteProvider";
import { cn } from "@/lib/utils";

export default function Logo({ className }: { className?: string }) {
  const { info, logo } = useSite();

  return (
    <Link href="/" aria-label={info.siteName} className={cn("flex items-center", className)}>
      {logo?.logo ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo.logo} alt={logo.alt} className="hidden h-9 w-auto sm:block" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo.logoIcon ?? logo.logo} alt={logo.alt} className="h-9 w-auto sm:hidden" />
        </>
      ) : (
        <span className="font-heading text-xl font-bold">{info.siteName}</span>
      )}
    </Link>
  );
}
