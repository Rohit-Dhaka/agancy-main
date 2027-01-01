import Image from "next/image";
import SectionHeading from "@/components/common/SectionHeading";
import { photos } from "@/data/aboutData";

export default function Workspace() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading title="Inside our team workspace" text="Scroll sideways to look around." />
      <div tabIndex={0} aria-label="Workspace photos" className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4">
        {photos.map((p) => (
          <div key={p.src} className="relative aspect-video w-[85%] shrink-0 snap-center overflow-hidden rounded-2xl bg-[#f5f6ff] md:w-[60%]">
            <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 60vw, 85vw" className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}