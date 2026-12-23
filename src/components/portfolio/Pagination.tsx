import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

interface PaginationProps {
  page: number;
  totalPages: number;
  // The current filters, without the page number
  params: Record<string, string>;
}

function href(params: Record<string, string>, page: number) {
  const query = new URLSearchParams(params);
  if (page > 1) query.set("page", String(page));
  const text = query.toString();
  return text ? `/portfolio?${text}` : "/portfolio";
}

// 1 ... 4 5 6 ... 10
function pagesToShow(page: number, totalPages: number): (number | "gap")[] {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, index) => index + 1);

  const wanted = new Set([1, totalPages, page - 1, page, page + 1]);
  const sorted = [...wanted].filter((value) => value >= 1 && value <= totalPages).sort((a, b) => a - b);

  const result: (number | "gap")[] = [];
  sorted.forEach((value, index) => {
    if (index > 0 && value - sorted[index - 1] > 1) result.push("gap");
    result.push(value);
  });
  return result;
}

const itemClass = "grid size-10 place-items-center rounded-lg border border-default text-sm font-medium";

export default function Pagination({ page, totalPages, params }: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Pagination" className="mt-12 flex flex-wrap items-center justify-center gap-2">
      {page > 1 ? (
        <Link href={href(params, page - 1)} aria-label="Previous page" className={`${itemClass} hover:border-primary hover:text-primary`}>
          <ChevronLeft className="size-4" aria-hidden="true" />
        </Link>
      ) : (
        <span aria-hidden="true" className={`${itemClass} opacity-40`}>
          <ChevronLeft className="size-4" />
        </span>
      )}

      {pagesToShow(page, totalPages).map((item, index) =>
        item === "gap" ? (
          <span key={`gap-${index}`} aria-hidden="true" className="px-1 text-muted">
            ...
          </span>
        ) : (
          <Link
            key={item}
            href={href(params, item)}
            aria-label={`Page ${item}`}
            aria-current={item === page ? "page" : undefined}
            className={`${itemClass} ${item === page ? "border-primary bg-primary text-primary-foreground" : "hover:border-primary hover:text-primary"}`}
          >
            {item}
          </Link>
        ),
      )}

      {page < totalPages ? (
        <Link href={href(params, page + 1)} aria-label="Next page" className={`${itemClass} hover:border-primary hover:text-primary`}>
          <ChevronRight className="size-4" aria-hidden="true" />
        </Link>
      ) : (
        <span aria-hidden="true" className={`${itemClass} opacity-40`}>
          <ChevronRight className="size-4" />
        </span>
      )}
    </nav>
  );
}