import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { technologies } from "@/lib/site";

export default function Technologies() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading eyebrow="Tech Stack" title="Technologies we use" subtitle="Modern aur reliable tools jo hum daily use karte hain." />
        <div className="flex flex-wrap justify-center gap-3">
          {technologies.map((t) => (
            <span key={t} className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-medium text-slate-700 shadow-sm">{t}</span>
          ))}
        </div>
      </Container>
    </section>
  );
}