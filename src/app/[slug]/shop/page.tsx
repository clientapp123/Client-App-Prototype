import Link from "next/link";
import { notFound } from "next/navigation";
import { getMerchant } from "@/data/merchants";
import { TopBar } from "@/components/patient/TopBar";
import { formatCurrency } from "@/lib/utils";

export default async function ShopPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();

  const categories = Array.from(new Set(merchant.products.map((p) => p.category)));

  return (
    <>
      <TopBar title="Shop" />
      <div className="px-5 pt-2 pb-6 flex flex-col gap-6">
        <div className="flex gap-2 overflow-x-auto -mx-5 px-5 pb-1">
          <button
            className="px-4 h-9 rounded-full text-sm font-medium whitespace-nowrap text-[var(--brand-fg)]"
            style={{ background: merchant.branding.brandColor }}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c}
              className="px-4 h-9 rounded-full bg-white border border-[var(--border)] text-sm font-medium whitespace-nowrap text-[var(--text)]"
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3">
          {merchant.products.map((p) => (
            <Link
              key={p.id}
              href={`/${merchant.slug}/shop/${p.id}`}
              className="rounded-2xl bg-white border border-[var(--border)] overflow-hidden flex flex-col active:scale-[0.98] transition"
            >
              <div
                className="aspect-[4/3] flex items-center justify-center text-3xl"
                style={{
                  background: `linear-gradient(135deg, ${merchant.branding.brandColor}15, ${merchant.branding.brandColor}30)`,
                }}
              >
                ✦
              </div>
              <div className="p-3 flex flex-col gap-0.5">
                <p className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">{p.category}</p>
                <p className="text-sm font-medium leading-tight">{p.name}</p>
                <p className="text-sm font-semibold mt-1">{formatCurrency(p.price, merchant.business.currency)}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
