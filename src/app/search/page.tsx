import { Suspense } from "react";
import { z } from "zod";

import {
  SearchView,
  SearchViewSkeleton,
} from "@/components/search/search-view";
import { listProducts } from "@/lib/api/products";

export const metadata = { title: "Search" };

const PAGE_SIZE = 5;

const pageSchema = z.coerce.number().int().min(1).catch(1);

export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return (
    <Suspense fallback={<SearchViewSkeleton />}>
      <SearchResults searchParams={searchParams} />
    </Suspense>
  );
}

async function SearchResults({
  searchParams,
}: {
  searchParams: PageProps<"/search">["searchParams"];
}) {
  const { q, page } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q)?.trim() ?? "";
  const pageNumber = pageSchema.parse(Array.isArray(page) ? page[0] : page);

  // Without a search term this is the default catalog listing.
  const { products, pagination } = await listProducts({
    page: pageNumber,
    limit: PAGE_SIZE,
    search: query || undefined,
  });

  return (
    <SearchView query={query} products={products} pagination={pagination} />
  );
}
