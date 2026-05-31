import { notFound } from "next/navigation";
import { getAllMerchantSlugs, getMerchant } from "@/data/merchants";
import { BottomNav } from "@/components/patient/BottomNav";
import { MerchantTheme } from "@/components/patient/MerchantTheme";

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

  return (
    <div className="min-h-dvh w-full bg-neutral-100 md:flex md:items-center md:justify-center md:py-8">
      <MerchantTheme merchant={merchant} />
      <div
        data-merchant={merchant.slug}
        className="flex flex-col min-h-dvh w-full max-w-[430px] bg-[var(--bg)] md:min-h-[844px] md:max-h-[844px] md:rounded-[36px] md:shadow-[0_25px_80px_-20px_rgba(0,0,0,0.25)] md:overflow-hidden"
      >
        <main className="flex-1 flex flex-col overflow-y-auto pb-2">{children}</main>
        <BottomNav slug={merchant.slug} />
      </div>
    </div>
  );
}
