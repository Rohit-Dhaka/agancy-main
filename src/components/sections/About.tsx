import Link from "next/link";
import { ArrowRight, Code2, Globe, Rocket, Star } from "lucide-react";
import Container from "@/components/ui/Container";

const features = [
  {
    icon: Code2,
    title: "Modern Web Development",
    text: "We build responsive, SEO-friendly websites using React, Next.js, Node.js, and modern technologies that help businesses grow online.",
  },
  {
    icon: Rocket,
    title: "Performance & Support",
    text: "Fast loading, ongoing maintenance, SEO optimization, deployment, and continuous support to keep your business running smoothly.",
  },
];

// Placeholder initials. Replace with real client photos (with their permission).
const clients = ["A", "B", "C", "D"];

const card = "rounded-2xl border border-default bg-canvas";

export default function About() {
  return (
    <section className="bg-canvas py-16 sm:py-20 lg:py-24">
      <Container className="px-4 sm:px-6">
        {/* Title and description */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <h2 className="font-heading text-3xl font-bold leading-tight text-foreground sm:text-5xl">
            About AtmoCode
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            We are a web development agency helping startups and growing businesses turn ideas into reliable
            digital products.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[2fr_1fr]">
          {/* Left side */}
          <div className="grid gap-5 sm:grid-cols-2">
            {/* Clients */}
            <div className={`${card} flex flex-wrap items-center justify-between gap-4 p-6 sm:col-span-2 sm:px-8`}>
              <div className="flex -space-x-3" aria-hidden="true">
                {clients.map((letter) => (
                  <span
                    key={letter}
                    className="grid size-14 place-items-center rounded-full border-2 border-canvas bg-primary font-heading text-lg font-bold text-primary-foreground"
                  >
                    {letter}
                  </span>
                ))}
              </div>
              <div className="sm:text-right">
                <p className="font-heading text-lg font-bold text-foreground">150+ Happy Clients</p>
                <p className="text-sm text-muted">Trusted Worldwide</p>
              </div>
            </div>

            {/* Features */}
            {features.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className={`${card} p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/50 sm:p-10`}
              >
                <Icon className="size-10 text-primary" aria-hidden="true" />
                <h3 className="mt-8 font-heading text-2xl font-bold leading-snug text-foreground sm:min-h-[4.5rem]">
                  {title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-muted">{text}</p>
              </div>
            ))}

            {/* Rating */}
            <div className={`${card} flex items-center justify-between gap-4 p-6 sm:col-span-2 sm:px-8`}>
              <div className="flex items-center gap-4">
                <Globe className="size-10 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-heading text-lg font-bold text-foreground">Trusted Worldwide</p>
                  <p className="text-sm text-muted">Web Development Agency</p>
                </div>
              </div>
              <p className="flex items-center gap-2 text-xl font-bold text-foreground" aria-label="Rated 5.0 out of 5">
                5.0
                <Star className="size-6 fill-warning text-warning" aria-hidden="true" />
              </p>
            </div>
          </div>

          {/* Right side: purple card */}
          <div className="flex min-h-[26rem] flex-col rounded-2xl bg-gradient-to-b from-primary to-primary/65 p-8 text-primary-foreground sm:p-12">
            <h3 className="font-heading text-3xl font-bold leading-snug">
              Build Faster. Grow Smarter. Scale Your Business.
            </h3>
            <p className="mt-5 text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
              From landing pages to full-stack web applications, we help startups and businesses create
              high-performing digital products.
            </p>
            <div className="mt-auto pt-10">
              <Link
                href="/contact"
                className="group flex w-full items-center justify-center gap-3 rounded-full bg-canvas px-6 py-4 font-bold text-foreground transition hover:shadow-xl"
              >
                Start Project
                <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}