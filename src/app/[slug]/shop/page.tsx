import Link from "next/link";
import { notFound } from "next/navigation";
import { Lock, Stethoscope } from "lucide-react";
import { getMerchant } from "@/data/merchants";
import { TopBar } from "@/components/patient/TopBar";
import { formatCurrency } from "@/lib/utils";
import { getCurrentClient } from "@/lib/auth";
import { getPublicProductView, isEligibleForProduct, lowestPriceAud } from "@/lib/catalog";
import type { CatalogProduct } from "@/lib/types";

export default async function ShopPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();

  const client = await getCurrentClient(slug);
  const catalog: CatalogProduct[] = merchant.catalogProducts ?? [];

  // Build TGA-safe category list — use brand only when the viewer is eligible
  // to see that product's brand name; otherwise group under "Consult".
  const categories = Array.from(
    new Set(
      catalog.map((p) => {
        const eligible = isEligibleForProduct(client, p);
        return getPublicProductView(p, eligible).showImage ? p.brand : "Consult";
      })
    )
  );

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
            All ({catalog.length})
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
          {catalog.map((p, i) => {
            const isEligible = isEligibleForProduct(client, p);
            const view = getPublicProductView(p, isEligible);
            return (
              <Link
                key={p.id}
                href={`/${merchant.slug}/shop/${p.id}`}
                className="group rounded-2xl bg-[var(--surface)] border border-[var(--border)] overflow-hidden flex flex-col active:scale-[0.98] transition"
              >
                <div
                  className="aspect-square relative overflow-hidden"
                  style={{
                    background: view.showImage
                      ? `linear-gradient(${135 + i * 12}deg, ${merchant.branding.brandColor}1a 0%, ${merchant.branding.brandColor}3a 100%)`
                      : `linear-gradient(160deg, var(--surface), color-mix(in srgb, ${merchant.branding.brandColor} 8%, var(--surface)))`,
                  }}
                >
                  {view.showImage && p.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={p.image}
                      alt={view.displayName}
                      className="absolute inset-0 w-full h-full object-cover"
                      loading="lazy"
                    />
                  ) : !view.showImage ? (
                    <>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Stethoscope
                          className="size-7 opacity-60"
                          strokeWidth={1.4}
                          style={{ color: merchant.branding.brandColor }}
                        />
                      </div>
                      <span
                        className="absolute top-2.5 right-2.5 size-6 rounded-full bg-white/85 backdrop-blur flex items-center justify-center"
                        style={{ color: merchant.branding.brandColor }}
                      >
                        <Lock className="size-3" strokeWidth={1.8} />
                      </span>
                      <span
                        className="absolute bottom-2.5 left-3 label tracking-tight"
                        style={{ color: merchant.branding.brandColor }}
                      >
                        Consult required
                      </span>
                    </>
                  ) : null}
                  {view.showImage ? (
                    <span className="absolute bottom-2.5 left-3 label text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
                      {p.brand}
                    </span>
                  ) : null}
                </div>
                <div className="p-3.5 flex flex-col gap-1.5">
                  <p className="text-[13.5px] font-semibold leading-tight tracking-tight line-clamp-2">
                    {view.displayName}
                  </p>
                  <p className="font-figures text-[19px] leading-none">
                    {view.showPrice
                      ? formatCurrency(lowestPriceAud(p.pricing), merchant.business.currency)
                      : "Book consult"}
                    {view.showPrice && p.durationMinutes ? (
                      <span className="text-[var(--text-muted)] text-[11px] font-sans font-normal ml-1.5 tracking-normal">
                        · {p.durationMinutes}min
                      </span>
                    ) : null}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
