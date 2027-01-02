"use client";

import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { ArrowUpRight } from "lucide-react";
import "swiper/css";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { apiGet } from "@/lib/api";
import { config } from "@/lib/config";

// Same shape as PostCard in the blog API
type ImageInfo = { url: string; alt?: string };
type Post = {
  title: string;
  slug: string;
  excerpt?: string;
  coverImage?: ImageInfo;
  publishedAt?: string;
  updatedAt: string;
  readingTimeMinutes?: number;
  category?: { name: string } | null;
  authors?: { name: string; slug: string; photo?: ImageInfo }[];
};

function BlogCard({ post }: { post: Post }) {
  const date = new Date(post.publishedAt ?? post.updatedAt);
  const author = post.authors?.[0];

  return (
    <a
      href={`${config.blogUrl}/${post.slug}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-canvas transition duration-500 ease-out  hover:shadow-xl hover:shadow-foreground/10"
    >
      {/* Top: cover image */}
      <div className="relative isolate aspect-[4/3] w-full shrink-0 overflow-hidden rounded-b-2xl bg-primary/10">
        {post.coverImage?.url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.coverImage.url}
            alt={post.coverImage.alt ?? post.title}
            loading="lazy"
            className="absolute inset-0 size-full transform-gpu object-cover "
          />
        )}

        {/* Category on the image */}
        {post.category && (
          <span className="absolute left-4 top-4 max-w-[calc(100%-2rem)] truncate rounded-full bg-(--neutral-950)/45 px-4 py-1.5 text-xs font-medium text-(--neutral-0) backdrop-blur-md">
            {post.category.name}
          </span>
        )}
      </div>

      {/* Bottom: details */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="line-clamp-2 font-heading text-2xl font-bold leading-tight text-foreground transition-colors duration-500 ">
          {post.title}
        </h3>

        <p className="mt-3 text-sm text-muted">
          <time dateTime={date.toISOString()}>
            {date.toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </time>
          {post.readingTimeMinutes
            ? ` · ${post.readingTimeMinutes} min read`
            : null}
        </p>

        {post.excerpt && (
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">
            {post.excerpt}
          </p>
        )}

        {/* Author and button */}
        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          {author && (
            <span className="flex min-w-0 items-center gap-2.5">
              {author.photo?.url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={author.photo.url}
                  alt=""
                  className="size-10 shrink-0 rounded-full object-cover"
                />
              ) : (
                <span className="size-10 shrink-0 rounded-full bg-primary" />
              )}
              <span className="truncate text-sm font-semibold text-foreground">
                {author.name}
              </span>
            </span>
          )}

          <span className="ml-auto inline-flex shrink-0 items-center gap-3 rounded-full bg-foreground py-1.5 pl-5 pr-1.5 text-sm text-canvas">
            Read Now
            <span className="grid size-9 place-items-center rounded-full bg-canvas text-foreground transition-transform duration-500 ease-out group-hover:rotate-45">
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </span>
          </span>
        </div>
      </div>
    </a>
  );
}

export default function BlogSlider() {
  const [posts, setPosts] = useState<Post[]>([]);

  // Loop needs enough slides, so repeat the posts when there are only a few
  const slides = posts.length < 8 ? [...posts, ...posts, ...posts] : posts;

  useEffect(() => {
    apiGet("/public/blog/posts?limit=8")
      .then((json) => {
        if (Array.isArray(json?.data)) setPosts(json.data as Post[]);
      })
      .catch((error) => console.error("Could not load blog posts", error));
  }, []);

  if (posts.length === 0) return null;

  return (
    <section className="bg-surface py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading eyebrow="Blog" title="Latest from our blog" />
        <Swiper
          modules={[Autoplay]}
          spaceBetween={24}
          slidesPerView={1.08}
          loop
          grabCursor
          speed={1200}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="!pb-6 !pt-2"
        >
          {slides.map((post, index) => (
            <SwiperSlide key={`${post.slug}-${index}`} className="!h-auto">
              <BlogCard post={post} />
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </section>
  );
}