"use server"

import { refresh } from "next/cache"
import { cookies } from "next/headers"
import { z } from "zod"

import { addCartItem, createCart, getCart, removeCartItem, updateCartItem } from "@/lib/api/cart"
import { ApiError } from "@/lib/api/client"
import { getStock } from "@/lib/api/products"
import { CART_COOKIE, getCartToken } from "@/lib/cart"

export type AddToCartState = {
  status: "idle" | "success" | "error"
  message: string
}

const schema = z.object({
  productId: z.string().min(1),
  slug: z.string().min(1),
  quantity: z.coerce.number().int().min(1),
})

async function createCartCookie() {
  const cart = await createCart()
  const store = await cookies()
  store.set(CART_COOKIE, cart.token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    // No maxAge/expires: a session cookie, dropped when the browser session ends.
  })
  return cart.token
}

async function getQuantityInCart(token: string, productId: string) {
  try {
    const cart = await getCart(token)
    return cart.items.find((item) => item.productId === productId)?.quantity ?? 0
  } catch (error) {
    // A stale token means an empty cart, the add below starts a fresh one.
    if (error instanceof ApiError && error.status === 404) return 0
    throw error
  }
}

export async function addToCart(_prev: AddToCartState, formData: FormData): Promise<AddToCartState> {
  // Direct POSTs bypass the browser's min/max, so validate everything again here.
  const parsed = schema.safeParse({
    productId: formData.get("productId"),
    slug: formData.get("slug"),
    quantity: formData.get("quantity"),
  })

  if (!parsed.success) {
    return { status: "error", message: "Please choose a valid quantity." }
  }

  const { productId, slug, quantity } = parsed.data

  try {
    // The client-side max is only UX, stock is re-checked against the live API.
    const stock = await getStock(slug)

    if (!stock.inStock) {
      return { status: "error", message: "This product is out of stock." }
    }

    // Stock is shared with what this cart already holds: 3 + 3 must not pass with stock at 5.
    const existingToken = await getCartToken()
    const inCart = existingToken ? await getQuantityInCart(existingToken, productId) : 0
    const available = stock.stock - inCart

    if (quantity > available) {
      return {
        status: "error",
        message:
          inCart > 0
            ? `You already have ${inCart} in your cart, only ${Math.max(available, 0)} more available.`
            : `Only ${stock.stock} left in stock.`,
      }
    }

    let token = existingToken ?? (await createCartCookie())

    try {
      await addCartItem(token, productId, quantity)
    } catch (error) {
      // The stored cart no longer exists, start a fresh one and retry once.
      if (!(error instanceof ApiError && error.status === 404)) throw error
      token = await createCartCookie()
      await addCartItem(token, productId, quantity)
    }
  } catch (error) {
    if (error instanceof ApiError && (error.status === 409 || error.status === 422)) {
      return { status: "error", message: "That quantity is not available." }
    }
    return { status: "error", message: "Could not add to cart. Please try again." }
  }

  // Re-renders the dynamic parts of the page, such as the stock and the header cart badge.
  refresh()

  return { status: "success", message: "Added to cart." }
}

export type CartActionResult = { ok: true } | { ok: false; message: string }

const updateSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().min(1),
})

export async function updateCartQuantity(productId: string, quantity: number): Promise<CartActionResult> {
  const parsed = updateSchema.safeParse({ productId, quantity })
  const token = await getCartToken()

  if (!parsed.success || !token) {
    return { ok: false, message: "Could not update the cart." }
  }

  try {
    // The cart API does not enforce stock on updates, so check it here.
    const stock = await getStock(parsed.data.productId)

    if (parsed.data.quantity > stock.stock) {
      return { ok: false, message: `Only ${stock.stock} left in stock.` }
    }

    await updateCartItem(token, parsed.data.productId, parsed.data.quantity)
  } catch {
    return { ok: false, message: "Could not update the cart. Please try again." }
  }

  refresh()
  return { ok: true }
}

export async function removeFromCart(productId: string): Promise<CartActionResult> {
  const token = await getCartToken()

  if (!productId || !token) {
    return { ok: false, message: "Could not update the cart." }
  }

  try {
    await removeCartItem(token, productId)
  } catch (error) {
    // Already gone counts as removed.
    if (!(error instanceof ApiError && error.status === 404)) {
      return { ok: false, message: "Could not remove the item. Please try again." }
    }
  }

  refresh()
  return { ok: true }
}
