import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { CartItemControls } from "@/components/cart/cart-item-controls";
import { getCurrentCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

// Async Server Component: reads the cart cookie, so render it inside <Suspense>.
export async function CartContents() {
  const cart = await getCurrentCart();

  if (!cart || cart.items.length === 0) {
    return (
      <div className="flex flex-col items-start gap-4 px-6 py-6">
        <p className="cds--type-body-01 text-(color:--cds-text-secondary)">
          Your cart is empty.
        </p>
        <Button href="/search" kind="tertiary" icon="arrow-right">
          Browse products
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      <ul className="m-0 list-none p-0">
        {cart.items.map((item) => {
          const image = item.product.images[0];

          return (
            <li
              key={item.productId}
              className="flex gap-4 border-b border-(color:--cds-border-subtle) px-6 py-5"
            >
              <div className="relative size-20 shrink-0 overflow-hidden bg-(--cds-layer-02)">
                {image ? (
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                ) : null}
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <Link
                  href={`/products/${item.product.slug}`}
                  className="cds--type-productive-heading-01 leading-snug text-(color:--cds-text-primary) hover:underline"
                >
                  {item.product.name}
                </Link>
                <p className="cds--type-body-01 text-(color:--cds-text-secondary)">
                  {formatPrice(item.product.price, cart.currency)} each
                </p>
                <CartItemControls
                  productId={item.productId}
                  name={item.product.name}
                  quantity={item.quantity}
                />
              </div>
              <p className="cds--type-body-01 shrink-0 text-(color:--cds-text-primary)">
                {formatPrice(item.lineTotal, cart.currency)}
              </p>
            </li>
          );
        })}
      </ul>
      <p className="cds--type-productive-heading-02 flex justify-between px-6 py-5 text-(color:--cds-text-primary)">
        <span>Subtotal</span>
        <span>{formatPrice(cart.subtotal, cart.currency)}</span>
      </p>
    </div>
  );
}
