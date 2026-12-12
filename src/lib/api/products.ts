import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { z } from "zod";

import { ApiError, apiFetch, apiFetchWithMeta } from "@/lib/api/client";

const productSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  description: z.string(),
  category: z.string(),
  price: z.number(), // minor units (cents)
  currency: z.string(),
  images: z.array(z.string()),
});

export type Product = z.infer<typeof productSchema>;

// Catalog data changes rarely and is shared by all users, so cache it (see the
// "products" profile in next.config.ts) and tag it for on-demand invalidation.
export async function getFeaturedProducts(limit: number): Promise<Product[]> {
  "use cache";
  cacheLife("products");
  cacheTag("products");

  const data = await apiFetch<unknown>(`/products?featured=true&limit=${limit}`);
  return z.array(productSchema).parse(data);
}

const paginationSchema = z.object({
  page: z.number(),
  limit: z.number(),
  total: z.number(),
  totalPages: z.number(),
});

export type Pagination = z.infer<typeof paginationSchema>;

// One page of the catalog, optionally filtered by a search term. Cached per page and term.
export async function listProducts({
  page,
  limit,
  search,
  category,
}: {
  page: number;
  limit: number;
  search?: string;
  category?: string;
}): Promise<{ products: Product[]; pagination: Pagination }> {
  "use cache";
  cacheLife("products");
  cacheTag("products");

  const params = new URLSearchParams({ page: String(page), limit: String(limit) });
  if (search) params.set("search", search);
  if (category) params.set("category", category);

  const { data, meta } = await apiFetchWithMeta<unknown, unknown>(`/products?${params}`);
  return {
    products: z.array(productSchema).parse(data),
    pagination: z.object({ pagination: paginationSchema }).parse(meta).pagination,
  };
}

// The API has no categories endpoint, so derive the list from the catalog.
export async function listCategories(): Promise<string[]> {
  "use cache";
  cacheLife("products");
  cacheTag("products");

  const data = await apiFetch<unknown>("/products?limit=100");
  const products = z.array(productSchema.pick({ category: true })).parse(data);
  return [...new Set(products.map((product) => product.category))].sort();
}

// Cached per slug. Returns null for unknown products so callers can use notFound().
export async function getProduct(slug: string): Promise<Product | null> {
  "use cache";
  cacheLife("products");
  cacheTag("products", `product:${slug}`);

  try {
    const data = await apiFetch<unknown>(
      `/products/${encodeURIComponent(slug)}`,
    );
    return productSchema.parse(data);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

// Slugs prerendered at build time. Unknown slugs still render on demand.
export async function listProductSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("products");
  cacheTag("products");

  const data = await apiFetch<unknown>("/products?limit=100");
  return z
    .array(productSchema.pick({ slug: true }))
    .parse(data)
    .map((product) => product.slug);
}

const stockSchema = z.object({
  stock: z.number(),
  inStock: z.boolean(),
  lowStock: z.boolean(),
});

export type Stock = z.infer<typeof stockSchema>;

// Real-time on purpose: deliberately not cached, availability must never be stale.
export async function getStock(slug: string): Promise<Stock> {
  const data = await apiFetch<unknown>(`/products/${encodeURIComponent(slug)}/stock`);
  return stockSchema.parse(data);
}
