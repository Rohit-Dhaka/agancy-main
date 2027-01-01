import Image from "next/image";
import Link from "next/link";
import { Code2 } from "lucide-react";
import Container from "@/components/ui/Container";

export default function AboutHero() {
  return (
    <section className="overflow-hidden pb-20 pt-32">
      <Container className="grid items-center gap-14 md:grid-cols-2">
        <div>
          <p className="font-medium text-primary">About AtmoCode</p>
          <h1 className="mt-3 font-heading text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
            We build software that does its job well
          </h1>
          <p className="mt-5 max-w-md text-lg text-muted">
            AtmoCode designs and develops websites and software for growing businesses.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-2xl bg-primary px-8 py-3 font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Talk to us
          </Link>
        </div>

        <div className="relative">
          <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-br-[6rem] rounded-tl-[6rem] bg-primary" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-br-[6rem] rounded-tl-[6rem] bg-surface">
            <Image
              src="/images/about/hero.jpg"
              alt="AtmoCode team"
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl border border-default bg-canvas p-4 shadow-xl">
            <span className="rounded-xl bg-primary p-2.5 text-primary-foreground">
              <Code2 className="h-5 w-5" />
            </span>
            <span className="text-sm font-semibold text-foreground">Websites and software</span>
          </div>
        </div>
      </Container>
    </section>
  );
}