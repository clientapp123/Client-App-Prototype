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
  Client,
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

// ─────────────────────────────────────────────────────────────
// TGA-compliance gating helpers
// ─────────────────────────────────────────────────────────────

/**
 * True iff `client` is allowed to see this product's real name, price,
 * image, and booking CTA under TGA advertising rules.
 *
 * - Non-prescription products: anyone (logged-in or anonymous) is eligible.
 * - Prescription products: client must have a `ClientTreatmentEligibility`
 *   record for the matching `productClass`.
 */
export function isEligibleForProduct(
  client: Client | null,
  product: CatalogProduct
): boolean {
  if (!product.isPrescription) return true;
  if (!client) return false;
  return client.eligibilities.some((e) => e.productClass === product.productClass);
}

/**
 * Public-tier view model. UI components consume this rather than reading
 * the raw product so that TGA-restricted fields stay hidden by default.
 */
export function getPublicProductView(product: CatalogProduct, isEligible: boolean) {
  return {
    displayName: isEligible ? product.name : product.publicDisplayName,
    description: isEligible
      ? product.description
      : product.publicDescription ??
        "Book a consultation with our medical team to discuss this treatment.",
    showPrice: isEligible,
    showImage: isEligible,
    showResults: isEligible,
    showBookCTA: isEligible,
    requiresConsult: product.isPrescription && !isEligible,
  };
}

/**
 * Convert a rich CatalogProduct to the legacy flat Product shape so
 * existing patient-app screens (built against v1 schema) keep working.
 * Uses the lowest variation/bundle price for the display.
 *
 * If `client` is provided AND the client is NOT eligible AND the product
 * is prescription, the flat shape is sanitized for TGA compliance:
 *   - name → publicDisplayName
 *   - price → 0
 *   - image → ""
 * If `client` is omitted, the original (un-gated) shape is returned for
 * backwards compatibility with existing callers.
 */
export function flattenCatalogProduct(
  p: CatalogProduct,
  client?: Client | null
): Product {
  const gated =
    client !== undefined &&
    p.isPrescription &&
    !isEligibleForProduct(client ?? null, p);

  return {
    id: p.id,
    name: gated ? p.publicDisplayName : p.name,
    // Gated: never surface the Schedule-4 brand ("Allergan", "Inmode") to the
    // public tier — fall back to a neutral, consult-only category label.
    category: gated ? "Consultation required" : p.brand,
    // Gated: the long clinical description is advertising for the public tier;
    // use the TGA-safe outcome copy instead.
    description: gated
      ? p.publicDescription ??
        "Book a consultation with our medical team to discuss this treatment."
      : p.description,
    price: gated ? 0 : lowestPriceAud(p.pricing),
    image: gated ? "" : p.image,
    durationMinutes: p.durationMinutes,
  };
}

/**
 * Apply a list of catalog treatments (by product id) to a merchant.
 * Returns a NEW merchant object — does not mutate. Idempotent: re-applying
 * the same ids replaces (not duplicates) the existing catalog entries.
 *
 * Pass `client` to sanitize the legacy flat `products` array for the
 * current viewer (prescription products the client isn't eligible for are
 * masked). The rich `catalogProducts` array is passed through verbatim;
 * downstream UI should apply `getPublicProductView` per product.
 */
export function applyTreatmentsToMerchant(
  merchant: Merchant,
  treatmentProductIds: string[],
  client?: Client | null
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
  const flattenedFromCatalog = newCatalogProducts.map((p) =>
    flattenCatalogProduct(p, client)
  );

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
  brandLabels: string[],
  client?: Client | null
): Merchant {
  const productIds = brandLabels
    .map((b) => findTreatmentByBrand(b)?.product.id)
    .filter((id): id is string => id !== undefined);
  return applyTreatmentsToMerchant(merchant, productIds, client);
}

export { findTreatmentByBrand, findTreatmentByProductId, TREATMENT_CATALOG };
