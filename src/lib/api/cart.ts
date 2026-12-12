import "server-only";

import { z } from "zod";

import { apiFetch } from "@/lib/api/client";

const cartSchema = z.object({
  token: z.string(),
  items: z.array(
    z.object({
      productId: z.string(),
      quantity: z.number(),
      lineTotal: z.number(), // cents
      product: z.object({
        name: z.string(),
        slug: z.string(),
        images: z.array(z.string()),
      }),
    }),
  ),
  totalItems: z.number(),
  subtotal: z.number(), // cents
  currency: z.string(),
});

export type Cart = z.infer<typeof cartSchema>;

// Per-user data: deliberately not cached, it depends on the cart token cookie.
export async function getCart(token: string): Promise<Cart> {
  const data = await apiFetch<unknown>("/cart", {
    headers: { "x-cart-token": token },
  });
  return cartSchema.parse(data);
}

// Creates an empty cart. No authentication needed, the token identifies the cart.
export async function createCart(): Promise<Cart> {
  const data = await apiFetch<unknown>("/cart/create", { method: "POST" });
  return cartSchema.parse(data);
}

export async function addCartItem(
  token: string,
  productId: string,
  quantity: number,
): Promise<Cart> {
  const data = await apiFetch<unknown>("/cart", {
    method: "POST",
    headers: { "x-cart-token": token },
    body: { productId, quantity },
  });
  return cartSchema.parse(data);
}
