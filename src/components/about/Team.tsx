import Image from "next/image";
import SectionHeading from "@/components/common/SectionHeading";
import { team } from "@/data/aboutData";

export default function Team() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading title="Meet the team" text="The people who plan, design and build your project." />
      <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
        {team.map((m) => (
          <article key={m.name}>
            <div className="relative grid aspect-[3/4] place-items-center overflow-hidden rounded-t-full bg-[#e6e8ff]">
              {m.photo ? (
                <Image src={m.photo} alt={m.name} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
              ) : (
                <span className="font-[Quicksand] text-5xl font-bold text-[#7c3aed]">{m.name[0]}</span>
              )}
            </div>
            <h3 className="mt-4 font-[Quicksand] text-lg font-bold text-black">{m.name}</h3>
            <p className="text-sm text-black/70">{m.role}</p>
            {m.link && (
              <a href={m.link} target="_blank" rel="noreferrer" className="text-sm text-[#7c3aed] underline">
                View profile
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}