import { Eye, Target } from "lucide-react";
import Container from "@/components/ui/Container";

const goals = [
  { title: "Our mission", text: "Make good software practical and affordable for businesses.", Icon: Target },
  { title: "Our vision", text: "Be the technology partner clients return to as they grow.", Icon: Eye },
];

export default function OurStory() {
  return (
    <section className="py-20">
      <Container className="grid gap-12 md:grid-cols-2">
        <div className="md:sticky md:top-28 md:self-start">
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-5xl">Our story</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            AtmoCode started with a simple idea: clients should get software they understand
            and can rely on.
          </p>
        </div>

        <div className="space-y-6">
          {goals.map(({ title, text, Icon }, i) => (
            <div
              key={title}
              className={`rounded-3xl p-8 transition-transform duration-300 hover:-translate-y-1 ${
                i === 0
                  ? "bg-primary text-primary-foreground md:mr-10"
                  : "bg-[var(--neutral-900)] text-[var(--neutral-0)] md:ml-10"
              }`}
            >
              <Icon className="h-8 w-8" />
              <h3 className="mt-6 font-heading text-2xl font-bold">{title}</h3>
              <p className="mt-3 opacity-85">{text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}