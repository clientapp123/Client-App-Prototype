export type Merchant = {
  slug: string;
  name: string;
  tagline: string;
  about: string;
  branding: {
    appIcon: string;
    logo: string;
    brandColor: string;
    greetingTextColor: string;
    font: string;
    cashName: string;
    bannerImage: string;
  };
  business: {
    timezone: string;
    currency: string;
    country: string;
    address: string;
    postalCode: string;
    phone: string;
    openingHours: string;
    googleReviewUrl: string;
  };
  booking: {
    embedUrl: string;
    provider: "calendly" | "timely" | "cliniko" | "native";
  };
  payments: {
    stripePublishableKey: string;
  };
  products: Product[];
  memberships: Membership[];
  rewards: RewardsConfig;
  offers: Offer[];
  education: EducationPost[];
  /**
   * Optional rich-format catalog products (from treatment catalog).
   * If present, the patient app should prefer rendering these over the
   * flat `products` array. `products` stays for backwards-compat.
   */
  catalogProducts?: CatalogProduct[];
  /**
   * Optional per-product rewards (from treatment catalog).
   * Independent of the generic `rewards` (earn-rate/tiers) config.
   */
  catalogRewards?: CatalogReward[];
};

/**
 * Legacy flat product type. Kept for backwards compat with the v1 hardcoded
 * merchant JSONs (pearlmedispa, sunsetclinic). For new clinic onboarding,
 * use `CatalogProduct` and flatten via `flattenCatalogProduct` for display.
 */
export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  durationMinutes?: number;
};

export type Membership = {
  id: string;
  name: string;
  tagline: string;
  price: number;
  cadence: "month" | "year";
  perks: string[];
  highlight?: boolean;
};

export type RewardsConfig = {
  earnRate: number;
  description: string;
  redemptionRules: string[];
  tiers: { name: string; threshold: number; perks: string[] }[];
};

export type Offer = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  expiresAt: string;
  ctaLabel: string;
  ctaHref: string;
};

export type EducationPost = {
  id: string;
  title: string;
  excerpt: string;
  body: string;
  image: string;
  publishedAt: string;
};

// ─────────────────────────────────────────────────────────────
// TGA compliance — product classification + client eligibility
// ─────────────────────────────────────────────────────────────

/**
 * TGA-compliance classification for catalog products.
 *
 * Australian regulators (TGA) ban advertising Schedule 4 prescription
 * products (BOTOX, Juvederm, Restylane, certain energy devices) to anyone
 * who isn't a verified existing patient with documented in-person or video
 * consultation for that specific treatment class. `productClass` is the
 * grouping that gating helpers check against `Client.eligibilities`.
 */
export type ProductClass =
  | "injectables_toxin"      // BOTOX, Dysport
  | "injectables_filler"     // Juvederm, Restylane
  | "energy_device"          // Coolsculpting, Emsculpt, Morpheus8, BTL Emface, Sofwave
  | "laser"                  // Alma, Cutera, Cynosure
  | "skin_facial"            // Hydrafacial
  | "skincare_retail";       // Skinceuticals, Galderma Alastin

/**
 * A documented consultation that grants a client visibility into one product
 * class. Required to satisfy TGA "existing patient" advertising rules.
 */
export interface ClientTreatmentEligibility {
  productClass: ProductClass;
  consultedAt: string;       // ISO date
  consultedMethod: "in_person" | "video";
  consentedAt: string;       // ISO date
}

/**
 * A patient record stored against a single merchant. `eligibilities` drives
 * what prescription products this client may see in the public app.
 */
export interface Client {
  id: string;
  merchantSlug: string;
  name: string;
  email: string;
  phone: string;
  pointsBalance: number;
  cashBalanceCents: number;
  tier: "Bronze" | "Silver" | "Gold" | "Platinum";
  visitsCount: number;
  eligibilities: ClientTreatmentEligibility[];
}

// ─────────────────────────────────────────────────────────────
// Treatment catalog — rich product + reward types for clinic onboarding
// ─────────────────────────────────────────────────────────────

