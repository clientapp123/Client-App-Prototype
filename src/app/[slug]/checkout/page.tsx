import { notFound } from "next/navigation";
import { getMerchant } from "@/data/merchants";
import { TopBar } from "@/components/patient/TopBar";
import { CheckoutFlow } from "@/components/patient/CheckoutFlow";

export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();

  return (
    <>
      <TopBar title="Checkout" eyebrow="Secure" back={`/${merchant.slug}/cart`} />
      <CheckoutFlow
        slug={merchant.slug}
        currency={merchant.business.currency}
        cashName={merchant.branding.cashName}
        brandColor={merchant.branding.brandColor}
        earnRate={merchant.rewards.earnRate}
      />
    </>
  );
}
