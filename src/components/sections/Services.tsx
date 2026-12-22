import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { services } from "@/lib/site";

export default function Services({ showButton = true }: { showButton?: boolean }) {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading eyebrow="Services" title="Hum kya kya karte hain" subtitle="Idea se launch tak, sab kuch ek hi jagah." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, text, icon: Icon }) => (
            <div key={title} className="rounded-2xl border border-slate-200 p-7 transition hover:border-indigo-300 hover:shadow-lg">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
        {showButton && <div className="mt-10 text-center"><Button href="/services" variant="outline">View All Services</Button></div>}
      </Container>
    </section>
  );
}