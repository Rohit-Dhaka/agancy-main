import type { Metadata } from "next";
import { Suspense } from "react";
import { DM_Sans, Quicksand } from "next/font/google";
import "./globals.css";
import SiteProvider from "@/components/providers/SiteProvider";
import AnnouncementBar from "../components/layout/AnnouncementBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { site } from "@/lib/site";
import { getActiveLogos } from "@/lib/api";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });
const quicksand = Quicksand({ subsets: ["latin"], variable: "--font-quicksand", display: "swap" });

export const metadata: Metadata = {
  title: { default: `${site.name} | Web & App Development Agency`, template: `%s | ${site.name}` },
  description: site.tagline,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const logos = await getActiveLogos();

  return (
    <html lang="en" className={`${dmSans.variable} ${quicksand.variable}`}>
      <body className="bg-canvas font-body text-foreground antialiased">
        <SiteProvider>
          <AnnouncementBar />
          {/* Navbar usePathname() use karta hai, isliye Suspense zaroori hai */}
          <Suspense fallback={null}>
            <Navbar logos={logos} />
          </Suspense>
          <main>{children}</main>
          <Footer />
        </SiteProvider>
      </body>
    </html>
  );
}