import type { Metadata } from "next"
import { Suspense } from "react"
import { z } from "zod"

import { SearchFilters } from "@/components/search/search-filters"
import { SearchPendingProvider, SearchResultsFrame } from "@/components/search/search-pending"
import { SearchView, SearchViewSkeleton } from "@/components/search/search-view"
import { Column, Grid, Heading } from "@/components/ui/carbon"
import { type Category, listCategories, listProducts } from "@/lib/api/products"

const description = "Search and filter the Swag Store catalog by name or category."

export const metadata: Metadata = {
  title: "Search",
  description,
  openGraph: {
    siteName: "Swag Store",
    type: "website",
    title: "Search | Swag Store",
    description,
    url: "/search",
  },
}

const PAGE_SIZE = 5

const pageSchema = z.coerce.number().int().min(1).catch(1)

// Title and filters are part of the static shell. Only the results depend on the URL
// and stream in behind the skeleton.
export default async function SearchPage({ searchParams }: PageProps<"/search">) {
  const categories = await listCategories()

  return (
    <SearchPendingProvider>
      <Grid>
        <Column
          sm={4}
          md={8}
          lg={16}
        >
          <Heading className="cds--type-productive-heading-05 mb-6">Search</Heading>
          <SearchFilters categories={categories} />
        </Column>
      </Grid>
      <SearchResultsFrame skeleton={<SearchViewSkeleton />}>
        <Suspense fallback={<SearchViewSkeleton />}>
          <SearchResults
            searchParams={searchParams}
            categories={categories}
          />
        </Suspense>
      </SearchResultsFrame>
    </SearchPendingProvider>
  )
}

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value)

async function SearchResults({ searchParams, categories }: { searchParams: PageProps<"/search">["searchParams"]; categories: Category[] }) {
  const params = await searchParams
  const query = first(params.q)?.trim() ?? ""
  const requested = first(params.category) ?? ""
  // The API rejects unknown categories, so ignore anything not in the catalog.
  const selected = categories.find((item) => item.slug === requested)
  const category = selected?.slug ?? ""
  const page = pageSchema.parse(first(params.page))

  // Without a search term or category this is the default catalog listing.
  const { products, pagination } = await listProducts({
    page,
    limit: PAGE_SIZE,
    search: query || undefined,
    category: category || undefined,
  })

  return (
    <SearchView
      query={query}
      category={category}
      categoryName={selected?.name}
      products={products}
      pagination={pagination}
    />
  )
}
