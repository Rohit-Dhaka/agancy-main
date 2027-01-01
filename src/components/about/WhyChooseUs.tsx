import SectionHeading from "@/components/common/SectionHeading";
import { reasons } from "@/data/aboutData";

export default function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading title="Why choose us" />
      <ul className="divide-y divide-[#e6e8ff] border-y border-[#e6e8ff]">
        {reasons.map((r) => (
          <li key={r.title} className="grid gap-2 py-6 transition-colors hover:bg-[#f5f6ff] md:grid-cols-2 md:px-4">
            <h3 className="font-[Quicksand] text-2xl font-bold text-black">{r.title}</h3>
            <p className="text-black/70">{r.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}