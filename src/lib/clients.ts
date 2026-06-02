/**
 * Per-merchant client (patient) directory.
 *
 * Demo data sits in `src/data/clients/<slug>.json`. Real merchants will
 * eventually back this with their EHR / Cliniko / native DB.
 */

import type { Client } from "@/lib/types";
import pearlClients from "@/data/clients/pearlmedispa.json";
import sunsetClients from "@/data/clients/sunsetclinic.json";

const clientsByMerchant: Record<string, Client[]> = {
  pearlmedispa: pearlClients as Client[],
  sunsetclinic: sunsetClients as Client[],
};

/** Look up a single client by merchant + id. Returns null if not found. */
export function getClient(merchantSlug: string, clientId: string): Client | null {
  return clientsByMerchant[merchantSlug]?.find((c) => c.id === clientId) ?? null;
}

/** Return every client registered against a merchant (empty array if none). */
export function getAllClientsForMerchant(merchantSlug: string): Client[] {
  return clientsByMerchant[merchantSlug] ?? [];
}
