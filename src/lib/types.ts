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
};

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
