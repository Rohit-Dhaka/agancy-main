import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

/**
 * Colors ab navbar ke theme tokens se aa rahe hain:
 *  bg-foreground (background) | text-canvas (text) | primary / primary-foreground (accent)
 *
 * Har card ke 2 images hain:
 *  - image  : normal state
 *  - hover  : hover / tap par ye image fade-in hoti hai
 * Abhi picsum.photos ki 16:9 (800x450) live placeholder images hain.
 * Apne project screenshots ke liye in URLs ko /public/... ke path se replace kar do.
 */
const cards = [
  {
    title: "Web Development",
    tag: "Next.js · React",
    image: "https://picsum.photos/seed/web-dev-a/800/450",
    hover: "https://picsum.photos/seed/web-dev-b/800/450",
    // lg screens par tilt + vertical offset, base z-index
    pos: "lg:-rotate-6 lg:translate-y-6 z-10",
  },
  {
    title: "Mobile Apps",
    tag: "Android · iOS",
    image: "https://picsum.photos/seed/mobile-app-a/800/450",
    hover: "https://picsum.photos/seed/mobile-app-b/800/450",
    pos: "lg:-rotate-2 lg:-translate-y-2 z-20",
  },
  {
    title: "UI / UX Design",
    tag: "Figma · Prototypes",
    image: "https://picsum.photos/seed/ui-ux-a/800/450",
    hover: "https://picsum.photos/seed/ui-ux-b/800/450",
    pos: "lg:rotate-3 lg:translate-y-2 z-30",
  },
  {
    title: "Custom Software",
    tag: "SaaS · Dashboards",
    image: "https://picsum.photos/seed/software-a/800/450",
    hover: "https://picsum.photos/seed/software-b/800/450",
    pos: "lg:rotate-6 lg:translate-y-8 z-40",
  },
];


export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-foreground pb-20 pt-14 text-canvas sm:pt-20 lg:pb-28">
      {/* theme glow (primary color) */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[90vw] max-w-3xl -translate-x-1/2 rounded-full bg-primary/25 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-primary/10 blur-[100px]" />

      <Container className="relative px-4 sm:px-6">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
        
          <h1 className="mt-5 text-3xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Aapke business ko <span className="text-primary">digital</span> banate hain
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-canvas/70 sm:mt-5 sm:text-lg">
            Fast websites, mobile apps aur software jo aapke customers ko pasand aaye aur business ko grow kare.
          </p>
        </div>

        {/* Cards */}
        <div className="relative mx-auto mt-12 max-w-5xl sm:mt-16">
          {/* floating bubbles (sirf lg par) */}
          <span className="absolute -top-10 left-4 z-50 hidden rounded-xl bg-primary px-3 py-1 text-xs font-medium text-primary-foreground shadow-lg shadow-primary/30 lg:block">
            Fast Delivery
          </span>
          <span className="absolute -top-8 right-4 z-50 hidden rounded-xl bg-canvas px-3 py-1 text-xs font-medium text-foreground shadow-lg shadow-black/30 lg:block">
            Pixel Perfect
          </span>

          {/* mobile: 1 column | sm: 2 columns | lg: overlapping row */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:flex lg:justify-center lg:gap-0">
            {cards.map((c, i) => (
              <article
                key={c.title}
                className={`
                  group relative aspect-video w-full overflow-hidden rounded-2xl bg-foreground
                  shadow-xl shadow-black/60 ring-1 ring-canvas/10
                  transition-all duration-500 ease-out
                  lg:w-72 xl:w-80 ${i !== 0 ? "lg:-ml-10" : ""}
                  ${c.pos}
                  hover:z-50 hover:ring-primary/60 hover:shadow-2xl hover:shadow-primary/40
                  active:z-50 active:scale-[1.02]
                  lg:hover:!rotate-0 lg:hover:-translate-y-6 lg:hover:scale-110
                `}
              >
                {/* normal image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.image}
                  alt={c.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:opacity-0 group-active:opacity-0"
                />
                {/* hover image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.hover}
                  alt={`${c.title} preview`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full scale-110 object-cover opacity-0 transition-all duration-700 group-hover:scale-100 group-hover:opacity-100 group-active:opacity-100"
                />

                {/* theme gradient + text */}
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-canvas">
                  <h3 className="text-base font-semibold leading-snug sm:text-lg">{c.title}</h3>
                  <p className="mt-0.5 text-xs text-canvas/70">{c.tag}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-14 flex flex-wrap justify-center gap-3 sm:mt-16 sm:gap-4">
          <Button href="/contact">Get a Free Quote</Button>
          <Button href="/services" variant="light">Our Services</Button>
        </div>


      </Container>
    </section>
  );
}