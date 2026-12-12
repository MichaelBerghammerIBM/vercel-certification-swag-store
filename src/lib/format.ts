export function formatPrice(cents: number, currency: string) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(
    cents / 100,
  );
}

// "t-shirts" -> "T-shirts"
export function categoryLabel(category: string) {
  return category.charAt(0).toUpperCase() + category.slice(1);
}
