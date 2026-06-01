import type { Merchant } from "@/lib/types";
import { applyTreatmentsToMerchant } from "@/lib/catalog";
import pearl from "./merchants/pearlmedispa.json";
import sunset from "./merchants/sunsetclinic.json";

/**
 * Optional convention on the merchant JSON:
 *   "_applyTreatmentIds": ["hydrafacial", "emsculpt-neo", ...]
 * If present, the loader applies those treatments from the catalog before
 * returning. This is the interim mechanism until Supabase-backed merchant
 * records replace the static JSONs.
 */
type MerchantJsonWithCatalog = Merchant & { _applyTreatmentIds?: string[] };

const raw = [pearl, sunset] as unknown as MerchantJsonWithCatalog[];

const all: Merchant[] = raw.map((m) => {
  const { _applyTreatmentIds, ...base } = m;
  if (_applyTreatmentIds && _applyTreatmentIds.length > 0) {
    return applyTreatmentsToMerchant(base as Merchant, _applyTreatmentIds);
  }
  return base as Merchant;
});

export function getMerchant(slug: string): Merchant | undefined {
  return all.find((m) => m.slug === slug);
}

export function getAllMerchants(): Merchant[] {
  return all;
}

export function getAllMerchantSlugs(): string[] {
  return all.map((m) => m.slug);
}
