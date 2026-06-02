import { notFound } from "next/navigation";
import { getMerchant } from "@/data/merchants";
import { TopBar } from "@/components/patient/TopBar";
import { CartContents } from "@/components/patient/Cart";

export default async function CartPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();

  return (
    <>
      <TopBar title="Your bag" eyebrow="Cart" back={`/${merchant.slug}/shop`} />
      <CartContents
        slug={merchant.slug}
        currency={merchant.business.currency}
        cashName={merchant.branding.cashName}
        brandColor={merchant.branding.brandColor}
        earnRate={merchant.rewards.earnRate}
      />
    </>
  );
}
