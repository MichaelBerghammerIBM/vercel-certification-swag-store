import "server-only"

import { cookies } from "next/headers"
import { cache } from "react"

import { ApiError } from "@/lib/api/client"
import { getCart } from "@/lib/api/cart"

export const CART_COOKIE = "cart_token"

export async function getCartToken() {
  const store = await cookies()
  return store.get(CART_COOKIE)?.value
}

// Null when there is no cart yet (or the stored token is unknown or expired).
export const getCurrentCart = cache(async () => {
  const token = await getCartToken()
  if (!token) return null

  try {
    return await getCart(token)
  } catch (error) {
    if (error instanceof ApiError && error.status < 500) return null
    throw error
  }
})

export async function getCartItemCount() {
  const cart = await getCurrentCart()
  return cart?.totalItems ?? 0
}
