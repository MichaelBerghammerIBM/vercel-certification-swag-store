import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { z } from "zod";

import { apiFetch } from "@/lib/api/client";

const productSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  description: z.string(),
  price: z.number(), // minor units (cents)
  currency: z.string(),
  images: z.array(z.string()),
});

export type Product = z.infer<typeof productSchema>;

// Catalog data changes rarely and is shared by all users, so cache it (see the
// "products" profile in next.config.ts) and tag it for on-demand invalidation.
export async function getProducts(limit: number): Promise<Product[]> {
  "use cache";
  cacheLife("products");
  cacheTag("products");

  const data = await apiFetch<unknown>(`/products?limit=${limit}`);
  return z.array(productSchema).parse(data);
}
