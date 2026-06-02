import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = "AUD") {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency,
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}

/**
 * TGA-safe genericiser for public-facing copy (education titles/excerpts).
 * Swaps banned advertising terms + Schedule-4 brand words for outcome
 * language so the public tier never advertises prescription products.
 */
const TGA_REPLACEMENTS: [RegExp, string][] = [
  // Jan-2024 banned generic phrases (longest first so they win before
  // the shorter sub-phrase rules below fire).
  [/anti-?wrinkle injections?/gi, "facial rejuvenation"],
  [/wrinkle injections?/gi, "facial rejuvenation"],
  [/anti-?wrinkle/gi, "facial rejuvenation"],
  [/lip fillers?/gi, "lip volume & contour"],
  [/dermal fillers?/gi, "volume & contour treatments"],
  // "tox" / "baby botox" slang
  [/baby botox/gi, "facial rejuvenation"],
  // Schedule 4 brand names
  [/botox(?:®)?(?:\s+cosmetic)?/gi, "facial rejuvenation"],
  [/juv[eé]derm(?:®)?/gi, "volume & contour"],
  [/restylane(?:\s+lyft)?/gi, "volume & contour"],
  [/dysport/gi, "facial rejuvenation"],
  [/xeomin/gi, "facial rejuvenation"],
  [/morpheus\s?8/gi, "skin tightening"],
  // Schedule 4 active-ingredient / class words
  [/botulinum(?:\s+toxin)?/gi, "facial rejuvenation"],
  [/neuro-?toxins?/gi, "facial rejuvenation"],
  // Generic class words that reference prescription treatments publicly.
  // TGA treats "injectables" as advertising prescription products; swap to
  // outcome language. Run before the bare "filler"/"tox" rules.
  [/injectables?/gi, "advanced treatments"],
  [/\bfillers?\b/gi, "volume treatments"],
  // bare "tox" slang as a whole word (avoids matching "detox", "toxic")
  [/\btox\b/gi, "facial rejuvenation"],
];

export function genericiseTgaCopy(text: string): string {
  return TGA_REPLACEMENTS.reduce((acc, [re, rep]) => acc.replace(re, rep), text);
}
