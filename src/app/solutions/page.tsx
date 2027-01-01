import type { Metadata } from "next";
import SolutionsHero from "@/components/solutions/SolutionsHero";
import SolutionsList from "@/components/solutions/SolutionsList";
import SolutionProcess from "@/components/solutions/SolutionProcess";
// import SolutionFaq from "@/components/solutions/SolutionFaq";
import SolutionCta from "@/components/solutions/SolutionCta";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Websites and software solutions for your business.",
};

export default function SolutionsPage() {
  return (
    <main className="bg-canvas text-foreground">
      <SolutionsHero />
      <SolutionsList />
      <SolutionProcess />      
      <SolutionCta />
    </main>
  );
}