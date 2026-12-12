"use client";

import { Loading, Select, SelectItem } from "@carbon/react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";

import { useSearchPending, useSearchTransition } from "@/components/search/search-pending";
import { Search } from "@/components/ui/carbon";
import type { Category } from "@/lib/api/products";

// Carbon's Search and Select forward extra props to the element, but their types omit `name`.
const queryField = { name: "q" } as object;
const categoryField = { name: "category" } as object;

const MIN_QUERY_LENGTH = 3;
const DEBOUNCE_MS = 300;

type FormProps = {
  categories: Category[];
  query: string;
  category: string;
};

// The search state lives in the URL (?q=...&category=...), so refreshing or sharing the
// link restores the same results. Submitting builds that URL from the form fields.
function FiltersForm({ categories, query, category }: FormProps) {
  const router = useRouter();
  const startTransition = useSearchTransition();
  const pending = useSearchPending();
  const formRef = useRef<HTMLFormElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [value, setValue] = useState(query);
  const [syncedQuery, setSyncedQuery] = useState(query);

  // Follow the URL when it changes from outside (back/forward, links), not while typing.
  if (query !== syncedQuery) {
    setSyncedQuery(query);
    if (query !== value.trim()) setValue(query);
  }

  useEffect(() => () => clearTimeout(timer.current), []);

  function navigate(q: string, selected: string, replace = false) {
    const params = new URLSearchParams();
    // Empty values are removed from the URL, and any filter change resets the page.
    if (q.trim()) params.set("q", q.trim());
    if (selected) params.set("category", selected);

    const search = params.toString();
    const href = search ? `/search?${search}` : "/search";
    startTransition(() => {
      if (replace) router.replace(href);
      else router.push(href);
    });
  }

  // Search as you type, but only from 3 characters. Emptying the field also searches,
  // which removes the term from the URL and brings back the default listing.
  function handleChange(next: string) {
    setValue(next);
    clearTimeout(timer.current);

    const length = next.trim().length;
    if (length > 0 && length < MIN_QUERY_LENGTH) return;
    if (next.trim() === query) return;

    const selected = String(new FormData(formRef.current ?? undefined).get("category") ?? "");
    timer.current = setTimeout(
      () => navigate(next, selected, true),
      length === 0 ? 0 : DEBOUNCE_MS,
    );
  }

  return (
    <form
      ref={formRef}
      action="/search"
      method="get"
      className="mb-8 flex flex-col gap-4 min-[42rem]:flex-row"
      onSubmit={(event) => {
        event.preventDefault();
        clearTimeout(timer.current);
        const data = new FormData(event.currentTarget);
        navigate(String(data.get("q") ?? ""), String(data.get("category") ?? ""));
      }}
    >
      {/* The spinner replaces Carbon's magnifier icon while a search is loading. */}
      <div
        data-pending={pending}
        className="relative min-w-0 flex-1 data-[pending=true]:[&_.cds--search-magnifier-icon]:invisible"
      >
        {pending ? (
          <Loading
            small
            withOverlay={false}
            description="Loading results"
            className="pointer-events-none absolute start-4 top-1/2 z-10 -translate-y-1/2"
          />
        ) : null}
        <Search
          {...queryField}
          size="lg"
          labelText="Search products"
          placeholder="Search swag"
          value={value}
          onChange={(event: { target: { value: string } }) =>
            handleChange(event.target.value)
          }
        />
      </div>
      <div className="min-[42rem]:w-64">
        <Select
          {...categoryField}
          id="category"
          size="lg"
          labelText="Category"
          hideLabel
          defaultValue={category}
          onChange={(event) => event.currentTarget.form?.requestSubmit()}
        >
          <SelectItem value="" text="All categories" />
          {categories.map(({ slug, name }) => (
            <SelectItem key={slug} value={slug} text={name} />
          ))}
        </Select>
      </div>
    </form>
  );
}

function FiltersFromUrl({ categories }: { categories: Category[] }) {
  const params = useSearchParams();
  const query = params.get("q") ?? "";
  const requested = params.get("category") ?? "";
  const category = categories.some((item) => item.slug === requested) ? requested : "";

  // The key remounts the uncontrolled select when the URL changes (back/forward, links).
  return (
    <FiltersForm
      key={category}
      categories={categories}
      query={query}
      category={category}
    />
  );
}

// useSearchParams needs a Suspense boundary. The fallback is the same form without values,
// so the field is visible immediately and never shows as a skeleton.
export function SearchFilters({ categories }: { categories: Category[] }) {
  return (
    <Suspense
      fallback={<FiltersForm categories={categories} query="" category="" />}
    >
      <FiltersFromUrl categories={categories} />
    </Suspense>
  );
}
