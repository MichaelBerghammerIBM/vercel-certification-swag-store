import { AddToCartForm } from "@/components/product/add-to-cart-form"
import { QuantitySelector } from "@/components/product/quantity-selector"
import { StockIndicator } from "@/components/product/stock-indicator"
import { Button } from "@/components/ui/button"
import { getStock } from "@/lib/api/products"

// One stock fetch feeds the indicator, the quantity limit and the button state.
export async function Purchase({ slug, productId }: { slug: string; productId: string }) {
  const stock = await getStock(slug)

  return (
    <div className="mt-6 flex flex-col items-start gap-6">
      <StockIndicator {...stock} />
      <AddToCartForm
        productId={productId}
        slug={slug}
        stock={stock.stock}
        inStock={stock.inStock}
      />
    </div>
  )
}

// The real controls, disabled, while the stock loads. Only the stock tag pulses.
export function PurchaseFallback() {
  return (
    <div className="mt-6 flex flex-col items-start gap-6">
      <div className="h-6 w-20 animate-pulse rounded-full bg-(--cds-skeleton-background)" />
      <div className="flex flex-col items-start gap-6">
        <div className="w-40">
          <QuantitySelector max={1} disabled />
        </div>
        <Button type="button" icon="cart" disabled>
          Add to Cart
        </Button>
        <p className="min-h-6" />
      </div>
    </div>
  )
}
