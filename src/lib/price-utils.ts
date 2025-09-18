/**
 * Formats a price in cents to a dollar string
 * @param priceInCents - Price in cents (e.g., 1299 for $12.99)
 * @returns Formatted price string (e.g., "$12.99")
 */
export function formatPrice(priceInCents: number): string {
  const dollars = priceInCents / 100;
  return `$${dollars.toFixed(2)}`;
}

/**
 * Converts dollars to cents
 * @param priceInDollars - Price in dollars (e.g., 12.99)
 * @returns Price in cents (e.g., 1299)
 */
export function dollarsToCents(priceInDollars: number): number {
  return Math.round(priceInDollars * 100);
}

/**
 * Converts cents to dollars
 * @param priceInCents - Price in cents (e.g., 1299)
 * @returns Price in dollars (e.g., 12.99)
 */
export function centsToDollars(priceInCents: number): number {
  return priceInCents / 100;
}