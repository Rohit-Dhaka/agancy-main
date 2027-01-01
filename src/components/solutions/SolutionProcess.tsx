import { Code2, FileText, Headset, Lightbulb, MessageCircle, MousePointer2, PenTool, Phone, Rocket, TestTube } from "lucide-react";
import Container from "@/components/ui/Container";

const tile =
  "relative flex h-12 w-12 items-center justify-center rounded-xl border border-primary/50 bg-[var(--neutral-800)]";

// Three small icons joined to one main icon
function Flow({ main: Main, items }: { main: React.ElementType; items: React.ElementType[] }) {
  return (
    <div className="mx-auto w-56">
      <div className="flex justify-center">
        <span className={`${tile} bg-primary`}>
          <Main className="h-5 w-5" />
        </span>
      </div>
      <svg viewBox="0 0 224 48" className="h-12 w-full text-primary" aria-hidden="true">
        <path d="M112 0V48 M112 24H24V48 M112 24H200V48" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <div className="flex justify-between">
        {items.map((Icon, i) => (
          <span key={i} className={tile}>
            <Icon className="h-5 w-5" />
          </span>
        ))}
      </div>
    </div>
  );
}

const steps = [
  {
    title: "Share your needs",
    text: "Tell us how your business works today and where time gets lost.",
    visual: <Flow main={Lightbulb} items={[Phone, MessageCircle, FileText]} />,
  },
  {
    title: "We design and build",
    text: "We plan the screens, write the code and show you progress at every stage.",
    visual: <Flow main={PenTool} items={[Code2, TestTube, MessageCircle]} />,
  },
  {
    title: "Launch and support",
    text: "We go live, train your team and keep improving after launch.",
    visual: (
      <div className="relative mx-auto flex w-fit gap-3 rounded-2xl border border-primary/50 bg-[var(--neutral-800)] p-4">
        <span className={`${tile} bg-primary`}>
          <Rocket className="h-5 w-5" />
        </span>
        <span className={tile}>
          <Headset className="h-5 w-5" />
        </span>
        <MousePointer2 className="absolute -bottom-5 right-4 h-9 w-9 fill-[var(--neutral-900)]" />
      </div>
    ),
  },
];

export default function SolutionProcess() {
  return (
    <section className="bg-[var(--neutral-900)] bg-[radial-gradient(ellipse_at_top,color-mix(in_srgb,var(--c-primary)_40%,transparent),transparent_70%)] py-20 text-[var(--neutral-0)]">
      <Container>
        <h2 className="mx-auto mb-12 max-w-xl text-center font-heading text-3xl font-bold sm:text-5xl">
          From your idea to a working solution
        </h2>
        <ol className="grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="flex flex-col rounded-2xl border border-primary/30 bg-primary/10 p-6 transition-transform duration-300 hover:-translate-y-1"
            >
              <p className="text-sm text-[var(--neutral-400)]">Step {i + 1}</p>
              <h3 className="mt-1 font-heading text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-[var(--neutral-300)]">{s.text}</p>
              <div className="flex min-h-44 flex-1 items-end pt-6">
                <div className="w-full">{s.visual}</div>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}