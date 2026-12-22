"use client";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { apiGet } from "@/lib/api";
import { config } from "@/lib/config";

type Post = { title: string; slug: string; excerpt?: string; image?: string; date?: string };

export default function BlogSlider() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    apiGet("/public/blog/posts?limit=8").then((json) => {
      const list = json?.data?.items ?? json?.data?.posts ?? json?.data ?? json?.posts ?? json?.items ?? [];
      if (!Array.isArray(list)) return;
      setPosts(
        list.map((p: any) => ({
          title: p.title,
          slug: p.slug,
          excerpt: p.excerpt ?? p.summary ?? p.description,
          image: p.coverImage ?? p.image ?? p.thumbnail,
          date: p.publishedAt ?? p.createdAt,
        }))
      );
    });
  }, []);

  if (posts.length === 0) return null;

  return (
    <section className="bg-slate-50 py-20">
      <Container>
        <SectionHeading eyebrow="Blog" title="Latest from our blog" />
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
          className="!pb-12"
        >
          {posts.map((p) => (
            <SwiperSlide key={p.slug} className="!h-auto">
              <a href={`${config.blogUrl}/${p.slug}`} target="_blank" rel="noopener" className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 transition hover:shadow-lg">
                {p.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.image} alt={p.title} className="h-44 w-full object-cover" />
                ) : (
                  <div className="h-44 bg-indigo-100" />
                )}
                <div className="flex flex-1 flex-col p-5">
                  {p.date && <p className="text-xs text-slate-500">{new Date(p.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>}
                  <h3 className="mt-1 line-clamp-2 font-semibold">{p.title}</h3>
                  {p.excerpt && <p className="mt-2 line-clamp-3 text-sm text-slate-600">{p.excerpt}</p>}
                  <span className="mt-auto pt-4 text-sm font-medium text-indigo-600">Read more →</span>
                </div>
              </a>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </section>
  );
}