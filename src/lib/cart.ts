import "server-only";

import { cookies } from "next/headers";

export const CART_COOKIE = "cart_token";

export async function getCartToken() {
  const store = await cookies();
  return store.get(CART_COOKIE)?.value;
}

// TODO: call GET /cart with the token once lib/api exists and return totalItems.
export async function getCartItemCount() {
  const token = await getCartToken();
  if (!token) return 0;
  return 0;
}
