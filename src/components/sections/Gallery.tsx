import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const tiles = [
  "bg-indigo-200", "bg-sky-200", "bg-emerald-200", "bg-amber-200", "bg-rose-200", "bg-violet-200",
];

export default function Gallery() {
  return (
    <section className="bg-slate-50 py-20">
      <Container>
        <SectionHeading eyebrow="Gallery" title="Hamara kaam" subtitle="Kuch recent projects aur screenshots." />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {tiles.map((c, i) => (
            // Image lagane ke liye: <img src="/images/gallery/1.jpg" className="h-full w-full object-cover" alt="" />
            <div key={i} className={`flex h-44 items-center justify-center rounded-2xl text-slate-600 sm:h-56 ${c} ${i === 0 || i === 5 ? "md:col-span-2" : ""}`}>
              Project {i + 1}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}