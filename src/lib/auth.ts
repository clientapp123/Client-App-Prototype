/**
 * Per-merchant cookie session for the patient app.
 *
 * One cookie per merchant slug (`clinic_session_<slug>`) holding the
 * client id. This lets the same browser sign into multiple clinics
 * independently. Next 16 cookies API is async — always `await cookies()`.
 */

import { cookies } from "next/headers";
import type { Client } from "@/lib/types";
import { getClient } from "@/lib/clients";

function cookieName(slug: string): string {
  return `clinic_session_${slug}`;
}

/**
 * Resolve the signed-in client for a merchant from the request cookies.
 * Returns null when there's no session or the stored id doesn't match a
 * known client (e.g. data dropped, stale session).
 */
export async function getCurrentClient(merchantSlug: string): Promise<Client | null> {
  const store = await cookies();
  const session = store.get(cookieName(merchantSlug));
  if (!session?.value) return null;
  return getClient(merchantSlug, session.value);
}

/**
 * Sign a client into a merchant. Must be called from a Server Function
 * or Route Handler — Next.js doesn't allow setting cookies during render.
 */
export async function signIn(merchantSlug: string, clientId: string): Promise<void> {
  const store = await cookies();
  store.set(cookieName(merchantSlug), clientId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

/**
 * Clear the merchant session. Same call-site restrictions as `signIn`.
 */
export async function signOut(merchantSlug: string): Promise<void> {
  const store = await cookies();
  store.delete(cookieName(merchantSlug));
}
