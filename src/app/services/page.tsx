import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Technologies from "@/components/sections/Technologies";
import Faq from "@/components/sections/Faq";
import StartProject from "@/components/sections/StartProject";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Our Services" subtitle="Aapke business ki har digital zarurat ka solution." />
      <Services showButton={false} />
      <Process />
      <Technologies />
      <Faq />
      <StartProject />
    </>
  );
}