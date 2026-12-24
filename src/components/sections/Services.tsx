import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  LayoutDashboard,
  Palette,
  ShoppingCart,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    text: "Fast, secure and scalable websites and web apps, built with modern frameworks.",
    tags: ["Next.js", "React", "Node.js"],
    featured: true,
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    text: "Smooth Android and iOS apps that your customers love to use.",
    tags: ["Android", "iOS", "Cross-platform"],
    featured: false,
  },
  {
    icon: Palette,
    title: "UI / UX Design",
    text: "Clean, easy-to-use interfaces backed by research and real user feedback.",
    tags: ["Wireframes", "Prototypes", "Design systems"],
    featured: false,
  },
  {
    icon: LayoutDashboard,
    title: "Custom Software",
    text: "CRMs, dashboards and internal tools designed around the way your business works.",
    tags: ["CRM", "Dashboards", "Automation"],
    featured: true,
  },
  {
    icon: ShoppingCart,
    title: "E-commerce",
    text: "Online stores with secure payments, an easy catalog and a smooth checkout.",
    tags: ["Payments", "Catalog", "Checkout"],
    featured: false,
  },
  {
    icon: TrendingUp,
    title: "SEO and Marketing",
    text: "Technical SEO, speed optimization and campaigns that bring in the right customers.",
    tags: ["SEO", "Speed", "Campaigns"],
    featured: false,
  },
];

export default function Services({ showButton = true }: { showButton?: boolean }) {
  return (
    <section className="bg-surface py-16 sm:py-20 lg:py-28">
      <Container className="grid items-start gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,24rem)_1fr] lg:gap-16">
        {/* Left: heading stays in place while the cards scroll */}
        <div className="lg:sticky lg:top-28">
          <p className="font-heading text-base font-bold text-primary">Services</p>
          <h2 className="mt-3 font-heading text-4xl font-bold leading-tight text-foreground sm:text-5xl">
            Everything you need, from idea to launch
          </h2>
          <p className="mt-5 text-base text-muted sm:text-lg">
            Strategy, design, development and growth, all under one roof.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact">
              Talk to us
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            {showButton && (
              <Button href="/services" variant="outline">
                View all services
              </Button>
            )}
          </div>
        </div>

        {/* Right: stacking cards (from tablet up) */}
        <div className="space-y-5 sm:space-y-8">
          {services.map(({ icon: Icon, title, text, tags, featured }, index) => (
            <article
              key={title}
              style={{ top: `${7 + index}rem` }}
              className={cn(
                "group grid gap-6 rounded-[2rem] border p-3 shadow-xl shadow-primary/10 sm:sticky sm:min-h-[20rem] sm:grid-cols-[1fr_14rem]",
                featured ? "border-primary bg-primary text-primary-foreground" : "border-default bg-canvas text-foreground"
              )}
            >
              <div className="flex flex-col p-4 sm:p-7">
                <h3 className="font-heading text-2xl font-bold sm:text-3xl">{title}</h3>
                <p className={cn("mt-3 max-w-md text-base leading-relaxed", !featured && "text-muted")}>{text}</p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <li
                      key={tag}
                      className={cn(
                        "rounded-full border px-3 py-1 text-xs font-bold",
                        featured ? "border-primary-foreground/40" : "border-primary/25 text-primary"
                      )}
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <Link href="/services" className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-bold">
                  Explore {title}
                  <ArrowUpRight
                    className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              {/* Icon artwork */}
              <div
                aria-hidden="true"
                className={cn(
                  "relative grid min-h-44 place-items-center overflow-hidden rounded-3xl",
                  featured ? "bg-canvas/10" : "bg-primary/10"
                )}
              >
                <span className="absolute size-52 rounded-full border border-current opacity-15" />
                <span className="absolute size-36 rounded-full border border-dashed border-current opacity-25 transition-transform duration-700 group-hover:rotate-90" />
                <span
                  className={cn(
                    "relative grid size-24 -rotate-6 place-items-center rounded-3xl shadow-2xl transition-transform duration-500 group-hover:rotate-0 group-hover:scale-110",
                    featured ? "bg-canvas text-primary" : "bg-primary text-primary-foreground"
                  )}
                >
                  <Icon className="size-11" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}