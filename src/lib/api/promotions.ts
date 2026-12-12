import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { z } from "zod";

import { apiFetch } from "@/lib/api/client";

const promotionSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  discountPercent: z.number(),
  code: z.string(),
  active: z.boolean(),
});

export type Promotion = z.infer<typeof promotionSchema>;

// Shared by all users, so cache it and tag it for on-demand invalidation.
export async function getPromotion(): Promise<Promotion> {
  "use cache";
  cacheLife("minutes");
  cacheTag("promotions");

  return promotionSchema.parse(await apiFetch<unknown>("/promotions"));
}
