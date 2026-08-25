export function formatPrice(price: number | null | undefined, currency = "USD"): string {
  if (price === null || price === undefined) return "";
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(price);
  } catch {
    return `$${price.toFixed(2)}`;
  }
}

export function discountPercent(price: number | null, previousPrice: number | null): number | null {
  if (!price || !previousPrice || previousPrice <= price) return null;
  return Math.round((1 - price / previousPrice) * 100);
}
