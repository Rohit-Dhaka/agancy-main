import Link from "next/link";
import Container from "@/components/ui/Container";

// Each strip has its own diagonal light, which creates the stepped effect
const strips = [
  "w-[22%] bg-[linear-gradient(45deg,transparent,transparent),linear-gradient(135deg,#673de6_55%,#303254_82%)]",
  "w-[30%] bg-[linear-gradient(135deg,#673de6_28%,#2f3152_58%)]",
  "w-[26%] bg-[linear-gradient(135deg,#673de6_8%,#38346c_40%,#40367a_100%)]",
  "w-[22%] bg-[linear-gradient(160deg,#673de6_0%,#34345c_18%,#453888_100%)]",
];

export default function SolutionCta() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="relative isolate overflow-hidden rounded-2xl px-6 py-20 text-center text-[var(--neutral-0)]">
          <div aria-hidden="true" className="absolute inset-0 -z-10 flex">
            {strips.map((strip) => (
              <div key={strip} className={`h-full ${strip}`} />
            ))}
          </div>

          <h2 className="mx-auto max-w-3xl font-heading text-3xl font-bold leading-tight sm:text-5xl">
            Launch your business website and let customers come to you
          </h2>
          <Link
            href="/contact"
            className="mt-9 inline-block rounded-2xl bg-[var(--neutral-0)] px-14 py-4 font-semibold text-[var(--neutral-900)] transition-transform hover:-translate-y-0.5"
          >
            Contact us
          </Link>
          <p className="mt-4 text-sm opacity-90">Free first consultation</p>
        </div>
      </Container>
    </section>
  );
}