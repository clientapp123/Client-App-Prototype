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
      <TopBar title="Shop" eyebrow="All treatments" />
      <div className="px-5 pt-6 pb-8 flex flex-col gap-6">
        <header>
          <h2 className="font-display text-[32px] leading-[0.95] tracking-[-0.03em] mb-2">
            Treatments,
            <br />
            <span className="italic text-[var(--text-muted)]">curated.</span>
          </h2>
          <p className="text-[14px] text-[var(--text-soft)] leading-relaxed max-w-[88%]">
            Every treatment delivered by qualified medical professionals.
          </p>
        </header>

        <div className="flex gap-2 overflow-x-auto -mx-5 px-5 pb-1 no-scrollbar">
          <button
            className="px-4 h-9 rounded-full text-[12px] font-semibold whitespace-nowrap text-[var(--brand-fg)] tracking-tight"
            style={{ background: merchant.branding.brandColor }}
          >
            All ({merchant.products.length})
          </button>
          {categories.map((c) => (
            <button
              key={c}
              className="px-4 h-9 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[12px] font-semibold whitespace-nowrap text-[var(--text-soft)] tracking-tight"
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3">
          {merchant.products.map((p, i) => (
            <Link
              key={p.id}
              href={`/${merchant.slug}/shop/${p.id}`}
              className="group rounded-2xl bg-[var(--surface)] border border-[var(--border)] overflow-hidden flex flex-col active:scale-[0.98] transition"
            >
              <div
                className="aspect-square relative overflow-hidden"
                style={{
                  background: `linear-gradient(${135 + i * 12}deg, ${merchant.branding.brandColor}1a 0%, ${merchant.branding.brandColor}3a 100%)`,
                }}
              >
                {p.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.image}
                    alt={p.name}
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="lazy"
                  />
                ) : null}
                <span className="absolute bottom-2.5 left-3 label text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
                  {p.category}
                </span>
              </div>
              <div className="p-3.5 flex flex-col gap-1.5">
                <p className="text-[13.5px] font-semibold leading-tight tracking-tight line-clamp-2">
                  {p.name}
                </p>
                <p className="font-figures text-[19px] leading-none">
                  {formatCurrency(p.price, merchant.business.currency)}
                  {p.durationMinutes ? (
                    <span className="text-[var(--text-muted)] text-[11px] font-sans font-normal ml-1.5 tracking-normal">
                      · {p.durationMinutes}min
                    </span>
                  ) : null}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
