import { ProductCard } from "@/components/product/product-card";
import { Pagination } from "@/components/search/pagination";
import type { Pagination as PaginationData, Product } from "@/lib/api/products";
import { categoryLabel } from "@/lib/format";
import {
  Column,
  Grid,
  SkeletonText,
} from "@/components/ui/carbon";

type SearchViewProps = {
  query: string;
  category: string;
  products: Product[];
  pagination: PaginationData;
};

export function SearchView({ query, category, products, pagination }: SearchViewProps) {
  const hrefForPage = (page: number) => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (category) params.set("category", category);
    if (page > 1) params.set("page", String(page));
    const search = params.toString();
    return search ? `/search?${search}` : "/search";
  };

  const filters = [query && `“${query}”`, category && categoryLabel(category)]
    .filter(Boolean)
    .join(" in ");
  const summary =
    products.length === 0
      ? filters
        ? `No products found for ${filters}.`
        : "No products yet."
      : filters
        ? `${pagination.total} results for ${filters}`
        : `All products (${pagination.total})`;

  return (
    <Grid>
      <Column sm={4} md={8} lg={16}>
        <p
          className="cds--type-body-02 mb-6 text-(color:--cds-text-secondary)"
          aria-live="polite"
        >
          {summary}
        </p>
        {products.length > 0 ? (
          <>
            <ul className="m-0 grid list-none grid-cols-1 gap-x-4 gap-y-8 p-0 min-[42rem]:grid-cols-2 min-[66rem]:grid-cols-3 min-[82rem]:grid-cols-5">
              {products.map((product) => (
                <li key={product.id}>
                  <ProductCard product={product} />
                </li>
              ))}
            </ul>
            <Pagination
              page={pagination.page}
              totalPages={pagination.totalPages}
              hrefForPage={hrefForPage}
            />
          </>
        ) : null}
      </Column>
    </Grid>
  );
}

export function SearchViewSkeleton() {
  return (
    <Grid>
      <Column sm={4} md={8} lg={16}>
        <SkeletonText width="30%" />
        <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-x-4 gap-y-8 p-0 min-[42rem]:grid-cols-2 min-[66rem]:grid-cols-3 min-[82rem]:grid-cols-5">
          {Array.from({ length: 5 }, (_, index) => (
            <li key={index}>
              <div className="aspect-square animate-pulse bg-(--cds-skeleton-background)" />
              <SkeletonText width="80%" />
              <SkeletonText width="30%" />
            </li>
          ))}
        </ul>
      </Column>
    </Grid>
  );
}
