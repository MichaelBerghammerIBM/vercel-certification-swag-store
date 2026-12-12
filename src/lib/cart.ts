import "server-only"

import { cookies } from "next/headers"

import { ApiError } from "@/lib/api/client"
import { getCart } from "@/lib/api/cart"

export const CART_COOKIE = "cart_token"

export async function getCartToken() {
  const store = await cookies()
  return store.get(CART_COOKIE)?.value
}

export async function getCartItemCount() {
  const token = await getCartToken()
  if (!token) return 0

  try {
    const cart = await getCart(token)
    return cart.totalItems
  } catch (error) {
    // An unknown or expired token just means an empty cart.
    if (error instanceof ApiError && error.status < 500) return 0
    throw error
  }
}
