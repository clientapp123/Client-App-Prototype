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
  [/anti-?wrinkle injections?/gi, "facial rejuvenation"],
  [/anti-?wrinkle/gi, "facial rejuvenation"],
  [/dermal fillers?/gi, "volume & contour treatments"],
  [/\bfillers?\b/gi, "volume treatments"],
  [/botox(?:®)?(?:\s+cosmetic)?/gi, "facial rejuvenation"],
  [/juv[eé]derm(?:®)?/gi, "volume & contour"],
  [/restylane(?:\s+lyft)?/gi, "volume & contour"],
  [/morpheus\s?8/gi, "skin tightening"],
];

export function genericiseTgaCopy(text: string): string {
  return TGA_REPLACEMENTS.reduce((acc, [re, rep]) => acc.replace(re, rep), text);
}
