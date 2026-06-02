import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Lock, ShieldCheck, Sparkles, Stethoscope, User } from "lucide-react";
import { getMerchant } from "@/data/merchants";
import { TopBar } from "@/components/patient/TopBar";
import { formatCurrency } from "@/lib/utils";
import { AddToCartButton } from "@/components/patient/Cart";
import { getCurrentClient } from "@/lib/auth";
import { getPublicProductView, isEligibleForProduct, lowestPriceAud } from "@/lib/catalog";
import type { CatalogProduct, Merchant } from "@/lib/types";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string; productId: string }>;
}) {
  const { slug, productId } = await params;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();

  const client = await getCurrentClient(slug);

  const catalogProduct = merchant.catalogProducts?.find((p) => p.id === productId);
  if (!catalogProduct) notFound();

  const isEligible = isEligibleForProduct(client, catalogProduct);
  const view = getPublicProductView(catalogProduct, isEligible);

  // ── Gated (consult-required) view — TGA-safe outcome page ───────────
  if (view.requiresConsult) {
    return (
      <>
        <TopBar back={`/${merchant.slug}/shop`} eyebrow="Consultation" title={view.displayName} />
        <div className="flex flex-col gap-6 pb-10">
          <div
            className="mx-5 mt-2 rounded-[28px] aspect-[4/5] relative overflow-hidden flex items-center justify-center"
            style={{
              background: `linear-gradient(160deg, var(--surface), color-mix(in srgb, ${merchant.branding.brandColor} 12%, var(--surface)))`,
            }}
          >
            <div
              className="absolute inset-0 opacity-25 pointer-events-none"
              style={{
                background: `radial-gradient(60% 50% at 50% 0%, ${merchant.branding.brandColor}55, transparent 70%)`,
              }}
            />
            <div className="relative flex flex-col items-center gap-4" style={{ color: merchant.branding.brandColor }}>
              <span className="size-16 rounded-full bg-white/85 backdrop-blur flex items-center justify-center">
                <Stethoscope className="size-7" strokeWidth={1.4} />
              </span>
              <span className="inline-flex items-center gap-1.5 label tracking-tight">
                <Lock className="size-3" strokeWidth={1.8} /> Consult required
              </span>
            </div>
          </div>

          <div className="px-5 flex flex-col gap-3">
            <h1 className="font-display text-[34px] leading-[0.98] tracking-[-0.03em]">{view.displayName}</h1>
            <p className="text-[15px] leading-[1.6] text-[var(--text-soft)] mt-1">{view.description}</p>
          </div>

          <div className="px-5">
            <Link
              href={`/${merchant.slug}/booking?service=consult&class=${catalogProduct.productClass}`}
              className="h-12 rounded-full flex items-center justify-center text-[14px] font-semibold tracking-tight text-[var(--brand-fg)] active:scale-[0.98] transition"
              style={{ background: merchant.branding.brandColor }}
            >
              Book a consultation
            </Link>
          </div>

          <div className="px-5">
            <div className="rounded-[20px] bg-[var(--surface)] border border-[var(--border)] p-5 flex items-start gap-3">
              <ShieldCheck
                className="size-4 shrink-0 mt-0.5"
                strokeWidth={1.8}
                style={{ color: merchant.branding.brandColor }}
              />
              <p className="text-[12.5px] leading-[1.6] text-[var(--text-soft)]">
                This treatment requires a clinical consultation. Brand names, pricing, and
                treatment options are discussed privately with our medical team.
              </p>
            </div>
          </div>

          {!client ? (
            <div className="px-5">
              <Link
                href={`/${merchant.slug}/login`}
                className="block text-center text-[13px] text-[var(--text-muted)] underline-offset-4 hover:underline"
              >
                Already an existing patient? Sign in
              </Link>
            </div>
          ) : null}
        </div>
      </>
    );
  }

  // ── Eligible / non-prescription — full clinical detail ──────────────
  return <FullCatalogDetail merchant={merchant} product={catalogProduct} />;
}

