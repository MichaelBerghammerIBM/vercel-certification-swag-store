"use client";

import { Column, Grid, Heading, Search, SkeletonText, Tile } from "@carbon/react";
import { useRouter } from "next/navigation";
import { useRef, type FormEvent } from "react";

export function SearchView({ query }: { query: string }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = inputRef.current?.value.trim() ?? "";
    router.push(value ? `/search?q=${encodeURIComponent(value)}` : "/search");
  }

  return (
    <Grid>
      <Column sm={4} md={8} lg={16}>
        <Heading className="cds--type-productive-heading-05 mb-6">Search</Heading>
        <form onSubmit={handleSubmit} className="mb-8">
          <Search
            ref={inputRef}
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
