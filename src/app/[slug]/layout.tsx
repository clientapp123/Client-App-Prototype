import { notFound } from "next/navigation";
import { getAllMerchantSlugs, getMerchant } from "@/data/merchants";
import { BottomNav } from "@/components/patient/BottomNav";
import { MerchantTheme } from "@/components/patient/MerchantTheme";
import { getCurrentClient } from "@/lib/auth";

export function generateStaticParams() {
  return getAllMerchantSlugs().map((slug) => ({ slug }));
}

export default async function MerchantLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();

  // Show a tiny indicator on the Rewards tab when the signed-in client has
  // enough points to unlock at least one reward they haven't claimed yet.
  // For the demo we trigger on the `sety-demo` client specifically.
  const client = await getCurrentClient(slug);
  const showRewardBadge = client?.id === "sety-demo";

  return (
    <div className="min-h-dvh w-full bg-[var(--surface-2)] md:flex md:items-center md:justify-center md:py-10">
      <MerchantTheme merchant={merchant} />
      <div
        data-merchant={merchant.slug}
        className="grain flex flex-col min-h-dvh w-full max-w-[430px] bg-[var(--bg)] md:min-h-[860px] md:max-h-[860px] md:rounded-[40px] md:shadow-[0_40px_80px_-30px_rgba(26,24,20,0.35),0_8px_24px_-12px_rgba(26,24,20,0.2)] md:overflow-hidden md:ring-1 md:ring-black/[0.04]"
      >
        <main className="flex-1 flex flex-col overflow-y-auto pb-2 relative z-10">
          {children}
        </main>
        <BottomNav slug={merchant.slug} showRewardBadge={showRewardBadge} />
      </div>
    </div>
  );
}
