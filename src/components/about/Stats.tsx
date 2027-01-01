import { stats } from "@/data/aboutData";

export default function Stats() {
  return (
    <section className="bg-[#7c3aed] text-white">
      <dl className="mx-auto grid max-w-6xl gap-8 px-5 py-14 text-center sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse">
            <dt className="mt-1">{s.label}</dt>
            <dd className="font-[Quicksand] text-5xl font-bold">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}