import type { Merchant } from "@/lib/types";
import pearl from "./merchants/pearlmedispa.json";
import sunset from "./merchants/sunsetclinic.json";

const all = [pearl, sunset] as unknown as Merchant[];

export function getMerchant(slug: string): Merchant | undefined {
  return all.find((m) => m.slug === slug);
}

export function getAllMerchants(): Merchant[] {
  return all;
}

export function getAllMerchantSlugs(): string[] {
  return all.map((m) => m.slug);
}
