import { notFound } from "next/navigation";
import { getMerchant } from "@/data/merchants";
import { TopBar } from "@/components/patient/TopBar";
import { BookingEmbed } from "@/components/patient/BookingEmbed";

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

  return (
    <>
      <TopBar title="Book appointment" />
      <div className="px-5 pt-2 pb-6 flex flex-col gap-4">
        <p className="text-sm text-[var(--text-muted)] leading-relaxed">
          Pick a treatment, pick a time. Confirmation arrives instantly — reminders 24h and 1h before.
        </p>
        <BookingEmbed
          embedUrl={merchant.booking.embedUrl}
          provider={merchant.booking.provider}
          brandColor={merchant.branding.brandColor}
          merchantName={merchant.name}
          merchantSlug={merchant.slug}
          products={merchant.products}
          preselectedServiceId={service}
          featuredMembership={merchant.memberships.find((m) => m.highlight) ?? merchant.memberships[0]}
          currency={merchant.business.currency}
        />
      </div>
    </>
  );
}
