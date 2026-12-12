import Image from "next/image";
import Link from "next/link";

import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/api/products";

export function ProductCard({ product }: { product: Product }) {
  const image = product.images[0];

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block no-underline"
    >
      <div className="relative aspect-square overflow-hidden bg-(--cds-layer-02)">
        {image ? (
          <Image
            src={image}
            alt={product.name}
            fill
            sizes="(min-width: 82rem) 20vw, (min-width: 66rem) 31vw, (min-width: 42rem) 50vw, 100vw"
            className="object-cover transition-transform duration-200 group-hover:scale-105"
          />
        ) : null}
      </div>
      <h3 className="cds--type-productive-heading-03 mt-4 text-(color:--cds-text-primary) group-hover:underline">
        {product.name}
      </h3>
      <p className="cds--type-body-02 text-(color:--cds-text-secondary)">
        {formatPrice(product.price, product.currency)}
      </p>
    </Link>
  );
}
