import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Container from "@/components/ui/Container";

// "inputs" and "result" are shown inside the small hover card
const steps = [
  {
    title: "Idea & Strategy",
    sub: "Product discovery",
    text: "We turn your idea into a clear plan before anything is built.",
    tags: ["Research", "Roadmap", "MVP"],
    inputs: ["Ideas", "Questions"],
    result: "Clear plan",
  },
  {
    title: "UI / UX Design",
    sub: "User experience",
    text: "We study your users so your product feels easy from the first click.",
    tags: ["User flows", "Wireframes", "Prototype"],
    inputs: ["Flows", "Screens"],
    result: "Prototype",
  },
  {
    title: "Development",
    sub: "Build and test",
    text: "We build fast, secure software and test it as we go.",
    tags: ["Frontend", "Backend", "Testing"],
    inputs: ["Design", "Code"],
    result: "Working app",
  },
  {
    title: "Launch & Support",
    sub: "Go live",
    text: "We launch your product and keep it running smoothly afterwards.",
    tags: ["Deployment", "SEO", "Maintenance"],
    inputs: ["Testing", "Hosting"],
    result: "Live",
  },
];

export default function Process() {
  return (
    <section className="bg-surface py-16 sm:py-20 lg:py-24">
      <Container className="px-4 sm:px-6">
        {/* Heading */}
        <p className="font-heading text-base font-bold text-primary">Our process</p>
        <div className="mt-3 grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <h2 className="font-heading text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-6xl">
            One team. One process. From idea to launch.
          </h2>
          <div>
            <p className="text-lg leading-relaxed text-muted sm:text-xl">
              Every product we build is designed to bring results, not just look good.
            </p>
            <Link href="/services" className="group mt-6 inline-flex items-center gap-2 font-bold text-primary">
              Explore services
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Steps */}
        <ol className="mt-12 border-t border-default sm:mt-16">
          {steps.map((step, index) => (
            <li key={step.title} className="border-b border-default">
              <Link
                href="/services"
                className="group relative grid grid-cols-[2.5rem_1fr_auto] items-start gap-x-4 overflow-hidden py-8 lg:grid-cols-[4rem_1fr_24rem_5rem] lg:items-center lg:gap-x-6 lg:py-12 xl:grid-cols-[4rem_1fr_13rem_22rem_5rem]"
              >
                <span className="pt-2 text-sm tabular-nums text-muted lg:self-start">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3 className="font-heading text-2xl font-bold text-foreground transition duration-300 sm:text-4xl lg:text-muted lg:group-hover:translate-x-4 lg:group-hover:text-foreground lg:group-focus-visible:text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-base text-muted">{step.sub}</p>
                </div>

                <div className="col-start-2 col-end-4 mt-4 lg:col-auto lg:mt-0 xl:col-start-4 xl:row-start-1">
                  <p className="text-base leading-relaxed text-foreground sm:text-lg">{step.text}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {step.tags.map((tag) => (
                      <li key={tag} className="rounded-full bg-primary/10 px-4 py-1.5 text-sm text-foreground">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                <span
                  aria-hidden="true"
                  className="col-start-3 row-start-1 grid size-12 place-items-center rounded-full border border-default text-foreground transition duration-300 group-hover:border-foreground group-hover:bg-foreground group-hover:text-canvas group-focus-visible:bg-foreground group-focus-visible:text-canvas lg:col-start-4 lg:size-20 xl:col-start-5"
                >
                  <ArrowRight className="size-5 transition-transform duration-300 group-hover:-rotate-45" />
                </span>

                {/* Small card that rises on hover (desktop) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none -mb-12 hidden h-28 w-52 self-end xl:col-start-3 xl:row-start-1 translate-y-full -rotate-6 rounded-t-2xl bg-foreground p-3 text-canvas opacity-0 shadow-2xl transition duration-500 group-hover:translate-y-0 group-hover:-rotate-2 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 xl:block"
                >
                  <div className="flex h-full items-center justify-between gap-2 text-xs">
                    <div className="space-y-3">
                      {step.inputs.map((input) => (
                        <span key={input} className="block rounded-md border border-canvas/25 px-2 py-1">
                          {input}
                        </span>
                      ))}
                    </div>
                    <span className="grid size-14 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                      View
                    </span>
                    <span className="flex flex-col items-center gap-1 rounded-md border border-canvas/25 px-2 py-2 text-center">
                      <Check className="size-4 text-success" />
                      {step.result}
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}