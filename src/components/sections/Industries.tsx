import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { industries } from "@/lib/site";

export default function Industries() {
  return (
    <section className="bg-slate-50 py-20">
      <Container>
        <SectionHeading eyebrow="Industries" title="Solutions for every industry" />
        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
          {industries.map(({ title, icon: Icon }) => (
            <div key={title} className="flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-md">
              <Icon className="h-8 w-8 text-indigo-600" />
              <p className="mt-3 text-sm font-medium">{title}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}