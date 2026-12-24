"use client";

import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { ArrowUpRight, Clock } from "lucide-react";
import "swiper/css";
import "swiper/css/pagination";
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
      className="group flex h-full flex-col rounded-[1.75rem] border border-default bg-canvas p-3 transition duration-300 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10"
    >
      {/* Cover with a calendar tab cut into its corner */}
      <div className="relative">
        <div className="aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-primary/10">
          {post.coverImage?.url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.coverImage.url}
              alt={post.coverImage.alt ?? post.title}
              loading="lazy"
              className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}
        </div>

        {post.category && (
          <span className="absolute left-3 top-3 rounded-full bg-canvas px-3 py-1 text-xs font-bold text-primary">
            {post.category.name}
          </span>
        )}

        <time
          dateTime={date.toISOString()}
          className="absolute bottom-0 left-0 rounded-tr-3xl bg-canvas pr-4 pt-3 text-center"
        >
          <span className="block min-w-14 rounded-2xl bg-primary px-3 py-2 text-primary-foreground">
            <span className="block font-heading text-2xl font-bold leading-none">{date.getDate()}</span>
            <span className="mt-1 block text-xs">
              {date.toLocaleDateString("en-IN", { month: "short", year: "2-digit" })}
            </span>
          </span>
        </time>
      </div>

      <div className="flex flex-1 flex-col px-3 pb-2 pt-5">
        {!!post.readingTimeMinutes && (
          <p className="flex items-center gap-1.5 text-xs text-muted">
            <Clock className="size-3.5" aria-hidden="true" />
            {post.readingTimeMinutes} min read
          </p>
        )}
        <h3 className="mt-2 line-clamp-2 font-heading text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
          {post.title}
        </h3>
        {post.excerpt && <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{post.excerpt}</p>}

        {/* Author and open button */}
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <div className="flex min-w-0 items-center gap-2.5">
            {author?.photo?.url && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={author.photo.url} alt="" className="size-9 shrink-0 rounded-full object-cover" />
            )}
            <span className="truncate text-sm font-bold text-foreground">{author?.name ?? "Read article"}</span>
          </div>
          <span className="grid size-11 shrink-0 place-items-center rounded-full border border-primary text-primary transition duration-300 group-hover:rotate-45 group-hover:bg-primary group-hover:text-primary-foreground">
            <ArrowUpRight className="size-5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </a>
  );
}

export default function BlogSlider() {
  const [posts, setPosts] = useState<Post[]>([]);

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
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1.08}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
          className="!pb-14"
        >
          {posts.map((post) => (
            <SwiperSlide key={post.slug} className="!h-auto">
              <BlogCard post={post} />
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </section>
  );
}