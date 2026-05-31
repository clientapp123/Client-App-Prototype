"use client";

import { Phone } from "lucide-react";
import type { Product, Membership } from "@/lib/types";
import { NativeBooking } from "./NativeBooking";

type Provider = "calendly" | "timely" | "cliniko" | "native";

export function BookingEmbed({
  embedUrl,
  provider,
  brandColor,
  merchantName,
  merchantSlug,
  products,
  preselectedServiceId,
  featuredMembership,
  currency,
}: {
  embedUrl: string;
  provider: Provider;
  brandColor: string;
  merchantName: string;
  merchantSlug: string;
  products: Product[];
  preselectedServiceId?: string;
  featuredMembership?: Membership;
  currency: string;
}) {
  return (
    <div className="flex flex-col gap-4">
      {provider === "native" ? (
        <NativeBooking
          products={products}
          brandColor={brandColor}
          preselectedServiceId={preselectedServiceId}
          featuredMembership={featuredMembership}
          currency={currency}
          merchantSlug={merchantSlug}
        />
      ) : (
        <div className="rounded-3xl bg-white border border-[var(--border)] overflow-hidden">
          <iframe
            src={embedUrl}
            title={`Book at ${merchantName}`}
            className="w-full h-[680px] border-0"
            loading="lazy"
          />
        </div>
      )}

      <div className="rounded-2xl bg-white border border-[var(--border)] p-4 flex items-start gap-3">
        <div
          className="size-10 rounded-full flex items-center justify-center text-white shrink-0"
          style={{ background: brandColor }}
        >
          <Phone className="size-4" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold">Prefer to talk to a human?</p>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            Call us during opening hours — we&apos;ll find you a slot in 30 seconds.
          </p>
        </div>
      </div>
    </div>
  );
}
