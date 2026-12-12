import "server-only";

import { connection } from "next/server";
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

// Deliberately dynamic: the API picks the active promo per call, so this is fetched on
// every request (inside <Suspense>) and never becomes part of the static shell.
export async function getPromotion(): Promise<Promotion> {
  await connection();
  return promotionSchema.parse(await apiFetch<unknown>("/promotions"));
}
