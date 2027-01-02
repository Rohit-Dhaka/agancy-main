import Link from "next/link";
import { Play } from "lucide-react";
import Container from "@/components/ui/Container";
import { testimonials } from "@/lib/site";
import { cn } from "@/lib/utils";

type Showcase = {
  label: string;
  image?: string; // for example "/showcase/bakery.jpg" (inside /public)
  video?: string; // a video link; the play icon shows only when this is set
  tall?: boolean; // tall purple card, like a person's photo
};

// Replace these with your own project screenshots, client photos and video links
const showcase: Showcase[] = [
  { label: "Real Estate", image: "https://picsum.photos/seed/estate/600/500" },
  { label: "Beauty brand", tall: true },
  { label: "Portfolio", image: "https://picsum.photos/seed/portfolio/600/500" },
  { label: "Booking", image: "https://picsum.photos/seed/booking/600/500" },
  { label: "Bakery business", tall: true },
  { label: "eCommerce", image: "https://picsum.photos/seed/shop/600/500" },
  { label: "Digital design agency", tall: true },
  { label: "Restaurant", image: "https://picsum.photos/seed/food/600/500" },
];

type Review = (typeof testimonials)[number];

// Mix the cards: after every two showcase cards comes one review
function buildTiles() {
  const reviews: Review[] = [...testimonials];
  const tiles: ({ work: Showcase } | { review: Review })[] = [];

  showcase.forEach((work, index) => {
    tiles.push({ work });
    if (index % 2 === 0 && reviews.length > 0) tiles.push({ review: reviews.shift()! });
  });
  reviews.forEach((review) => tiles.push({ review }));

  return tiles;
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="flex min-h-64 flex-col justify-between gap-8 rounded-2xl bg-surface p-4 sm:p-5">
      <blockquote className="text-sm leading-relaxed text-foreground sm:text-base">&ldquo;{review.text}&rdquo;</blockquote>
      <figcaption className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary font-bold text-primary-foreground">
          {review.name.charAt(0)}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-foreground">{review.name}</span>
          <span className="block truncate text-xs text-muted">{review.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

function ShowcaseCard({ work }: { work: Showcase }) {
  const card = (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl bg-gradient-to-b from-primary to-(--neutral-950)",
        work.tall ? "aspect-[4/5]" : "aspect-[8/7]",
      )}
    >
      {work.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={work.image}
          alt={work.label}
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      )}

      {work.tall ? (
        <>
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-(--neutral-950)/80 to-transparent" />
          <span className="absolute bottom-4 left-4 max-w-[70%] font-heading text-base font-bold leading-tight text-(--neutral-0) sm:text-lg">
            {work.label}
          </span>
        </>
      ) : (
        <span className="absolute left-3 top-3 rounded-md bg-(--neutral-950)/60 px-2.5 py-1 text-xs font-medium text-(--neutral-0) backdrop-blur">
          {work.label}
        </span>
      )}

      {work.video && <Play className="absolute right-4 top-4 size-5 fill-current text-(--neutral-0)" aria-hidden="true" />}
    </div>
  );

  if (!work.video) return card;

  return (
    <a href={work.video} target="_blank" rel="noopener noreferrer" aria-label={`Watch video: ${work.label}`} className="block">
      {card}
    </a>
  );
}

export default function Testimonials() {
  return (
    <section className="bg-canvas py-16 sm:py-20 lg:py-24">
      <Container className="px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold leading-tight text-foreground sm:text-5xl">
            See what we build for businesses like yours
          </h2>
          <p className="mt-4 text-base text-muted">Their ideas went live. Yours could be next.</p>
          <Link
            href="/portfolio"
            className="mt-6 inline-block rounded-xl bg-foreground px-8 py-3 text-sm font-bold text-canvas transition hover:-translate-y-0.5"
          >
            Explore our work
          </Link>
        </div>

        {/* Masonry grid: 2 columns on phones, 4 on large screens */}
        <div className="mt-12 columns-2 gap-3 sm:gap-4 lg:columns-4">
          {buildTiles().map((tile, index) => (
            <div key={index} className="mb-3 break-inside-avoid sm:mb-4">
              {"review" in tile ? <ReviewCard review={tile.review} /> : <ShowcaseCard work={tile.work} />}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}