import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import Pagination from "@/components/portfolio/Pagination";
import PortfolioToolbar from "@/components/portfolio/PortfolioToolbar";
import ProjectCard from "@/components/portfolio/ProjectCard";
import PageHeader from "@/components/ui/PageHeader";
import { getFilters, getProjects, type ProjectSort } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "See the websites and apps we have built for our clients.",
};

const SORTS: ProjectSort[] = ["featured", "newest", "oldest", "title", "popular"];
const PAGE_SIZE = 9;

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);
const csv = (value: string | string[] | undefined) =>
  (first(value) ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

export default async function PortfolioPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;

  const search = first(sp.q)?.trim() ?? "";
  const category = csv(sp.category);
  const technology = csv(sp.technology);
  const requestedSort = first(sp.sort) as ProjectSort | undefined;
  const sort: ProjectSort = requestedSort && SORTS.includes(requestedSort) ? requestedSort : "featured";
  const view = first(sp.view) === "list" ? "list" : "grid";
  const page = Math.max(1, Number.parseInt(first(sp.page) ?? "1", 10) || 1);

  const [{ items, total }, filters] = await Promise.all([
    getProjects({
      page,
      limit: PAGE_SIZE,
      search: search || undefined,
      category: category.length > 0 ? category : undefined,
      technology: technology.length > 0 ? technology : undefined,
      sort,
    }),
    getFilters(),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const filtered = Boolean(search || category.length > 0 || technology.length > 0);

  // The filters again, for the page links
  const keep: Record<string, string> = {};
  if (search) keep.q = search;
  if (category.length > 0) keep.category = category.join(",");
  if (technology.length > 0) keep.technology = technology.join(",");
  if (sort !== "featured") keep.sort = sort;
  if (view === "list") keep.view = "list";

  return (
    <>
      <PageHeader title="Our Portfolio" subtitle="Real websites and apps we have built for real businesses." />

      <section className="py-12 sm:py-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<div className="mb-8 h-24" aria-hidden="true" />}>
            <PortfolioToolbar categories={filters?.categories ?? []} technologies={filters?.technologies ?? []} total={total} />
          </Suspense>

          {items.length === 0 ? (
            <div className="rounded-2xl border border-default bg-surface px-6 py-16 text-center">
              <h2 className="font-heading text-xl font-bold">{filtered ? "No projects found" : "Projects are coming soon"}</h2>
              <p className="mt-2 text-muted">
                {filtered ? "Try a different search or remove a filter." : "We are adding our best work here. Please check back soon."}
              </p>
              {filtered && (
                <Link href="/portfolio" className="mt-5 inline-block font-semibold text-primary hover:underline">
                  Clear all filters
                </Link>
              )}
            </div>
          ) : (
            <ul className={view === "list" ? "space-y-6" : "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"}>
              {items.map((project) => (
                <li key={project.id}>
                  <ProjectCard project={project} variant={view} />
                </li>
              ))}
            </ul>
          )}

          <Pagination page={Math.min(page, totalPages)} totalPages={totalPages} params={keep} />
        </div>
      </section>
    </>
  );
}