function FullCatalogDetail({
  merchant,
  product,
}: {
  merchant: Merchant;
  product: CatalogProduct;
}) {
  const currency = merchant.business.currency;
  const lowest = lowestPriceAud(product.pricing);
  const featuredMembership =
    merchant.memberships.find((m) => m.highlight) ?? merchant.memberships[0];
  const memberSavingPercent = 15;
  const memberSaving = lowest * (memberSavingPercent / 100);
  const showResults = product.clientResults.length > 0;

  return (
    <>
      <TopBar back={`/${merchant.slug}/shop`} eyebrow={product.brand} title="Treatment" />
      <div className="flex flex-col gap-6 pb-32">
        {/* Hero photo */}
        <div
          className="mx-5 mt-2 rounded-[28px] aspect-[4/5] relative overflow-hidden"
          style={{
            background: `linear-gradient(160deg, ${merchant.branding.brandColor}25 0%, ${merchant.branding.brandColor}55 100%)`,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
          />
          <span className="absolute bottom-5 left-5 label text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
            {product.brand}
          </span>
          {product.durationMinutes ? (
            <span className="absolute bottom-5 right-5 inline-flex items-center gap-1 label text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
              <Clock className="size-3" /> {product.durationMinutes} min
            </span>
          ) : null}
        </div>

        {/* Title + price + description */}
        <div className="px-5 flex flex-col gap-3">
          <h1 className="font-display text-[34px] leading-[0.98] tracking-[-0.03em]">{product.name}</h1>
          <p className="font-figures text-[28px] leading-none">
            {product.pricing.kind === "single" ? "" : "from "}
            {formatCurrency(lowest, currency)}
          </p>
          {product.tags.length > 0 ? (
            <div className="flex flex-wrap gap-2 mt-1">
              {product.tags.map((t) => (
                <span
                  key={t}
                  className="px-3 h-7 rounded-full text-[11.5px] font-medium tracking-tight flex items-center"
                  style={{ background: "var(--sand)", color: "var(--text-soft)" }}
                >
                  {t}
                </span>
              ))}
            </div>
          ) : null}
          <p className="text-[15px] leading-[1.6] text-[var(--text-soft)] mt-2">{product.description}</p>
        </div>

        {/* Variations / bundles */}
        {product.pricing.kind === "variations" ? (
          <div className="px-5">
            <p className="label text-[var(--text-muted)] mb-3">Options</p>
            <div className="flex flex-col gap-2.5">
              {product.pricing.variations.map((v) => (
                <div
                  key={v.name}
                  className="rounded-[18px] bg-[var(--surface)] border border-[var(--border)] p-4 flex items-center justify-between"
                >
                  <div>
                    <p className="text-[14px] font-semibold tracking-tight">{v.name}</p>
                    {v.savingsLabel ? (
                      <p className="text-[11.5px] mt-0.5 font-medium" style={{ color: merchant.branding.brandColor }}>
                        {v.savingsLabel}
                      </p>
                    ) : null}
                  </div>
                  <p className="font-figures text-[18px]">{formatCurrency(v.priceAud, currency)}</p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {product.pricing.kind === "bundles" ? (
          <div className="px-5">
            <p className="label text-[var(--text-muted)] mb-3">Bundles</p>
            <div className="grid grid-cols-3 gap-2.5">
              {product.pricing.bundles.map((b) => (
                <div
                  key={b.quantity}
                  className="rounded-[18px] bg-[var(--surface)] border border-[var(--border)] p-4 flex flex-col items-center gap-1"
                >
                  <p className="font-figures text-[20px]">{b.quantity}</p>
                  <p className="text-[10.5px] text-[var(--text-muted)] label">{product.unitType}s</p>
                  <p className="font-figures text-[14px] mt-1">{formatCurrency(b.priceAud, currency)}</p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Earn + member savings */}
        <div className="px-5 grid gap-3">
          <div className="rounded-[20px] bg-[var(--surface)] border border-[var(--border)] p-5">
            <p className="label mb-1.5" style={{ color: merchant.branding.brandColor }}>
              You&apos;ll earn
            </p>
            <p className="text-[14px]">
              <span className="font-figures text-[20px] mr-1">
                {formatCurrency(lowest * merchant.rewards.earnRate, currency)}
              </span>
              <span className="text-[var(--text-muted)]">in {merchant.branding.cashName}</span>
            </p>
          </div>

          {featuredMembership ? (
            <Link
              href={`/${merchant.slug}/memberships#${featuredMembership.id}`}
              className="relative block rounded-[20px] p-5 overflow-hidden text-[var(--brand-fg)] active:scale-[0.99] transition"
              style={{ background: merchant.branding.brandColor }}
            >
              <div
                className="absolute inset-0 opacity-15 mix-blend-overlay pointer-events-none"
                style={{ background: "radial-gradient(circle at 100% 0%, white, transparent 70%)" }}
              />
              <div className="relative flex items-start gap-3">
                <div className="size-9 rounded-full bg-white/15 backdrop-blur flex items-center justify-center shrink-0">
                  <Sparkles className="size-4" strokeWidth={1.8} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="label opacity-75 mb-1.5">Members save {memberSavingPercent}%</p>
                  <p className="text-[14px] font-semibold leading-snug mb-0.5">
                    Save <span className="font-figures text-[16px]">{formatCurrency(memberSaving, currency)}</span>{" "}
                    with {featuredMembership.name}
                  </p>
                  <p className="text-[12px] opacity-80">
                    From {formatCurrency(featuredMembership.price, currency)}/{featuredMembership.cadence}
                  </p>
                </div>
                <span className="text-[12px] font-semibold px-3 py-1.5 rounded-full bg-white/15 backdrop-blur shrink-0 tracking-tight">
                  Join
                </span>
              </div>
            </Link>
          ) : null}
        </div>

        {/* Before / after results — only shown to eligible viewers */}
        {showResults ? (
          <div>
            <p className="label text-[var(--text-muted)] px-5 mb-3">Results</p>
            <div className="flex gap-3 overflow-x-auto px-5 pb-1 no-scrollbar">
              {product.clientResults.map((r, idx) => (
                <div
                  key={idx}
                  className="w-[150px] aspect-[3/4] rounded-2xl overflow-hidden shrink-0 relative"
                  style={{ background: "var(--sand)" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={r.src}
                    alt={r.caption ?? "Client result"}
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Provider */}
        {product.provider ? (
          <div className="px-5">
            <div className="rounded-[20px] bg-[var(--surface)] border border-[var(--border)] p-4 flex items-center gap-3.5">
              <span
                className="size-11 rounded-full flex items-center justify-center shrink-0"
                style={{ background: "var(--blush)", color: merchant.branding.brandColor }}
              >
                <User className="size-5" strokeWidth={1.7} />
              </span>
              <div>
                <p className="label text-[var(--text-muted)]">Your provider</p>
                <p className="text-[14px] font-semibold tracking-tight mt-0.5">{product.provider}</p>
              </div>
            </div>
          </div>
        ) : null}

        {/* Instructions */}
        {product.instructions ? (
          <div className="px-5 flex flex-col gap-3">
            <div className="rounded-[20px] bg-[var(--surface)] border border-[var(--border)] p-5">
              <p className="label mb-2" style={{ color: merchant.branding.brandColor }}>
                Before your visit
              </p>
              <p className="text-[13px] leading-[1.65] text-[var(--text-soft)]">{product.instructions.before}</p>
            </div>
            <div className="rounded-[20px] bg-[var(--surface)] border border-[var(--border)] p-5">
              <p className="label mb-2" style={{ color: merchant.branding.brandColor }}>
                Aftercare
              </p>
              <p className="text-[13px] leading-[1.65] text-[var(--text-soft)]">{product.instructions.after}</p>
            </div>
          </div>
        ) : null}
      </div>

      {/* Sticky Add to cart + Book bar */}
      <div className="fixed bottom-[72px] left-1/2 -translate-x-1/2 w-full max-w-[430px] px-5 pb-2 z-20">
        <div className="rounded-full bg-[var(--surface)]/95 backdrop-blur-xl border border-[var(--border)] p-1.5 grid grid-cols-2 gap-1.5 shadow-[0_12px_30px_-12px_rgba(61,31,46,0.4)]">
          <Link
            href={`/${merchant.slug}/booking?service=${product.id}`}
            className="h-11 rounded-full border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center text-[13.5px] font-semibold tracking-tight active:scale-[0.98] transition"
          >
            Book
          </Link>
          <AddToCartButton
            slug={merchant.slug}
            brandColor={merchant.branding.brandColor}
            item={{
              id: product.id,
              name: product.name,
              category: product.brand,
              priceAud: lowest,
              image: product.image,
            }}
          />
        </div>
      </div>
    </>
  );
}
