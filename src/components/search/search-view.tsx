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

export function SearchView({ query }: { query: string }) {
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
        <Tile aria-live="polite">
          <p className="cds--type-body-02">
            {query ? `No products found for “${query}”.` : "No products yet."}
          </p>
        </Tile>
      </Column>
    </Grid>
  );
}

export function SearchViewSkeleton() {
  return (
    <Grid>
      <Column sm={4} md={8} lg={16}>
        <SkeletonText heading width="30%" />
        <SkeletonText paragraph lineCount={3} />
      </Column>
    </Grid>
  );
}
