import Link from "next/link";

import { ChevronLeft, ChevronRight } from "@/components/ui/icons";

type PaginationProps = {
  page: number;
  totalPages: number;
  // Builds the URL for a page so the current search term is preserved.
  hrefForPage: (page: number) => string;
};

// First, last and the neighbours of the current page, with null marking a gap.
function pageItems(page: number, totalPages: number): (number | null)[] {
  const wanted = new Set(
    [1, page - 1, page, page + 1, totalPages].filter(
      (n) => n >= 1 && n <= totalPages,
    ),
  );
  const sorted = [...wanted].sort((a, b) => a - b);

  return sorted.flatMap((n, index) => {
    const previous = sorted[index - 1];
    return previous !== undefined && n - previous > 1 ? [null, n] : [n];
  });
}

const base =
  "cds--type-body-compact-01 flex min-w-10 items-center justify-center px-3 py-2 no-underline";

const circle =
  "flex size-10 items-center justify-center border border-solid no-underline";
const circleActive = `${circle} border-(color:--cds-text-primary) text-(color:--cds-text-primary) hover:bg-(--cds-layer-hover-01)`;
const circleDisabled = `${circle} border-(color:--cds-border-disabled) text-(color:--cds-text-disabled)`;

// Real links (not buttons) so pages are prefetched, shareable and work without JavaScript.
export function Pagination({ page, totalPages, hrefForPage }: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Pagination" className="mt-8">
      <ul className="m-0 flex list-none flex-wrap items-center gap-1 p-0">
        <li>
          {page > 1 ? (
            <Link
              href={hrefForPage(page - 1)}
              className={circleActive}
              rel="prev"
              aria-label="Previous page"
            >
              <ChevronLeft size={20} />
            </Link>
          ) : (
            <span
              className={circleDisabled}
              aria-disabled="true"
              aria-label="Previous page"
            >
              <ChevronLeft size={20} />
            </span>
          )}
        </li>
        {pageItems(page, totalPages).map((item, index) =>
          item === null ? (
            <li
              key={`gap-${index}`}
              className={`${base} text-(color:--cds-text-secondary)`}
              aria-hidden="true"
            >
              …
            </li>
          ) : (
            <li key={item}>
              <Link
                href={hrefForPage(item)}
                aria-label={`Page ${item}`}
                aria-current={item === page ? "page" : undefined}
                className={
                  item === page
                    ? `${base} bg-(--cds-background-inverse) text-(color:--cds-text-inverse)`
                    : `${base} text-(color:--cds-text-primary) hover:bg-(--cds-layer-hover-01)`
                }
              >
                {item}
              </Link>
            </li>
          ),
        )}
        <li>
          {page < totalPages ? (
            <Link
              href={hrefForPage(page + 1)}
              className={circleActive}
              rel="next"
              aria-label="Next page"
            >
              <ChevronRight size={20} />
            </Link>
          ) : (
            <span
              className={circleDisabled}
              aria-disabled="true"
              aria-label="Next page"
            >
              <ChevronRight size={20} />
            </span>
          )}
        </li>
      </ul>
    </nav>
  );
}
