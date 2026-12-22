import { CheckCircle2 } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { site } from "@/lib/site";

const points = ["Custom solutions, no templates", "Transparent pricing", "On-time delivery", "Post-launch support"];

export default function About() {
  return (
    <section className="py-20">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div className="flex h-80 items-center justify-center rounded-3xl bg-indigo-50 text-6xl font-bold text-indigo-200">
          {site.name}
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">About Us</p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Hum sirf code nahi, results dete hain</h2>
          <p className="mt-4 text-slate-600">
            {site.name} ek full-service digital agency hai. Hum startups aur growing businesses ke saath milkar
            aise products banate hain jo real problems solve karein.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-2 text-sm text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-indigo-600" />{p}
              </li>
            ))}
          </ul>
          <Button href="/about" className="mt-8">Learn More</Button>
        </div>
      </Container>
    </section>
  );
}