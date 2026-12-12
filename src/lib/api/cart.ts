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
        price: z.number(), // cents, per unit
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

// The API addresses cart items by product id. It does not check stock here, callers must.
export async function updateCartItem(
  token: string,
  productId: string,
  quantity: number,
): Promise<Cart> {
  const data = await apiFetch<unknown>(`/cart/${encodeURIComponent(productId)}`, {
    method: "PATCH",
    headers: { "x-cart-token": token },
    body: { quantity },
  });
  return cartSchema.parse(data);
}

export async function removeCartItem(token: string, productId: string): Promise<Cart> {
  const data = await apiFetch<unknown>(`/cart/${encodeURIComponent(productId)}`, {
    method: "DELETE",
    headers: { "x-cart-token": token },
  });
  return cartSchema.parse(data);
}
