import { notFound } from "next/navigation";
import { getMerchant } from "@/data/merchants";
import { TopBar } from "@/components/patient/TopBar";
import { BookingEmbed } from "@/components/patient/BookingEmbed";
import { getCurrentClient } from "@/lib/auth";
import { flattenCatalogProduct } from "@/lib/catalog";
import type { Product } from "@/lib/types";

export default async function BookingPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ service?: string }>;
}) {
  const { slug } = await params;
  const { service } = await searchParams;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();

  // TGA gating: the merchant's flat `products` are flattened at load WITHOUT a
  // viewer, so prescription brands/prices are un-masked. Re-flatten the rich
  // catalog for THIS viewer so the public tier never receives Schedule-4 brand
  // names or prices in the booking component's client props. Non-catalog flat
  // products (legacy merchants) pass through unchanged.
  const client = await getCurrentClient(slug);
  const catalog = merchant.catalogProducts ?? [];
  const gatedProducts: Product[] = catalog.length
    ? catalog.map((p) => flattenCatalogProduct(p, client))
    : merchant.products;

  return (
    <>
      <TopBar title="Book treatment" eyebrow="Appointments" />
      <div className="px-5 pt-6 pb-8 flex flex-col gap-6">
        <header>
          <h2 className="font-display text-[32px] leading-[0.95] tracking-[-0.03em] mb-2">
            Choose your
            <br />
            <span className="italic text-[var(--text-muted)]">moment.</span>
          </h2>
          <p className="text-[14px] text-[var(--text-soft)] leading-relaxed max-w-[88%]">
            Pick a treatment, pick a time. Instant confirmation, reminders 24h and 1h before.
          </p>
        </header>
        <BookingEmbed
          embedUrl={merchant.booking.embedUrl}
          provider={merchant.booking.provider}
          brandColor={merchant.branding.brandColor}
          merchantName={merchant.name}
          merchantSlug={merchant.slug}
          products={gatedProducts}
          preselectedServiceId={service}
          featuredMembership={merchant.memberships.find((m) => m.highlight) ?? merchant.memberships[0]}
          currency={merchant.business.currency}
        />
      </div>
    </>
  );
}
