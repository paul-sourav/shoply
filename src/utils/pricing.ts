export interface ProductPricing {
  originalPrice: number | null;
  discountPercent: number | null;
  saveLabel: string | null;
}

/** Formats a numeric price with commas and up to 2 decimals when fractional. */
export function formatPrice(value: number): string {
  return Number.isInteger(value)
    ? value.toLocaleString("en-US")
    : value.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
}

/** Computes original pre-discount price and savings badge from current price & discount %. */
export function getPricing(
  price: number,
  discountPercentage: number,
): ProductPricing {
  if (discountPercentage <= 0 || discountPercentage >= 100) {
    return { originalPrice: null, discountPercent: null, saveLabel: null };
  }
  const originalPrice = price / (1 - discountPercentage / 100);
  const savings = originalPrice - price;
  if (savings < 0.01) {
    return { originalPrice: null, discountPercent: null, saveLabel: null };
  }
  const formattedSavings =
    savings >= 10 ? Math.round(savings).toString() : savings.toFixed(2);

  return {
    originalPrice,
    discountPercent: Math.round(discountPercentage),
    saveLabel: `SAVE $${formattedSavings}`,
  };
}
