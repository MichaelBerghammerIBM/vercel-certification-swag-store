import { getCartItemCount } from "@/lib/cart";

// Async Server Component: reads the cart cookie, so render it inside <Suspense>.
export async function CartBadge() {
  const count = await getCartItemCount();
  if (count === 0) return null;

  return (
    <span className="cart-badge" aria-label={`${count} items in cart`}>
      {count}
    </span>
  );
}
