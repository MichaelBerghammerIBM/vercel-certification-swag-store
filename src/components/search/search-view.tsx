import { ProductCard } from "@/components/product/product-card";
import { Pagination } from "@/components/search/pagination";
import type { Pagination as PaginationData, Product } from "@/lib/api/products";
import {
  Column,
  Grid,
  Heading,
  Search,
  SkeletonText,
  Tile,
} from "@/components/ui/carbon";

// Carbon's Search forwards extra props to the <input>, but its types omit `name`.
const queryField = { name: "q" } as object;

type SearchViewProps = {
  query: string;
  products: Product[];
  pagination: PaginationData;
};

export function SearchView({ query, products, pagination }: SearchViewProps) {
  const hrefForPage = (page: number) => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (page > 1) params.set("page", String(page));
    const search = params.toString();
    return search ? `/search?${search}` : "/search";
  };

  return (
    <Grid>
      <Column sm={4} md={8} lg={16}>
        <Heading className="cds--type-productive-heading-05 mb-6">
          Search
        </Heading>
        {/* A plain GET form keeps search working before JavaScript loads */}
        <form action="/search" method="get" className="mb-8">
          <Search
            {...queryField}
            size="lg"
            labelText="Search products"
            placeholder="Search swag"
            defaultValue={query}
          />
        </form>
      </Column>
      <Column sm={4} md={8} lg={16}>
        <p
          className="cds--type-body-02 mb-6 text-(color:--cds-text-secondary)"
          aria-live="polite"
        >
          {query
            ? `${pagination.total} results for “${query}”`
            : `All products (${pagination.total})`}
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
        ) : (
          <Tile>
            <p className="cds--type-body-02">
              {query ? `No products found for “${query}”.` : "No products yet."}
            </p>
          </Tile>
        )}
      </Column>
    </Grid>
  );
}

export function SearchViewSkeleton() {
  return (
    <Grid>
      <Column sm={4} md={8} lg={16}>
        <SkeletonText heading width="30%" />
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
