"use client";

import { LayoutGrid, List, Search, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import type { FilterOption, ProjectSort } from "@/lib/portfolio";

const SORT_OPTIONS: { value: ProjectSort; label: string }[] = [
  { value: "featured", label: "Featured first" },
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "title", label: "A to Z" },
  { value: "popular", label: "Most viewed" },
];

const DEFAULT_SORT: ProjectSort = "featured";

const selectClass =
  "w-full rounded-lg border border-default bg-canvas px-3 py-2.5 text-sm outline-none focus:border-primary sm:w-auto";

interface PortfolioToolbarProps {
  categories: FilterOption[];
  technologies: FilterOption[];
  total: number;
}

export default function PortfolioToolbar({ categories, technologies, total }: PortfolioToolbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();

  const urlQuery = params.get("q") ?? "";
  const category = params.get("category") ?? "";
  const technology = params.get("technology") ?? "";
  const sort = (params.get("sort") ?? DEFAULT_SORT) as ProjectSort;
  const view = params.get("view") === "list" ? "list" : "grid";

  const [q, setQ] = useState(urlQuery);

  // Changing a filter always goes back to page 1
  function update(patch: Record<string, string>) {
    const next = new URLSearchParams(params.toString());
    for (const [key, value] of Object.entries(patch)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    if (next.get("sort") === DEFAULT_SORT) next.delete("sort");
    if (next.get("view") === "grid") next.delete("view");
    next.delete("page");

    const query = next.toString();
    startTransition(() => router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false }));
  }

  // Search waits until the visitor stops typing
  useEffect(() => {
    if (q.trim() === urlQuery) return;
    const timer = setTimeout(() => update({ q: q.trim() }), 400);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  function clearAll() {
    setQ("");
    startTransition(() => router.replace(view === "list" ? `${pathname}?view=list` : pathname, { scroll: false }));
  }

  const active = [
    urlQuery && { key: "q", label: `Search: ${urlQuery}` },
    category && { key: "category", label: category },
    technology && { key: "technology", label: technology },
  ].filter((item): item is { key: string; label: string } => Boolean(item));

  return (
    <div className="mb-8 space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            type="search"
            value={q}
            onChange={(event) => setQ(event.target.value)}
            placeholder="Search by name or technology..."
            aria-label="Search projects"
            maxLength={100}
            className="w-full rounded-lg border border-default bg-canvas py-2.5 pr-3 pl-10 text-sm outline-none focus:border-primary"
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <select aria-label="Filter by category" value={category} onChange={(event) => update({ category: event.target.value })} className={selectClass}>
            <option value="">All categories</option>
            {categories.map((item) => (
              <option key={item.name} value={item.name}>
                {item.name} ({item.count})
              </option>
            ))}
          </select>

          <select aria-label="Filter by technology" value={technology} onChange={(event) => update({ technology: event.target.value })} className={selectClass}>
            <option value="">All technologies</option>
            {technologies.map((item) => (
              <option key={item.name} value={item.name}>
                {item.name} ({item.count})
              </option>
            ))}
          </select>

          <select aria-label="Sort projects" value={sort} onChange={(event) => update({ sort: event.target.value })} className={selectClass}>
            {SORT_OPTIONS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>

          <div className="flex rounded-lg border border-default p-1" role="group" aria-label="Layout">
            <button
              type="button"
              aria-label="Grid view"
              aria-pressed={view === "grid"}
              onClick={() => update({ view: "grid" })}
              className={`rounded-md p-2 ${view === "grid" ? "bg-primary text-primary-foreground" : "text-muted hover:text-foreground"}`}
            >
              <LayoutGrid className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="List view"
              aria-pressed={view === "list"}
              onClick={() => update({ view: "list" })}
              className={`rounded-md p-2 ${view === "list" ? "bg-primary text-primary-foreground" : "text-muted hover:text-foreground"}`}
            >
              <List className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <p aria-live="polite" className="text-sm text-muted">
          {pending ? "Updating..." : `${total} ${total === 1 ? "project" : "projects"}`}
        </p>

        {active.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => (item.key === "q" ? setQ("") : update({ [item.key]: "" }))}
            className="inline-flex items-center gap-1 rounded-full bg-surface px-3 py-1 text-sm hover:bg-default"
          >
            {item.label}
            <X className="size-3.5" aria-label="Remove filter" />
          </button>
        ))}

        {active.length > 0 && (
          <button type="button" onClick={clearAll} className="text-sm font-medium text-primary hover:underline">
            Clear all
          </button>
        )}
      </div>
    </div>
  );
}