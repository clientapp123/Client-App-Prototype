/**
 * Catalog helpers — bridge the rich treatment catalog with the per-merchant
 * config the patient app consumes.
 *
 * The flow: clinic onboarding ticks brand partnerships (Hydrafacial, BTL, etc).
 * `applyTreatmentsToMerchant(merchant, ['hydrafacial', 'emsculpt-neo'])`
 * returns a NEW merchant config with those products + rewards merged in.
 *
 * Patient app screens that haven't been upgraded to the rich types can still
 * use the legacy flat `Merchant.products` array — `flattenCatalogProduct`
 * converts a rich product to the simple display shape (cheapest variation).
 */

import type {
  CatalogProduct,
  CatalogReward,
  CatalogTreatment,
  Merchant,
  Product,
  ProductPricing,
} from "@/lib/types";
import {
  TREATMENT_CATALOG,
  findTreatmentByBrand,
  findTreatmentByProductId,
} from "@/data/catalog/treatments";

/** All available treatments for the onboarding selector. */
export function listAvailableTreatments(): CatalogTreatment[] {
  return TREATMENT_CATALOG;
}

/** Compute the lowest displayable price (AUD) for any pricing model. */
export function lowestPriceAud(pricing: ProductPricing): number {
  switch (pricing.kind) {
    case "single":
      return pricing.priceAud;
    case "variations":
      return Math.min(...pricing.variations.map((v) => v.priceAud));
    case "bundles":
      return Math.min(...pricing.bundles.map((b) => b.priceAud));
  }
}

/** Format pricing as a short display string ("from $180" or "$58"). */
export function formatPricingLabel(pricing: ProductPricing): string {
  const lowest = lowestPriceAud(pricing);
  if (pricing.kind === "single") return `$${lowest.toLocaleString()}`;
  return `from $${lowest.toLocaleString()}`;
}

/**
 * Convert a rich CatalogProduct to the legacy flat Product shape so
 * existing patient-app screens (built against v1 schema) keep working.
 * Uses the lowest variation/bundle price for the display.
 */
export function flattenCatalogProduct(p: CatalogProduct): Product {
  return {
    id: p.id,
    name: p.name,
    category: p.brand,
    description: p.description,
    price: lowestPriceAud(p.pricing),
    image: p.image,
    durationMinutes: p.durationMinutes,
  };
}

/**
 * Apply a list of catalog treatments (by product id) to a merchant.
 * Returns a NEW merchant object — does not mutate. Idempotent: re-applying
 * the same ids replaces (not duplicates) the existing catalog entries.
 */
export function applyTreatmentsToMerchant(
  merchant: Merchant,
  treatmentProductIds: string[]
): Merchant {
  const treatments = treatmentProductIds
    .map((id) => findTreatmentByProductId(id))
    .filter((t): t is CatalogTreatment => t !== undefined);

  const newCatalogProducts: CatalogProduct[] = treatments.map((t) => t.product);
  const newCatalogRewards: CatalogReward[] = treatments
    .map((t) => t.reward)
    .filter((r): r is CatalogReward => r !== undefined);

  // Also expose them via the legacy flat `products` so existing UI renders something.
  // Preserve any flat products already on the merchant that aren't catalog-derived.
  const existingFlatProductsNotFromCatalog = merchant.products.filter(
    (p) => !findTreatmentByProductId(p.id)
  );
  const flattenedFromCatalog = newCatalogProducts.map(flattenCatalogProduct);

  return {
    ...merchant,
    products: [...existingFlatProductsNotFromCatalog, ...flattenedFromCatalog],
    catalogProducts: newCatalogProducts,
    catalogRewards: newCatalogRewards,
  };
}

/** Convenience: apply by brand labels (case-insensitive) instead of product ids. */
export function applyTreatmentsByBrandLabels(
  merchant: Merchant,
  brandLabels: string[]
): Merchant {
  const productIds = brandLabels
    .map((b) => findTreatmentByBrand(b)?.product.id)
    .filter((id): id is string => id !== undefined);
  return applyTreatmentsToMerchant(merchant, productIds);
}

export { findTreatmentByBrand, findTreatmentByProductId, TREATMENT_CATALOG };
