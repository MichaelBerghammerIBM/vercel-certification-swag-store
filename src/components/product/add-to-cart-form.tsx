"use client"

import { useActionState } from "react"
import { useFormStatus } from "react-dom"

import { addToCart, type AddToCartState } from "@/app/actions/cart"
import { QuantitySelector } from "@/components/product/quantity-selector"
import { Button } from "@/components/ui/button"

const initialState: AddToCartState = { status: "idle", message: "" }

function SubmitButton({ outOfStock }: { outOfStock: boolean }) {
  const { pending } = useFormStatus()

  return (
    <Button
      type="submit"
      icon="cart"
      disabled={outOfStock || pending}
    >
      Add to Cart
    </Button>
  )
}

type Props = { productId: string; slug: string; stock: number; inStock: boolean }

export function AddToCartForm({ productId, slug, stock, inStock }: Props) {
  const [state, action] = useActionState(addToCart, initialState)

  return (
    <form
      action={action}
      className="flex flex-col items-start gap-6"
    >
      <input
        type="hidden"
        name="productId"
        value={productId}
      />
      <input
        type="hidden"
        name="slug"
        value={slug}
      />
      {inStock ? (
        <div className="w-40">
          <QuantitySelector max={stock} />
        </div>
      ) : null}
      <SubmitButton outOfStock={!inStock} />
      <p
        role="status"
        className={`cds--type-body-01 min-h-6 ${state.status === "error" ? "text-(color:--cds-text-error)" : "text-(color:--cds-support-success)"}`}
      >
        {state.message}
      </p>
    </form>
  )
}
