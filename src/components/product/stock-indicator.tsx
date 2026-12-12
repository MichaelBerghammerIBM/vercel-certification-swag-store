import { Tag } from "@/components/ui/carbon"
import type { Stock } from "@/lib/api/products"

export function StockIndicator({ stock, inStock, lowStock }: Stock) {
  if (!inStock) return <Tag type="gray">Out of stock</Tag>
  if (lowStock) return <Tag type="red">Only {stock} left</Tag>

  return <Tag type="green">In stock</Tag>
}
