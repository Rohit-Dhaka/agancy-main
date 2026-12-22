import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import About from "@/components/sections/About";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import StartProject from "@/components/sections/StartProject";

export const metadata: Metadata = { title: "About Us" };

const values = [
  { title: "Quality First", text: "Har project me clean code aur proper testing." },
  { title: "Transparency", text: "Clear communication, no hidden charges." },
  { title: "Client Success", text: "Aapki growth hi hamari success hai." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About Us" subtitle="Ek passionate team jo ideas ko real products me badalti hai." />
      <About />
      <section className="bg-slate-50 py-20">
        <Container>
          <SectionHeading eyebrow="Our Values" title="Hum kis par believe karte hain" />
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-100">
                <h3 className="text-lg font-semibold">{v.title}</h3>
                <p className="mt-2 text-slate-600">{v.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <Process />
      <Testimonials />
      <StartProject />
    </>
  );
}