import "server-only";

import { z } from "zod";

import { apiFetch } from "@/lib/api/client";

const cartSchema = z.object({
  token: z.string(),
  totalItems: z.number(),
  subtotal: z.number(), // cents
  currency: z.string(),
});

export type Cart = z.infer<typeof cartSchema>;

// Per-user data: deliberately not cached, it depends on the cart token cookie.
export async function getCart(token: string): Promise<Cart> {
  const data = await apiFetch<unknown>("/cart", { "x-cart-token": token });
  return cartSchema.parse(data);
}