export type ServiceUnitType = "Session" | "Package" | "Syringe" | "Vial" | "Unit";

/** A single price tier for products priced "In Variations" (e.g. Signature/Deluxe/Premium). */
export type ProductVariation = {
  name: string;
  priceAud: number;
  savingsLabel?: string; // optional "(save $300!)" copy
};

/** A unit-quantity tier for products priced "In Bundles" (e.g. Botox 10/20/30 units). */
export type ProductBundle = {
  quantity: number;
  priceAud: number;
};

/** Pricing model — exactly one of these is set on a CatalogProduct. */
export type ProductPricing =
  | { kind: "single"; priceAud: number }
  | { kind: "variations"; variations: ProductVariation[] }
  | { kind: "bundles"; bundles: ProductBundle[] };

export type ProductInstructions = {
  before: string;
  after: string;
};

export type ClientResultPhoto = {
  src: string; // path under /public, e.g. "/catalog/16.svg"
  caption?: string;
};

/**
 * Source-of-truth product for treatments offered by a clinic.
 * Maps directly to brand partnerships (Hydrafacial, Emsculpt, etc.).
 */
export type CatalogProduct = {
  /** Stable slug, e.g. "hydrafacial", "emsculpt-neo". */
  id: string;
  /** Brand/partnership this comes from, e.g. "Hydrafacial", "BTL", "Allergan". */
  brand: string;
  /** Display name as shown to patients. */
  name: string;
  /** Long marketing description. Plain-text, no HTML. */
  description: string;
  /** Treatment time in minutes. Undefined for product/retail items. */
  durationMinutes?: number;
  /** Marketing tags / target concerns (multi). */
  tags: string[];
  unitType: ServiceUnitType;
  pricing: ProductPricing;
  /** Path under /public, e.g. "/catalog/1.svg". */
  image: string;
  /** Provider name. Undefined for retail items (no appointment). */
  provider?: string;
  instructions?: ProductInstructions;
  clientResults: ClientResultPhoto[];
  /** If true, the patient must complete a consult before booking. */
  requiresConsultation: boolean;
  /**
   * True if this is a Schedule 4 prescription product under Australian
   * TGA rules. Prescription products may only be advertised to verified
   * existing patients with a documented consultation for this productClass.
   */
  isPrescription: boolean;
  /**
   * Generic, TGA-safe display name shown to non-eligible (public-tier) users.
   * Uses outcome language ("Facial Rejuvenation"), never a brand or banned
   * phrase like "anti-wrinkle" / "dermal filler".
   */
  publicDisplayName: string;
  /**
   * Optional TGA-safe marketing description shown to non-eligible (public-tier)
   * users in place of the real `description`. Synonym-rich outcome copy
   * (rejuvenate, restore, refresh, renew, smooth) with a consultation framing.
   */
  publicDescription?: string;
  /** Classification used by TGA gating helpers. */
  productClass: ProductClass;
};

export type CatalogReward = {
  id: string;
  name: string;
  /** AUD value displayed to the patient. */
  valuedAtAud: number;
  /** Validity in days from unlock. */
  expiresInDays: number;
  description: string;
  /** Points threshold to unlock. */
  unlocksAtPoints: number;
  /** AUD amount that can be converted to cash, or null if non-convertible. */
  convertibleToCashAud: number | null;
  /** Discount percent, 0-100. */
  discountPercent: number;
  /** ID of the CatalogProduct this reward applies to. */
  includedProductId: string;
  /** Path under /public for the reward card cover. */
  cover: string;
};

/** A bundle of one product + (optional) one reward representing a single brand selection. */
export type CatalogTreatment = {
  /** The brand partnership label shown in the onboarding selector (e.g. "Hydrafacial", "BTL"). */
  brandLabel: string;
  /** True iff a clinic typically has this equipment/partnership in-house. */
  product: CatalogProduct;
  reward?: CatalogReward;
};
