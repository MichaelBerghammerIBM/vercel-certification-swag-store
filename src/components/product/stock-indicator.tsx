import { Tag } from "@/components/ui/carbon"
import { getStock } from "@/lib/api/products"

export async function StockIndicator({ slug }: { slug: string }) {
  const { stock, inStock, lowStock } = await getStock(slug)

  if (!inStock) return <Tag type="gray">Out of stock</Tag>
  if (lowStock) return <Tag type="red">Only {stock} left</Tag>

  return <Tag type="green">In stock</Tag>
}

export function StockIndicatorSkeleton() {
  // Same size as a medium Carbon Tag: 1.5rem tall, pill shaped. A plain pulsing block, because
  // Carbon's skeleton adds its own shimmer overlay that ignores the rounded shape.
  return <div className="h-6 w-20 animate-pulse rounded-full bg-[#e0e0e0]" />
}
