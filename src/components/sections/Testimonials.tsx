import { Quote } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/site";

export default function Testimonials() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading eyebrow="Testimonials" title="Clients kya kehte hain" />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-100">
              <Quote className="h-8 w-8 text-indigo-300" />
              <p className="mt-4 text-slate-700">{t.text}</p>
              <div className="mt-6">
                <p className="font-semibold">{t.name}</p>
                <p className="text-sm text-slate-500">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}