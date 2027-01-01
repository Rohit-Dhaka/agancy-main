import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import OurStory from "@/components/about/OurStory";
import Stats from "@/components/about/Stats";
import WhyChooseUs from "@/components/about/WhyChooseUs";
import Team from "@/components/about/Team";
import Workspace from "@/components/about/Workspace";
import AboutCta from "@/components/about/AboutCta";

export const metadata: Metadata = {
  title: "About us | AtmoCode",
  description: "Meet AtmoCode, the team that designs and builds websites and software.",
};

export default function AboutPage() {
  return (
    <main className="bg-white font-['DM_Sans']">
      <AboutHero />
      <OurStory />
      <Stats />
      <WhyChooseUs />
      <Team />
      <Workspace />
      <AboutCta />
    </main>
  );
}